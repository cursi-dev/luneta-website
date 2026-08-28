# Política de Segurança

## Como reportar uma vulnerabilidade

Não divulgue vulnerabilidades suspeitas, credenciais, mensagens de suporte, informações pessoais ou dados relacionados a crianças em uma issue ou pull request público.

Use o recurso de reporte privado de vulnerabilidades do GitHub quando ele estiver habilitado neste repositório. Caso contrário, entre em contato de forma privada com o proprietário pela conta do GitHub associada ao repositório e informe:

- uma descrição objetiva do problema;
- a página, endpoint, branch ou commit afetado;
- passos de reprodução ou uma prova de conceito segura;
- o impacto de segurança esperado;
- qualquer mitigação sugerida.

Dê ao mantenedor tempo para investigar e corrigir o problema antes de compartilhar detalhes em outro local.

## Expectativas de segurança

- Nunca commite tokens, chaves de API, webhooks ou segredos de produção, incluindo `TURNSTILE_SECRET`, `RESEND_API_KEY` e `SLACK_WEBHOOK_URL`.
- Não coloque mensagens de suporte ou dados pessoais em logs, testes, fixtures, capturas de tela, analytics, issues ou pull requests.
- Preserve no endpoint `/api/contact` as restrições de origem, método, tipo e tamanho da requisição, validação dos campos, honeypot, Turnstile e escaping de HTML.
- Trate mudanças no formulário de contato, no Cloudflare Worker, no Turnstile, no Resend e nos Workers de notificação como sensíveis à segurança.
- Mantenha dependências diretas e configurações do Cloudflare atualizadas por meio de pull requests isolados e revisáveis.
- Não publique detalhes internos que facilitem abuso dos serviços ou contorno dos controles existentes.

## Versões suportadas

Correções de segurança são aplicadas à branch `main` atual. Nenhuma branch adicional de versão é mantida neste momento.
