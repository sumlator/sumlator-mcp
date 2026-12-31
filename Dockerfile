FROM node:20-alpine

LABEL io.modelcontextprotocol.server.name="io.github.sumlator/sumlator-mcp"
LABEL org.opencontainers.image.source="https://github.com/sumlator/sumlator-mcp"
LABEL org.opencontainers.image.url="https://sumlator.com/developers"
LABEL org.opencontainers.image.description="Official zero-auth MCP server for Sumlator (20 read-only web stack, OSINT & CVE tools)"
LABEL org.opencontainers.image.licenses="MIT"

WORKDIR /app
COPY package.json ./
COPY bin ./bin

ENTRYPOINT ["node", "/app/bin/sumlator-mcp.mjs"]
