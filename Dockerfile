# Gunakan Nginx versi alpine yang sangat ringan (hanya sekitar 5-10MB)
FROM nginx:alpine

# Salin folder src ke folder default HTML milik Nginx
COPY ./src /usr/share/nginx/html

# Ekspos port 80
EXPOSE 80
