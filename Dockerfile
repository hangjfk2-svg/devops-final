FROM node:20-alpine

WORKDIR /app

# Слой с зависимостями: кэшируется, пока package.json не изменился
COPY package.json ./
RUN npm install --omit=dev --no-audit --no-fund

# Слой с исходным кодом: меняется чаще, поэтому ниже
COPY src/ ./src/

EXPOSE 3000

CMD ["node", "src/server.js"]
