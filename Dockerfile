# Enterprise HRMS Multi-Stage Production Dockerfile
FROM node:20-alpine AS builder

WORKDIR /app

# Copy root workspace manifests
COPY package.json package-lock.json ./
COPY backend/package.json ./backend/
COPY frontend/package.json ./frontend/

# Install dependencies
RUN npm ci

# Copy full source trees
COPY backend ./backend
COPY frontend ./frontend
COPY docs ./docs
COPY README.md ./

# Build both applications
RUN npm run build --workspace=backend
RUN npm run build --workspace=frontend

# Production runner image
FROM node:20-alpine AS runner

WORKDIR /app
ENV NODE_ENV=production
ENV PORT=5000

# Copy root manifests
COPY package.json package-lock.json ./
COPY backend/package.json ./backend/

# Install production dependencies only
RUN npm ci --omit=dev --workspace=backend

# Copy compiled backend and frontend distributions
COPY --from=builder /app/backend/dist ./backend/dist
COPY --from=builder /app/frontend/dist ./backend/public
COPY docs ./docs
COPY README.md ./

EXPOSE 5000

CMD ["node", "backend/dist/server.js"]
