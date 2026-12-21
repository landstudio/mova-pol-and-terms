// Página de links (bio do Instagram): movaclub.app/links. Logo, nome, texto curto e os botões
// de download. Texto em pt/en/es pelo mesmo script de idioma das outras páginas (?lang= ou o
// idioma do navegador); sem JavaScript, o português.
import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const icons = JSON.parse(readFileSync(join(dirname(fileURLToPath(import.meta.url)), "icons.json"), "utf-8"));

// Sem país (/es/, /br/) nem idioma (?l=, &hl=) nos links: cada loja abre na região e no idioma de quem toca.
export const APP_STORE_URL = "https://apps.apple.com/app/mova-treino-e-emagrecimento/id6775570877";
export const PLAY_STORE_URL = "https://play.google.com/store/apps/details?id=io.landstudio.mova";
export const INSTAGRAM_URL = "https://www.instagram.com/movaclub.app/";

const TEXT = {
  pt: {
    title: "Mova | Treino e Emagrecimento",
    bio: ["📱 Seu app de treinos personalizados", "💪 Nunca mais fique perdido na academia", "🔥 Treinos feitos para o seu corpo e rotina", "Baixe e crie seu treino ⬇️"],
    ios: "Mova para iPhone",
    android: "Mova para Android",
  },
  en: {
    title: "Mova | Workout & Weight Loss",
    bio: ["📱 Your personalized workout app", "💪 Never feel lost at the gym again", "🔥 Workouts built for your body and routine", "Download and create your workout ⬇️"],
    ios: "Mova for iPhone",
    android: "Mova for Android",
  },
  es: {
    title: "Mova | Entreno y Pérdida de Peso",
    bio: ["📱 Tu app de entrenos personalizados", "💪 No vuelvas a sentirte perdido en el gimnasio", "🔥 Entrenos hechos para tu cuerpo y tu rutina", "Descarga y crea tu entreno ⬇️"],
    ios: "Mova para iPhone",
    android: "Mova para Android",
  },
};

const LANG_TAGS = { pt: "pt-BR", en: "en", es: "es-ES" };

const appleIcon = `<svg viewBox="0 0 256 256" aria-hidden="true"><path fill="currentColor" d="${icons.apple}"/></svg>`;
// Triângulo do Play nas 4 cores (desenho simplificado)
const playIcon = `<svg viewBox="0 0 24 24" aria-hidden="true">
            <path fill="#2196F3" d="M4 2.5v19l8-9.5z"/>
            <path fill="#4CAF50" d="M4 2.5 12 12l3.4-4.1z"/>
            <path fill="#F44336" d="M4 21.5 12 12l3.4 4.1z"/>
            <path fill="#FFC107" d="M15.4 7.9 21 11a1.15 1.15 0 0 1 0 2l-5.6 3.1L12 12z"/>
          </svg>`;
const instagramIcon = `<svg viewBox="0 0 256 256" aria-hidden="true"><path fill="currentColor" d="${icons.instagram}"/></svg>`;
// Marca do Mova (o "m!" do ícone do app), em preto sobre o círculo verde
const movaMark = `<svg viewBox="0 0 30 14" aria-hidden="true">${icons.mova.map((d) => `<path fill="#060606" d="${d}"/>`).join("")}</svg>`;

const block = (id, inner) => `<div data-lang-block="${id}" lang="${LANG_TAGS[id]}"${id === "pt" ? "" : " hidden"}>${inner}</div>`;

export function linksPage(langScript) {
  const ids = Object.keys(TEXT);
  return `<!doctype html>
<html lang="pt-BR">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <title>${TEXT.pt.title}</title>
    <meta name="description" content="${TEXT.pt.bio.slice(0, 3).join(" ").replace(/"/g, "&quot;")}" />
    <meta name="theme-color" content="#000000" />
    <meta property="og:title" content="${TEXT.pt.title}" />
    <meta property="og:description" content="${TEXT.pt.bio[0]}" />
${ids.map((id) => `    <meta name="title-${id}" content="${TEXT[id].title}" />`).join("\n")}
    <link rel="preconnect" href="https://fonts.googleapis.com" />
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
    <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@500;700&display=swap" />
    <link rel="stylesheet" href="/assets/links.css" />
  </head>
  <body class="links">
    <main>
      <div class="logo">${movaMark}</div>
      ${ids.map((id) => block(id, `<h1>${TEXT[id].title}</h1>\n        <p class="bio">${TEXT[id].bio.map((l) => `<span>${l}</span>`).join(" ")}</p>`)).join("\n      ")}
      <a class="social" href="${INSTAGRAM_URL}" aria-label="Instagram" target="_blank" rel="noopener">${instagramIcon}</a>
      <nav class="stores">
        <a class="store" href="${APP_STORE_URL}" rel="noopener">
          <span class="badge badge-apple">${appleIcon}</span>
          ${ids.map((id) => block(id, TEXT[id].ios)).join("\n          ")}
        </a>
        <a class="store" href="${PLAY_STORE_URL}" rel="noopener">
          <span class="badge badge-play">${playIcon}</span>
          ${ids.map((id) => block(id, TEXT[id].android)).join("\n          ")}
        </a>
      </nav>
    </main>
    ${langScript}
  </body>
</html>
`;
}
