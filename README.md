# AuditTail

Training components for LLaMAFactory 0.9.6.dev0 and VERL 0.11.0.dev.

## SFT

Prepare a UTF-8 JSONL file with one decision per line. Each record contains `query` (SOP and observable history), `response` (action), `judge` (validated audit), and `response_judge` (`correct` or `error`).

Install LLaMAFactory from the local checkout. From the workspace root, run the following with a model compatible with the Qwen3 non-thinking template.

```bash
bash LlamaFactory-main/LlamaFactory-main/examples/train_full/run_audittail_sft.sh /path/to/sft.jsonl /path/to/model
```

The script converts the dataset and starts SFT. The target format is `response<act_end> <verify>judge</verify>`. Positive examples supervise the action and audit. Negative examples supervise the audit only. The trainer normalizes the two losses separately. Set `audittail_audit_weight` in `examples/train_full/audittail_sft.yaml` to adjust the audit contribution. The default is `1.0`.

## VERL

`verl/trainer/ppo/audittail.py` provides episode and audit rewards and the `audittail_sspo` advantage estimator. Select it with `algorithm.adv_estimator=audittail_sspo algorithm.use_kl_in_reward=false`.

The estimator uses `audittail_is_audit` and `audittail_group_id` to normalize rewards across episodes for the same request or across audit candidates for the same fixed action. Keep each group in one advantage batch. Store the score in `rm_scores` at the last token selected by `response_mask`.

## Tests

Run from the workspace root.

```bash
python -m unittest discover -s tests -p 'test_audittail.py'
```
