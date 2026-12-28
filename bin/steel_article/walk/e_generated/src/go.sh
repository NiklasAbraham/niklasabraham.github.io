#!/bin/bash
cd ~/steel_walk_e; rm -f STOP; export PATH=$HOME/bin:$PATH
exec systemd-run --user --scope -q -p MemoryMax=48G ~/bin/gpulease run --mb ${MB:-21000} --label steel-e_generated -- ~/trailer/venv/bin/python src/worker.py
