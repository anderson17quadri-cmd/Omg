# Guia de estilo — desenho animado "TV/cinema"

## Luz (o que mais separa amador de profissional)
- Toda cena tem: luz principal (quente OU fria), luz de contorno da cor oposta, e sombra ambiente.
- Personagem: base + sombra (gradiente do lado oposto à luz, 60–85% opacidade) + brilho (bochecha, nariz, testa) + contorno de luz borrado (`feGaussianBlur` 6–10) do lado da luz.
- Fontes visíveis (abajur, tela, sol, sirene) sempre com halo `radialGradient` grande e suave.
- Atos: ato 1 quente/aconchegante; ato 2 frio ou saturado de perigo; ato 3 contraste máximo.

## Composição
- Rosto principal no terço de cima (y 300–1000 de 1920). Faixa da legenda (1056–1382) livre de rostos.
- Primeiro plano escuro e desfocado (moldura, ombro, objeto) dá profundidade.
- Perspectiva atmosférica: camadas do fundo mais claras e menos saturadas.

## Personagens
- Proporção de cabeça 1:6 a 1:7 (adulto); olhos grandes mas com pálpebra e cílios; sobrancelha é 50% da expressão.
- Silhueta reconhecível (coque, chapéu, jaleco) em todas as cenas; cores sempre das constantes.
- Boca: 3 posições (fechada, meio, aberta) alternando só enquanto o personagem fala.

## Textura
- Grão de filme (canvas de ruído em `overlay`, 6–9%), vinheta, leve aberração de cor opcional.
- Evitar preenchimento chapado grande sem gradiente.

## Movimento
- Câmera: push-in lento em momento emocional; tremor curto em choque; pan em plano geral.
- Na troca de cena: corte seco + empurrão de 5% em 0,3 s.
- Números e palavras fortes: etiqueta com "pop" (0,4 → 1,12 → 1,0).

## Checklist (nota 0–2 cada)
1. O protagonista humano aparece com rosto expressivo na maioria das cenas
2. Cada cena tem luz principal + contorno + halo visível
3. 3+ camadas com névoa/profundidade
4. Personagem tem detalhe de TV (≥ 60 formas, sombras, mechas)
5. Personagem idêntico entre cenas
6. Expressão combina com a fala/emoção
7. Nenhum rosto sob a legenda; legenda legível
8. Câmera nunca parada > 2 s; planos variados
9. Paleta muda por ato e conta a história
10. Primeiro quadro prende; último espelha o primeiro (loop)
11. Comparado à referência do usuário, a diferença é pequena (seja honesto)
