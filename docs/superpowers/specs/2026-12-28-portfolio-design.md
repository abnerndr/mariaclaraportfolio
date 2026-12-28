# Portfólio Maria Clara Pellegrini: design

Base: `portf_lio_design_gr_fico_maria_clara_pellegrini.md`. Onde divergem, vale este documento (aprovado na conversa de 2026-12-28).

**Para quê:** atrair clientes de marketing digital; maquiagem aparece como diferencial.

> Correção de 2026-12-28: ela trabalha com marketing digital e é maquiadora, não designer gráfica. Isso vale sobre as menções a design gráfico abaixo e na especificação original.

## O que a página tem
1. **Capa** rosa `#FF1F7D`, "PORTFOLIO" gigante (PORT sólido, FOLIO vazado), retrato `eu.jpeg`, botões "Ver projetos" e "Falar no WhatsApp".
2. **Sobre**: técnica em design gráfico e comunicação visual; olhar de maquiadora como complemento.
3. **Design**: as 3 `imagem-capa-*`, grandes, 4:5, sem corte.
4. **Vídeos**: 4 em 9:16; o arquivo só é baixado ao dar play.
5. **Maquiagem e direção estética**: 5 fotos `modelo*`, menores, na proporção original.
6. **Diferenciais** (3 cards, sem números inventados) e **rodapé** rosa com contato.

Clicar em qualquer mídia abre em tela cheia.

## Regras
- Nenhuma mídia de galeria é cortada.
- Contatos em um único arquivo; sem dado real, o botão não aparece.
- Vídeos em H.264 com faststart. Metadados das mídias removidos.
- Originais intactos em `originais/`, fora do git.
- Cores: `#FF1F7D`, `#FFE6F0`, `#111111`, `#FFFFFF`. Fontes: Syne e Inter.

## Fora do escopo
Filtros por categoria, CMS, formulário, deploy.

## Abordagens
- **Página estática Next.js com dados em um arquivo TS (escolhida):** é a stack pedida e fácil de editar.
- HTML puro: mais leve, mas foge da stack pedida.
- Next.js com CMS: edição sem código, mas exagerado para 12 mídias.

## A cargo de quem constrói
Textos finais, composição, títulos das mídias (descritivos, sem citar resultados).
