# Conteúdo anual do DevFest via Google Sheets

## Objetivo

Reduzir o trabalho manual de atualizar o site a cada edição e preparar uma
fonte de conteúdo reutilizável pelo site estático atual e por um futuro app.
Google Sheets será a interface de edição da equipe; GitHub Actions fará a
leitura, validação, geração dos arquivos públicos e publicação no projeto
Vercel do site. Não será introduzida uma API dinâmica.

## Fontes e organização dos dados

Manter um arquivo Google Sheets por edição (por exemplo, `DevFest Cerrado
2027`), preservando os documentos atuais enquanto a migração acontece. O
modelo recomendado contém as abas:

- `evento`: ano/slug, nome, data, local, endereço, coordenadas, links,
  inscrições, textos e configurações gerais.
- `speakers`: identificador estável, nome, biografia pública, tema,
  organização, foto e campo `publicado`.
- `sponsors`: identificador, nome, nível, logo, URL e campo `publicado`.
- `tickets`: lote, preço/texto, datas, URL e estado de publicação.
- `midia`: banners e outras imagens por link/ID do Drive, contexto e estado de
  publicação.
- `secoes`: conteúdos anuais adicionais usados pelo site, como mentorias,
  certificação, álbum, contato e redes sociais.

As planilhas existentes de palestrantes e agenda podem continuar em uso no
primeiro estágio; o sincronizador pode ler fontes distintas e convertê-las
para o mesmo modelo. Depois, a equipe pode migrar para um único arquivo por
edição. Uma nova edição começa copiando um modelo, sem sobrescrever dados
históricos.

Para a programação, manter o formato visual da aba `Programação Completa`,
que organiza horários nas linhas, trilhas nas colunas e título/palestrante no
texto das células. O sincronizador transforma essa grade em sessões
estruturadas, sem exigir uma nova aba ou mudança no processo editorial. A
extração deve validar os horários e títulos e relacionar nomes aos speakers;
nomes não reconhecidos ou ambíguos interrompem a sincronização com a aba,
linha e trilha, sem associação inventada.

## Arquitetura e fluxo de publicação

Um workflow agendado do GitHub Actions (meta: a cada cinco minutos) e
executável manualmente:

1. Obtém os dados das planilhas usando a Google Sheets API, com credencial de
   serviço somente de leitura guardada em GitHub Secrets.
2. Converte as abas para modelos tipados e valida formato, campos obrigatórios,
   identificadores duplicados, horários e referências entre sessões e
   palestrantes.
3. Exporta somente registros aprovados (`publicado = sim`) e somente campos
   explicitamente definidos como públicos. E-mail, colunas não mapeadas e
   dados administrativos nunca são copiados.
4. Baixa as imagens referenciadas no Drive usando acesso de leitura e inclui
   cópias nos assets estáticos da edição. As fotos enviadas por formulário
   permanecem como links de origem na planilha; a equipe mantém esses links e
   as permissões atualizados.
5. Gera `/data/2027.json` com speakers e schedule da edição e um índice
   `/data/current.json` para indicar a edição ativa.
6. Se os arquivos gerados mudaram e todas as validações passaram, constrói e
   publica o artefato estático na Vercel usando o CLI. Se não mudou nada em
   uma execução agendada, não publica.

O site e o futuro app consomem os mesmos JSONs públicos hospedados junto ao
site. Não recebem credenciais nem acessam diretamente Sheets/Drive. A
publicação dos JSONs e imagens os torna acessíveis publicamente, ainda que as
planilhas e arquivos de origem sejam privados.

## Falhas, segurança e operação

Uma falha de leitura, validação ou erro inesperado da API interrompe a execução
antes do deploy; links de foto indisponíveis usam a imagem padrão com aviso. A
versão atual do site permanece publicada em caso de falha. O log deve
identificar aba e linha/campo com problema, sem expor tokens ou dados privados.
O workflow também impede execuções concorrentes para evitar deploys fora de
ordem. A equipe corrige a planilha e pode disparar uma validação manual.

A conta de serviço terá acesso apenas às planilhas e arquivos necessários.
Para imagens individuais, o fluxo de atualização deve garantir que a conta
técnica consiga ler o arquivo. Só campos permitidos entram no JSON; e-mail,
dados administrativos e colunas não mapeadas ficam fora por padrão. Cada item
pode ser preparado como rascunho e marcado como publicado após revisão.

Na planilha já inspecionada, `Palestrantes` tem os cabeçalhos na linha 2 e
inclui dados de contato e campos de formulário. O sincronizador lê somente
essa aba e `Programação Completa`; e-mail e observações não entram no JSON.
Para publicar perfis seletivamente, a equipe adiciona `Publicado?` na aba
`Palestrantes` e marca `Sim` apenas para perfis aprovados; valores vazios ou
`Não` permanecem fora da saída.

Campos opcionais ausentes não interrompem o sync. Um palestrante marcado
`Sim` sem foto, com link de outro serviço (como Dropbox) ou com foto sem acesso
pelo workflow usa a imagem padrão do site; o sync registra um aviso. Erros
inesperados da API continuam interrompendo o sync. Se a programação listar
alguém que não esteja publicado, a sincronização falha para evitar uma agenda
inconsistente.
Para pessoas sem perfil na aba `Palestrantes`, a equipe pode adicionar uma linha
`Pessoas sem perfil: Nome 1; Nome 2` na célula da sessão; esses nomes aparecem
como texto simples, sem associação a perfil. Nomes não reconhecidos sem esse
marcador continuam sendo erro de validação.

O workflow usa a variável `EVENT_SPREADSHEET_ID` (com o ID atual como padrão)
e o segredo `GOOGLE_SERVICE_ACCOUNT_JSON`. A conta de serviço precisa de acesso
somente de leitura à planilha e às fotos do Drive. O deploy via Vercel CLI
requer os segredos `VERCEL_TOKEN`, `VERCEL_ORG_ID` e `VERCEL_PROJECT_ID`.
Execuções agendadas não fazem build/deploy se o JSON ou as imagens não mudaram.
Os arquivos de imagem são armazenados em cache por checksum; o workflow
consulta os metadados do Drive em cada execução e baixa apenas fotos novas ou
alteradas. Fotos de perfis despublicados são removidas do diretório de saída.
Pushes na branch de teste `feat/sheets-content-pipeline` e execuções manuais
publicam previews; pushes na branch `y` e execuções agendadas publicam em
produção.

Como o workflow faz o deploy via CLI, os deploys automáticos por integração Git
da Vercel devem ser desativados para evitar publicações duplicadas sem o
conteúdo sincronizado.

O primeiro estágio automatiza apenas speakers e schedule, as duas abas
confirmadas. Informações anuais de evento, banners, sponsors, tickets e demais
seções continuam nas fontes atuais até que suas abas e colunas sejam definidas
e migradas. O contrato JSON já é versionado por edição para permitir que o app
futuro consuma speakers e schedule sem acessar Sheets.

GitHub Actions agendado não garante execução exatamente no minuto configurado;
cinco minutos é a frequência desejada, não um SLA. A adoção deve confirmar
limites de uso do GitHub, cotas da Google Sheets/Drive API e limites de build
do projeto Vercel. O build está configurado para exportação estática em `out/`.
O deploy real depende das credenciais da Vercel e da coluna `Publicado?` na
aba `Palestrantes`.

## Migração e validação

1. Inventariar conteúdo anual atualmente espalhado por `src/helpers/config.ts`,
   `src/hooks/useSpeakers.ts`, `src/hooks/useSchedule.ts`,
   `src/hooks/useSponsors.ts` e componentes de tickets, local, banners e
   demais seções. Speakers e schedule são as únicas fontes migradas neste
   primeiro estágio.
2. Definir o modelo/colunas, registrar exemplos e preparar uma edição de
   teste sem substituir as fontes usadas pelo site. Preservar a grade atual de
   `Programação Completa` no processamento.
3. Implementar sincronização com validação de mapeamentos, referências, regras
   de publicação e exclusão de campos privados. A validação sintética do
   parser está concluída; não há suíte automatizada no repositório.
4. Comparar os JSONs gerados com a planilha real, conferir as imagens e validar
   uma prévia. A sincronização real e o deploy ainda estão pendentes de
   credenciais e da nova coluna de publicação.
5. Ativar publicação automatizada depois da revisão da equipe; adicionar a
   edição seguinte copiando o modelo e manter as anteriores arquivadas.

O critério de conclusão é a edição ativa poder ser atualizada nas planilhas,
validada e publicada na Vercel pelo workflow sem edição manual de arquivos de
conteúdo e sem expor colunas privadas. O futuro app deve conseguir consumir o
contrato JSON sem ler a planilha nem depender de código específico do Next.js.
