# démarrer sur un server nginx
FROM nginx:alpine

# supprime les dichiers html par défaut dans le server nginx qu'on vient de créer 
RUN rm -rf /usr/share/nginx/html/*

# copie mon projet dan sle dossier cible 
COPY . /usr/share/nginx/html

# nginx écoute sur le port 80
EXPOSE 80