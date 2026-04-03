# doge-predict-frontend-public

## Project Overview

Public-facing frontend for the Doge Predict project. Read-only Hugo site — no auth required. Displays crypto analytics, strategy performance, and market insights.

## Repository Structure

Four-repo project under `FG-PolyLabs/`:

| Repo | Role |
|------|------|
| `doge-predict-frontend-admin` | Admin frontend — authenticated CRUD UI |
| `doge-predict-backend` | REST API + scheduled jobs |
| `doge-predict-frontend-public` | Public frontend — read-only (this repo) |
| `doge-predict-data` | Static JSON data files |

## Architecture

- **Framework:** Hugo static site generator
- **Theme:** `themes/public/` — Bootstrap 5
- **Data:** Reads from the data GitHub repo (primary) or GCS bucket (fallback)
- **No auth** — purely read-only, never calls the write API
- **Deployment:** GitHub Pages via Actions

## Data Sources

- GitHub raw: `https://raw.githubusercontent.com/FG-PolyLabs/doge-predict-data/main/<file>`
- GCS fallback: `https://storage.googleapis.com/fg-polylabs-doge-predict-data/<file>`

## Running the Dev Server

```bash
set -a && source .env && set +a && hugo server
```
