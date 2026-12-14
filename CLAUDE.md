# Portfólio

Site estático em HTML, CSS e TypeScript, sem framework de frontend, em português (`/`) e inglês (`/en/`). O Vite compila o TypeScript e monta o HTML; o navegador recebe uma página pronta, já no idioma certo.

## Regras gerais

- **Nenhum comentário no código**, em nenhum arquivo: TypeScript, CSS, HTML, SVG, build ou configuração. Deixe a intenção nos nomes. O que o código não consegue dizer vai para "O que o código não explica", neste arquivo.
- **Nenhum README nem pasta de documentação.** Este arquivo é a única documentação. Ao mudar algo descrito aqui, atualize-o.
- Não adicione frameworks nem dependências de produção.
- Imagens, ícones e fontes ficam só em `src/assets/`, uma versão de cada, já no tamanho de uso. `dist/` é gerado pelo build: não edite.
- Rode `npm run build` antes de concluir uma alteração.

## Comandos

Requer Node.js 22.12 ou superior.

| Comando | O que faz |
| --- | --- |
| `npm install` | Instala as dependências de desenvolvimento |
| `npm run dev` | Servidor local com recarga automática |
| `npm run dev -- --host` | O mesmo, acessível por um celular na mesma Wi-Fi |
| `npm run build` | Checa os tipos e gera o site em `dist/` |
| `npm run preview` | Abre o conteúdo de `dist/` localmente |
| `npm run typecheck` | Só checa os tipos |

Para publicar, envie o conteúdo de `dist/` para qualquer hospedagem estática. Os caminhos são relativos, então funciona na raiz do domínio ou em uma subpasta.

## Estrutura

```
index.html        <head> e a ordem das seções
src/
├─ content/       Dados que não mudam com o idioma: links, datas, logos, ordem
├─ locales/       Todo o texto, um arquivo por idioma
├─ sections/      Blocos da página (header, hero, tecnologias, timeline, projetos, contato, rodapé)
├─ components/    Peças usadas dentro das seções
├─ motion/        Peças das animações: laço de ambiente, grade, sorteio, leitura de variáveis do CSS
├─ styles/        Tokens, base, layout e utilitários
├─ assets/        Fontes, imagens e ícones, o único lugar deles
└─ main.ts        Inicializa os comportamentos
build/            Plugin do Vite que monta uma página por idioma
```

Cada seção ou componente é uma pasta com os próprios arquivos (`.html`, `.css` e, se houver comportamento, `.ts`).

## Textos

- Tom profissional, de exposição de trabalho, com fatos concretos. Nem conversa, nem frase de efeito, nem texto genérico de IA.
- Não cite o nome de clientes nem detalhes que os identifiquem.
- Não invente dados, números ou resultados.
- Todo texto muda em todos os idiomas: `src/locales/pt-BR.ts` e `en-US.ts`.

## Tarefas comuns

**Mudar um texto:** edite os arquivos de `src/locales/`. `profile.role` e `profile.summary` também aparecem em buscas e links compartilhados. `profile.expertise` são as linhas na tela do monitor. `sections` são os títulos, também usados no menu.

**Trocar nome ou links:** edite `src/content/profile.ts`. O header usa `shortName`. O ano do rodapé se atualiza sozinho, a partir de `since`.

**Adicionar experiência ou formação:**

1. Inclua um item em `src/content/experience.ts` ou `education.ts`, na posição em que deve aparecer, com uma `key` em inglês. As datas são `AAAA/MM`, e `end` é `null` enquanto estiver em andamento.
2. Inclua os textos em cada arquivo de `src/locales/`, usando a `key` como nome. `summary` aparece no card fechado e dá lugar a `description` quando ele abre. `highlights` e `stack` podem ser listas vazias: o bloco some.

**Adicionar um idioma:**

1. Copie `src/locales/en-US.ts`, por exemplo para `es-ES.ts`, e mude o nome da constante para `esES`.
2. Traduza os textos e preencha `lang`, `name` (o idioma escrito nele mesmo, que vira o link) e `path` (a pasta da página, com barra no fim: `'es/'`).
3. Inclua o idioma na lista de `src/locales/index.ts`.

A página e os links no header saem sozinhos. Com três idiomas, falta espaço no header entre 641 e 694px e no celular deitado: ajuste `site-header.css`. As fontes só têm letras latinas.

**Adicionar um projeto:**

1. Crie um componente que explique o projeto sem palavras, como `disk-scan`. Pode ser uma animação ou só uma imagem. Ele ocupa a largura toda: cerca de 220px de altura no desktop e 16:9 no celular.
2. Inclua um item em `src/content/projects.ts`, com uma `key` em inglês e o nome do componente em `visual`, e os textos dele em cada arquivo de `src/locales/`, usando a `key` como nome.

Com um projeto só, o desktop mostra tudo. A partir de dois, cada um mostra nome, resumo e demonstração, e o resto abre em "mostrar detalhes". Deixe de três a cinco, os melhores primeiro; os outros ficam no GitHub.

**Adicionar uma tecnologia:**

1. Salve o logo em `src/assets/icons/technologies/`, como SVG de 32×32 em pixel art com `currentColor`.
2. Agrupe a parte que se move em um `<g>` com a classe do gesto: `idle-flash` (acende), `idle-dip` (apaga), `idle-hop` (salta) ou `idle-sway` (balança).
3. Inclua um item em `src/content/technologies.ts`, com o nome do arquivo em `icon`. A grade foi feita para 8 itens; com outra quantidade, revise `technologies.css`.

**Adicionar uma seção:** siga o exemplo de `src/sections/projects/`.

1. Crie os dados em `src/content/` e os textos em `src/locales/`, com o título em `sections`. Junte os dois em `sections`, dentro de `siteContent` (`src/content/index.ts`). O menu segue a ordem dessa lista.
2. Envolva o template em `{{#> section}}…{{/section}}`, que traz o título e a âncora.
3. Chame a seção em `index.html`, na mesma ordem do menu.

**Criar um componente:**

1. Crie `src/components/nome/nome.html` e `nome.css`.
2. Importe o CSS em `src/styles/main.css`, na camada `components`, depois dos componentes que ele usa.
3. Use `{{> nome}}` em qualquer template.

## Regras de design

A página é uma sala escura, iluminada por um monitor que enxerga. Quatro regras sustentam essa ideia:

1. **Uma fonte de luz.** Só o monitor do hero ilumina. O fundo tem um único efeito, a névoa: poeira que fica avermelhada ao passar por essa luz. Não some outro padrão a ela.
2. **Colchete é clicável.** Use `.bracketed` em links e botões, nunca em texto comum. O menu dispensa: ali, todo item é uma seção. O link de idioma usa, porque leva a outra página.
3. **Canto em L é alvo.** `.reticle` é a mira do detector. Marca o erro no monitor, a foto recuperada pelo Argos e qualquer controle sob o mouse, em foco ou tocado, inclusive no menu. No celular, marca também o card no meio da tela.
4. **Só o ambiente se move sozinho.** Devagar e em passos. Textos, botões e cards só se movem na abertura ou em resposta a uma ação.

Cada movimento de ambiente tem um peso, para não competirem entre si:

| Onde | Movimento | Peso |
| --- | --- | --- |
| Monitor | O tecido passa e a mira segue os erros | Principal na abertura |
| Disco do Argos | A leitura varre os blocos e remonta a foto | Principal na seção de projetos |
| Logos | Um por vez, 1 a 3 pixels | Secundário |
| Névoa | Manchas de pontos que derivam pelo fundo | Quase imperceptível |

Antes de acrescentar um rótulo, uma borda ou um efeito, veja se ele informa algo. Se não informar, deixe de fora.

## Celular

No desktop, a pessoa está na sala, olhando o monitor. No celular, está de cara com ele. O conteúdo é o mesmo, mas a disposição é outra:

- **Abertura:** o monitor ocupa a largura do texto e traz o nome dentro dele. Cargo e botões cabem na primeira tela, e o começo do resumo convida a rolar.
- **Menu:** uma barra no pé da tela, ao alcance do polegar. Sem o logo, quem leva ao topo é o rodapé.
- **Idioma:** no topo da página, acima do monitor. Na barra, não caberia em 320px, e um toque errado trocaria a página inteira.
- **Mira:** sem mouse, quem a move é a rolagem. O card que passa pelo meio da tela é enquadrado (`data-aimed`, em `components/reticle/scroll-aim.ts`).
- **Cards:** experiência, formação e projetos abrem do mesmo jeito (`components/disclosure/`). Fechado, o card inteiro é o botão. Aberto, só o `[−]`, para o texto poder ser selecionado.
- **Argos:** mapa e foto dividem o mesmo quadro. A leitura cruza o mapa e, na volta, a foto toma o lugar dele.
- **Textos curtos:** títulos, instituições e endereços quebram no mesmo ponto em qualquer celular. Ao mudar um, confira em 320 e 430px de largura, em cada idioma.

Há só três condições, e nenhuma outra deve ser criada sem necessidade:

| Condição | Onde vale |
| --- | --- |
| `(max-width: 640px)`, com `(orientation: portrait)` na abertura e no menu | Celular em pé |
| `(max-height: 480px) and (orientation: landscape)` | Celular deitado |
| `(max-width: 900px)` | Tablet |

## Convenções

### HTML

- Os templates usam [Handlebars](https://handlebarsjs.com/), executado só no build. Cada `.html` de `sections/` e `components/`, e cada `.svg` de `assets/icons/`, vira um partial com o nome do arquivo. Nomes repetidos interrompem o build.
- Um campo inexistente em um template também interrompe o build (`strict`).
- Nenhum texto fica no template. Os rótulos da interface estão em `ui`, em `src/locales/`, e são usados com `{{@root.ui.nome}}`.
- Não monte frases com pedaços ("ver" + nome + "de"): a ordem das palavras muda com o idioma. Para completar um rótulo, use dois-pontos: "mostrar detalhes: Argos".
- Âncoras (`#projects`) são em inglês e iguais em todos os idiomas. É o que mantém a seção ao trocar de idioma.

### CSS

- Classes em BEM: `.timeline-item__title`, `.button--large`.
- Cores, tamanhos de fonte, espaçamentos e transições vêm dos tokens em `src/styles/tokens/`. Componentes usam os tokens semânticos (`--text-muted`), não a paleta (`--rose-400`).
- São seis tamanhos de fonte e oito espaçamentos. A exceção é o texto da tela do monitor, em `cqw`, que escala com a imagem.
- As camadas em `main.css` definem a prioridade: `tokens`, `base`, `layout`, `components`, `sections`, `utilities`. A última vence. Não use `!important` nem `style` inline.
- Só a abertura (hero e tecnologias) ocupa a altura da tela; as demais seções têm a altura do conteúdo. A altura do header fixo é `--header-height`, em `tokens/layout.css`, e não muda com a rolagem. `--header-clearance` é a distância até o título ao navegar para uma seção; `--header-bottom`, o que o header cobre no pé da tela.
- Se o menu ganhar um item, confira se ele ainda cabe em uma linha com 320, 568 e 641px de largura, em cada idioma.
- Efeito de `:hover` fica dentro de `@media (hover: hover)`. No toque, ele ficaria preso ao último controle tocado.
- Enfeites (colchetes, miras, marcadores) são pseudo-elementos, para não poluir o HTML nem a leitura por leitores de tela.

### TypeScript

- Todo TypeScript segue a skill `typescript-patterns-enforcer`. Use-a ao escrever ou alterar um `.ts`.
- Onde a skill pede um comentário (regex, `as`, tipo complexo), refaça o código para não precisar dele: aqui não há comentários. `as const` pode.
- Sem `for` nem `while`: use `map`, `filter`, `reduce` e `forEach`. Para percorrer uma grade de pixels, use `gridCells`, de `src/motion/grid.ts`.
- Em cada arquivo, nesta ordem: tipos, constantes, funções auxiliares e, por último, a função exportada.
- Só para comportamento. Antes de escrever um script, veja se HTML ou CSS resolvem: "mostrar detalhes", por exemplo, é um `<details>` (`components/disclosure/`).
- Cada módulo exporta uma função `init...`, chamada em `main.ts`.
- O script altera atributos (`data-state`, `aria-current`) e o CSS cuida da aparência. As exceções são o tecido do monitor, o disco do Argos e a névoa, desenhados em `<canvas>` com as cores definidas no CSS e lidas por `variableReader`, de `src/motion/css-variables.ts`.
- Animação que se repete usa `runAmbient`, de `src/motion/ambient-loop.ts`. Ele respeita o movimento reduzido e para quando o elemento sai da tela. Devolve uma função que redesenha: chame-a depois de mudar o tamanho de um `<canvas>` que tenha `drawStill`.
- O português é o idioma de referência: `Locale` é o tipo dele. Se faltar um texto em outro idioma, o build para e diz qual.
- Imports locais incluem a extensão `.ts`, exigência do carregamento nativo da configuração do Vite.
- Constantes numéricas dizem a unidade no nome: `HOLD_FRAMES`, `SOLID_AFTER_PX`.

### Acessibilidade

- Sem JavaScript, todo o conteúdo continua legível e os detalhes abrem.
- Com movimento reduzido, nenhuma animação roda: a página já aparece no estado final.
- Não há botão de pausa, por decisão de design: as animações de ambiente são constantes. Com isso o site não atende ao critério 2.2.2 da WCAG, que pede um controle para movimento com mais de 5 segundos. Por isso elas precisam continuar discretas e respeitar o movimento reduzido.
- Nada pisca mais de três vezes por segundo.
- Texto com contraste mínimo de 4,5:1 e controles com pelo menos 44px de altura (`--touch-target`).

### Nomes

Arquivos e identificadores em inglês; arquivos em kebab-case. Conteúdo e documentação em português.

## O que o código não explica

Trechos que parecem arbitrários ou inúteis, mas têm motivo. Leia antes de mexer neles.

**Build**

- `build/html-templates.ts`: as páginas das subpastas (`en/index.html`) não existem em disco. `resolveId` e `load` devolvem o mesmo `index.html` para todas. No servidor local, só `originalUrl` guarda a pasta pedida.
- O plugin roda com `order: 'pre'` para o Vite resolver depois as imagens citadas nos partials.
- `modulePreload.polyfill` é `false` porque há um único módulo JavaScript.

**Monitor (`hero.css`, `fabric-scan.ts` e `flaws.ts`)**

- `inset` de `.hero__screen` é a área do vidro na imagem do monitor. Trocar a imagem exige medir de novo.
- `COLUMNS` (96) e `ROWS` (73) se repetem em `--column` e `--row`, no CSS. Mude os dois juntos.
- `BAND_SPACING_ROWS` é múltiplo de `TWILL_REPEAT` para a sarja emendar. As faixas escuras existem porque, sem elas, o tecido pareceria parado.
- As falhas formam uma esteira: a que passa de `EXIT_ROW` volta para o começo da fila, em outra posição.
- `EXIT_ROW` é a altura em que a máscara do CSS já escondeu o tecido. `LOCK_TO_ROW` solta a mira antes de ela tocar no texto.
- Em `DRAWINGS`, `o` é furo, `-` é fio solto e `.` é tecido intacto.
- A sombra do nome aponta para longe do monitor: à esquerda no desktop, para cima em uma coluna.
- `--above-monitor` e `--below-monitor` são o que precisa caber na primeira tela do celular, além do monitor.

**Disco do Argos (`disk-scan`)**

- A figura começa com `hidden` e só aparece pelo script, porque sem JavaScript os quadros ficariam vazios.
- Tudo é medido em `--block`; o script calcula quantas colunas cabem.
- Em `disk-blocks.ts`, os fragmentos são inseridos no disco, e não sorteados até caber. Com sorteio, um disco oculto ou estreito nunca teria espaço, e a página travaria.
- Em `photo.ts`, as camadas vão da frente para o fundo: a primeira que cobre o pixel define a cor.
- Com movimento reduzido, no celular, o quadro mostra metade mapa e metade foto.

**Outros componentes**

- `disclosure`: o card hospedeiro precisa de `position: relative` e de espaço reservado com `--toggle-width`. `--toggle-inset` muda o canto do botão.
- `project.css`: `:only-of-type` detecta o projeto único, que aparece aberto no desktop. A regra fica dentro de `@supports selector(::details-content)`; sem esse recurso, o botão continua. A margem lateral negativa evita que a abertura corte a mira do botão.
- `reticle.css`: o contorno transparente no foco reaparece nos modos de alto contraste do sistema. `--reticle-from` e `--reticle-to` definem de onde a mira parte e onde ela para.
- `scroll-aim.ts`: `enableActiveStateInSafari` escuta toques sem fazer nada porque o Safari do iPhone só aplica `:active` assim.
- `haze.ts`: `BAYER_THRESHOLDS` é a matriz de Bayer 4×4, a ordem em que os pontos acendem conforme o tom sobe.
- `technologies.ts`: cada logo tem a vez por 1 segundo, e `--motion-idle` precisa caber nela. `BOOT_DELAY_TURNS` espera a abertura terminar.
- `site-header.css`: o header transparente no topo depende de `(scripting: enabled)`; sem JavaScript, ele é sempre sólido.
- `site-header.css`: no celular, `--nav-bleed` estende o fundo da barra para além do pé da tela. Sem isso, quando o limite da tela cai no meio de um pixel (zoom), o conteúdo vaza em uma linha fina abaixo da barra.
- `site-header.ts`: `destination` segura a seção escolhida até a rolagem terminar, senão o menu piscaria nas seções do caminho. O `setTimeout` de `SCROLL_START_MS` a solta quando a página já estava no lugar e não haverá `scrollend`. No pé da página, a linha de leitura desce até as últimas seções, que não têm rolagem para chegar a ela.
- `site-footer.ts`: quem calcula o ano é o navegador, porque a página publicada não muda sozinha.

**Base**

- `main.css`: entre os componentes, primeiro as peças básicas e depois as que as usam. A ordem decide empates dentro da camada.
- `utilities.css`: a regra de `::details-content` fica separada porque, onde o seletor não existe, ela invalidaria a lista inteira.
- `base.css`: `interpolate-size` permite animar a altura até `auto`.
- `layout.css`: `isolation` e `overflow-x: clip` em `.page` mantêm a luz do monitor atrás do conteúdo e sem rolagem lateral.
- `ambient-loop.ts` usa `setInterval`, e não `requestAnimationFrame`: com poucos quadros por segundo, acordar a página 60 vezes só gastaria bateria.
- As fontes vêm do Google Fonts (subset latin) e são servidas pelo próprio site.
