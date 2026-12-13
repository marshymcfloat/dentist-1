.PHONY: help check-node install dev build preview

NODE_MIN_MAJOR := 24

help: ## Show targets
	@echo "frontend-base (Vite + Vue)"
	@echo ""
	@echo "  make install   npm ci"
	@echo "  make dev       nvm use + Vite dev server + HMR (http://localhost:3000)"
	@echo "  make build     production bundle (minified JS/CSS) -> dist/"
	@echo "  make preview   serve dist/ locally"
	@echo ""
	@echo "Node $$(node -v 2>/dev/null || echo '?') — need $(NODE_MIN_MAJOR)+ (see .nvmrc). Try: nvm use"

check-node: ## Fail fast if Node is too old
	@node -e "const m=+process.version.slice(1).split('.')[0]; if(m<$(NODE_MIN_MAJOR)){console.error('ERROR: Node $(NODE_MIN_MAJOR)+ required (see .nvmrc). Current:', process.version); console.error('Run: nvm install && nvm use'); process.exit(1)}"

install: check-node ## Install dependencies
	npm ci

dev: ## Start Vite dev server with hot reload
	@bash -lc 'cd "$(CURDIR)" && source "$${NVM_DIR:-$$HOME/.nvm}/nvm.sh" && nvm use && exec npm run dev'

build: check-node ## Production build
	npm run build

preview: check-node ## Preview production build
	npm run preview
