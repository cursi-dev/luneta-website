# Contribuindo com o Luneta Website

Obrigado por ajudar a melhorar o website do Luneta. As mudanças devem ser pequenas, revisáveis e seguras para um projeto que publica informações para famílias e processa mensagens de suporte.

## Antes de começar

- Leia `AGENTS.md` para conhecer o fluxo obrigatório e as regras editoriais, de localização e segurança do repositório.
- Sincronize sua branch com a versão mais recente de `main`.
- Verifique pull requests existentes para evitar trabalho duplicado.
- Use Node.js 22, a mesma versão executada pelo GitHub Actions.
- Nunca inclua credenciais, mensagens de suporte, dados pessoais ou informações de crianças no código, em fixtures, capturas de tela, commits ou descrições de pull requests.

## Configuração local

Instale as dependências bloqueadas pelo `package-lock.json` e inicie o servidor de desenvolvimento:

```sh
npm ci
npm run dev
```

O Astro normalmente disponibiliza o website em `http://localhost:4321`.

## Branches e pull requests

Crie uma branch focada a partir de `main`:

- `agent/feature-<descricao>`
- `agent/fix-<descricao>`
- `agent/update-<descricao>`
- `agent/docs-<descricao>`

Cada pull request deve conter uma única mudança coerente e explicar:

- o que mudou e por quê;
- o impacto para visitantes ou contribuidores;
- as páginas, idiomas e sistemas afetados;
- os resultados de testes, build e validação manual.

Não trabalhe diretamente em `main`, não inclua alterações alheias ao objetivo e não faça merge antes da revisão.

## Padrões de implementação

- Preserve a arquitetura Astro com geração estática e os padrões existentes de componentes e layouts.
- Prefira HTML semântico, CSS responsivo e os tokens e componentes já existentes.
- Não adicione dependências sem uma necessidade clara.
- Mantenha apenas um `h1` por página, hierarquia correta de títulos, foco visível e navegação por teclado.
- Verifique modo claro, modo escuro, contraste, telas móveis e `prefers-reduced-motion`.
- Mantenha a lógica do formulário de contato em `src/worker.js` restrita e preserve as validações de origem, tamanho, campos, Turnstile e escaping.
- Adicione testes com o Node Test Runner quando alterar comportamento verificável do Worker ou dos scripts do cliente.

## Localização e conteúdo

Conteúdo público relevante deve permanecer completo em inglês, português do Brasil, português de Portugal, espanhol da Espanha, espanhol do México, francês, alemão e italiano.

- Não use fallback silencioso para inglês.
- Traduza conteúdo, metadados de SEO, navegação e textos de acessibilidade.
- Preserve `html lang`, canonical, `hreflang`, `x-default` e o sitemap.
- Adapte a redação às variantes regionais quando necessário.
- Não invente métricas, datas, versões, depoimentos ou compromissos de roadmap.
- Revise as páginas jurídicas quando uma mudança afetar coleta, fornecedores, retenção ou tratamento de dados.

## Checklist de validação

Antes de solicitar revisão:

- [ ] `npm test` foi concluído com sucesso.
- [ ] `npm run build` foi concluído com sucesso.
- [ ] As rotas e os idiomas afetados foram conferidos.
- [ ] Desktop, mobile, teclado, foco e ausência de overflow foram verificados quando há mudança visual.
- [ ] Canonical, `hreflang`, `x-default`, `html lang`, links internos e sitemap permanecem corretos.
- [ ] Nenhum segredo, dado pessoal, arquivo gerado em `dist/` ou artefato temporário foi incluído.
- [ ] `git diff --check` não encontrou problemas e o diff está limitado ao objetivo.

## Deploys e segredos

`npm run deploy` publica o website no Cloudflare e só pode ser executado com autorização explícita do proprietário. O mesmo vale para o Worker de notificações de build.

Nunca exponha `TURNSTILE_SECRET`, `RESEND_API_KEY`, `SLACK_WEBHOOK_URL` ou qualquer outro segredo em arquivos, logs, issues ou pull requests.
