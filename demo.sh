#!/usr/bin/env bash
# Demo: patru „camere” din clipuri reale (Pexels / Mixkit, licență gratuită). Vezi eval/SOURCES.md.
cd "$(dirname "$0")"
exec ./restart.sh \
  --cam cam1=videos/demo/scena.mp4:foh:off \
  --cam cam2=videos/demo/multime.mp4:main:off \
  --cam cam3=videos/demo/intrare.mp4:entr:off \
  --cam cam4=videos/demo/cadere.mp4:camp:off "$@"
