default:
  @just --list

# Start danish-app Vite dev server
dev:
  pnpm --dir danish-app dev

# Build danish-app
build:
  pnpm --dir danish-app build

# Run tests
test:
  @echo "Add test command for omnilingo"

# Lint danish-app and Python
lint:
  pnpm --dir danish-app lint
  uv run ruff check .

# Format Python code
fmt:
  uv run ruff format .

# Remove build and cache artifacts
clean:
  rm -rf .venv .ruff_cache danish-app/node_modules danish-app/dist
