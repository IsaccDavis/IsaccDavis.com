FROM node:lts-alpine
LABEL authors="Isacc"

USER node
WORKDIR /app

EXPOSE 3000

CMD ["node", "--eval", "require('http').createServer((_, res) => res.end('ok\\n')).listen(3000, '0.0.0.0')"]
