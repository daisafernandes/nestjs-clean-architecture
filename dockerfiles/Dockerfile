FROM node:18-alpine AS builder

ENV NODE_ENV=build

# Update and install JQ
RUN apk update && apk add jq

# App directory
WORKDIR /app

# App dependencies
COPY package*.json ./
RUN npm ci

# Generate metadata
RUN jq .version package.json -r > .package.version.txt
RUN jq .name package.json -r > .package.name.txt
RUN jq .description package.json -r > .package.description.txt

# Copy app source code
COPY . ./

RUN npx prisma generate
COPY prisma ./prisma/


RUN npm run build
RUN npm prune --omit=dev

# ---

FROM node:18-alpine

ENV AWS_NODEJS_CONNECTION_REUSE_ENABLED=1
ENV NODE_ENV=production

# Timezone
ENV TZ=America/Sao_Paulo

RUN apk add --no-cache tzdata
RUN ln -snf /usr/share/zoneinfo/$TZ /etc/localtime && echo $TZ > /etc/timezone

# App directory
WORKDIR /app

# Copy from builder
COPY --from=builder /app/.package.*.txt /app/
COPY --from=builder /app/dist /app/dist
COPY --from=builder /app/newrelic.js /app/dist/
COPY --from=builder /app/node_modules /app/node_modules

RUN addgroup -S app && adduser -S app -G app && \
    chown -R app.app /app/ && \
    chmod 756 /app

USER app

CMD PROJECT_VERSION=$(cat .package.version.txt) \
  PROJECT_NAME=$(cat .package.name.txt) \
  PROJECT_DESCRIPTION=$(cat .package.description.txt) \
  node dist/main
