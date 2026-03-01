# Build stage
FROM node:22-alpine AS builder

WORKDIR /app

COPY package.json package-lock.json* yarn.lock* ./
# Remove lockfile so Rollup optional native bindings install for this platform (arm64/amd64).
# For reproducible builds with lockfile, use: docker build --platform linux/amd64 ...
RUN rm -f package-lock.json yarn.lock && npm install

COPY . .

# API URL is baked in at build time (Vite)
ARG VITE_API_URL=http://localhost:3000
ENV VITE_API_URL=$VITE_API_URL

RUN npm run build

# Production stage
FROM nginx:alpine

COPY --from=builder /app/dist /usr/share/nginx/html
COPY nginx.conf /etc/nginx/conf.d/default.conf

EXPOSE 80

CMD ["nginx", "-g", "daemon off;"]
