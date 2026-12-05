#!/usr/bin/env bash
set -euo pipefail
root="$(cd -- "$(dirname -- "${BASH_SOURCE[0]}")/.." && pwd)"
cd "$root"
sha256sum -c reproduction/source-snapshots.sha256 --quiet
python -m pip install torch==2.9.1 torchvision==0.24.1 torchaudio==2.9.1 \
  --index-url "${TORCH_INDEX_URL:-https://download.pytorch.org/whl/cu128}"
python -m pip install -r reproduction/requirements.txt deepspeed==0.18.7 \
  -e LlamaFactory-main/LlamaFactory-main -e verl-main/verl-main
