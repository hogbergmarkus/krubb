# 1. Vi använder den officiella, pyttelilla Caddy-servern
FROM caddy:2-alpine

# 2. Vi kopierar in din färdigbyggda app till serverns mapp
COPY dist /srv

# 3. Vi kopierar in vår magiska konfigurationsfil
COPY Caddyfile /etc/caddy/Caddyfile

# 4. Vi exponerar webb-porten
EXPOSE 80