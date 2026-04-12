# Steg 1: Bygg-fasen (här installeras Node och koden byggs)
FROM node:20-alpine as build-stage
WORKDIR /app
COPY package*.json ./
RUN npm install
COPY . .
RUN npm run build

# Steg 2: Produktions-fasen (här körs den lilla Caddy-servern)
FROM caddy:2-alpine
COPY --from=build-stage /app/dist /srv
COPY Caddyfile /etc/caddy/Caddyfile
EXPOSE 80