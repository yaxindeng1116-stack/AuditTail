import ast
import importlib.util
import unittest
from pathlib import Path
from types import SimpleNamespace


ROOT = Path(__file__).resolve().parents[1] / "LlamaFactory-main/LlamaFactory-main"
SPEC = importlib.util.spec_from_file_location("convert", ROOT / "scripts/convert_audittail.py")
CONVERTER = importlib.util.module_from_spec(SPEC)
SPEC.loader.exec_module(CONVERTER)
tree = ast.parse((ROOT / "src/llamafactory/data/processor/supervised.py").read_text(encoding="utf-8"))
function = next(node for node in ast.walk(tree) if isinstance(node, ast.FunctionDef) and node.name == "_encode_audittail")
namespace = {"IGNORE_INDEX": -100}
exec(compile(ast.Module(body=[function], type_ignores=[]), "<processor>", "exec"), namespace)


class AuditTailTest(unittest.TestCase):
    def test_converter(self):
        row = dict(query="SOP", response="action", judge="review", response_judge="error")
        self.assertEqual(CONVERTER.convert_record(row)["output"], "error\naction<act_end> <verify>review</verify>")
        with self.assertRaises(ValueError):
            CONVERTER.convert_record({**row, "judge": "<verify> injected"})

    def test_processed_labels(self):
        delimiters = {"<act_end>": 3, "<verify>": 4, "</verify>": 6}

        def encode(tokenizer, messages, system, tools):
            self.assertTrue(messages[-1]["content"].startswith("action"))
            return [([10, 11], [2, 3, 4, 5, 6])]

        processor = SimpleNamespace(
            tokenizer=SimpleNamespace(encode=lambda tag, **kwargs: [delimiters[tag]], eos_token_id=7),
            template=SimpleNamespace(encode_multiturn=encode, efficient_eos=True),
            data_args=SimpleNamespace(cutoff_len=8, train_on_prompt=False),
        )
        for status, expected in (
            ("correct", [-100, -100, 2, 3, 4, 5, 6, 7]),
            ("error", [-100, -100, -100, -100, 4, 5, 6, 7]),
        ):
            args = (processor, [{}], [{"content": status + "\naction"}], None, None, [], [], [])
            ids, labels = namespace["_encode_audittail"](*args)
            self.assertEqual(ids, [10, 11, 2, 3, 4, 5, 6, 7])
            self.assertEqual(labels, expected)
        processor.data_args.cutoff_len = 7
        with self.assertRaises(ValueError):
            namespace["_encode_audittail"](*args)


if __name__ == "__main__":
    unittest.main()
