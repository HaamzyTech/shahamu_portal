#!/bin/sh
# Usage: ./scripts/smoke.sh http://127.0.0.1:3000
set -eu
BASE_URL="${1:-http://127.0.0.1:3000}"

echo "Checking $BASE_URL/api/health"
curl -fsS "$BASE_URL/api/health"
echo

echo "Checking $BASE_URL/"
curl -fsS "$BASE_URL/" | grep -q "<h1>Todos</h1>"
echo "OK: home page rendered"