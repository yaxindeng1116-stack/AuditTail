# AuditTail Training

From the ACL27 project root, activate a Python environment and install the dependencies.

```bash
bash reproduction/setup.sh
```

## 1. SFT with LLaMA-Factory

Prepare the SFT dataset and train the model. Use a local model snapshot and your JSONL training file.

```bash
python reproduction/data.py --model /path/to/base-model --train /path/to/sft.jsonl --output runs/sft-data
bash reproduction/train_sft.sh /path/to/base-model runs/sft-data runs/sft
```

## 2. RL with the SSPO Trainer

Start RL from the SFT checkpoint. Supply your SOP requests and select the corresponding environment backend. This example uses the included graph backend and verl's masked reduction.

```bash
python reproduction/train_sspo.py --sft runs/sft --requests /path/to/requests.jsonl --backend graph_backend --output runs/sspo
```
