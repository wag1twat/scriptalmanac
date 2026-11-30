FROM node:24-bookworm-slim AS build
WORKDIR /app
COPY package*.json nx.json tsconfig.base.json ./
COPY apps/web/package.json ./apps/web/
COPY apps/api/package.json ./apps/api/
COPY packages/contracts/package.json ./packages/contracts/
RUN npm ci --no-audit --no-fund
COPY apps ./apps
COPY packages ./packages
ENV NX_DAEMON=false
RUN npm run build && npm prune --omit=dev --no-audit --no-fund

FROM node:24-bookworm-slim
WORKDIR /app
ENV NODE_ENV=production API_HOST=0.0.0.0 API_PORT=4310 WEB_DIST=/app/apps/web/dist
COPY --from=build /app/node_modules ./node_modules
COPY --from=build /app/apps/api ./apps/api
COPY --from=build /app/apps/web/package.json ./apps/web/
COPY --from=build /app/apps/web/dist ./apps/web/dist
USER node
EXPOSE 4310
CMD ["node","apps/api/dist/main.js"]
