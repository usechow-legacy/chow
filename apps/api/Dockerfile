# FROM node:20.11.1-alpine3.18 as builder
#
# ENV NODE_ENV=production
# ENV YARN_VERSION=4.1.1
# RUN corepack enable && corepack prepare yarn@${YARN_VERSION}
#
# WORKDIR /app
#
# COPY . .
# COPY package.json yarn.lock .yarnrc.yml ./
# COPY .yarn ./.yarn
#
# RUN yarn install --immutable
# RUN yarn build
#
# FROM node:20.11.1-alpine3.18
# WORKDIR /app
#
# ENV NODE_ENV=production
#
# COPY --from=builder /app/dist ./dist
# COPY package.json yarn.lock .yarnrc.yml ./
# COPY .yarn ./.yarn
# RUN yarn
#
# EXPOSE 8080
# CMD ["node", "dist/src/main.js"]

# Build stage
FROM node:20-alpine AS builder

# Install pnpm
RUN corepack enable && corepack prepare pnpm@10.x --activate

WORKDIR /app

# Copy root configuration files
COPY package.json pnpm-lock.yaml turbo.json ./

# Copy source code and configs
COPY . .

# Install dependencies
RUN pnpm install --frozen-lockfile

# Build the API project using Turborepo
RUN pnpm turbo run build --filter=api

# Production stage
FROM node:20-alpine AS runner

WORKDIR /app

# Install pnpm
RUN corepack enable && corepack prepare pnpm@10.x --activate

# Copy necessary files from builder
COPY --from=builder /app/apps/api/package.json ./
COPY --from=builder /app/apps/api/dist ./dist

ENV NODE_ENV=production
ENV PORT=3000

EXPOSE 3000

CMD ["node", "dist/main"]