# Nova Bank Platform Status Report

A dependency-free static status-report platform for Nova Bank. The page consolidates the Replit workspace work into a final online-ready platform that highlights operational status, service health, expanded card information, incident posture, reliability controls, and deployment readiness.

## Run locally

```bash
npm run dev
```

## Validate the release

```bash
npm run build
```

## Deploy on Replit

Use the production start command so Replit can provide the public host and `PORT` value:

```bash
npm start
```

The `start` script binds the static server to `0.0.0.0` and uses `${PORT:-5173}`, which makes it suitable for Replit deployment while still working locally.
