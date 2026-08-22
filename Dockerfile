# Runs the MCP server locally via wrangler dev (workerd), no Cloudflare auth
# needed. Used by listing sites (e.g. Glama) to verify the server starts and
# answers MCP introspection on /mcp. Production runs on Cloudflare Workers.
FROM node:22-slim
WORKDIR /app
COPY package.json package-lock.json ./
RUN npm install --no-audit --no-fund
COPY . .
EXPOSE 8787
CMD ["npx", "wrangler", "dev", "--ip", "0.0.0.0", "--port", "8787"]
