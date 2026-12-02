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

## Resultado em produção

- Commit de implementação bbc37707c09434ea3f15f2a8d9074c1fc8624b2a, Vercel dpl_4ZumGdHFeJAJ1Q6k5qSVVjzvshQY: READY, production, alias vivencialabs.vercel.app confirmado.
- Capturas 1440-full.png e 390-full.png renovadas no domínio oficial após publicação; sem overflow horizontal. Também foram capturadas e inspecionadas localmente antes do push.
- Clarity no domínio oficial: **1 tag, 1 requisição, carregamento confirmado**. Formulário com data-clarity-mask=true.
- Cadastro fictício TESTE no domínio oficial: **HTTP 405**. O proxy instalado ainda não permite POST.
- Mesmo TESTE/UUID na API Vercel: **HTTP 502 APPS_SCRIPT_NOT_CONFIRMED**, leadSaved=false. Nenhuma URL assinada entregue ao cadastro sem confirmação. Implantação Web App ainda informa versão 1 e precisa ser atualizada para o Code.gs atual.
- UUID de diagnóstico: b83309e7-0d87-48c9-9741-4160c303aa10. Reutilizar este UUID e os mesmos campos em eventual reteste; não gerar cadastros adicionais para o mesmo teste.
- **Não foi possível confirmar uma linha real em Leads**: Apps Script não confirmou gravação e o conector da planilha retornou 403. Não se afirma zero linhas nem uma linha, pois falta acesso independente.
- Teste isolado do armazenamento no Chrome: download completo oficial, **42.401.170 bytes**, nome juventude-brasileira-e-o-hibridismo-neotropical.pdf, sem erro. Este teste usa assinatura no servidor e não representa sucesso do cadastro.
- Navegador com serviços simulados, 1440 e 390: assinatura falha após cadastro confirmado, retry mantém UUID/recibo, newsletter false, download automático e alternativa Baixar PDF aprovados.
- Detalhes sem segredos: production-tests.json e browser-tests.json.

## Pendências externas

1. Upload de index.php e .htaccess em public_html/hibridismoneotropical/ na Locaweb. Pacote pronto: locaweb-hibridismoneotropical.zip. Sem alteração no DNS e sem PDF no proxy.
2. Publicar apps-script/Code.gs como nova versão da implantação existente. Segredos permanecem nas propriedades do Apps Script e na Vercel; não entram no proxy.
3. Conceder acesso à planilha à conta Google conectada para conferir o único registro TESTE e então repetir o fluxo completo pelo domínio oficial.

Nenhum upload do PDF está pendente. Capturas não incluem dados pessoais, segredos nem URLs assinadas.
