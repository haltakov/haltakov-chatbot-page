FROM node:26.15.1-alpine@sha256:5f34ae846dc28d3666d2929d94301a3cf79ca946c36f467525ee869dfb171e33 AS leyna
ARG TARGETARCH
RUN set -eu; case "$TARGETARCH" in \
      amd64) sha=25375cafb4cbeb757bc67af292fb5310decc3fae9deb964dbb083e6939c3dc59 ;; \
      arm64) sha=be83d47e7c65a28c5a7fcb0ee8a940d8aa6ab0dc005af6fdc603ae85b975edce ;; \
      *) exit 1 ;; \
    esac; \
    wget -qO /leyna "https://github.com/CreafexLab/leyna/releases/download/v0.2.2/leyna_v0.2.2_linux_${TARGETARCH}"; \
    echo "$sha  /leyna" | sha256sum -c -; chmod 755 /leyna

FROM node:26.15.1-bookworm-slim@sha256:f0998f07e1c8e9b5a537a36d4ca451c4a396716763543034a03d417f437af702 AS build
WORKDIR /app
ENV NEXT_TELEMETRY_DISABLED=1
COPY package.json pnpm-lock.yaml ./
RUN npm install --global corepack@0.36.0 && corepack enable && pnpm install --frozen-lockfile
COPY . .
RUN pnpm build

FROM gcr.io/distroless/nodejs26-debian13:nonroot@sha256:1999add58ac3e8267655ac284abb7a518edd4bc39c2d41fa77beb50844421661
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
