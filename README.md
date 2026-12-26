# mova-pol-and-terms

Documentos legais do Mova, servidos em `movaclub.app`:

| URL | Arquivo |
| --- | --- |
| `/politicas` | `docs/politica-de-privacidade.md` |
| `/termos` | `docs/termos-de-servico.md` |
| `/exclusao-de-dados` | `docs/exclusao-de-dados.md` |
| `/links` | `scripts/links.mjs` + `assets/links.css` (bio do Instagram: links das lojas, sempre em português) |
| `/links/en` e `/links/es` | os mesmos arquivos: a página de links em inglês e em espanhol |

O app mobile, a App Store e a Google Play apontam para essas URLs. **Não renomeie
os caminhos** (eles vêm do campo `out` em `scripts/build.mjs`).

## Idiomas

Cada documento existe em português (`<nome>.md`, o original), inglês (`<nome>.en.md`)
e espanhol (`<nome>.es.md`). As traduções dizem no topo que, em caso de diferença, vale
o português. Cada página leva os 3 textos e mostra um:

- `?lang=pt`, `?lang=en` ou `?lang=es` (o seletor no topo e os links do app);
- sem `?lang=`, o idioma do navegador, com a regra do app: português → pt,
  espanhol → es, o resto → en;
- sem JavaScript, o português.

## Atualizar um texto

Edite o `.md` em `docs/` **nos 3 idiomas** (incluindo a data de "Última atualização")
e faça o merge no `main`. A Vercel roda `npm run build` e publica o `dist/`.

## Rodar local

```
npm install
npm run build
npx serve dist
```
