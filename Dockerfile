# Stage 1: Build Frontend
FROM node:20 AS build-client
WORKDIR /app/frontend
COPY frontend/package*.json ./
RUN npm install
COPY frontend/ ./
RUN npm run build

# Stage 2: Build Backend
FROM node:20
WORKDIR /app
COPY backend/package*.json ./backend/
RUN cd backend && npm install
COPY backend/ ./backend/
COPY --from=build-client /app/frontend/dist ./frontend/dist

# Expose port (Cloud Run will inject PORT env)
EXPOSE 8080

# Start server
CMD ["node", "backend/server.js"]
