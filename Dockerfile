FROM node:20-alpine AS base

# --- Backend ---
FROM base AS backend-deps
WORKDIR /app/backend
COPY backend/package.json backend/package-lock.json ./
RUN npm ci

FROM base AS backend-build
WORKDIR /app/backend
COPY backend/ ./
COPY --from=backend-deps /app/backend/node_modules ./node_modules
RUN npx tsc

# --- Frontend ---
FROM base AS frontend-deps
WORKDIR /app/frontend
COPY checklist-de-continuidad-operacional/package.json checklist-de-continuidad-operacional/package-lock.json ./
RUN npm ci

FROM base AS frontend-build
WORKDIR /app/frontend
COPY checklist-de-continuidad-operacional/ ./
COPY --from=frontend-deps /app/frontend/node_modules ./node_modules
RUN npm run build

# --- Production ---
FROM node:20-alpine AS production
WORKDIR /app

COPY --from=backend-build /app/backend/dist ./backend/dist
COPY --from=backend-build /app/backend/package.json ./backend/
COPY --from=backend-build /app/backend/node_modules ./backend/node_modules
COPY --from=backend-build /app/backend/db.json ./backend/db.json

COPY --from=frontend-build /app/frontend/dist ./frontend/dist

RUN npm install -g serve

EXPOSE 3001

CMD ["sh", "-c", "cd backend && node dist/server.js & serve -s ../frontend/dist -l 5173 & wait"]
