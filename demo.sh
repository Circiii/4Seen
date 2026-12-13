#!/usr/bin/env bash
# Demo: simulator cu șase camere din clipuri. Beach, Please! pe scenă și mulțime, iar incidentele vin singure
# din clipuri publice cu cameră fixă (cădere, bătaie, mosh pit). Surse și licențe: videos/real/SURSE.md.
cd "$(dirname "$0")"
V=videos/real
exec ./restart.sh --crowd \
  --cam cam1=$V/bp_scena_zi_2024.mp4:foh:off --area cam1=250 \
  --cam cam2=$V/bp_multime_zi_2023.mp4:main:off --area cam2=400 \
  --cam cam3=$V/alerta_turbulenta.mp4:foh:off --area cam3=60 \
  --cam cam4=$V/alerta_cadere.mp4:camp:off --area cam4=20 \
  --cam cam5=$V/alerta_bataie.mp4:barw:off --area cam5=20 \
  --cam cam6=$V/bp_lung_zi_2024.mp4:main:off --area cam6=120 "$@"
