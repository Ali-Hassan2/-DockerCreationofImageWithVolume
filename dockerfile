FROM node:latest
RUN npm install -g nodemon
WORKDIR /app
COPY . .
RUN npm install
EXPOSE 4000
CMD ["npm","run","dev"]


# docker run --name my-container -p 4000:4000 --rm -v "/home/ali/Downloads/Documents/WEB DEVELOPMENT/Docker/2-DockerImageCreationWithVolume:/app" my-app