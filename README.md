# 🚀 Portfólio Pessoal — Flávio Paixão

> Portfolio desenvolvido em React + TypeScript com deploy na AWS S3 + CloudFront.

🔗 **[Ver ao Vivo](https://projeto-aws-681892816208-sa-east-1-an.s3.sa-east-1.amazonaws.com/index.html)**

---

## ✨ Features

- **React + TypeScript** — componentes tipados e organizados
- **Framer Motion** — animações de entrada ao scroll, filtro com AnimatePresence e cursor personalizado estilo mira
- **Terminal animado** — comandos reais digitados em tempo real (terraform init, aws s3 sync, docker build...)
- **Arquitetura AWS interativa** — diagramas de 3 patterns: Web App, Serverless e CI/CD
- **Filtro de projetos** — filtragem por tecnologia com animações suaves
- **Multilíngue** — PT / EN / ES com troca em tempo real sem reload
- **Cursor customizado** — mira laranja com efeito hover verde
- **Grid background** — padrão de grade sutil no fundo
- **Glows radiais** — efeitos de luz laranja e azul

---

## 🛠️ Stack

| Categoria | Tecnologia |
|---|---|
| Frontend | React 19, TypeScript |
| Animações | Framer Motion |
| Estilo | CSS-in-JS (inline styles) |
| Fontes | Syne, Space Mono (Google Fonts) |
| Ícones | Lucide React + SVGs inline |
| Build | Vite |
| Hospedagem | AWS S3 |
| CDN | AWS CloudFront |
| SSL | AWS ACM |
| CI/CD | GitHub Actions |

---

## 🎨 Design System

```
Cores:
  #0a0e17 — background
  #111827 — surface
  #1e2d45 — border
  #f97316 — laranja (accent)
  #38bdf8 — azul claro
  #22c55e — verde
  #e2e8f0 — texto
  #64748b — muted

Fontes:
  Syne      — títulos e headings
  Space Mono — labels, código e body
```

---

## 📁 Estrutura

```
src/
├── Portfolio.tsx   # Componente principal (single file)
├── App.tsx         # Entry point
└── main.tsx        # React DOM render
```

---

## 🚀 Como rodar localmente

```bash
# Clonar o repositório
git clone https://github.com/Flavio-Paixao/portfolio
cd portfolio

# Instalar dependências
npm install

# Rodar em desenvolvimento
npm run dev

# Build para produção
npm run build
```

---

## ☁️ Deploy na AWS

O projeto é buildado e enviado automaticamente para o S3 via GitHub Actions a cada push na branch `main`.

```bash
# Build manual
npm run build

# Upload para S3
aws s3 sync ./dist s3://seu-bucket --delete --region sa-east-1
```

**Infraestrutura:**
- **S3** — hospedagem dos arquivos estáticos
- **CloudFront** — CDN global com cache
- **ACM** — certificado SSL gratuito
- **GitHub Actions** — CI/CD automatizado

---

## 📦 Projetos no Portfólio

| Projeto | Stack | Status |
|---|---|---|
| Gerenciador de Estoque | Django · RDS · CloudWatch · Terraform | ✅ Live |
| IaC Terraform | Terraform · EC2 · VPC | ✅ GitHub |
| API Serverless | Lambda · API Gateway · DynamoDB | ✅ Live |
| API de Tarefas | Django · EC2 · Gunicorn · Swagger | ✅ Live |
| Portfólio Pessoal | React · TypeScript · S3 · CloudFront | ✅ Este projeto |
| AutoDeploy | Docker · ECS · GitHub Actions · Terraform | 🔜 Em breve |

---

## 👤 Autor

**Flávio da Paixão Nunes**
Backend Developer & AWS Cloud Engineer

[![LinkedIn](https://img.shields.io/badge/LinkedIn-flaviopx-blue?style=flat&logo=linkedin)](https://linkedin.com/in/flaviopx)
[![GitHub](https://img.shields.io/badge/GitHub-Flavio--Paixao-black?style=flat&logo=github)](https://github.com/Flavio-Paixao)
[![Email](https://img.shields.io/badge/Email-flaviopaixao1992%40gmail.com-orange?style=flat&logo=gmail)](mailto:flaviopaixao1992@gmail.com)
[![WhatsApp](https://img.shields.io/badge/WhatsApp-(13)%2097408--3045-green?style=flat&logo=whatsapp)](https://wa.me/5513974083045)

---

> Disponível para oportunidades remotas em Cloud Engineering, DevOps ou Backend Python.
