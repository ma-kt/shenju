FROM node:22-slim
WORKDIR /app
ENV NODE_ENV=production
ENV PORT=7860
COPY package.json ./
COPY server.js mini.js dev.js ./
COPY assets ./assets
RUN mkdir -p data recordings
EXPOSE 7860
CMD ["node", "server.js"]