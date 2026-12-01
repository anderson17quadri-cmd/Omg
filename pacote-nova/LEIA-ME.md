# Pacote NOVA — passo a passo no PC

1. **Baixe o pacote:** no PC, dentro da pasta do repositório `Omg`:
   `git fetch origin ccr-54528139-a0371u && git checkout ccr-54528139-a0371u`
   (ou baixe o ZIP da branch no GitHub).
2. **Gere as imagens na MiniMax** (só imagem!) com `PROMPTS-MINIMAX.md`. Comece pela `00-dara-ficha` e use-a como referência de personagem nas outras. Salve em `pacote-nova/imagens-minimax/`.
3. **Abra o Claude Code DENTRO da pasta `Omg`** (nunca na pasta do usuário ou no C:\ inteiro) e cole o conteúdo de `PROMPT-SESSAO-LOCAL.md`.
4. **Grave a voz no Voice Studio** seguindo `roteiro/narracao.txt` e salve em `pacote-nova/saida/voz.mp3`.
5. Peça ao Claude para juntar voz + vídeo e escrever título/descrição.

## Conteúdo
- `PROMPT-SESSAO-LOCAL.md` — prompt completo para a nova sessão do Claude no PC
- `PROMPTS-MINIMAX.md` — 1 ficha de personagem + 11 imagens de cena + extras de paralaxe
- `roteiro/narracao.txt` — falas com tempo, quem fala e tom (para o Voice Studio)
- `referencias/videos/` — os 3 vídeos de referência
- `referencias/guia/` — os 2 PDFs do guia do Fabiano
- `referencias/imagens/` — print do HyperFrames e folhas de quadros das referências
- `motor/` — motores HTML anteriores (reaproveitar só o motor, não os desenhos)
- A skill `desenho-animado` fica em `.claude/skills/desenho-animado/` (carrega sozinha no Claude Code)
