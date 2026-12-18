#!/bin/sh
# Usage: ./scripts/compose.sh <dev|staging|prod> <docker compose args...>
# Example: ./scripts/compose.sh dev up -d --build
set -eu
ENV_NAME="${1:-}"
case "$ENV_NAME" in
  dev|staging|prod) shift ;;
  *) echo "Usage: $0 <dev|staging|prod> <docker compose args...>" >&2; exit 1 ;;
esac
[ -f ".env.$ENV_NAME" ] || { echo "Missing .env.$ENV_NAME (copy .env.example)" >&2; exit 1; }
exec docker compose -p "app-$ENV_NAME" --env-file ".env.$ENV_NAME" \
  -f compose.yaml -f "compose.$ENV_NAME.yaml" "$@"