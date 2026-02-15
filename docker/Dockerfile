FROM mcr.microsoft.com/playwright:v1.58.2-jammy

WORKDIR /work

COPY package.json package-lock.json* ./
RUN npm install

COPY . .

ENV CI=true

CMD ["npx", "playwright", "test"]
