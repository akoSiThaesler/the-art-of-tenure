# Placeholder image until the game exists. It follows the same runtime
# contract the real game image must follow (see deploy/README.md).
FROM nginxinc/nginx-unprivileged:1.29-alpine-slim

ARG APP_VERSION=dev
ARG SOURCE_REVISION=unknown

LABEL org.opencontainers.image.title="The Art of Tenure" \
      org.opencontainers.image.version="${APP_VERSION}" \
      org.opencontainers.image.revision="${SOURCE_REVISION}"

COPY --chown=101:101 index.html /usr/share/nginx/html/index.html
USER root
RUN printf '{"version":"%s","revision":"%s"}\n' "$APP_VERSION" "$SOURCE_REVISION" \
      > /usr/share/nginx/html/version.json \
 && chown 101:101 /usr/share/nginx/html/version.json
USER 101

EXPOSE 8080
