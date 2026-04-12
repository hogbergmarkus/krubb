# Steg 1: Bygg-fasen
FROM node:20-alpine as build-stage
WORKDIR /app

# Vi kopierar package-filer först för att utnyttja Dockers cache (snabbare byggen!)
COPY package*.json ./
RUN npm install

# Ta emot argumentet från docker-compose INNAN vi kör build
ARG VITE_API_URL
# Gör om det till en miljövariabel som Vite ser under "npm run build"
ENV VITE_API_URL=$VITE_API_URL
# ----------------------

# Kopiera resten av koden
COPY . .

# Nu bygger vi koden – nu "ser" Vite variabeln och bakar in den i dist-mappen
RUN npm run build

# Steg 2: Produktions-fasen (här körs en liten webbserver för att visa filerna)
FROM caddy:2-alpine
# Kopiera de byggda filerna från build-stage till Caddys standardmapp
COPY --from=build-stage /app/dist /srv
# Vi behöver oftast inte en egen Caddyfile inuti denna container 
# eftersom vår "Huvud-Caddy" i Compose sköter logiken.
EXPOSE 80