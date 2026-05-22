# Étape 1 : Builder
FROM node:20-slim AS builder
WORKDIR /app

# Installer OpenSSL pour Prisma
RUN apt-get update && apt-get install -y openssl && rm -rf /var/lib/apt/lists/*

# Installer les dépendances
COPY package*.json ./
RUN npm install --legacy-peer-deps

# Copier le code
COPY . .

# Générer Prisma client
RUN npx prisma generate

# Compiler avec TypeScript
RUN npm run build

# Étape 2 : Runner
FROM node:20-slim
WORKDIR /app

# Installer OpenSSL pour Prisma (aussi dans le runner)
RUN apt-get update && apt-get install -y openssl && rm -rf /var/lib/apt/lists/*

# Copier uniquement ce qui est nécessaire
COPY --from=builder /app/dist ./dist
COPY --from=builder /app/node_modules ./node_modules
COPY --from=builder /app/prisma ./prisma
COPY package*.json ./

EXPOSE 3005

CMD ["sh", "-c", "npx prisma migrate deploy && node dist/main.js"]