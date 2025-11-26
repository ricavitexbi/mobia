# 🚗 Mob.IA - Mobility Intelligence Assistant

Sistema de inteligência para concessionárias de veículos desenvolvido pela **Vitex AI**.

![Mob.IA](https://img.shields.io/badge/Mob.IA-v6.0-orange)
![React](https://img.shields.io/badge/React-18.2-blue)
![Tailwind](https://img.shields.io/badge/Tailwind-3.3-cyan)

## ✨ Funcionalidades

- 📊 **Dashboard** - Visão geral do negócio
- 👥 **Gestão de Clientes** - Cadastro com sugestões automáticas de veículos
- 🚗 **Gestão de Estoque** - CRUD completo de veículos
- 💰 **Precificação Inteligente** - À vista e financiado com simulações
- 🤖 **Chat IA** - Assistente virtual

## 🚀 Deploy no Vercel

### Opção 1: Deploy Direto (Mais Fácil)

1. Acesse [vercel.com](https://vercel.com) e faça login
2. Clique em **"Add New Project"**
3. Importe este repositório do GitHub
4. O Vercel detecta automaticamente as configurações
5. Clique em **"Deploy"**

### Opção 2: Via CLI

```bash
# Instalar Vercel CLI
npm i -g vercel

# Na pasta do projeto, execute:
vercel

# Para produção:
vercel --prod
```

### Opção 3: Upload Manual

1. Execute localmente:
```bash
npm install
npm run build
```

2. Arraste a pasta `dist` para [vercel.com/new](https://vercel.com/new)

## 🛠️ Desenvolvimento Local

```bash
# Instalar dependências
npm install

# Rodar em desenvolvimento
npm run dev

# Build para produção
npm run build

# Preview do build
npm run preview
```

## 📁 Estrutura do Projeto

```
mobia-vercel/
├── public/
│   └── favicon.svg
├── src/
│   ├── App.jsx          # Componente principal Mob.IA
│   ├── main.jsx         # Entrada do React
│   └── index.css        # Estilos globais + Tailwind
├── index.html
├── package.json
├── vite.config.js
├── tailwind.config.js
└── postcss.config.js
```

## 🔧 Tecnologias

- **React 18** - Framework UI
- **Vite** - Build tool
- **Tailwind CSS** - Estilização
- **Recharts** - Gráficos
- **Lucide React** - Ícones

## 📱 Screenshots

### Dashboard
- KPIs em tempo real
- Gráfico de vendas mensais
- Lista de clientes recentes

### Clientes
- Cadastro completo
- Sugestões automáticas de veículos
- Simulação de financiamento personalizada

### Estoque
- CRUD de veículos
- Filtros e busca
- Status por tempo no pátio

## 🔐 Variáveis de Ambiente (Opcional)

Se quiser conectar a um backend:

```env
VITE_API_URL=https://sua-api.com
VITE_API_KEY=sua-chave
```

## 📄 Licença

© 2025 Vitex AI - Todos os direitos reservados.

---

Desenvolvido com ❤️ por **Vitex AI**
