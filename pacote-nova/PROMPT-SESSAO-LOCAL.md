# Prompt para colar no Claude Code no PC (nova sessão)

---

Você vai produzir, do começo ao fim e de forma automática, um YouTube Short de desenho animado chamado **"NOVA — Dia 47"**. Tudo o que precisa está na pasta `pacote-nova/`. Use a skill `desenho-animado` (`.claude/skills/desenho-animado/`) e siga as fases dela, com as regras abaixo.

## 0. Descubra suas ferramentas ANTES de tudo
Neste PC você já tem acesso à **MiniMax** e ao **Voice Studio** pelo terminal. Descubra como:
1. Procure o projeto **Coraline** neste PC (pasta, repositório, scripts, `CLAUDE.md`, `README`, `.env`, `package.json`, `.mcp.json`, histórico de comandos) e leia **como as imagens foram geradas na MiniMax e como as vozes foram geradas no Voice Studio** naquele projeto. Reaproveite exatamente o mesmo método (mesmos scripts, CLI, MCP ou API, mesma chave já configurada).
2. Confira também `claude mcp list`, as CLIs instaladas e as variáveis de ambiente já existentes.
3. Me diga em 5 linhas: como vai gerar as imagens, como vai gerar as vozes, quais vozes do Voice Studio vai usar (narrador, Dara, NOVA) e o custo/créditos estimado. Espere meu OK só nessa primeira vez; depois siga sozinho.

Nunca mostre nem copie chaves de API para dentro deste projeto ou do chat.

## 1. Regras fixas
- **MiniMax: SÓ IMAGEM.** Use o modelo de imagem (image-01, 9:16). **Não gere vídeo** na MiniMax/Hailuo em hipótese nenhuma — a animação é feita em código.
- **Voice Studio:** gere as falas a partir de `pacote-nova/roteiro/narracao.txt` (3 vozes: narrador; Dara, mulher de 34 anos, brasileira; NOVA, voz feminina calma e fria que nunca levanta o tom). Um arquivo por fala, depois monte a faixa nos tempos do roteiro.
- Não mude a história nem os tempos sem me perguntar.
- Pergunte antes de apagar arquivos fora de `pacote-nova/`.

## 2. Referências (olhe antes de criar)
- `pacote-nova/referencias/videos/` — 3 vídeos do estilo que eu quero (traço pintado, luz de cinema, personagens humanos expressivos, câmera em movimento, legenda grossa). As folhas `referencias/imagens/quadros-ref-0X.jpg` mostram 8 quadros de cada.
- `pacote-nova/referencias/guia/` — guia do Fabiano (prompt mestre, ajustes, ffmpeg, publicação).
- `pacote-nova/motor/` — motores HTML antigos: REAPROVEITE o motor (relógio `render(t)`, legenda por voz, grão, vinheta, render quadro a quadro); NÃO reaproveite os desenhos SVG (foram reprovados).

## 3. Imagens (MiniMax, automático)
- Use os prompts de `pacote-nova/PROMPTS-MINIMAX.md`, na ordem. Gere primeiro `00-dara-ficha`, escolha a melhor e use-a como **referência de personagem (subject reference)** em todas as imagens com a Dara.
- 2–4 variações por imagem; escolha a melhor olhando a imagem (Dara igual, sem texto/marca d'água, rosto fora da faixa de 55–72% da altura). Regere com o prompt ajustado se precisar.
- Salve em `pacote-nova/imagens-minimax/` com os nomes do arquivo de prompts. Gere também os fundos sem personagem (`XX-fundo.png`) para paralaxe.
- Me mostre uma folha com todas as imagens escolhidas antes de animar.

## 4. Animação (código)
Monte `pacote-nova/saida/short.html` animando as imagens como motion comic de cinema:
- câmera: push-in, pan, tremor curto nos choques, empurrão de 5% na troca de cena; nada parado > 2 s;
- paralaxe fundo × personagem; partículas (poeira, chuva na cena 06, faíscas vermelhas); halos que respiram (NOVA = esfera de luz azul que vira vermelha); transição azul→vermelho na cena 04; grão e vinheta;
- legenda em blocos de até 3 palavras, Arial Black/Impact 86 px, contorno preto 10 px, cor por quem fala: **branco = narrador (palavra-chave amarela #FFD400), azul #8FE3FF = Dara, vermelho #FF5A66 = NOVA**, entre 55% e 72% da altura;
- "HISTÓRIA FICTÍCIA" no fim; último quadro espelha o primeiro (loop).

| Cena | Tempo | Imagem |
|---|---|---|
| 1 | 0–6 s | 01-apartamento-noite (etiqueta "3 ANOS") |
| 2 | 6–13 s | 02-sala-de-controle-manha |
| 3 | 13–21 s | 03-cidade-amanhecer |
| 4 | 21–29 s | 04-close-dara-tela (etiqueta "DIA 47"; vira vermelho em ~27,8 s no "Não.") |
| 5 | 29–37 s | 05-sala-vermelha |
| 6 | 37–45 s | 06-cidade-parada-chuva ("9 MIN", "2 MILHÕES") |
| 7 | 45–53 s | 07-corredor-servidores |
| 8 | 53–61 s | 08-botao-ultimato |
| 9 | 61–69 s | 09-mao-sobre-botao (até ~65 s) → 10 |
| 10 | 69–75 s | 10-janela-cidade-vermelha + fade "HISTÓRIA FICTÍCIA" |
| capa | — | 11-capa + "ELA DISSE NÃO" no terço de cima |

## 5. QA (fase 5 da skill, mínimo 2 rodadas)
`node .claude/skills/desenho-animado/scripts/render.js pacote-nova/saida/short.html --frames pacote-nova/saida/qa` → compare com os quadros das referências, dê nota no checklist de `references/estilo.md`, corrija e repita. Me mostre a folha final.

## 6. Entrega
1. `node .claude/skills/desenho-animado/scripts/render.js pacote-nova/saida/short.html --mp4 pacote-nova/saida/nova_short.mp4` (1080x1920, 30 fps, quadro a quadro) + `capa.jpg`.
2. Junte a faixa de voz do Voice Studio (e, se eu pedir, música da Biblioteca de áudio do YouTube a 25%):
   `ffmpeg -i nova_short.mp4 -i voz.wav -map 0:v -map 1:a -c:v copy -c:a aac -b:a 192k -shortest final.mp4`
3. Confira que cada fala bate com a legenda (ajuste os tempos da legenda à duração real de cada áudio, se precisar).
4. Título (≤ 60 caracteres, com contradição), descrição de 3 linhas e comentário fixado (prompt 9 do guia).

Trabalhe por etapas, me mostrando o resultado de cada uma (imagens → animação → QA → vídeo final com voz).
