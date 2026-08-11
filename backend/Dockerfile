# syntax=docker/dockerfile:1.6

FROM node:20-slim AS deps
WORKDIR /app

# bcrypt é módulo nativo: se não houver binário pré-compilado para a plataforma,
# ele compila na instalação e precisa destas ferramentas.
RUN apt-get update -y \
 && apt-get install -y --no-install-recommends python3 make g++ ca-certificates \
 && rm -rf /var/lib/apt/lists/*

RUN corepack enable && corepack prepare pnpm@9.15.0 --activate

COPY package.json pnpm-lock.yaml ./

# node-linker=hoisted deixa node_modules como diretório real, copiável para o
# estágio final. O padrão do pnpm usa symlinks para um store que não vai junto.
# As devDependencies entram de propósito: o sequelize-cli roda as migrations no boot.
RUN pnpm config set node-linker hoisted \
 && pnpm install --frozen-lockfile

FROM node:20-slim AS runtime
WORKDIR /app
ENV NODE_ENV=production

COPY --from=deps /app/node_modules ./node_modules
COPY . .

# O volume persistente é montado aqui. O mkdir garante que a pasta exista antes
# do primeiro upload — ela não vem do git, está no .gitignore.
RUN mkdir -p uploads

EXPOSE 3001

# As migrations são idempotentes, então rodar a cada boot faz o deploy já subir
# com o schema em dia.
CMD ["sh", "-c", "npx sequelize-cli db:migrate && node src/server.js"]
