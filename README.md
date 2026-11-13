# mova-pol-and-terms

Documentos legais do Mova, servidos em `movaclub.app`:

| URL | Arquivo |
| --- | --- |
| `/politicas` | `docs/politica-de-privacidade.md` |
| `/termos` | `docs/termos-de-servico.md` |
| `/exclusao-de-dados` | `docs/exclusao-de-dados.md` |

O app mobile, a App Store e a Google Play apontam para essas URLs. **Não renomeie
os caminhos** (eles vêm do campo `out` em `scripts/build.mjs`).

## Atualizar um texto

Edite o `.md` em `docs/` (incluindo a data de "Última atualização") e faça o merge
no `main`. A Vercel roda `npm run build` e publica o `dist/`.

## Rodar local

```
npm install
npm run build
npx serve dist
```
