// Página de links (bio do Instagram): movaclub.app/links. Logo, nome, texto curto e os botões
// de download. /links é sempre em português, pra qualquer idioma do navegador (decisão de
// 21/12/2026); inglês e espanhol têm endereço próprio: /links/en e /links/es.
import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const icons = JSON.parse(readFileSync(join(dirname(fileURLToPath(import.meta.url)), "icons.json"), "utf-8"));

// Sem país (/es/, /br/) nem idioma (?l=, &hl=) nos links: cada loja abre na região e no idioma de quem toca.
export const APP_STORE_URL = "https://apps.apple.com/app/mova-treino-e-emagrecimento/id6775570877";
export const APP_STORE_URL_EN = "https://apps.apple.com/app/mova-ai-workout-plan-coach/id6775570877";
export const PLAY_STORE_URL = "https://play.google.com/store/apps/details?id=io.landstudio.mova";

export const LINKS_PAGES = [
  {
    out: "links.html",
    tag: "pt-BR",
    title: "Mova | Treino e Emagrecimento",
    bio: ["📱 Seu app de treinos personalizados", "💪 Nunca mais fique perdido na academia", "🔥 Treinos feitos para o seu corpo e rotina", "⬇️ Baixe e crie seu treino ⬇️"],
    ios: "Mova para iPhone",
    android: "Mova para Android",
  },
  {
    out: "links/en.html",
    tag: "en",
    title: "Mova | Workout & Weight Loss",
    bio: ["📱 Your personalized workout app", "💪 Never feel lost at the gym again", "🔥 Workouts built for your body and routine", "⬇️ Download and create your workout ⬇️"],
    ios: "Mova for iPhone",
    appStoreUrl: APP_STORE_URL_EN,
    android: "Mova for Android",
  },
  {
    out: "links/es.html",
    tag: "es-ES",
    title: "Mova | Entreno y Pérdida de Peso",
    bio: ["📱 Tu app de entrenos personalizados", "💪 No vuelvas a sentirte perdido en el gimnasio", "🔥 Entrenos hechos para tu cuerpo y tu rutina", "⬇️ Descarga y crea tu entreno ⬇️"],
    ios: "Mova para iPhone",
    android: "Mova para Android",
  },
];

const escape = (s) => s.replace(/&/g, "&amp;").replace(/"/g, "&quot;");

// Ícones das lojas: assets/links/ (SVG Repo), o da Apple em branco pro fundo escuro
const appleIcon = `<img src="/assets/links/apple.svg" alt="" width="28" height="28" />`;
const playIcon = `<img src="/assets/links/google-play.svg" alt="" width="30" height="30" />`;
// Marca do Mova (o "m!" do ícone do app), em preto sobre o círculo verde
const movaMark = `<svg viewBox="0 0 30 14" aria-hidden="true">${icons.mova.map((d) => `<path fill="#060606" d="${d}"/>`).join("")}</svg>`;

export function linksPage(text) {
  return `<!doctype html>
<html lang="${text.tag}">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <title>${escape(text.title)}</title>
    <meta name="description" content="${escape(text.bio.slice(0, 3).join(" "))}" />
    <meta name="theme-color" content="#000000" />
    <meta property="og:title" content="${escape(text.title)}" />
    <meta property="og:description" content="${text.bio[0]}" />
    <link rel="preconnect" href="https://fonts.googleapis.com" />
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
    <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@500;700&display=swap" />
    <link rel="stylesheet" href="/assets/links.css" />
  </head>
  <body class="links">
    <main>
      <div class="logo">${movaMark}</div>
      <h1>${escape(text.title)}</h1>
      <p class="bio">${text.bio.map((l) => `<span>${l}</span>`).join(" ")}</p>
      <nav class="stores">
        <a class="store" href="${text.appStoreUrl ?? APP_STORE_URL}" rel="noopener">
          <span class="badge badge-apple">${appleIcon}</span>
          ${text.ios}
        </a>
        <a class="store" href="${PLAY_STORE_URL}" rel="noopener">
          <span class="badge badge-play">${playIcon}</span>
          ${text.android}
        </a>
      </nav>
    </main>
  </body>
</html>
`;
}
