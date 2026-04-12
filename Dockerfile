# Steg 1: Bygg-fasen
FROM node:20-alpine as build-stage
WORKDIR /app
COPY package*.json ./
RUN npm install

# Här ser vi till att miljövariabeln hänger med in i bygget
ARG VITE_API_URL
ENV VITE_API_URL=$VITE_API_URL

COPY . .
RUN npm run build

# Steg 2: Produktions-fasen - NU MED NGINX
FROM nginx:alpine

# Nginx vill ha filerna i denna specifika mapp
COPY --from=build-stage /app/dist /usr/share/nginx/html

# Vi lägger till en liten specialare för att hantera React-router (F5-fixen)
RUN echo 'server { \
    listen 80; \
    location / { \
        root /usr/share/nginx/html; \
        index index.html index.htm; \
        try_files $uri $uri/ /index.html; \
    } \
}' > /etc/nginx/conf.d/default.conf

EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]