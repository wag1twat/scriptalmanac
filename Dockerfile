FROM node:24.21.0-bookworm-slim AS base
WORKDIR /app
RUN corepack enable
COPY package.json pnpm-lock.yaml pnpm-workspace.yaml .nvmrc ./
COPY patches ./patches
COPY apps/web/package.json ./apps/web/
COPY apps/api/package.json ./apps/api/
COPY packages/contracts/package.json ./packages/contracts/

FROM base AS build
ENV NX_DAEMON=false CI=true
RUN pnpm install --frozen-lockfile
COPY nx.json tsconfig.base.json ./
COPY apps ./apps
COPY packages ./packages
RUN pnpm build

FROM base AS dependencies
RUN pnpm install --prod --frozen-lockfile

FROM node:24.21.0-bookworm-slim
WORKDIR /app
ENV NODE_ENV=production API_HOST=0.0.0.0 API_PORT=4310 WEB_DIST=/app/apps/web/dist
COPY --from=dependencies /app/node_modules ./node_modules
COPY --from=dependencies /app/apps ./apps
COPY --from=dependencies /app/packages ./packages
COPY --from=build /app/apps/api/dist ./apps/api/dist
COPY --from=build /app/apps/web/dist ./apps/web/dist
USER node
EXPOSE 4310
CMD ["node", "apps/api/dist/main.js"]
