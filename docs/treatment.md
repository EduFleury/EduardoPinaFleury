# Eduardo Fleury — Treatment ("Night Shift")

## 1. Development

**Produto.** Eduardo Fleury, desenvolvedor de software (Java full stack) que atua em sistemas corporativos
(Spassu → Caixa; Ebix → Bradesco Seguros; Vatec → Sankhya) e vende soluções para empresas: sites, software
sob medida, Sankhya, integrações.

**Duas audiências, uma ação cada.** Empresário → conversar no WhatsApp / pedir orçamento.
Recrutador ou gestor técnico → ler a trajetória e baixar o currículo.

**O que pode ser afirmado.** Apenas o que está no currículo, no GitHub e nos sites no ar. Sem números de
clientes, sem resultados, sem depoimentos.

**Logline.** Um empresário com um processo travado procura alguém que entenda o problema e não só escreva
código; ao atravessar a noite de Eduardo, ele vê os sistemas isolados se conectarem, e sai com uma conversa marcada.

**Arco da audiência.** Chega achando que "desenvolvedor faz site". Sai sabendo que Eduardo trabalha onde
software não pode falhar e que leva essa engenharia para o negócio dele.

## 2. Casting do diretor

Problema dramático: **confiança em competência**. Precisa transmitir precisão, seriedade e calma profissional,
em azul, preto, branco e cinza, sem parecer template dark.

| Candidato | Mecanismo que resolve | Plano-assinatura | Risco / errado para |
|---|---|---|---|
| **Michael Mann — Collateral (2004)** | A cidade à noite como personagem; profissionais definidos pelo ofício | Retrato em primeiro plano contra um campo de luzes da cidade, lente longa | Conotação de crime (evitada: só a mecânica de luz e enquadramento) |
| Denis Villeneuve — Arrival | Revelação lenta, tradução entre dois mundos | Monólito na névoa | Cinza e lento demais para conversão comercial |
| David Fincher — The Social Network | Ritmo de diálogo, negócios + código | Plano de dormitório verde-sódio | Grade verde-amarelo briga com a paleta azul exigida |

**Escolhido: Mann / Collateral.** A cena de abertura no táxi e as travessias noturnas da cidade.
Villeneuve foi descartado pela lentidão; Fincher, pela cor. Um concorrente não pode usar isso sem mudanças
porque o protagonista (a rede de luzes que se conecta) nasce do verbo do produto: **conectar**.

Pesquisa [P]: a fotografia (Cameron e Beebe, HD Viper/F900) quis um ambiente urbano brilhante em que a noite
de L.A. fosse personagem; Beebe chamou o visual de "anti-noir", pela falta de sombras; o digital privilegia a
base aberta da curva, céu noturno visível e silhuetas contra ele (ASC, RogerEbert.com, BTL News).

### Mecanismos (5)
1. **A noite nunca é preta.** Pretos levantados em azul-marinho; o fundo brilha. → ground `#070B14`, névoa `#0C1426`, nunca `#000`.
2. **Profissional contra a cidade.** Figura nítida em primeiro plano, campo de luzes desfocado atrás, lente longa. → hero com recorte do Eduardo sobre o campo de luzes, nome gigante entre os dois planos.
3. **Luzes como informação.** Pontos de luz organizados em grade comprimida pela tele. → o protagonista é um campo de pontos (canvas 2D) que muda de forma ao longo da rolagem.
4. **Procedimento em inserts.** Mann mostra o ofício em close: mãos, ferramentas. → projetos e serviços mostrados por telas reais em close (dashboard, vídeo Sankhya, diagramas de arquitetura reais).
5. **Corte seco em movimento, títulos limpos.** → sem fades genéricos entre cenas; a continuidade é o próprio campo de luz que atravessa os cortes.

## 3. Meio, grade, mundo, pôster

**Meio:** fotografia real (graduada) + tipografia + um campo de luz desenhado em canvas 2D.
*Por que não 3D:* a lente longa de Mann achata a cidade em bokeh; pontos 2D com tamanho e desfoque por
profundidade entregam isso a uma fração do custo, inclusive no celular.

**GRADE (não medido: sem stills de referência; valores a partir da pesquisa).**
- Origem da luz: a cidade (pontos frios), nunca um "glow" decorativo.
- Pretos: levantados e azuis (`#070B14`). Altas: branco-azulado (`#EEF2F8`).
- Matizes: azul-marinho, azul elétrico, cinza-aço. **Banidos:** roxo, ciano neon, laranja.
- Grão digital fino (ruído estático, 5%).
- Fotos: dessaturadas (~70%), sombras puxadas para o azul, pele preservada.

**ART.** Formas retas, linhas de 1px, cantos vivos (0–2px), materiais: vidro escuro, luz, papel de crédito
de cinema. **UI map:** botões são retângulos com régua de luz; divisórias são linhas de 1px; progresso é um
"timecode" de capítulo; rodapé são créditos finais.

**POSTER.** Gramática de cartaz suíço noturno: nome em tipo largo gigante cortado pela figura, uma linha de
crédito pequena, muito negativo. Usada no hero, na imagem OG e nos créditos.

## 4. Elenco

**Protagonista:** o campo de luzes (verbo: conectar). Estados:
1. Apagado → acende ponto a ponto (loader).
2. Cidade dispersa; o cursor do visitante conecta pontos próximos (hero).
3. Linhas aparecem entre pontos: problema → solução (posicionamento).
4. Recuado, a 25%, atrás dos serviços; vira o diagrama de integração na solução 04.
5. Alinhado numa linha do tempo horizontal (trajetória).
6. Converge e forma o monograma EF (contato): a resolução.

**Elenco de apoio:** Eduardo (recorte do retrato), telas reais do Sankhya, vídeo de produção, diagramas reais
das arquiteturas do GitHub. **Locação:** uma única noite urbana.

**Asset call (aberto):** prints em alta dos sites Aliente Sports e Adestrador John Faiz (desktop e celular).
Até lá: pôsteres tipográficos com o domínio, sem imagens falsas.

## 5. Tipografia
- Display: **Archivo** variável com eixo de largura (62–125). O nome entra condensado e se abre até expandido:
  a "lente anamórfica" que se abre. Este é o *type switch*.
- Editorial: **Instrument Serif itálico** para anos e frases de contraste (arquivo cronológico).
- Corpo: Archivo largura normal. Rótulos: JetBrains Mono, só para o timecode de capítulo.

## 6. Shot list

| Cena | Batida | Plano | Movimento / gatilho | Corte de saída |
|---|---|---|---|---|
| 00 Loader | As luzes acendem | Plano geral, preto-azul | autoplay, ≤1,4s, pulado em visitas repetidas | luzes permanecem: o hero é o mesmo plano |
| 01 Introduction | Quem é e o que faz | Retrato em plano médio contra a cidade, nome XXL entre planos | nome abre a largura (entrada); cursor conecta pontos (hover/toque) | nome sobe e sai; campo continua |
| 02 Posicionamento | "Não escrevo código por escrever" | Tipografia em plano fechado | palavras acendem com a rolagem (scrub) | corte seco para o índice de serviços |
| 03 Soluções | 4 pilares, cada um com prova | Split: índice fixo XXL + inserts reais | sticky + troca de plano por serviço; vídeo toca sozinho quando visível | luz desce para 25% |
| 04 Trabalhos | Exposição dos projetos | Lista numerada gigante + plano de detalhe | hover/foco troca a imagem; clique expande | corte para o arquivo cronológico |
| 05 Trajetória | Evolução 2019 → 2026 | Anos em serifa itálica gigante | passos por rolagem; trilho de anos clicável | campo vira linha |
| 06 Stack | Domínio técnico | Índice editorial em 5 linhas | hover destaca a categoria | — |
| 07 Sobre | O humano | Foto de formatura graduada, composição assimétrica | entrada única | — |
| 08 Contato | "Seu próximo projeto começa com uma boa conversa." | Tipo XXL centrado na marca formada pelas luzes | luzes convergem no EF | créditos finais |

**A parte da audiência:** mover o cursor (ou tocar) conecta as luzes próximas: o visitante faz, em pequeno, o
que Eduardo vende. Teclado: o foco nos dois caminhos do hero acende as conexões.

**Esqueleto:** abre alto (hero), desce para leitura (posicionamento), sobe no comercial (soluções e trabalhos),
desacelera na trajetória e no sobre, termina com a resolução do protagonista (EF) e um único pedido.

## 7. Corte acessível
`prefers-reduced-motion`: sem loader, sem deriva, campo estático em cada estado, nada escondido.
Sem JS: todo o texto está no HTML renderizado pelo React; o canvas é decorativo (`aria-hidden`).
