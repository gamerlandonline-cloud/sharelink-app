# 🚀 StreamShare Unity

Uma plataforma futurista para partilhar as suas transmissões ao vivo em múltiplas redes sociais simultaneamente.

## ✨ Funcionalidades

- **Multi-Plataforma**: Escolha entre YouTube, Twitch, Facebook, X (Twitter) e Instagram.
- **Interface Futurista**: Design "Neon-Glassmorphism" responsivo e moderno.
- **Validação de Link**: Detecção automática e validação de URLs de transmissão.
- **Sistema de Status**: Monitorização em tempo real do estado da transmissão.

## 🛠️ Tecnologias

- **React 19**
- **Vite**
- **Lucide React** (Ícones)
- **Vanilla CSS** (Design Customizado)

## 📦 Como rodar localmente

1. Instale as dependências:
   ```bash
   npm install
   ```

2. Inicie o servidor de desenvolvimento:
   ```bash
   npm run dev
   ```

## 🚀 Como colocar no Netlify

### Opção 1: Netlify CLI (Recomendado)

1. Instale o Netlify CLI globalmente:
   ```bash
   npm install netlify-cli -g
   ```

2. Faça o deploy:
   ```bash
   netlify deploy --prod --dir=dist
   ```

### Opção 2: Pelo Site do Netlify

1. Faça o build do projeto:
   ```bash
   npm run build
   ```

2. Arraste a pasta `dist` que foi criada para o dashboard do Netlify.

### Opção 3: Continuous Deployment (GitHub)

1. Suba o código para o GitHub.
2. No Netlify, selecione "Add new site" -> "Import an existing project".
3. Escolha o repositório.
4. As definições já estão configuradas no ficheiro `netlify.toml`:
   - **Build Command**: `npm run build`
   - **Publish directory**: `dist`

---

Desenvolvido com ❤️ por Antigravity.
