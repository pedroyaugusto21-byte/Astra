# Mapa Astral — documentação do projeto

**Projeto:** Mapa Astral  
**Origem:** módulo Mapa Astral extraído do Calendarium 8.1.2  
**Tipo:** aplicação web estática, executada no navegador  
**Idioma da interface:** português (Brasil)

---

## 1. Visão geral

O Mapa Astral é uma aplicação independente que reúne uma carta zodiacal interativa, cálculos de posições celestes, leituras astrológicas tradicionais e ferramentas para definir o instante e o local do mapa.

A aplicação foi isolada do Calendarium, mantendo os módulos de cálculo, os dados de estrelas e constelações, as mansões lunares, os estilos e os recursos de compartilhamento e impressão. A página abre diretamente no modo **Mapa Astral**.

> A aplicação calcula o céu para a data, hora e localização selecionadas. Ela não possui, nesta versão, um cadastro persistente de pessoas ou uma biblioteca de mapas natais salvos. “Carta Natal” é a expressão usada nos comandos de compartilhamento e impressão.

## 2. Como executar

### Opção A — abrir diretamente

1. Extraia `Mapa-Astral.zip`.
2. Abra a pasta `Mapa-Astral`.
3. Abra `index.html` em um navegador moderno.

A visualização e os cálculos principais podem funcionar ao abrir o arquivo diretamente. Alguns recursos do navegador, especialmente geolocalização, podem exigir um contexto seguro.

### Opção B — servidor local (recomendado)

Com Python instalado, abra um terminal na pasta do projeto e execute:

```bash
python -m http.server 8000
```

Acesse `http://localhost:8000`.

Para disponibilizar o projeto na internet e usar geolocalização, publique-o em um endereço HTTPS.

### Compatibilidade

O projeto utiliza HTML, CSS, JavaScript clássico, SVG, Canvas e APIs do navegador. Recomenda-se uma versão atualizada de Chrome, Edge, Firefox ou Safari. O comportamento de GPS e compartilhamento de arquivos depende do suporte e das permissões do navegador e do dispositivo.

## 3. Interface e recursos

### 3.1 Carta astral circular

A carta é desenhada em SVG e atualizada conforme o instante e o local escolhidos. Ela reúne:

- os doze signos do zodíaco;
- Sol, Lua e os cinco planetas clássicos: Mercúrio, Vênus, Marte, Júpiter e Saturno;
- Urano, Netuno e Plutão;
- Nodo Norte e Nodo Sul;
- Ascendente, Descendente, Meio do Céu e Fundo do Céu, quando há localização suficiente;
- casas astrológicas por signos inteiros, quando há Ascendente calculável;
- marcações de aspectos e conjunções relevantes;
- estrelas fixas em conjunção estreita com astros, quando disponíveis no catálogo.

Os elementos gráficos e as leituras são recalculados quando o instante ou a localização muda.

### 3.2 Controle temporal

O painel temporal permite explorar o céu em diferentes datas e horários:

- **Reproduzir:** inicia a passagem do tempo simulado;
- **Passado:** reproduz o tempo em sentido regressivo;
- **Futuro:** reproduz o tempo em sentido progressivo;
- **Agora:** retorna ao instante atual;
- **Data e hora:** permite selecionar diretamente um instante;
- **Acelerar o céu:** oferece as velocidades 1×, 1 minuto por segundo, 1 hora por segundo, 1 dia por segundo e 1 mês por segundo.

Ao pausar, o mapa permanece no instante selecionado. A carta, os cartões de leitura, a mansão lunar e a hora planetária acompanham a mudança temporal.

### 3.3 Leitura dos astros e pontos

O painel de leitura apresenta cartões expansíveis com dados calculados para o instante atual do mapa.

**Sete astros clássicos:** Sol, Lua, Mercúrio, Vênus, Marte, Júpiter e Saturno. Os cartões podem apresentar signo e posição zodiacal, movimento retrógrado ou direto, condição estacionária, dignidades essenciais, pontuação de Lilly, casa (quando disponível), conjunções, aspectos e estrelas fixas próximas.

**Planetas exteriores:** Urano, Netuno e Plutão. Apresentam posição, movimento, casa (quando disponível), conjunções, aspectos e relações com estrelas fixas. Não recebem dignidades essenciais tradicionais nem pontuação de Lilly.

**Outros pontos:** Nodo Norte médio, Nodo Sul, Ascendente, Descendente, Meio do Céu, Fundo do Céu e Parte da Fortuna. A disponibilidade dos ângulos, das casas e da Parte da Fortuna depende dos dados de localização.

Os cartões podem iniciar abertos para destacar a leitura mais relevante; o usuário pode expandir ou recolher os demais.

### 3.4 Dignidades essenciais e pontuação de Lilly

Para os sete astros clássicos, o cálculo considera cinco dignidades essenciais:

| Dignidade | Pontuação |
|---|---:|
| Domicílio | +5 |
| Exaltação | +4 |
| Triplicidade | +3 |
| Termo | +2 |
| Face | +1 |
| Detrimento | −5 |
| Queda | −4 |
| Peregrino | −5 |

A triplicidade é escolhida conforme a seita diurna ou noturna. O estado peregrino é aplicado quando o astro não possui nenhuma das cinco dignidades essenciais. O cálculo utiliza termos egípcios e faces caldeias.

A interface inclui tabelas de consulta para:

1. domicílios e exaltações;
2. triplicidades;
3. termos egípcios;
4. faces caldeias.

A pontuação segue o sistema atribuído a William Lilly em *Christian Astrology* (1647), conforme as convenções descritas no próprio código. A escolha da triplicidade da Água e os termos usados são explicitados no glossário da interface.

### 3.5 Aspectos e conjunções

O sistema identifica aspectos maiores e menores entre os pontos considerados:

| Aspecto | Ângulo |
|---|---:|
| Conjunção | 0° |
| Semissextil | 30° |
| Semiquadratura | 45° |
| Sextil | 60° |
| Quadratura | 90° |
| Trígono | 120° |
| Sesquiquadratura | 135° |
| Quincunce | 150° |
| Oposição | 180° |

Para os sete astros clássicos, o orbe é calculado pela soma das moieties individuais, segundo a lista de orbes de Lilly adotada no código. Para planetas exteriores, nodos, ângulos e Parte da Fortuna, o código utiliza uma moiety de 2,5° (orbe total de 5°). Há limites máximos por aspecto; para aspectos menores, são aplicadas frações e limites próprios definidos pelo projeto.

A leitura diferencia:

- **Exato:** orbe inferior a 1°;
- **Aplicativo:** o aspecto está se aproximando da exatidão;
- **Separativo:** o aspecto já passou da exatidão;
- **Conjunção estreita:** separação de até 2° na leitura geral; estrelas fixas são destacadas no anel quando a conjunção é de até 1°.

Os limites específicos estão implementados em `astral-calc.js` e explicados no glossário da interface.

### 3.6 Estrelas fixas e constelações

O catálogo de estrelas é utilizado para identificar estrelas próximas dos astros por longitude eclíptica. A leitura pode apresentar nome, constelação, longitude, latitude celeste, magnitude visual, astro associado e distância angular.

O catálogo de constelações também pode ser exibido como um anel gráfico:

- ligar ou desligar o anel;
- escolher entre símbolos e diagramas;
- mostrar o conjunto de 35 constelações da seleção da visualização ou todas as 88 constelações;
- consultar o catálogo de símbolos.

As posições das estrelas do catálogo J2000 recebem correção de precessão para comparação com as longitudes dos astros na data selecionada. A conjunção é avaliada pela longitude eclíptica; a latitude celeste é informativa.

**Crédito dos símbolos de constelações:** Denis Moskowitz, conforme indicado na interface e no endereço `https://www.suberic.net/~dmm/astro/constellations.html`.

### 3.7 Localização e fuso horário

O painel **Local e fuso do mapa** configura a localização usada pelo Mapa Astral. A configuração é independente da localização e do horário usados pelas demais áreas do Calendarium original.

Formas de definir o local:

- selecionar uma cidade da lista;
- digitar latitude e longitude;
- clicar no mapa-múndi;
- mover o ponto selecionado pelas setas do teclado (1° por movimento; Shift move 10°);
- solicitar a localização do aparelho por GPS;
- selecionar **Sem localização**.

As coordenadas devem respeitar os limites de latitude −90° a 90° e longitude −180° a 180°. Norte e Leste são positivos; Sul e Oeste são negativos.

O fuso horário pode ser automático ou escolhido na lista. No modo automático, o projeto usa o fuso da cidade cadastrada mais próxima quando ela está a até 600 km; caso contrário, estima um fuso nominal pela longitude. O modo cidade utiliza o fuso cadastrado para aquela cidade.

**Sem localização:** o mapa ainda pode calcular longitudes planetárias, mas não dispõe de latitude para determinar se o Sol está acima do horizonte. Por isso, Ascendente, Meio do Céu, casas por signos inteiros e Parte da Fortuna não são apresentados; a seita também pode ficar indeterminada.

O botão **Atualizar localização** solicita/atualiza a localização do aparelho. O GPS depende de permissão do usuário e de HTTPS ou `localhost` em navegadores que exigem contexto seguro.

### 3.8 Atalhos de tempo sazonal

No painel de localização há atalhos para:

- Agora;
- Solstício de junho;
- Solstício de dezembro;
- Equinócio de março;
- Equinócio de setembro.

Os atalhos levam ao meio-dia local do dia 20 ou 21 correspondente no ano do mapa. O controle temporal do Mapa Astral continua sendo a referência para a simulação.

### 3.9 Mansões Lunares

A seção Mansões Lunares identifica qual das 28 mansões está ocupada pela Lua no instante selecionado.

- Cada mansão ocupa 360°/28 do zodíaco, aproximadamente 12°51′26″.
- A contagem começa em 0° de Áries.
- A interface informa a mansão atual, a posição zodiacal da Lua e o progresso percorrido dentro da mansão.
- A seção acompanha o controle temporal do mapa.

Os nomes e dados das mansões são mantidos em `mansoes-dados.js`; os cálculos e a apresentação estão em `mansoes-lunares.js`.

### 3.10 Horas planetárias

O cartão de hora planetária divide o período entre nascer e pôr do Sol em 12 horas desiguais e o período entre pôr do Sol e o nascer seguinte em outras 12 horas desiguais.

A leitura pode apresentar:

- regente planetário do dia;
- número da hora planetária;
- regente da hora atual;
- início e fim da hora;
- duração da hora;
- mostrador circular das 24 horas.

A sequência segue a ordem caldeia dos planetas. O cálculo depende de nascer e pôr do Sol para a localização e a data selecionadas. Em situações polares ou quando os eventos solares não podem ser calculados, o cartão informa a indisponibilidade.

### 3.11 Compartilhar e imprimir

**Compartilhar Carta Natal (imagem):** gera um arquivo PNG no próprio aparelho com a carta, a data, a hora, o local, o fuso e as posições dos astros. Quando o navegador e o dispositivo oferecem compartilhamento de arquivos, a imagem pode ser enviada ao menu nativo de compartilhamento; caso contrário, é baixada.

**Imprimir Carta Natal:** prepara a mesma imagem em uma janela separada e abre a caixa de impressão do navegador.

A imagem contém dados do mapa que estiver aberto. O usuário deve verificar data, hora e local antes de compartilhar. A geração da imagem é local; o recurso não envia o mapa a um servidor.

---

## 4. Convenções de cálculo e precisão

Os cálculos são realizados localmente por JavaScript. Não há consulta em tempo real a um serviço externo de efemérides.

### 4.1 Efemérides

A documentação técnica interna do módulo declara a faixa de validade de **1800 a 2050**:

- Sol: série de baixa precisão de Meeus, capítulo 25;
- Lua: série truncada de Meeus, capítulo 47;
- planetas: elementos keplerianos de Standish & Williams/JPL, tabela 8.10.2;
- nodo lunar: nodo médio;
- Ascendente e Meio do Céu: tempo sideral médio, sem nutação.

O programa continua calculando fora de 1800–2050, mas exibe um aviso de efemérides aproximadas fora da faixa declarada.

As posições não incluem todos os refinamentos de efemérides de alta precisão: o código documenta que não aplica nutação, aberração nem tempo-luz e trata UT como TT. A Lua, por utilizar uma série truncada, é particularmente sensível à precisão do horário.

### 4.2 Localização e latitudes elevadas

Ascendente e Meio do Céu dependem de data, hora, latitude e longitude. Em latitudes com módulo superior a 66,5°, o código alerta que o Ascendente e o Meio do Céu podem ficar instáveis e que a interpretação das casas por signos inteiros deve ser feita com cautela.

### 4.3 Natureza da interpretação

As dignidades, os aspectos, as horas planetárias e as mansões lunares são interpretações e convenções astrológicas implementadas pelo projeto. Não devem ser confundidas com medições físicas ou previsões científicas.

---

## 5. Estrutura técnica do projeto

A aplicação é organizada em scripts clássicos carregados na ordem definida no final de `index.html`.

| Arquivo | Responsabilidade principal |
|---|---|
| `index.html` | Estrutura da página, painéis, controles e ordem de carregamento |
| `ouranos.js` | Orquestração da esfera celeste, estado da visualização e integração do modo astral |
| `ouranos-calc.js` | Cálculos astronômicos, posições, projeções e geração do SVG da carta |
| `ouranos-data.js` | Dados de estrelas, constelações e catálogos usados pela esfera |
| `astral.js` | Relógio do mapa, controles temporais, inicialização e integração dos cartões |
| `astral-calc.js` | Dignidades, aspectos, efemérides complementares, nodos, ângulos, casas, Parte da Fortuna e horas planetárias |
| `astral-vista.js` | Cartões de leitura, tabelas, glossário, marcações e elementos SVG da carta |
| `coelum-local.js` | Seleção de cidades, coordenadas, GPS, mapa-múndi e aplicação da localização |
| `coelum-mapa.js` | Desenho e interação do mapa-múndi |
| `coelum-tz.js` | Tratamento e apresentação de fusos horários |
| `coelum-constelacoes.js` | Anel e modos de exibição das constelações |
| `mansoes-dados.js` | Dados das 28 mansões lunares |
| `mansoes-lunares.js` | Cálculo, acompanhamento temporal e apresentação da mansão da Lua |
| `compartilhar-mapa.js` | Geração PNG, compartilhamento e impressão |
| `astral.css` | Estilos específicos dos painéis e leituras astrológicas |
| `calendarium.css` | Estilos herdados da interface original do Calendarium |
| `coelum.css` | Estilos de localização e visualização celeste |
| `mansoes.css` | Estilos da seção de mansões lunares |
| `responsivo.css` | Regras fluidas para celular, tablet e desktop, grades adaptativas e prevenção de transbordamento horizontal |
| `fonts.css` | Declaração das fontes locais |
| `fonts/` | Arquivos de fontes incluídos no projeto |
| `assets/` | Imagens e monogramas da identidade visual |
| `simbolos/` e `diagramas/` | Recursos gráficos de constelações |

### 5.1 Adaptação a telas

A folha `responsivo.css` é carregada por último para complementar os estilos herdados sem alterar os módulos de cálculo. O layout usa largura fluida, limites máximos de leitura e pontos de adaptação para telas estreitas, médias e largas. Em celulares, os cartões passam a uma coluna, os campos de localização ficam empilhados e os controles podem quebrar linha; em tablets e desktops, as grades aproveitam o espaço disponível. A carta SVG mantém proporção e largura máxima, tabelas extensas podem rolar dentro do próprio bloco e os elementos internos aceitam quebra de texto para evitar rolagem horizontal da página.

### 5.2 Fluxo simplificado

1. `index.html` carrega os dados e módulos de cálculo.
2. `ouranos.js` inicializa a visualização celeste e o modo Mapa Astral.
3. `astral.js` cria o relógio e os controles temporais.
4. `ouranos-calc.js` e `astral-calc.js` calculam as posições e os dados astrológicos.
5. `astral-vista.js` transforma os resultados em SVG, cartões, tabelas e glossário.
6. `coelum-local.js` aplica as configurações de localização e fuso.
7. `mansoes-lunares.js` atualiza a mansão correspondente à longitude lunar.
8. `compartilhar-mapa.js` gera a imagem para compartilhamento ou impressão.

### 5.2 Dependências externas

A aplicação foi preparada como projeto estático e inclui localmente suas folhas de estilo, fontes, imagens, símbolos e scripts de cálculo. Não há etapa de compilação ou instalação de pacotes necessária para abrir a página.

O uso de APIs do navegador (por exemplo, geolocalização, compartilhamento e impressão) depende do navegador, do dispositivo, das permissões e do contexto de execução.

## 6. Privacidade e dados

- O cálculo do mapa ocorre no navegador.
- O recurso de GPS solicita permissão quando acionado.
- A localização simulada do Mapa Astral é separada das demais áreas do Calendarium original.
- O projeto independente não inclui autenticação, sincronização em nuvem ou banco de dados de mapas natais.
- A imagem de compartilhamento é gerada localmente; data, hora e local ficam visíveis para quem receber o PNG.

## 7. Limitações conhecidas

1. **Faixa das efemérides:** 1800–2050 é o intervalo declarado pelo código; fora dele aparece um aviso.
2. **Precisão astronômica:** trata-se de cálculo aproximado, não de efemérides profissionais de alta precisão.
3. **Sem latitude:** não é possível calcular Ascendente, Meio do Céu, casas e Parte da Fortuna de forma completa.
4. **Regiões polares:** ângulos e casas podem ser instáveis acima de 66,5° de latitude em módulo.
5. **Horas planetárias:** dependem dos horários calculáveis de nascer e pôr do Sol; podem ficar indisponíveis em condições polares.
6. **GPS:** exige permissão e, em geral, HTTPS ou `localhost`.
7. **Compartilhamento:** o menu nativo de compartilhamento de arquivos não está disponível em todos os navegadores; nesses casos o projeto oferece o download do PNG.
8. **Cadastro de mapas:** não há cadastro de pessoas, salvamento de cartas natais ou comparação entre mapas nesta versão.

## 8. Manutenção e evolução

Ao modificar o projeto:

- mantenha a ordem de carregamento dos scripts no `index.html`;
- preserve os nomes dos elementos DOM que os módulos procuram por `id`;
- mantenha os arquivos de fontes, símbolos e diagramas junto do projeto;
- teste a aplicação com e sem localização;
- teste datas dentro e fora de 1800–2050;
- verifique o relógio nos sentidos passado e futuro, os cartões, as mansões lunares e as horas planetárias;
- teste o compartilhamento e a impressão em mais de um navegador;
- ao alterar cálculos, atualize também o glossário e esta documentação.

## 9. Créditos e origem

Este projeto foi derivado do módulo Mapa Astral do **Calendarium 8.1.2**, fornecido pelo proprietário do projeto, e isolado em uma aplicação independente. A identidade visual e os recursos gráficos originais foram mantidos quando aplicáveis.

Os símbolos caligráficos das constelações são creditados a **Denis Moskowitz**, com referência apresentada na própria interface. As licenças e atribuições dos arquivos de fontes estão listadas em `fonts/LICENCAS.md`.

---

**Documento:** documentação funcional e técnica do projeto Mapa Astral.  
**Arquivo de entrada:** `index.html`.
