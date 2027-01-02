FROM node:22-alpine

LABEL org.opencontainers.image.title="Sumlator MCP Server"
LABEL org.opencontainers.image.source="https://github.com/sumlator/sumlator-mcp"
LABEL org.opencontainers.image.url="https://sumlator.com/developers"
LABEL org.opencontainers.image.description="Official zero-auth Sumlator MCP Server (28 tools + 7 resources + 6 prompts) — Multi-Source Website Rankings (19.5M+ domains / 9 sources), Raw Web Stack Search (8.9M+ sites), Tech Stack & Infrastructure, Backlinks, and Security/OSINT/CVE Intelligence."
LABEL org.opencontainers.image.licenses="MIT"
LABEL io.modelcontextprotocol.server.name="io.github.sumlator/sumlator-mcp"

WORKDIR /app
COPY --chown=node:node package.json ./
COPY --chown=node:node bin ./bin

USER node

HEALTHCHECK --interval=60s --timeout=5s --start-period=5s --retries=3 \
  CMD ["node", "--check", "/app/bin/sumlator-mcp.mjs"]

ENTRYPOINT ["node", "/app/bin/sumlator-mcp.mjs"]
