---
name: desenho-animado
description: Cria um YouTube Short de desenho animado (60–90 s, 1080x1920) com história contada por personagens, narrador e vozes gravadas pelo usuário, e entrega MP4 mudo, capa e roteiro de vozes. Use quando o usuário pedir um desenho animado, Short animado, história animada, "igual àqueles vídeos de referência", ou quiser refazer/melhorar um desenho já feito.
---

# Desenho animado para Shorts

Objetivo: chegar perto de animação de TV/cinema, não de "formas geométricas".
O erro que esta skill existe para evitar: escrever o desenho de uma vez, com personagens de poucas formas, sem direção de arte e sem revisar contra a referência.

Siga as 7 fases NA ORDEM. Não pule a fase de QA.

## Fase 0 — Escolher o modo (pergunte ao usuário, uma vez)

| Modo | Visual | Custo | Quando |
|---|---|---|---|
| **A. Código puro** | SVG detalhado com luz pintada | grátis | padrão; estilo "cartoon de TV adulta" |
| **B. Híbrido (recomendado p/ visual de pintura)** | fundos e/ou personagens pintados por gerador de imagem (Hedra `generate_image`), animados no motor com câmera, paralaxe e legenda | créditos Hedra | quando a referência parece pintura (rostos detalhados, textura) |
| **C. Vídeo por plano** | cada plano gerado com `generate_video` a partir da imagem do modo B | mais créditos | quando o usuário quer movimento real de personagem |

No modo B/C: rode `estimate` antes e diga o custo. Nunca gere sem o OK.

## Fase 1 — História (texto, sem código)

- Protagonista HUMANO com rosto, desejo e medo. Uma IA/objeto/ideia nunca é o único foco da câmera.
- Arco: normal → ruptura → escalada → escolha → imagem final que espelha a primeira (loop).
- Vozes: `N` narrador, e cada personagem com sigla. Falas curtas (≤ 12 palavras). Narração total 150–225 palavras (~2,5 palavras/s).
- Ficção: rótulo "HISTÓRIA FICTÍCIA" no fim. História real: só fatos com fonte.
- Entregue o plano (gancho, tabela de cenas com tempo/quem fala/fala/plano de câmera) e ESPERE o OK.

## Fase 2 — Bíblia de arte (antes de qualquer cena)

Leia `references/estilo.md`. Escreva no topo do HTML, como constantes:
1. Paleta por ato (3 atos), com cor de luz principal e cor de luz de contorno de cada um.
2. Ficha de cada personagem: 3 tons de pele (base/sombra/brilho), cabelo (base/brilho), roupa (base/sombra), traço marcante.
3. Lista de planos: para cada cena, tipo de plano (geral, médio, close, detalhe, por cima do ombro), fonte de luz e onde fica o rosto (sempre fora da faixa da legenda, 55–72% da altura).

## Fase 3 — Construir os personagens isolados primeiro

- Cada personagem é uma função com expressões (`calma, sorriso, choque, medo, firme, triste`), boca falando (sincronizada às falas dele pela legenda), piscada, respiração e olhar.
- Mínimo de detalhe: ≥ 60 formas por personagem em close. Cabelo em 4+ mechas com brilho; rosto com sombra lateral, nariz com volume, lábio superior/inferior, pálpebras, cílios; roupa com 2+ dobras e costura.
- Renderize uma **folha de personagem** (todas as expressões lado a lado) com `scripts/render.js --sheet` e OLHE. Refaça até parecer de desenho de TV, não de ícone.

## Fase 4 — Cenas

Use `assets/motor-exemplo.html` como base do motor (relógio `render(t)`, legenda por papel, grão, vinheta, controles, capa). Regras:
- Toda cena tem 3+ camadas (frente/meio/fundo), névoa entre camadas e pelo menos uma fonte de luz visível com brilho (`radialGradient` + blur).
- Nada parado > 2 s: câmera sempre se move; partículas (poeira, chuva, faíscas, neve) onde couber; movimento secundário em cabelo/roupa.
- Cortes por tipo de plano, como cinema: abrir com close forte, alternar geral ↔ close, nunca 2 planos iguais seguidos.
- Legenda colorida por quem fala; palavra-chave do narrador em amarelo.

## Fase 5 — QA obrigatório (mínimo 2 rodadas)

1. `node scripts/render.js <html> --frames` → folha com 1 quadro do meio de cada cena + capa.
2. Abra a folha (e os quadros da referência do usuário, se houver, extraídos com ffmpeg) e dê nota 0–2 em cada item de `references/estilo.md#checklist`.
3. Corrija tudo que tirou < 2. Repita. Só renderize o vídeo quando a soma ≥ 90% e não houver rosto sob a legenda.
4. Diga ao usuário, com honestidade, o que ainda ficou abaixo da referência.

## Fase 6 — Render e entrega

- `node scripts/render.js <html> --mp4 <saida.mp4>` → 1080x1920, H.264, 30 fps, quadro a quadro (sem engasgo) + `capa.jpg`.
- Entregue: MP4 mudo, capa, `narracao.txt` (tempo · quem · fala · tom) e o comando ffmpeg para juntar a voz.
- Vídeo > 50 MB: avise antes de fazer commit (GitHub alerta acima de 50 MB).
