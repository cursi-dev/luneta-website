# Luneta Website

Site institucional e central legal do [Luneta](https://helloluneta.app), construído com Astro e publicado como arquivos estáticos.

## Desenvolvimento

```bash
npm install
npm run dev
```

## Build de produção

```bash
npm ci
npm run build
```

O conteúdo pronto para hospedagem será criado em `dist/`. Publique **os arquivos dentro de `dist`**, e não a pasta em si, na raiz `public_html` da Hostinger.

## Rotas importantes

- `/` e rotas sem prefixo — versões em inglês (idioma padrão)
- `/pt/…` — versões em português do Brasil
- `/pt-pt/…` — versões em português de Portugal
- `/es/…` — versões em espanhol da Espanha
- `/es-mx/…` — versões em espanhol do México
- `/fr/…` — versões em francês
- `/de/…` — versões em alemão
- `/it/…` — versões em italiano
- `/en/…` — aliases mantidos para compatibilidade
- `privacy`, `privacy-choices`, `terms`, `support` e `age-suitability` existem em todos os idiomas suportados

## Antes de publicar

Revise os documentos jurídicos sempre que o aplicativo, fornecedores ou práticas de dados mudarem. Estes textos documentam o produto atual, mas não substituem revisão jurídica profissional.
