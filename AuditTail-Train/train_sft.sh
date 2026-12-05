#!/usr/bin/env bash
set -euo pipefail
root="$(cd -- "$(dirname -- "${BASH_SOURCE[0]}")" && pwd)"
if [[ $# -lt 3 ]]; then
  echo "Usage: bash train_sft.sh MODEL TOKENIZED_DATA OUTPUT [key=value ...]" >&2
  exit 2
fi
model="$1"
cache="$2"
output="$3"
shift 3
[[ -f "$cache/dataset_dict.json" && -f "$cache/train/state.json" ]]
args=()
if [[ -f "$cache/validation/state.json" ]]; then
  args+=(do_eval=true eval_dataset=audittail eval_strategy=epoch)
fi
export FORCE_TORCHRUN=1
llamafactory-cli train "$root/config/sft.yaml" \
  "model_name_or_path=$model" "tokenized_path=$cache" "output_dir=$output" \
  "deepspeed=$root/config/zero3.json" "${args[@]}" "$@"
