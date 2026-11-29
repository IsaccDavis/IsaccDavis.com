FROM node:lts-alpine
LABEL authors="Isacc"

USER node
WORKDIR /app

COPY --chown=node:node app.js ./

EXPOSE 3000

CMD ["node", "app.js"]
