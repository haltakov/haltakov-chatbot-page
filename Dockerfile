FROM node:22.23.4-alpine AS leyna
ARG TARGETARCH
RUN set -eu; case "$TARGETARCH" in \
      amd64) sha=25375cafb4cbeb757bc67af292fb5310decc3fae9deb964dbb083e6939c3dc59 ;; \
      arm64) sha=be83d47e7c65a28c5a7fcb0ee8a940d8aa6ab0dc005af6fdc603ae85b975edce ;; \
      *) exit 1 ;; \
    esac; \
    wget -qO /leyna "https://github.com/CreafexLab/leyna/releases/download/v0.2.2/leyna_v0.2.2_linux_${TARGETARCH}"; \
    echo "$sha  /leyna" | sha256sum -c -; chmod 755 /leyna

FROM node:22-bookworm-slim@sha256:bb1bfa8eeb0ecbb463fc52f1b689d147b73f53cc57ab6cf0d22eb27504e27070 AS build
WORKDIR /app
ENV NEXT_TELEMETRY_DISABLED=1
COPY package.json pnpm-lock.yaml ./
RUN corepack enable && pnpm install --frozen-lockfile
COPY . .
RUN pnpm build

FROM gcr.io/distroless/nodejs22-debian13:nonroot@sha256:985b7a195968208e02e7af9713e0941b395b71a0cc861f218991076a73a28533
WORKDIR /app
ENV NODE_ENV=production NEXT_TELEMETRY_DISABLED=1 HOSTNAME=0.0.0.0 PORT=3000
COPY --from=build /app/.next/standalone ./
COPY --from=build --chown=65532:65532 /app/.next/static ./.next/static
COPY --from=build /app/public ./public
COPY --from=build /app/content ./content
COPY lib/config/startup.cjs ./startup.cjs
EXPOSE 3000
HEALTHCHECK --interval=10s --timeout=5s --start-period=90s --retries=5 CMD ["/nodejs/bin/node", "-e", "fetch('http://127.0.0.1:3000/',{redirect:'manual'}).then(r=>process.exit(r.status>=200&&r.status<400?0:1),()=>process.exit(1))"]
COPY start-production.cjs ./start-production.cjs
COPY --from=leyna /leyna /usr/local/bin/leyna
USER 65532:21027
ENTRYPOINT ["/usr/local/bin/leyna", "exec-file", "/run/secrets/bundle.json", "--wait", "30s", "--required", "TELEGRAM_WEBHOOK_URL,TELEGRAM_WEBHOOK_SECRET,TELEGRAM_ADMIN_USER_ID,OPENAI_API_KEY,OPENAI_ORGANIZATION_ID,OPENAI_PROJECT_ID,OPENAI_VECTOR_STORE_ID,TELEGRAM_BOT_TOKEN,TELEGRAM_CHAT_ID", "--"]
CMD ["/nodejs/bin/node", "start-production.cjs"]
