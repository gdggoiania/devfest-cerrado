# DevFest Cerrado

Site do evento feito com Next.js e exportação estática.

## Getting Started

Instale as dependências e inicie a prévia local:

```bash
npm install
npm run dev
```

Abra [http://localhost:3000](http://localhost:3000).

## Fotos de palestrantes

Não é necessário editar ou recortar manualmente as fotos. Para uma nova edição,
adicione a foto original ao Google Drive e preencha a coluna **Link da foto** na
aba **Palestrantes** da planilha. Compartilhe o arquivo com a conta de serviço
usada pelo workflow de sincronização.

Durante a sincronização, o site baixa a foto original, gera uma versão WebP
otimizada para o card e preenche o campo `photo` com o caminho público
correspondente. A imagem otimizada fica em
`public/event-media/<edição>/speakers/<id>.webp`. Por exemplo:

```ts
{
  id: "ana-silva",
  name: "Ana Silva",
  photo: "/event-media/2027/speakers/ana-silva.webp",
}
```

O card usa esse caminho diretamente e ajusta a exibição com `object-fit: cover`:
o arquivo original permanece intacto e só o enquadramento visual é cortado para
caber no avatar. Se os dados forem mantidos manualmente no código, coloque a
foto dentro de `public/` e informe o caminho a partir dela, por exemplo
`photo: "/speakers/2027/ana-silva.jpg"`. Sem foto configurada, o card mostra as
iniciais do nome. O recorte é centralizado e automático, mas não detecta rostos;
uma foto com o rosto muito fora do centro pode precisar de ajuste no
enquadramento.
