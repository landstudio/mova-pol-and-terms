// Gera dist/ a partir dos .md em docs/.
// Os nomes de saída definem as URLs (cleanUrls no vercel.json):
// politicas.html -> /politicas. O app mobile e as lojas apontam para esses
// caminhos, então não renomear.
import { cpSync, mkdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { marked } from "marked";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const dist = join(root, "dist");

const PAGES = [
  {
    source: "politica-de-privacidade.md",
    out: "politicas.html",
    title: "Política de Privacidade",
    description: "Como o Mova coleta, usa, compartilha e protege seus dados pessoais.",
  },
  {
    source: "termos-de-servico.md",
    out: "termos.html",
    title: "Termos de Serviço",
    description: "Termos de Serviço do Mova.",
  },
  {
    source: "exclusao-de-dados.md",
    out: "exclusao-de-dados.html",
    title: "Exclusão de Conta e Dados",
    description: "Como excluir a sua conta e os seus dados no Mova.",
  },
];

const escape = (s) =>
  s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

const footer = `
    <footer>
      ${PAGES.map((p) => `<a href="/${p.out.replace(/\.html$/, "")}">${p.title}</a>`).join("\n      ")}
    </footer>`;

function layout({ title, description, body }) {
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
    <link rel="stylesheet" href="/assets/style.css" />
  </head>
  <body>
    <main>
${body}
    </main>${footer}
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
  const md = readFileSync(join(root, "docs", page.source), "utf-8");
  const body = wrapTables(marked.parse(md));
  writeFileSync(join(dist, page.out), layout({ ...page, title: `${page.title} — Mova`, body }));
}

writeFileSync(
  join(dist, "index.html"),
  layout({
    title: "Mova",
    description: "Mova: Treino e Emagrecimento.",
    body: `<h1>Mova</h1>
<p>Documentos legais do aplicativo Mova: Treino e Emagrecimento.</p>
<ul>
${PAGES.map((p) => `  <li><a href="/${p.out.replace(/\.html$/, "")}">${p.title}</a></li>`).join("\n")}
</ul>`,
  }),
);

writeFileSync(
  join(dist, "404.html"),
  layout({
    title: "Página não encontrada — Mova",
    description: "Página não encontrada.",
    body: `<h1>Página não encontrada</h1>
<p>O endereço que você abriu não existe. Os documentos do Mova estão nos links abaixo.</p>`,
  }),
);

console.log(`dist/: ${PAGES.map((p) => p.out).join(", ")}, index.html, 404.html`);
