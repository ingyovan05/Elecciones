FROM node:18-alpine
WORKDIR /app
COPY package.json package-lock.json* pnpm-lock.yaml* yarn.lock* ./
RUN npm ci || npm install
COPY angular.json ./
COPY tsconfig*.json ./
COPY src ./src
EXPOSE 4200
CMD ["npm", "start"]

