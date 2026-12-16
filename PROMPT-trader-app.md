# Prompt: App "Mesa de Agentes" (day trade em modo demo)

> Copie tudo a partir da linha abaixo e cole no Claude Code, no seu computador, dentro de uma pasta vazia (ex.: `~/projetos/mesa-agentes`).

---

Quero que você construa um app local completo chamado **Mesa de Agentes**: um painel de day trade com gráficos, compra e venda **simuladas**, operadas por **agentes autônomos** que rodam sozinhos em **modo demo** e **aprendem** com o próprio histórico. O app é construído em cima das 11 skills do pacote **day-trader-skill** (MIT, de Jake Schincariol).

Trabalhe por fases (seção 9). Ao fim de cada fase, rode os testes, mostre o que funciona e só então siga. Fale comigo em português. Antes de começar, leia todos os `SKILL.md` e os `.py` das skills para entender as entradas, as saídas e os arquivos que cada uma lê e escreve. Não invente interfaces que elas não têm.

## 1. As skills (base do app)

Obtenha as skills de uma destas formas:
- `git clone https://github.com/Jakeschincariol/day-trader-skill.git vendor/day-trader-skill`, ou
- copie de `anderson17quadri-cmd/Omg`, pasta `.claude/skills/trader-*`.

Copie também as pastas `trader-*` para `.claude/skills/` do projeto, para que eu possa usar `/trader-scanner` etc. no Claude Code dentro dele. Mantenha o arquivo de licença MIT.

As 11 skills e o papel de cada uma no app:

| Skill | Script | Uso no app |
|---|---|---|
| trader-scanner | `scan.py` (universe, daily, orb --at HH:MM) | Agente Scanner: acha candidatos |
| trader-news | `news.py --tickers X --hours N` | Filtro de notícias / balanço próximo |
| trader-entry | `entry.py check/watch X --setup orb` | Gatilho de entrada |
| trader-exit | `exit.py plan --stop ... --target ... --write` | Stop, alvo, horário de zerar |
| trader-timemachine | `timemachine.py run --write` | Probabilidades antes de entrar (10.000 simulações + histórico) |
| trader-budget | `size.py --write` | Tamanho da posição |
| trader-risk | `check.py` | PASS/BLOCK de cada ordem |
| trader-broker | `ticket.py` | Tickets de ordem (no app, só para a corretora simulada) |
| trader-alerts | `alerts.py add/check` | Alertas de stop, alvo e fechamento |
| trader-analyst | `facts.py X` | Contexto de balanço |
| trader-pelosi | `ptr.py` | Painel extra: operações declaradas por deputados dos EUA |

Regras de integração:
- Não reescreva a lógica das skills. Chame os scripts (subprocesso com `cwd` próprio por agente, para que a pasta `trader/` de cada agente fique isolada) ou importe as funções, se os módulos permitirem sem gambiarra. Crie uma camada `skills_adapter/` com uma função por skill, entradas e saídas tipadas e tratamento de erro/timeout.
- As skills usam dados gratuitos e não oficiais (Yahoo, Nasdaq Trader, SEC, House Clerk). Implemente **cache local** e **limite de requisições** para não ser bloqueado. A SEC exige identificação: leia `SEC_USER_AGENT` do `.env` (nunca escreva meu e-mail no código).
- Rode os testes originais do pacote (`python3 -m unittest discover -s tests -v`) no início, para confirmar que está tudo funcionando.

## 2. Regra de ouro: só demo

- **Nenhuma ordem real, nunca.** O app tem uma **corretora simulada própria** (paper broker) que preenche as ordens com os preços dos candles, com slippage e taxa configuráveis. Não conecte Alpaca, Interactive Brokers nem nenhuma corretora real nesta versão. Não crie nenhum botão ou flag de "modo real".
- Saldo inicial de demo configurável (padrão US$ 5.000 por agente), com botão para resetar.
- Mostre no topo do app, sempre visível: "MODO DEMO — dinheiro fictício. Não é recomendação de investimento."

## 3. Stack

- **Backend:** Python 3.11+, FastAPI, SQLite (SQLAlchemy ou sqlite3), APScheduler ou loop asyncio para os agentes, WebSocket para empurrar ao vivo os candles, ordens e logs.
- **Frontend:** React + Vite + TypeScript, **TradingView Lightweight Charts** (licença Apache 2.0) para os gráficos, Tailwind. Tema escuro.
- Um comando para subir tudo (`make dev` ou `npm run dev` com concurrently) e um `README.md` em português.
- Configuração em `.env` + `config.yaml`. Nada de chave no código.

## 4. Dois modos de execução

1. **Replay (principal para aprender):** reproduz pregões passados candle a candle (5m, e 1m quando houver), com velocidade de 1x a 100x, pausar e avançar. Os agentes não podem ver o futuro: só recebem os candles até o instante simulado (crie um teste que prove isso). Permite rodar dias seguidos sem parar, de madrugada inclusive, para os agentes treinarem.
2. **Ao vivo (paper):** usa dados atuais durante o pregão americano (9:30–16:00 em Nova York; mostre também no horário de Brasília, levando em conta o horário de verão dos dois países). Fora do pregão, o app avisa e sugere o Replay.

## 5. Os agentes

Cada agente é uma entidade com: nome, estratégia, parâmetros, saldo demo, carteira, histórico e "memória" (diário de lições). O padrão é ter 3 a 5 agentes rodando em paralelo com perfis diferentes, por exemplo:
- **Rompedor:** rompimento da faixa de abertura (ORB), alvo 1R, stop no meio da faixa.
- **Conservador:** ORB só com o Time Machine acima de um limiar de probabilidade e reward/risk ≥ 1,5.
- **Repique:** repique de sobrevenda (setup do scanner).
- **Bandeira:** padrão de bandeira (flag).
- **Aleatório (grupo de controle):** entra ao acaso com o mesmo stop e alvo. Serve para medir se os outros são melhores que a sorte.

Ciclo de cada agente (máquina de estados, com cada passo gravado no log):
`scanner → news (descarta balanço hoje / notícia forte) → entry (espera o gatilho) → exit (plano) → timemachine (odds) → budget (tamanho) → risk (PASS/BLOCK) → corretora simulada → alerts/acompanhamento → saída (stop, alvo ou zerar 3:55 PM NY) → diário`

Para cada decisão, o agente grava **o porquê** em linguagem simples (ex.: "Entrei em TSLA: fechou 0,55% acima da faixa, Time Machine 29% alvo / 25% stop, sem balanço hoje").

Limites globais, impostos pelo trader-risk e também pelo app: perda máxima por operação, perda máxima diária por agente (o agente para no dia ao atingir), número máximo de operações por dia, sem alavancagem, sem venda a descoberto, sem opções.

## 6. Como os agentes "aprendem" (seja honesto e mensurável)

Não use promessas vagas. O aprendizado tem três camadas:

1. **Diário e estatísticas:** toda operação vai para o banco com contexto completo (setup, horário, volatilidade, notícias, odds do Time Machine, resultado em R). Mostre: taxa de acerto, R médio, expectativa, profit factor, drawdown máximo, curva de capital, e a comparação com o agente Aleatório e com "comprar e segurar SPY".
2. **Ajuste de parâmetros com validação:** ao fim de cada dia simulado (ou a cada N operações), o agente testa variações dos próprios parâmetros (limiar do Time Machine, alvo em R, tipo de stop, janela de entrada, filtros) em dados passados usando **walk-forward** (otimiza num período, valida no seguinte, que ele não viu). Só adota a mudança se ela melhorar fora da amostra com um mínimo de operações (ex.: 30). Guarde cada versão dos parâmetros, com data e motivo, e permita reverter. Proteja contra overfitting e deixe isso explícito no painel.
3. **Coach com IA (opcional, desligado por padrão):** se eu colocar `ANTHROPIC_API_KEY` no `.env`, um "coach" usa a API do Claude (consulte a skill `claude-api` para o modelo e o SDK atuais) uma vez por dia simulado: lê o diário, escreve lições em português e **sugere** mudanças de parâmetros. As sugestões passam pelo mesmo teste walk-forward da camada 2 antes de serem aplicadas. Mostre o custo estimado de tokens. Sem a chave, tudo funciona sem o coach.

## 7. Telas

1. **Painel:** cards de cada agente (saldo, P&L do dia, P&L total, posição aberta, status: procurando / esperando gatilho / posicionado / parado no dia), curva de capital comparada de todos, controles do modo (Replay/Ao vivo, velocidade, data, play/pause).
2. **Gráfico:** candles com volume, faixa de abertura desenhada, marcadores de compra e venda de cada agente, linhas de stop e alvo, troca de ativo e de timeframe.
3. **Ordens e posições:** tabela ao vivo com filtro por agente.
4. **Log ao vivo:** o raciocínio passo a passo de cada agente (via WebSocket).
5. **Diário e estatísticas:** métricas da seção 6, histograma de resultados em R, desempenho por setup e por horário.
6. **Aprendizado:** histórico de versões dos parâmetros, o que mudou, por quê, e o resultado antes e depois fora da amostra.
7. **Time Machine:** visual das 10.000 simulações (distribuição) para a operação selecionada.
8. **Notícias / Balanços / Congresso:** painéis das skills news, analyst e pelosi.
9. **Configurações:** criar, editar, clonar e pausar agentes; limites de risco; saldo demo; slippage e taxas; reset.

## 8. Qualidade

- Testes (pytest): adaptadores das skills com os fixtures do pacote (offline), corretora simulada (preenchimento, stop, alvo, gap), máquina de estados do agente, a prova de que o Replay não vaza o futuro e o walk-forward.
- Logs estruturados, tratamento de falha de dados (Yahoo fora do ar → agente pausa e avisa, sem travar o app).
- Persistência: se eu fechar e abrir o app, os agentes continuam de onde pararam.
- Código organizado: `backend/` (api, agents, broker_sim, learning, skills_adapter, data_cache), `frontend/`, `vendor/day-trader-skill`, `.claude/skills/`.

## 9. Fases

1. Setup do projeto, skills copiadas, testes do pacote passando, `skills_adapter` com testes.
2. Dados + cache + corretora simulada + modo Replay (só backend, com testes).
3. Agentes e ciclo completo no Replay; um dia simulado inteiro rodando pelo terminal com log legível.
4. Frontend: painel, gráfico com marcadores, ordens, log ao vivo.
5. Aprendizado: diário, métricas, walk-forward, versões dos parâmetros, grupo de controle.
6. Modo Ao vivo (paper), alertas, painéis de notícias, balanços e Congresso.
7. Coach com IA opcional, README em português, polimento visual.

No fim, me diga como rodar, rode uma demonstração de pelo menos 5 dias simulados com 4 agentes e mostre o resultado honesto: quem foi melhor que o grupo de controle e quem não foi.
