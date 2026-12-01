# Prompt para colar no Claude Code no PC (nova sessão)

> Abra o terminal na pasta do repositório `Omg` (depois de `git pull` da branch `ccr-54528139-a0371u`) e cole tudo abaixo da linha.

---

Você vai produzir um YouTube Short de desenho animado chamado **"NOVA — Dia 47"**. Tudo o que precisa está na pasta `pacote-nova/` deste repositório. Use a skill `desenho-animado` (em `.claude/skills/desenho-animado/`) e siga as fases dela, com as mudanças abaixo.

## Limites (obrigatório)
- Trabalhe SOMENTE dentro desta pasta do projeto. Não leia, liste nem altere nada fora dela (Documentos, Downloads, Desktop, outros projetos, configurações do sistema).
- Você NÃO gera imagens nem vídeos e NÃO acessa a MiniMax, o Voice Studio, navegador ou contas minhas. Eu gero as imagens e gravo a voz manualmente; você só usa os arquivos que eu colocar em `pacote-nova/imagens-minimax/` e `pacote-nova/saida/`.
- Não instale nada sem me pedir antes (se faltar Node.js, ffmpeg ou Playwright, me diga o comando e espere).
- Nada de internet, a não ser para instalar o que eu aprovar.
- Antes de cada comando que apaga ou sobrescreve arquivos, me pergunte.

## Contexto (leia antes de tudo)
- `pacote-nova/referencias/videos/` — 3 vídeos de referência do estilo que eu quero (traço pintado, luz de cinema, personagens humanos expressivos, câmera em movimento, legenda amarela/branca grossa). Extraia quadros com ffmpeg e OLHE antes de começar. As folhas `referencias/imagens/quadros-ref-0X.jpg` já mostram 8 quadros de cada.
- `pacote-nova/referencias/guia/` — o guia do Fabiano (prompt mestre, prompts de ajuste, ffmpeg, publicação). É a base do método.
- `pacote-nova/roteiro/narracao.txt` — roteiro APROVADO, com tempo, quem fala (NARRADOR, DARA, NOVA) e tom. Não mude a história nem os tempos sem me perguntar.
- `pacote-nova/motor/` — motores HTML de versões anteriores (relógio `render(t)`, legenda colorida por voz, grão, vinheta, controles, capa, render quadro a quadro). REAPROVEITE o motor; NÃO reaproveite os desenhos em SVG — eles ficaram fracos e foram reprovados.
- `pacote-nova/PROMPTS-MINIMAX.md` — prompts das imagens.

## O que mudou em relação às versões anteriores (importante)
As versões desenhadas 100% em código ficaram abaixo da referência e foram reprovadas. Agora:
1. **As imagens vêm da MiniMax (só imagem, nunca vídeo).** Eu gero no site/app da MiniMax com os prompts de `PROMPTS-MINIMAX.md` e salvo em `pacote-nova/imagens-minimax/` com os nomes indicados. Se a pasta ainda não existir ou faltar imagem, me diga quais faltam e espere.
2. **Você anima as imagens em código** (HTML + o motor existente), como "motion comic" de cinema:
   - câmera: push-in lento, pan, tremor curto nos choques, empurrão de 5% na troca de cena; nada parado > 2 s;
   - paralaxe: quando houver `XX-fundo.png`, fundo e personagem se movem em velocidades diferentes; sem fundo separado, use zoom/pan em camadas com máscara suave;
   - efeitos por cima da imagem, em SVG/canvas: partículas (poeira, chuva na cena 06, faíscas vermelhas), luzes piscando, halos que respiram (a NOVA é uma esfera de luz azul que vira vermelha), transição de cor azul→vermelho na cena 04, grão de filme, vinheta;
   - legenda em blocos de até 3 palavras, Arial Black/Impact 86 px, contorno preto 10 px, **cor por quem fala: branco = narrador (palavra-chave em amarelo #FFD400), azul #8FE3FF = Dara, vermelho #FF5A66 = NOVA**, entre 55% e 72% da altura;
   - "HISTÓRIA FICTÍCIA" no fim; último quadro espelha o primeiro (loop).
3. **Mapa cena → imagem** (tempos do `narracao.txt`):
   | Cena | Tempo | Imagem |
   |---|---|---|
   | 1 | 0–6 s | 01-apartamento-noite |
   | 2 | 6–13 s | 02-sala-de-controle-manha |
   | 3 | 13–21 s | 03-cidade-amanhecer |
   | 4 | 21–29 s | 04-close-dara-tela (vira vermelho em ~27,8 s, no "Não.") |
   | 5 | 29–37 s | 05-sala-vermelha |
   | 6 | 37–45 s | 06-cidade-parada-chuva (etiquetas "9 MIN" e "2 MILHÕES") |
   | 7 | 45–53 s | 07-corredor-servidores |
   | 8 | 53–61 s | 08-botao-ultimato |
   | 9 | 61–69 s | 09-mao-sobre-botao (até ~65 s) → 10 |
   | 10 | 69–75 s | 10-janela-cidade-vermelha + fade para "HISTÓRIA FICTÍCIA" |
   | capa | — | 11-capa + título "ELA DISSE NÃO" no terço de cima |
   Etiquetas extras: "3 ANOS" (cena 1), "DIA 47" (cena 4).

## QA obrigatório (fase 5 da skill)
- Antes do vídeo final, gere a folha de QA (`node .claude/skills/desenho-animado/scripts/render.js <html> --frames`), compare com os quadros das referências e me mostre. Duas rodadas no mínimo.
- Se uma imagem da MiniMax estiver ruim (Dara diferente, texto na imagem, rosto na faixa da legenda), diga qual e me dê o prompt corrigido para eu gerar de novo — não tente "consertar desenhando por cima".

## Entrega
1. `pacote-nova/saida/nova_short.mp4` — 1080x1920, H.264, 30 fps, **mudo**, renderizado quadro a quadro.
2. `pacote-nova/saida/capa.jpg` — 1080x1920.
3. Voz: eu gravo no **Voice Studio** seguindo `roteiro/narracao.txt` (3 vozes: narrador, Dara, NOVA — NOVA sempre calma, sem levantar o tom) e exporto `voz.wav` ou `voz.mp3` em `pacote-nova/saida/`. Então você junta:
   `ffmpeg -i nova_short.mp4 -i voz.mp3 -map 0:v -map 1:a -c:v copy -c:a aac -b:a 192k -shortest final.mp4`
   e, se eu quiser música da Biblioteca de áudio do YouTube em 25% por baixo da voz, mixe com `amix`.
4. Me dê também título (≤ 60 caracteres, com contradição), descrição de 3 linhas e comentário fixado (prompt 9 do guia).

Não gere vídeo com IA, não use serviços pagos sem me perguntar, e trabalhe uma etapa por vez me mostrando o resultado.
