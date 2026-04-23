# Academia do Emprego

Plataforma de cursos profissionais para conquistar seu espaço no mercado de trabalho.

## 🚀 Tecnologias

- **Next.js 14** - Framework React com App Router
- **TypeScript** - Tipagem estática
- **Tailwind CSS** - Estilização
- **Vercel Web Analytics** - Analytics integrado

## 📊 Vercel Web Analytics

Este projeto está configurado com Vercel Web Analytics para rastreamento de visitantes e métricas de desempenho.

A integração está implementada em `app/layout.tsx` usando o componente `<Analytics />` do pacote `@vercel/analytics/next`.

### Como funciona

- O componente Analytics é renderizado no layout raiz
- Rastreia automaticamente visualizações de página
- Métricas disponíveis no dashboard da Vercel após o deploy

## 🛠️ Desenvolvimento

```bash
# Instalar dependências
npm install

# Executar em desenvolvimento
npm run dev

# Build de produção
npm run build

# Iniciar servidor de produção
npm start

# Executar linter
npm run lint
```

## 📝 Deploy na Vercel

Este projeto está pronto para deploy na Vercel:

1. Conecte seu repositório no [Vercel Dashboard](https://vercel.com/new)
2. O deploy será feito automaticamente
3. Acesse o Analytics na aba "Analytics" do projeto

## 📚 Cursos Disponíveis

- **Emprego Administrativo do Zero** - R$ 97,00
- **Contabilidade na Prática** - R$ 97,00
- **Pacote Emprego Garantido** - R$ 147,00 (Combo completo)

Todos os cursos incluem certificado profissional.
