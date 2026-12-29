# Build do site
FROM node:22-alpine AS build
WORKDIR /app

COPY package.json package-lock.json ./
RUN npm ci --no-audit --no-fund

COPY . .
# O servidor tem 1 GB de RAM
ENV NODE_OPTIONS="--max-old-space-size=512"
RUN npm run build

# Só os arquivos prontos vão para a imagem final
FROM nginx:stable-alpine
COPY nginx.conf /etc/nginx/conf.d/default.conf
COPY --from=build /app/dist /usr/share/nginx/html
EXPOSE 80
