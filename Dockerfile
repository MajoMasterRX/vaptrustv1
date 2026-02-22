FROM node:20

# Dossier de travail dans le container
WORKDIR /app

# Copier le projet dans le container
COPY . .

# Installer les dépendances et builder Next.js
RUN npm install
RUN npm run build

# Lancer le serveur Next.js
CMD ["npm", "start"]
