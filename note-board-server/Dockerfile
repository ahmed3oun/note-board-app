#  Builder stage
FROM node:24-slim AS builder
WORKDIR /app
COPY package*.json ./
# RUN npm cache clean --force
RUN npm install
COPY . .
RUN npm run build
RUN npm prune --production
# Runner stage
FROM node:24-slim AS runner
WORKDIR /app
RUN addgroup --system --gid 1001 nodejs
RUN adduser --system --uid 1001 nestjs
COPY --from=builder /app/dist ./dist
COPY --from=builder /app/node_modules ./node_modules
COPY --from=builder /app/package.json ./package.json
EXPOSE 4000
USER nestjs
CMD [ "npm", "run", "start:prod" ]