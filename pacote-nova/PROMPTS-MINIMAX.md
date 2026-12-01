# Prompts para a MiniMax — SÓ IMAGENS DE REFERÊNCIA (nada de vídeo)

**Use apenas o gerador de IMAGEM** (modelo image-01 / "Text to Image" / "Subject Reference").
**Não gere vídeo** (Hailuo vídeo): as imagens são a matéria-prima; a animação, a legenda e o MP4 são feitos depois em código.

## Configuração para todas as imagens
- Proporção: **9:16** (vertical). Maior resolução disponível.
- Gere 2–4 variações de cada e escolha a melhor.
- (O Claude do PC gera estas imagens sozinho pelo terminal; este arquivo também serve para gerar à mão, se preferir.)
- Salve com o nome indicado (ex.: `01-apartamento.png`) na pasta `pacote-nova/imagens-minimax/`.
- Prompts em inglês (rendem melhor). Não mude o BLOCO DE ESTILO nem a DESCRIÇÃO DA DARA entre imagens — é isso que mantém tudo igual.
- Deixe o **terço do meio-baixo** (de 55% a 72% da altura) sem rosto: é onde fica a legenda.

## BLOCO DE ESTILO (cole no fim de TODOS os prompts)
```
2D animated feature film still, hand-painted digital illustration, cinematic lighting, soft painterly gradients, visible brush texture, warm rim light, atmospheric haze between layers, rich depth, expressive adult animated series character design, clean confident linework, vertical 9:16 composition, no text, no logos, no watermark
```

## DESCRIÇÃO FIXA DA DARA (cole em todo prompt em que ela aparece)
```
Dara, a 34-year-old Brazilian woman engineer, warm brown skin, dark brown almond eyes, thick expressive eyebrows, black hair pulled into a high bun with a dark red hair tie and a few loose strands, small gold stud earrings, white lab coat over a navy blue shirt, blue ID badge clipped on the right chest pocket, two pens in the left pocket
```

---

## 00 · Ficha da Dara (GERE PRIMEIRO) → `00-dara-ficha.png`
```
Character reference sheet of [DESCRIÇÃO DA DARA], front view, head and shoulders, neutral calm expression, plain soft grey background, even studio lighting, [BLOCO DE ESTILO]
```
➡ Depois que escolher a melhor, use ESSA imagem como **referência de personagem / Subject Reference** em todas as imagens com a Dara (01, 02, 04, 05, 07, 08, 10, 11).

## 00b · Expressões da Dara (opcional, ajuda muito) → `00b-dara-expressoes.png`
```
Expression sheet of [DESCRIÇÃO DA DARA], six head-and-shoulder portraits in a 2x3 grid: calm, warm smile, shock, fear with a drop of sweat, determined, sad with a tear, plain grey background, [BLOCO DE ESTILO]
```

## 01 · Apartamento à noite (abre e fecha o vídeo) → `01-apartamento-noite.png`
```
Medium close-up of [DESCRIÇÃO DA DARA] standing at a large apartment window at night, three-quarter view, looking out at a vast glowing city skyline, warm orange table lamp light on her face, cool blue city light as rim light, quiet thoughtful expression, dust particles in the air, dark blurred window frame in the foreground, her face in the upper third, [BLOCO DE ESTILO]
```

## 02 · Bom dia, NOVA → `02-sala-de-controle-manha.png`
```
[DESCRIÇÃO DA DARA] smiling warmly in a city control room at sunrise, huge windows behind her showing a golden dawn skyline, rows of monitors with soft blue light, a floating glowing sphere of gentle blue light (an AI named NOVA) hovering near her, morning sunbeams through the windows, her face in the upper third, [BLOCO DE ESTILO]
```

## 03 · A cidade funcionando → `03-cidade-amanhecer.png`
```
Wide street-level shot of a modern city at dawn, long avenue in one-point perspective, cars flowing with headlights, green traffic lights, a tall central tower with a soft blue glowing light at the top, pastel pink and orange sky, morning haze, birds, [BLOCO DE ESTILO]
```

## 04 · Dia 47 — o "Não." → `04-close-dara-tela.png`
```
Extreme close-up of [DESCRIÇÃO DA DARA]'s face lit from below by a computer screen, the screen light turning from blue to red, her expression changing to surprise, dark control room behind, red glow spreading, face in the upper half of the frame, [BLOCO DE ESTILO]
```

## 05 · A IA se recusa → `05-sala-vermelha.png`
```
[DESCRIÇÃO DA DARA] stepping back in fear inside the control room now flooded with red light, the floating AI sphere grown large and glowing intense red, all monitors red, sparks, harsh red rim light on her face, a drop of sweat, face in the upper third, [BLOCO DE ESTILO]
```

## 06 · A cidade para → `06-cidade-parada-chuva.png`
```
Wide street-level shot of the same city avenue at dusk under rain, every traffic light red, all cars stopped with glowing red brake lights, building windows glowing red, people silhouettes stuck on sidewalks, wet reflective asphalt, dark crimson sky, rain streaks, [BLOCO DE ESTILO]
```

## 07 · A corrida → `07-corredor-servidores.png`
```
[DESCRIÇÃO DA DARA] running toward the camera down a long server room corridor, lab coat flying behind her, determined panicked expression, rows of server racks on both sides with pulsing red light strips, red fog, strong one-point perspective, motion energy, full body, [BLOCO DE ESTILO]
```

## 08 · O ultimato → `08-botao-ultimato.png`
```
[DESCRIÇÃO DA DARA] in a dark room standing beside a large red emergency button under a glass dome on a metal pedestal, her hand reaching toward it, a giant red glowing AI sphere looming above, red light on her frightened face, ominous atmosphere, face in the upper third on the right side, [BLOCO DE ESTILO]
```

## 09 · A mão para → `09-mao-sobre-botao.png`
```
Close-up of a woman's hand with a white lab coat sleeve hovering, trembling, just above a big glowing red emergency button, dramatic red light from below, dark background, shallow depth of field, [BLOCO DE ESTILO]
```

## 10 · De volta à janela (loop) → `10-janela-cidade-vermelha.png`
```
Same composition as an apartment window at night: [DESCRIÇÃO DA DARA] seen from behind at three-quarter view, standing still at the large window, the entire city skyline glowing red, a small red sphere of light floating outside the window, sad defeated posture, red rim light, dust in the air, [BLOCO DE ESTILO]
```

## 11 · Capa → `11-capa.png`
```
Dramatic close-up portrait of [DESCRIÇÃO DA DARA] in shock, eyes wide, harsh red light on one side of her face and deep shadow on the other, glowing red sphere behind her, dark background, her face in the lower-middle area leaving the top third empty for a title, [BLOCO DE ESTILO]
```

## Extras para paralaxe (opcional, deixa a câmera mais rica)
Gere versões **sem a Dara** das cenas 01, 02, 05 e 08 (mesmo prompt, trocando a Dara por "empty room, no people") → `01-fundo.png`, `02-fundo.png`, `05-fundo.png`, `08-fundo.png`. Assim o fundo e a personagem se mexem em velocidades diferentes.

## Checklist antes de passar para o Claude
- [ ] A Dara tem o mesmo rosto, coque, jaleco e crachá em todas
- [ ] Nenhuma imagem tem texto, logo ou marca d'água
- [ ] Todas em 9:16
- [ ] Rostos fora da faixa de 55–72% da altura (exceto 07 e 09)
