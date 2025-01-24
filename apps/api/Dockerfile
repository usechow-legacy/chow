FROM node:22.13.1-alpine3.21 AS base
WORKDIR /app
RUN corepack enable && corepack prepare pnpm@8.15.6 --activate && npm install -g turbo@2.3.4

FROM base AS builder
WORKDIR /app
RUN echo "PNPM version:" && pnpm -v
RUN echo "Turbo version:" && turbo --version
COPY . .
RUN turbo prune api --docker

FROM base AS installer
WORKDIR /app 
COPY --from=builder /app/out/json/ .
RUN pnpm install
COPY --from=builder /app/out/full/ .
RUN pnpm build
RUN echo "Contenuto della directory corrente:" && ls -a 

FROM base AS runner
WORKDIR /app
COPY --from=installer /app .
RUN echo "Contenuto della directory corrente:" && ls -a 

EXPOSE 8080
CMD ["node", "apps/api/dist/src/main.js"]
