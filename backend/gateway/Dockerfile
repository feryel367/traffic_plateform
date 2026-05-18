# Étape 1 : Builder
FROM node:20-alpine AS builder
WORKDIR /app

# Installer les dépendances
COPY package*.json ./
RUN npm install --legacy-peer-deps

# Copier le code source
COPY . .

# Compiler avec TypeScript
RUN npm run build

# Étape 2 : Runner
FROM node:20-alpine
WORKDIR /app

# Copier uniquement ce qui est nécessaire
COPY --from=builder /app/dist ./dist
COPY --from=builder /app/node_modules ./node_modules
COPY package*.json ./

# Exposer le port du Gateway
EXPOSE 4000

# Lancer le Gateway
CMD ["node", "dist/main.js"]
