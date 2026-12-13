#!/usr/bin/env bash
# 4seen pe un link public: serverul rulează pe laptop (cu GPU-ul lui), iar un tunel HTTPS Cloudflare duce la el.
# Telefoanele scanează codurile QR de oriunde (Wi-Fi sau date mobile), cu certificat adevărat.
# Centrul de comandă rămâne deschis pe laptop la http://localhost:PORT, fără tunel și fără întârziere.
# Folosire: ./public.sh [port]   (implicit 8770; serverul pornit separat). Oprire: Ctrl+C.
set -euo pipefail
cd "$(dirname "$0")"
PORT="${1:-8770}"
command -v cloudflared >/dev/null || { echo "Lipsește cloudflared: brew install cloudflared (Mac) sau winget install --id Cloudflare.cloudflared (Windows)"; exit 1; }
LOG="$(mktemp "${TMPDIR:-/tmp}/4seen-tunel.XXXXXX")"
rm -f .public_url
cloudflared tunnel --no-autoupdate --url "http://localhost:$PORT" >"$LOG" 2>&1 &
PID=$!
trap 'kill $PID 2>/dev/null; rm -f .public_url' EXIT
URL=""
for _ in $(seq 60); do
  URL="$(grep -oE 'https://[a-z0-9-]+\.trycloudflare\.com' "$LOG" | head -1 || true)"
  [ -n "$URL" ] && break
  sleep 1
done
[ -n "$URL" ] || { echo "Tunelul nu a pornit:"; tail -20 "$LOG"; exit 1; }
echo "$URL" >.public_url
echo "4seen public:       $URL"
echo "Centrul de comandă: http://localhost:$PORT"
echo "Jurnal tunel:       $LOG"
wait $PID
