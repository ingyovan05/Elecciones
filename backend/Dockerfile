FROM node:18-alpine
WORKDIR /app
COPY package.json package-lock.json* pnpm-lock.yaml* yarn.lock* ./
RUN npm ci || npm install
COPY tsconfig.json ./
COPY src ./src
ENV NODE_ENV=production
ENV API_PORT=3000
ENV NODE_ENV=production
ENV API_PORT=3000
RUN npm run build
EXPOSE 3000
CMD ["npm", "run", "start:prod"]
