# Entrega 02/12/2026

## Implementação

- Textos de Sobre e dos três primeiros passos atualizados conforme os prints recebidos. Correção gramatical de “de forma coerentes” para “de forma coerente”. Seta dos movimentos azul; demais ajustes anteriores preservados.
- Clarity oficial zmqm7a8akh instalado uma vez, formulário com data-clarity-mask. Nenhum fluxo de cookies existente identificado; armazenamento de analytics e publicidade negado via consentv2. Consentimento de contato e newsletter permanecem separados.
- STUDY_DOWNLOAD_ENABLED=true habilita assinatura somente após confirmação explícita de Leads pelo Apps Script. false/ausente preserva cadastro sem download.
- MATERIALS_BUCKET=vivencia-materials; STUDY_OBJECT_PATH=estudo/juventude-brasileira-e-o-hibridismo-neotropical.pdf.
- URL assinada por 300 segundos com download direto do Supabase. Sem fallback para brandbook.
- Recibo HMAC de uma hora vinculado aos dados confirmados permite repetir assinatura sem chamar Sheets. UUID deduplicado no Apps Script protege perda da primeira resposta.
- Variáveis privadas configuradas como encrypted apenas em Production da Vercel. Nenhum segredo no build nem no PHP.

## Arquivos Locaweb

Substituir **ambos** os arquivos de `entrega/locaweb/hibridismoneotropical/` no diretório `public_html/hibridismoneotropical/`: `index.php` e `.htaccess` (arquivo oculto). Nenhum PDF precisa ser enviado à Locaweb. O PHP encaminha POST somente em `/hibridismoneotropical/api/leads`, incluindo novas tentativas com recibo, para `/api/leads` na Vercel.

O domínio oficial respondeu 405 / Allow GET, HEAD ao POST de validação, antes da publicação. Não há credenciais Locaweb disponíveis nesta sessão para substituir os arquivos.

## Apps Script e planilha

O GET de diagnóstico ainda reporta versão 1. Se o cadastro com material estudo for rejeitado, publicar o `apps-script/Code.gs` atual como nova versão da implantação Web App existente, executando como proprietário e aceitando chamadas sem login. Preservar SPREADSHEET_ID e LEADS_SECRET; não executar setupLeads numa aba preenchida.

O acesso independente à planilha pelo conector Google retornou 403 PERMISSION_DENIED. A unicidade real não pode ser afirmada sem acesso à aba Leads.

## Verificações

- 18 testes automatizados aprovados, incluindo assinatura após confirmação, falha de assinatura, retry sem nova linha, recibo adulterado e ausência de confirmação.
- Build e PHP lint aprovados.
- PDF privado: Range HTTP 206, application/pdf, assinatura %PDF, 42.401.170 bytes (40,44 MiB), Content-Disposition attachment com nome oficial.
- Prints pré-publicação: 1440-full.png e 390-full.png. Sem overflow horizontal, uma tag Clarity por página em ambas as larguras.

Os registros de produção são acrescentados após a publicação. Capturas não incluem dados pessoais, segredos nem URLs assinadas.
