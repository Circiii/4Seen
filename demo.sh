#!/usr/bin/env bash
# Demo: simulator cu șase camere, doar filmări Beach, Please! (scenă și mulțime, zi și apus).
# Alertele vin din „Incident de test” sau live, de la camera unui telefon. Surse: videos/real/SURSE.md.
cd "$(dirname "$0")"
V=videos/real
exec ./restart.sh --crowd \
  --cam cam1=$V/bp_albert_foh_2024.mp4:foh:off --area cam1=400 \
  --cam cam2=$V/bp_multime_zi_2023.mp4:main:off --area cam2=400 \
  --cam cam3=$V/bp_albert_fata_2024.mp4:main:off --area cam3=40 \
  --cam cam4=$V/bp_ursaru_scena_2026.mp4:s2:off --area cam4=300 \
  --cam cam5=$V/bp_ursaru_multime_2026.mp4:s2:off --area cam5=80 \
  --cam cam6=$V/bp_lung_zi_2024.mp4:main:off --area cam6=120 "$@"
