#!/bin/bash
cd /home/kavia/workspace/code-generation/memory-leak-monitoring-and-visualization-platform-799-808/memory_leak_frontend
npm run build
EXIT_CODE=$?
if [ $EXIT_CODE -ne 0 ]; then
   exit 1
fi

