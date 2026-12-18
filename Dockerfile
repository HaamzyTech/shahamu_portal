ARG NODE_IMAGE=node:26.15.0-alpine

# ------------- base image: shared settings -------------
FROM ${NODE_IMAGE} AS base
WORKDIR /app

ARG PNPM_VERSION=12.29.0
RUN npm install -g pnpm@${PNPM_VERSION}


# ------------- deps image: install all dependencies (cached by lockfile) -------------
FROM base AS deps
COPY package.json pnpm-lock.yaml pnpm-workspace.yaml ./
RUN --mount=type=cache,id=pnpm-store,target=/pnpm/store \
    pnpm install --frozen-lockfile --store-dir /pnpm/store

# ------------- prod-deps: only the packages the bundle loads at runtime -------------
# instrument.server.mjs is not bundled, so it needs Sentry installed.
# Keep SENTRY_VERSION in sync with pnpm-lock.yaml.
FROM base AS prod-deps
ARG SENTRY_VERSION=10.78.1
WORKDIR /deps
RUN npm init -y >/dev/null \
 && npm install --omit=dev --no-audit --no-fund @sentry/tanstackstart-react@${SENTRY_VERSION}

# ------------- dev: hot-reload dev server (source is bind-mounted) -------------
FROM deps AS dev
ENV NODE_ENV=development \
    HOST=0.0.0.0

RUN chown -R node:node /app
USER node
EXPOSE 3000
CMD ["pnpm", "run", "dev"]

# ------------- build: compile the production bundle -------------
FROM deps AS build
COPY . .
RUN pnpm run build

# ------------- migrate: one-shot job that applies Drizzle migrations -------------
FROM deps AS migrate
COPY drizzle.config.ts ./
COPY src/db ./src/db
COPY src/env ./src/env
COPY drizzle ./drizzle
USER node
CMD ["pnpm", "exec", "drizzle-kit", "migrate"]

FROM ${NODE_IMAGE} AS prod
WORKDIR /app
ENV NODE_ENV=production \
    HOST=0.0.0.0 \
    PORT=3000
COPY --from=prod-deps --chown=node:node /deps/node_modules ./node_modules
COPY --from=build --chown=node:node /app/.output ./.output
USER node
EXPOSE 3000
HEALTHCHECK --interval=15s --timeout=5s --start-period=20s --retries=3 \
  CMD wget -qO- http://127.0.0.1:3000/api/health || exit 1
CMD ["node", "--import", "./.output/server/instrument.server.mjs", ".output/server/index.mjs"]
