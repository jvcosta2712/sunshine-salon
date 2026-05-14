# Sunshine Salon — Especificações do Site

## Visão Geral

Landing page de página única para o **Sunshine Salon**, salão especializado em tranças africanas e microblading em Salt Lake City, Utah. Fundado por Blessing.

---

## Stack

| Camada | Tecnologia |
|---|---|
| Framework | React 19 |
| Build tool | Vite 7 |
| Estilos | Tailwind CSS v4 + tw-animate-css |
| Ícones | Lucide React |
| Linguagem | TypeScript |
| Package manager | Yarn |

---

## Estrutura de Arquivos

```
sunshine-salon/
├── index.html          # Entry point HTML com meta tags e Google Fonts
├── vite.config.ts      # Config do Vite (React + Tailwind + tsconfig paths)
├── tsconfig.json       # TypeScript config com alias @/
├── src/
│   ├── main.tsx        # Monta o React no #root
│   ├── App.tsx         # Toda a página (único componente)
│   ├── styles.css      # Design system (variáveis CSS + Tailwind)
│   └── assets/
│       ├── hero.jpg    # Foto principal (hero section)
│       └── about.jpg   # Foto da seção About
```

---

## Seções da Página

A navegação usa âncoras HTML — sem roteamento, o browser rola suavemente até a seção.

| Âncora | Seção | Conteúdo |
|---|---|---|
| `#top` | Hero | Headline, CTA "Book with Sunshine Salon", foto principal, rating 5★ |
| `#services` | Services | 5 cards de serviços com ícone, título e descrição |
| `#about` | About | Foto, texto sobre a Blessing, 3 stats (10+ anos, 5★, 100%) |
| `#testimonials` | Reviews | 3 depoimentos reais de clientes do Google |
| `#contact` | Contact | Links de contato, botão de agendamento, mapa embed do Google |

---

## Serviços

- **Microblading** — Sobrancelhas naturais e duradouras
- **Dreadlocks** — Starts, retwists e manutenção
- **Braids** — Box, knotless, feed-in e outros estilos protetores
- **Crochet** — Instalações leves e sem dor
- **Sew-In Weave** — Apliques planos e duradouros

---

## Links Externos

| Destino | URL |
|---|---|
| Agendamento | `https://calendly.com/sunshinesalon/book_with_me` |
| Instagram | `https://instagram.com/sunshinessalon_` |
| Linktree | `https://linktr.ee/gopehblessing` |
| Localização | Google Maps — "Sunshine Salon Microblading African Salon Utah" |

---

## Design System

### Tipografia

| Variável | Fonte | Uso |
|---|---|---|
| `--font-display` | Playfair Display (500/700/900) | Headings (h1–h4) |
| `--font-sans` | Inter (400/500/600/700) | Corpo de texto |

Fontes carregadas via Google Fonts no `index.html`.

### Cores (oklch)

| Token | Valor | Uso |
|---|---|---|
| `--background` | `oklch(0.13 0.015 20)` | Fundo escuro |
| `--foreground` | `oklch(0.96 0.015 50)` | Texto principal |
| `--magenta` | `oklch(0.58 0.24 350)` | Cor de destaque principal |
| `--magenta-glow` | `oklch(0.68 0.26 350)` | Hover do magenta |
| `--beige` | `oklch(0.78 0.06 50)` | Estrelas e stats |
| `--beige-soft` | `oklch(0.86 0.04 55)` | Logo "Salon", textos suaves |
| `--card` | `oklch(0.18 0.02 20)` | Fundo dos cards |
| `--border` | `oklch(0.28 0.02 20)` | Bordas |
| `--muted-foreground` | `oklch(0.7 0.03 40)` | Textos secundários |

### Border Radius

Base: `0.75rem`. Escala: `sm`, `md`, `lg`, `xl`, `2xl`, `3xl`, `4xl`.

### Gradientes e Sombras

| Variável | Valor |
|---|---|
| `--gradient-radial` | Radial do topo, magenta fade — usado no hero |
| `--gradient-magenta` | Linear 135° magenta → magenta escuro |
| `--shadow-glow` | Glow magenta 60px — usado nos CTAs |

---

## SEO / Meta Tags

Definidas no `index.html`:

- `<title>` — Sunshine Salon — Microblading & African Hair Braiding in Utah
- `description` — Focada em palavras-chave locais (Utah, Salt Lake City)
- `keywords` — microblading Utah, African hair salon, braids, dreadlocks, crochet, sew-in, Salt Lake City braider
- Open Graph (`og:title`, `og:description`, `og:type`)
- Twitter Card (`summary`)

---

## Responsividade

Breakpoints Tailwind padrão. Pontos de adaptação:

- **Nav**: links ocultos em mobile, substituídos por menu hambúrguer (`Menu` / `X`)
- **Hero**: coluna única em mobile, 2 colunas em `md+`
- **Services**: 1 coluna → 2 (`sm`) → 3 (`lg`)
- **About**: ordem invertida em mobile (imagem abaixo do texto)
- **Testimonials**: 1 coluna → 3 (`md`)
- **Contact**: 1 coluna → 2 (`lg`)
- **Footer**: coluna em mobile, linha em `md+`

---

## Comandos

```bash
yarn dev        # Servidor local (http://localhost:5173)
yarn build      # Build de produção em /dist
yarn preview    # Preview do build
yarn lint       # ESLint
yarn format     # Prettier
```
