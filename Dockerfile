# Dev
FROM node:22-alpine AS dev
WORKDIR /frontend

COPY package*.json ./
RUN npm ci

COPY . .

EXPOSE 5173
CMD ["npm", "run", "dev", "--", "--host", "0.0.0.0"]

# Build
FROM node:22-alpine AS builder
WORKDIR /frontend

COPY package*.json ./
RUN npm ci

COPY . .
RUN npm run build