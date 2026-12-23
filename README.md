# Luneta Website

O Luneta ajuda crianças a dar nome às emoções e conversar em família. Este repositório mantém o website institucional, editorial, de suporte e de transparência do [Luneta](https://helloluneta.app). O projeto usa Astro para gerar páginas estáticas e um Cloudflare Worker para servir os assets e processar o formulário de contato.

O app é da [cursi.](https://cursi.dev/), estúdio independente fundado por [Patrick Fonseca](https://github.com/patrickfcf), proprietário e desenvolvedor do app.

[Site](https://helloluneta.app/pt/) · [Marca](https://helloluneta.app/pt/brand) · [Suporte](https://helloluneta.app/pt/support) · [Privacidade](https://helloluneta.app/pt/privacy) · [Termos](https://helloluneta.app/pt/terms) · [Licença](LICENSE)

[![Website status](https://img.shields.io/website?url=https%3A%2F%2Fhelloluneta.app&style=flat-square&logo=cloudflare&logoColor=white&label=website)](https://helloluneta.app)
[![License: Proprietary](https://img.shields.io/badge/license-proprietary-lightgrey?style=flat-square)](LICENSE)

## O que existe no website

- Página institucional do Luneta.
- Central de suporte com formulário protegido por Cloudflare Turnstile.
- Política de Privacidade, opções de privacidade e Termos de Uso.
- Declaração de Acessibilidade e orientação de adequação etária.
- Área editorial “Como construímos o Luneta”.
- Estudo de caso técnico sobre SwiftUI, Firebase, privacidade e arquitetura por papéis.
- Roadmap público e changelog sem datas ou compromissos fictícios.
- SEO localizado com canonical, `hreflang`, `x-default`, sitemap e idioma correto no HTML.

## Stack e arquitetura

- O inventário consolidado das tecnologias do produto está disponível no [StackShare da Luneta](https://stackshare.io/companies/luneta).
- [Astro](https://astro.build/) gera o website estático.
- `@astrojs/sitemap` gera `sitemap-index.xml` e os sitemaps associados.
- Cloudflare Workers serve o conteúdo de `dist/` e atende `/api/contact`.
- Cloudflare Turnstile valida o formulário de contato.
- Resend entrega as mensagens para o endereço de suporte.
- Node Test Runner executa os testes automatizados.
- GitHub Actions executa testes e build em pull requests e alterações em `main`.

Estrutura principal:

```text
src/
├── components/       Componentes de páginas e conteúdo
├── content/          Conteúdo editorial localizado
├── layouts/          Layout global, navegação, SEO e rodapé
├── pages/            Rotas estáticas e localizadas
└── worker.js         API de contato e entrega dos assets
public/               Fontes, imagens, robots.txt e arquivos públicos
test/                 Testes do Worker e das notificações de build
workers/              Workers auxiliares, incluindo notificações de build
```

## Idiomas e rotas

[home.js](src/content/home.js) reúne a assinatura, a palavra em destaque e a descrição da página inicial por idioma. A abertura e o rodapé usam a mesma assinatura. A descrição também serve para busca e compartilhamento. Após o build, [verify-home.mjs](scripts/verify-home.mjs) verifica os textos e os links nas nove rotas, incluindo o alias inglês.

O inglês sem prefixo é a versão padrão e canônica. `/en` permanece como alias compatível.

| Idioma | Prefixo | Tag HTML / hreflang |
|---|---|---|
| Inglês padrão | sem prefixo | `en` |
| Inglês, alias | `/en` | `en` |
| Português do Brasil | `/pt` | `pt-BR` |
| Português de Portugal | `/pt-pt` | `pt-PT` |
| Espanhol da Espanha | `/es` | `es-ES` |
| Espanhol do México | `/es-mx` | `es-MX` |
| Francês | `/fr` | `fr` |
| Alemão | `/de` | `de` |
| Italiano | `/it` | `it` |

As páginas públicas abaixo existem em todas as variantes:

- `/`
- `/privacy`
- `/privacy-choices`
- `/terms`
- `/support`
- `/age-suitability`
- `/accessibility`
- `/how-we-build`
- `/technical-case-study`
- `/roadmap`

Por exemplo, o roadmap em português do Brasil fica em `/pt/roadmap`, enquanto a versão inglesa canônica fica em `/roadmap`.

O seletor de idioma preserva a página atual. A versão `/en/...` usa canonical para a rota inglesa equivalente sem prefixo. Todas as páginas localizadas devem fornecer conteúdo completo; não deve haver fallback silencioso para inglês.

Nas rotas inglesas sem prefixo, o website consulta `navigator.languages` no navegador e abre a mesma página na variante regional compatível. Uma escolha feita no seletor é salva em `localStorage` com a chave `luneta-language` e tem prioridade nas visitas seguintes. Dispositivos sem um idioma suportado permanecem no inglês padrão. O 404 e o alias `/en` não fazem redirecionamento automático.

## Desenvolvimento local

Requer Node.js 22, a mesma versão usada no CI.

```bash
npm ci
npm run dev
```

O servidor de desenvolvimento do Astro usa normalmente `http://localhost:4321`.

Comandos disponíveis:

```bash
npm run dev       # servidor Astro com recarregamento
npm test          # testes automatizados
npm run build     # build estático de produção em dist/
npm run preview   # visualização local do build
npm run cf-typegen
```

## Validação antes de publicar alterações

Execute sempre:

```bash
npm test
npm run build
```

Para mudanças de conteúdo, navegação ou layout, confira também:

1. Todas as rotas afetadas em cada idioma.
2. Desktop e mobile, inclusive ausência de overflow horizontal.
3. Menu principal, menu mobile, rodapé e seletor de idioma.
4. Detecção do idioma do dispositivo, preferência salva e fallback em inglês.
5. Navegação por teclado, foco visível e hierarquia de headings.
6. Contraste, modo escuro e `prefers-reduced-motion`.
7. Canonical, `hreflang`, `x-default` e `<html lang>`.
8. Links internos e conteúdo do sitemap gerado.
9. Ausência de conteúdo, datas, métricas ou alegações não confirmadas.

O build é gerado em `dist/`, que não deve ser commitado.

## Contatos públicos

- [Suporte](https://helloluneta.app/pt/support) e [exclusão da conta](https://helloluneta.app/pt/delete-account) usam [support@helloluneta.app](mailto:support@helloluneta.app).
- [Contato geral](https://helloluneta.app/pt/contact), imprensa, marca e parcerias usam [team@helloluneta.app](mailto:team@helloluneta.app).

Edite [contacts.js](src/content/contacts.js) para mudar os canais do site e do Worker. Mantenha [help.js](src/content/help.js) alinhado aos rótulos do app em cada idioma. Para atualizar os arquivos de marca, siga as instruções de empacotamento em `lunetaapp/docs/BRAND.md` e confira a igualdade de todos os arquivos em `public/brand/kit/`, inclusive o ZIP. Nunca inclua contas pessoais nesse material.

Rode `npm test`, `npm run build`, `node scripts/verify-contacts.mjs` e `node scripts/verify-privacy.mjs` antes de publicar. O teste de envio usa dados fictícios e simula as chamadas externas.

## Formulário de contato

`src/worker.js` atende `POST /api/contact`. O fluxo:

1. restringe origem, método, tipo e tamanho da requisição;
2. valida os campos e o honeypot;
3. verifica o token do Turnstile;
4. envia a mensagem pelo Resend;
5. escapa conteúdo inserido antes de montar o HTML do e-mail.

O formulário encaminha um pedido de ajuda à equipe. O remetente configurado é `Luneta Support <support@helloluneta.app>` e o destinatário é o suporte. O campo `Reply-To` mantém o endereço validado de quem escreveu, para que a equipe possa responder. Confirme o domínio autorizado na conta do Resend usada pelo Worker antes de trocar o remetente.

Os segredos `TURNSTILE_SECRET` e `RESEND_API_KEY` pertencem ao ambiente do Cloudflare e nunca devem aparecer no repositório, logs, issues ou pull requests.

## Build, publicação e notificações

O GitHub Actions executa `npm ci`, `npm test`, `npm run build` e `node scripts/verify-contacts.mjs` em pull requests e pushes para `main`.

O comando abaixo realiza um deploy externo real e só deve ser executado com autorização explícita do proprietário:

```bash
npm run deploy
```

O Worker `luneta-website-build-notifications` consome eventos terminais do Cloudflare Workers Builds e envia resultados para um webhook privado do Slack. Consulte [`workers/build-notifications/README.md`](workers/build-notifications/README.md) para a infraestrutura e os comandos específicos.

Não execute deploy do website ou dos Workers auxiliares como parte de validação rotineira.

## Conteúdo, privacidade e segurança

- Preserve o tom acolhedor, direto e não corporativo do Luneta.
- Não invente métricas, depoimentos, versões, datas de entrega ou compromissos de roadmap.
- Não publique tickets internos, branches, vulnerabilidades ou detalhes que facilitem abuso.
- Não alegue criptografia ponta a ponta, certificações jurídicas ou garantias absolutas sem evidência.
- Revise os documentos jurídicos quando produto, fornecedores ou práticas de dados mudarem.
- Os textos do website documentam o produto, mas não substituem revisão jurídica profissional.

## Privacidade, assinaturas e reflexão

O [guia de suporte sobre o Luneta Pro](docs/premium-support.md) orienta a revisão de dúvidas dos responsáveis, recuperação de compras e disponibilidade por versão.

A [Política de Privacidade PT-BR](https://helloluneta.app/pt/privacy) e as [Opções de Privacidade](https://helloluneta.app/pt/privacy-choices) documentam RevenueCat, histórico e estado de compras, vínculo com a conta e processamento local e temporário da Reflexão Guiada em Família. As divulgações estão disponíveis em todos os idiomas e variantes do site.

A reflexão utiliza Foundation Models no dispositivo quando disponível, com conteúdo predefinido localizado como alternativa. Seus dados de entrada e resultados não são enviados a um provedor de IA na nuvem. Analytics opcional pode registrar categorias fixas de uso sem conteúdo familiar; verificações de assinatura e Firebase Remote Config são operações de rede separadas. Excluir a conta não cancela a assinatura Apple nem apaga automaticamente registros de compras dos fornecedores.

Consulte [docs/privacy.md](docs/privacy.md) para evidências, limites da revisão e manutenção das traduções. Após o build, execute `node scripts/verify-privacy.mjs`; após publicar, execute `node scripts/verify-privacy.mjs --live` para conferir todas as páginas publicadas.

## Contribuição

Leia [`CONTRIBUTING.md`](CONTRIBUTING.md) e [`AGENTS.md`](AGENTS.md) antes de alterar o repositório. Mantenha as mudanças focadas, preserve alterações existentes e nunca trabalhe diretamente em `main`.

## Segurança

Não divulgue vulnerabilidades, credenciais ou mensagens de suporte em issues ou pull requests públicos. Consulte [`SECURITY.md`](SECURITY.md) para o processo de reporte responsável e as expectativas de segurança do projeto.

## Licença

Este é um software proprietário. Copyright © 2026 Patrick Fonseca. Todos os direitos são reservados; o acesso ao repositório não concede permissão para usar, copiar, modificar ou distribuir o software. Consulte [`LICENSE`](LICENSE).

## Arquivos da marca

A fonte é o diretório `docs/kit` do projeto principal do Luneta. Copie a pasta completa para `public/brand/kit` e compare os hashes SHA-256 com a fonte. Confira as versões localizadas ao substituir o kit. As duas assinaturas em `public/studio` são cópias exatas dos SVGs `cursi-wordmark-light` e `cursi-wordmark-dark` de `public/brand` do estúdio (v1.6.0). Atualize o par em conjunto.
