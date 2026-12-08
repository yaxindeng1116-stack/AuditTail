#!/usr/bin/env bash
set -euo pipefail
input=$(realpath "${1:?Usage: bash run_audittail_sft.sh INPUT_JSONL MODEL_PATH_OR_ID}")
model=${2:?Missing model path or identifier}
if [[ -d "$model" ]]; then model=$(realpath "$model"); fi
cd "$(dirname "$0")/../.."
python scripts/convert_audittail.py "$input" data/audittail_sft.json
llamafactory-cli train examples/train_full/audittail_sft.yaml "model_name_or_path=$model"
