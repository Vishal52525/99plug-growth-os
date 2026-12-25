# 99plug Open-Source Growth, Visibility & Distribution Kit

Everything needed to make **99plug.com** (`com.99plug/finops-mcp`, live at `https://99plug.com/api/mcp`) discoverable across **Claude Code, Cursor, ChatGPT GPT Store, Antigravity Marketplace, and Google Featured Snippets**, while running your solo-founder automation stack 100% open-source.

## What Is Included

1. **1-Line Client Embed Widget** (`embed/99plug-widget.js`)
   - Drop into any client site footer:
     ```html
     <script src="https://99plug.com/embed/99plug-widget.js" data-industry="solar" data-theme="dark" async></script>
     ```
2. **Entity + Featured Snippet JSON-LD Schema** (`schema/jsonld-templates.json`)
   - Disambiguates `99plug.com` from `99Plugs.com` via `Organization` + `sameAs` + `SoftwareApplication` + `FAQPage`.
3. **Cross-Platform AI Store Manifests** (`mcp-publish/`)
   - `smithery.yaml` → Submit to **Smithery.ai**, **Glama.ai**, **PulseMCP**, and **Official MCP Registry** (`https://registry.modelcontextprotocol.io`).
   - `openai-gpt-openapi.yaml` → Import into **ChatGPT GPT Store** (Create GPT → Actions → Import OpenAPI) to publish the public *99plug SaaS Savings & Open-Source Advisor* GPT.
   - **Serverdex Claim:** Complete the free GitHub/backlink `#claim` at `https://serverdex.io/server/com-99plug-finops-mcp`.
   - **Antigravity Marketplace:** Push your local `99plug` plugin folder to a public GitHub repo (`github.com/99plug/antigravity-plugin`) and submit it to the Antigravity Marketplace catalog.
4. **100% Open-Source Solo Founder Automation Stack** (`docker-compose.oss-solo-stack.yml`)
   - Runs **n8n** (`:5678`), **Uptime Kuma** (`:3001`), and **Umami Analytics** (`:3002`) with one command:
     ```bash
     docker compose -f docker-compose.oss-solo-stack.yml up -d
     ```
