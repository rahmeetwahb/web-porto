# Menggunakan image Nginx yang ringan berbasis Alpine Linux
FROM nginx:alpine

# Menyalin file index.html ke direktori default Nginx
COPY index.html /usr/share/nginx/html/index.html

# Mengekspos port 80
EXPOSE 80

# Menjalankan Nginx secara foreground
CMD ["nginx", "-g", "daemon off;"]