FROM node:24-alpine AS build
WORKDIR /app
ARG PUBLIC_SITE_URL=http://localhost:8080
ENV PUBLIC_SITE_URL=${PUBLIC_SITE_URL}
COPY package.json release.config.json index.html admin.html offline.html 404.html manifest.webmanifest robots.txt sitemap.xml sw.js ./
COPY content/ ./content/
COPY assets/ ./assets/
COPY scripts/build.cjs scripts/build-portable.cjs ./scripts/
COPY scripts/lib/project.cjs scripts/lib/release-target.cjs scripts/lib/portable-target.cjs ./scripts/lib/
RUN node scripts/build-portable.cjs

FROM node:24-alpine AS runtime
ENV NODE_ENV=production PORT=8080
WORKDIR /app
COPY --from=build --chown=node:node /app/dist/ ./public/
COPY --chown=node:node scripts/container-server.cjs ./server.cjs
USER node
EXPOSE 8080
HEALTHCHECK --interval=30s --timeout=5s --start-period=5s --retries=3 CMD node -e "fetch('http://127.0.0.1:'+process.env.PORT+'/healthz').then(r=>process.exit(r.ok?0:1)).catch(()=>process.exit(1))"
CMD ["node", "server.cjs"]
