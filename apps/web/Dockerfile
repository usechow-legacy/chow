# Fase base con node alpine
FROM node:22.13.1-alpine3.20 AS base
RUN apk add --no-cache libc6-compat
RUN corepack enable && corepack prepare pnpm@10.6.5 --activate

# Fase builder per il prune
FROM base AS builder
WORKDIR /app
RUN npm install -g turbo@2.4.4
COPY . .
RUN turbo prune web --docker

# Fase installer per le dipendenze
FROM base AS installer
WORKDIR /app

# Installa le dipendenze
COPY --from=builder /app/out/json/ .
COPY --from=builder /app/out/pnpm-lock.yaml ./pnpm-lock.yaml
RUN pnpm install --frozen-lockfile

# Copia i sorgenti e esegue la build
COPY --from=builder /app/out/full/ .
COPY turbo.json turbo.json
RUN pnpm turbo run build --filter=web...

# Fase finale di runtime
FROM base AS runner
WORKDIR /app

# Crea un utente non-root
RUN addgroup --system --gid 1001 nodejs
RUN adduser --system --uid 1001 nextjs
USER nextjs

# Copia solo i file necessari per il runtime
COPY --from=installer /app/apps/web/next.config.ts .
COPY --from=installer /app/apps/web/package.json .
COPY --from=installer /app/apps/web/.next/standalone ./
COPY --from=installer /app/apps/web/.next/static ./apps/web/.next/static
COPY --from=installer /app/apps/web/public ./apps/web/public

ENV NODE_ENV=production
ENV PORT=3000
EXPOSE 3000

CMD ["node", "apps/web/server.js"]

