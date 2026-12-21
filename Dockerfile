# Static site (React Router prerender) served by nginx and deployed by Coolify.
# The image is built on GitHub Actions (.github/workflows/deploy.yml).

# ---------- STAGE 1: Build ----------
FROM node:24-alpine AS build

WORKDIR /app

RUN corepack enable

# .npmrc defines the node_modules layout, so it must be here before the install.
COPY package.json pnpm-lock.yaml pnpm-workspace.yaml .npmrc ./
RUN pnpm install --frozen-lockfile

COPY . .
RUN pnpm run build


# ---------- STAGE 2: Runtime ----------
FROM nginx:stable-alpine

COPY --from=build /app/build/client /usr/share/nginx/html
COPY nginx/default.conf /etc/nginx/conf.d/default.conf

EXPOSE 80
HEALTHCHECK --interval=15s --timeout=5s --start-period=5s --retries=3 \
    CMD wget -q -O /dev/null http://127.0.0.1/ || exit 1
CMD ["nginx", "-g", "daemon off;"]
