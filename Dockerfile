FROM node:20-alpine

LABEL org.opencontainers.image.source="https://github.com/sumlator/sumlator-mcp"
LABEL org.opencontainers.image.url="https://sumlator.github.io/sumlator-mcp/"
LABEL org.opencontainers.image.description="Official Sumlator MCP Server (28 zero-auth web stack, ranking, backlinks, DNS & CVE tools)"
LABEL org.opencontainers.image.licenses="MIT"
LABEL io.modelcontextprotocol.server.name="io.github.sumlator/sumlator-mcp"

WORKDIR /app
COPY package.json ./
COPY bin ./bin

USER node

ENTRYPOINT ["node", "/app/bin/sumlator-mcp.mjs"]
