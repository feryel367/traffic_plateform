# Étape 1 : Builder
FROM node:20-alpine AS builder
WORKDIR /app

# Installer les dépendances
COPY package*.json ./
RUN npm install --legacy-peer-deps

# Copier le code
COPY . .

# Générer Prisma client
RUN npx prisma generate

# Compiler avec TypeScript (tsc au lieu de nest build)
RUN npm run build

# Étape 2 : Runner
FROM node:20-alpine
WORKDIR /app

# Copier uniquement ce qui est nécessaire
COPY --from=builder /app/dist ./dist
COPY --from=builder /app/node_modules ./node_modules
COPY --from=builder /app/prisma ./prisma
COPY package*.json ./

# Exposer le port 
EXPOSE 3002

# Lancer Prisma migration + service
CMD ["sh", "-c", "npx prisma migrate deploy && node dist/main.js"]
