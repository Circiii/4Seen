#!/bin/bash
# oprește instanța VEGHE de pe portul 8765 (doar pe a noastră) și o repornește
cd "$(dirname "$0")"
powershell -NoProfile -Command "Get-CimInstance Win32_Process -Filter \"Name='python.exe'\" | Where-Object { \$_.CommandLine -like '*app.py*' -and \$_.CommandLine -notlike '*8799*' } | ForEach-Object { Stop-Process -Id \$_.ProcessId -Force }"
sleep 1
exec .venv/Scripts/python app.py "$@"
