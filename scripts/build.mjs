// Gera dist/ a partir dos .md em docs/.
// Os nomes de saída definem as URLs (cleanUrls no vercel.json):
// politicas.html -> /politicas. O app mobile e as lojas apontam para esses
// caminhos, então não renomear.
//
// Idiomas: docs/<nome>.md (português, o original) e <nome>.en.md / <nome>.es.md.
// Cada página leva os 3 textos e um script curto mostra um: ?lang=pt|en|es (o
// seletor no topo e os links do app) ou, sem ele, o idioma do navegador, com a
// regra do app (português → pt, espanhol → es, o resto → en). Sem JavaScript, fica
// o português.
import { cpSync, mkdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { marked } from "marked";
import { LINKS_PAGES, linksPage } from "./links.mjs";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const dist = join(root, "dist");

const LANGS = [
  { id: "pt", tag: "pt-BR", label: "Português", suffix: "" },
  { id: "en", tag: "en", label: "English", suffix: ".en" },
  { id: "es", tag: "es-ES", label: "Español", suffix: ".es" },
];

const PAGES = [
  {
    source: "politica-de-privacidade",
    out: "politicas.html",
    title: { pt: "Política de Privacidade", en: "Privacy Policy", es: "Política de privacidad" },
    description: "Como o Mova coleta, usa, compartilha e protege seus dados pessoais.",
  },
  {
    source: "termos-de-servico",
    out: "termos.html",
    title: { pt: "Termos de Serviço", en: "Terms of Service", es: "Términos del servicio" },
    description: "Termos de Serviço do Mova.",
  },
  {
    source: "exclusao-de-dados",
    out: "exclusao-de-dados.html",
    title: { pt: "Exclusão de Conta e Dados", en: "Account and Data Deletion", es: "Eliminación de cuenta y datos" },
    description: "Como excluir a sua conta e os seus dados no Mova.",
  },
];

const path = (page) => `/${page.out.replace(/\.html$/, "")}`;

// Escolhe o idioma e mostra só os blocos dele (data-lang-block); troca também o
// <html lang>, o <title> e o item marcado no seletor.
const LANG_SCRIPT = `<script>
(function () {
  function pick(code) {
    code = (code || "").toLowerCase();
    if (!code) return null;
    if (code.indexOf("pt") === 0) return "pt";
    if (code.indexOf("es") === 0) return "es";
    return "en";
  }
  var lang = pick(new URLSearchParams(location.search).get("lang")) ||
    pick((navigator.languages && navigator.languages[0]) || navigator.language) || "pt";
  var tags = { pt: "pt-BR", en: "en", es: "es-ES" };
  document.documentElement.lang = tags[lang];
  document.querySelectorAll("[data-lang-block]").forEach(function (el) {
    el.hidden = el.getAttribute("data-lang-block") !== lang;
  });
  document.querySelectorAll("[data-lang-link]").forEach(function (el) {
    if (el.getAttribute("data-lang-link") === lang) el.setAttribute("aria-current", "page");
    else el.removeAttribute("aria-current");
  });
  var title = document.querySelector('meta[name="title-' + lang + '"]');
  if (title) document.title = title.content;
})();
</script>`;

const escape = (s) =>
  s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

// Rodapé num idioma: os links mantêm o ?lang= pra pessoa continuar nele
const footerLinks = (lang) =>
  PAGES.map((p) => `<a href="${path(p)}?lang=${lang.id}">${p.title[lang.id]}</a>`).join("\n        ");

const footer = `
    <footer>
      ${LANGS.map(
        (l) => `<div data-lang-block="${l.id}"${l.id === "pt" ? "" : " hidden"}>
        ${footerLinks(l)}
      </div>`,
      ).join("\n      ")}
    </footer>`;

const langSwitch = (page) => `      <nav class="lang-switch" aria-label="Idioma / Language / Idioma">
        ${LANGS.map(
          (l) =>
            `<a href="${path(page)}?lang=${l.id}" hreflang="${l.tag}" lang="${l.tag}" data-lang-link="${l.id}"${l.id === "pt" ? ' aria-current="page"' : ""}>${l.label}</a>`,
        ).join("\n        ")}
      </nav>`;

function layout({ title, description, body, titles = null }) {
  return `<!doctype html>
<html lang="pt-BR">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <title>${escape(title)}</title>
    <meta name="description" content="${escape(description)}" />
    <meta name="theme-color" content="#060606" />
    <link rel="preconnect" href="https://fonts.googleapis.com" />
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
    <link
      rel="stylesheet"
      href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;600;700&display=swap"
    />
    <link rel="preload" href="/assets/fonts/Tanker-Regular.woff2" as="font" type="font/woff2" crossorigin />
    <link rel="stylesheet" href="/assets/style.css" />${
      titles ? "\n" + Object.entries(titles).map(([id, t]) => `    <meta name="title-${id}" content="${escape(t)}" />`).join("\n") : ""
    }
  </head>
  <body>
    <main>
${body}
    </main>${titles ? footer : ""}${titles ? "\n    " + LANG_SCRIPT : ""}
  </body>
</html>
`;
}

marked.use({ gfm: true });

// Tabelas largas (cookies, prestadores) rolam dentro do próprio bloco,
// sem empurrar a página para os lados no celular.
const wrapTables = (html) =>
  html.replace(/<table>/g, '<div class="table-wrap"><table>').replace(/<\/table>/g, "</table></div>");

rmSync(dist, { recursive: true, force: true });
mkdirSync(dist, { recursive: true });
cpSync(join(root, "assets"), join(dist, "assets"), { recursive: true });

for (const page of PAGES) {
  const articles = LANGS.map((l) => {
    const md = readFileSync(join(root, "docs", `${page.source}${l.suffix}.md`), "utf-8");
    return `      <article lang="${l.tag}" data-lang-block="${l.id}"${l.id === "pt" ? "" : " hidden"}>
${wrapTables(marked.parse(md))}
      </article>`;
  });
  const titles = Object.fromEntries(LANGS.map((l) => [l.id, `${page.title[l.id]} — Mova`]));
  writeFileSync(
    join(dist, page.out),
    layout({ title: titles.pt, description: page.description, titles, body: `${langSwitch(page)}\n${articles.join("\n")}` }),
  );
}

writeFileSync(
  join(dist, "index.html"),
  layout({
    title: "Mova",
    description: "Mova: Treino e Emagrecimento.",
    body: `<h1>Mova</h1>
<p>Documentos legais do aplicativo Mova: Treino e Emagrecimento.</p>
<ul>
${PAGES.map((p) => `  <li><a href="${path(p)}">${p.title.pt}</a></li>`).join("\n")}
</ul>`,
  }),
);

writeFileSync(
  join(dist, "404.html"),
  layout({
    title: "Página não encontrada — Mova",
    description: "Página não encontrada.",
    body: `<h1>Página não encontrada</h1>
<p>O endereço que você abriu não existe. Os documentos do Mova estão nos links abaixo.</p>
<ul>
${PAGES.map((p) => `  <li><a href="${path(p)}">${p.title.pt}</a></li>`).join("\n")}
</ul>`,
  }),
);

// Bio do Instagram: /links, /links/en e /links/es
mkdirSync(join(dist, "links"), { recursive: true });
for (const page of LINKS_PAGES) writeFileSync(join(dist, page.out), linksPage(page));

console.log(`dist/: ${PAGES.map((p) => p.out).join(", ")}, ${LINKS_PAGES.map((p) => p.out).join(", ")}, index.html, 404.html`);
