# Manutenção das páginas de privacidade

Revisão de conteúdo: 7 de setembro de 2026.

## URLs e localização

- Política PT-BR: https://helloluneta.app/pt/privacy
- Opções PT-BR: https://helloluneta.app/pt/privacy-choices
- Inglês canônico: https://helloluneta.app/privacy
- Alias inglês: https://helloluneta.app/en/privacy

O Cloudflare normaliza as URLs para a versão com barra final. Preserve esse comportamento, o seletor de idioma, query/fragmento, canonical, `hreflang`, `x-default` e sitemap.

As duas páginas cobrem inglês, português brasileiro e europeu, espanhol da Espanha e do México, francês, alemão e italiano. O alias `/en` usa o conteúdo inglês. `src/content/privacyUpdates.js` concentra as divulgações de compras, reflexão e escolhas em todas as variantes; `PrivacyUpdates.astro` as renderiza dentro do layout jurídico existente. Não existe fallback de tradução nesse componente. Os documentos existentes permanecem em `PrivacyPolicy.astro`, `LegalDocument.astro` e `AdditionalPage.astro`.

## Evidências e limites da revisão

Os textos foram confrontados com o código atual do app Luneta, consultado sem alterações:

| Área | Evidência observada | Consequência editorial |
|---|---|---|
| Assinaturas | Integração RevenueCat: identificação da conta autenticada, consulta atual/cache, restauração e saída da identidade | Declarar histórico/estado de compras, identificador da conta e acesso Premium; não chamar os dados de anônimos após associação |
| Pagamento | Compra pela App Store | Distinguir os dados de transação dos dados de cartão tratados pela Apple |
| Reflexão | Provedor Foundation Models no dispositivo e alternativa predefinida localizada | Não alegar envio para IA hospedada ou Private Cloud Compute; não garantir disponibilidade em todos os aparelhos |
| Minimização | Idioma/região, faixa etária e até sete observações dos últimos sete dias | Explicar emoção, intenção de apoio opcional e período relativo; excluir identificadores, notas, mídia e datas exatas da entrada |
| Retenção da reflexão | Entrada e resultado em memória, descarte ao fechar/reiniciar e ao cancelar geração | Não prometer histórico salvo; distinguir os registros emocionais originais |
| Analytics | Consentimento obrigatório; eventos básicos sem parâmetros e eventos de reflexão com categorias fixas | Não afirmar que todos os eventos são sem parâmetros; excluir conteúdo familiar e explicar uso, avaliação e faixa de latência |
| Disponibilidade | Firebase Remote Config separado da geração | Não afirmar que toda a funcionalidade dispensa rede; assinatura e configuração usam serviços externos |
| Exclusão | Saída da identidade RevenueCat não equivale a apagar o cliente no fornecedor | Não prometer exclusão automática dos registros de compra nem cancelamento da assinatura ao excluir a conta |

A revisão do código não confirma a configuração privada atual dos painéis RevenueCat, Firebase ou App Store Connect, nem a versão instalada por cada usuário. Por isso a política qualifica a disponibilidade da reflexão, não inventa prazos de retenção dos fornecedores e encaminha pedidos relativos a compras ao suporte.

A documentação oficial do [RevenueCat sobre App Privacy](https://www.revenuecat.com/docs/platform-resources/apple-platform-resources/apple-app-privacy) fundamenta a divulgação de histórico de compras para funcionalidade e análise de assinaturas e de identificação quando há vínculo com a conta. O consentimento opcional do Firebase Analytics é uma escolha separada desse processamento.

## Quando revisar novamente

Revise todas as traduções e as duas páginas quando mudar o vínculo de contas, atributos enviados ao RevenueCat, integrações externas, retenção, telemetria, dados de entrada ou provedor da reflexão. Não descreva a reflexão como processamento em nuvem sem uma implementação aprovada e verificável. Não prometa que excluir a conta cancela assinaturas ou apaga automaticamente os registros de compra dos fornecedores.

Se os painéis externos passarem a enviar dados adicionais ou integrar outros fornecedores, confronte novamente a política com a configuração real. As declarações de App Privacy no App Store Connect são mantidas separadamente; publicar o site não as altera.

## Validação e publicação

```bash
npm test
npm run build
node scripts/verify-privacy.mjs
node --check src/content/privacyUpdates.js
git diff --check
```

O verificador confere as 18 rotas de privacidade/opções, os textos localizados, links internos, idioma HTML, canonical, alternates e sitemap no build. Não há script de lint nem verificador de tipos Astro configurado no repositório.

Com autorização de publicação, use `npm run deploy`, que mantém Astro + Cloudflare Worker e assets. Não publique o Worker auxiliar de notificações como parte desta alteração. Após o deploy, execute `node scripts/verify-privacy.mjs --live` para comparar os artigos publicados com o build, validar os redirects e confirmar HTTP 200 em todas as variantes.

Use a release mais recente do GitHub como referência de versionamento. Uma correção documental sem nova funcionalidade recebe incremento patch; o campo histórico `package.json` não é a fonte da versão das releases do site.
