#!/bin/sh
set -eu
cd "$(dirname "$0")/.."
export PYTHONPATH="packages/wyw_temporal/src:packages/wyw_memory/src:packages/wyw_distillation/src:packages/wyw_providers/src:packages/wyw_redaction/src"
python3 -m unittest discover -s tests -v
