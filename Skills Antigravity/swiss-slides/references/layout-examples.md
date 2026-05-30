# Exemplos de Layouts para Slides no Estilo Swiss Design

Esta seção oferece exemplos de como descrever layouts de slides para a ferramenta `slides`, aplicando os princípios do Swiss Design, como o uso de grids e espaço negativo.

## Exemplo 1: Slide de Título Simples

```markdown
---
slide_title: "Título da Apresentação"
slide_number: 1
layout: |
  grid-template-columns: 1fr 3fr 1fr;
  grid-template-rows: 1fr 2fr 1fr;
  display: grid;
---

# {{slide_title}}

<div style="grid-column: 2; grid-row: 2; text-align: center;">
  <h1 style="font-family: 'Helvetica Neue', Helvetica, Arial, sans-serif; font-weight: bold; font-size: 4em;">{{slide_title}}</h1>
  <p style="font-family: 'Helvetica Neue', Helvetica, Arial, sans-serif; font-size: 1.5em; margin-top: 20px;">Subtítulo Impactante</p>
</div>
```

**Explicação:**
-   O layout utiliza um grid de 3 colunas e 3 linhas, com a coluna central sendo maior para o conteúdo principal.
-   O título e subtítulo são centralizados na área do conteúdo, aproveitando o espaço negativo nas laterais e superior/inferior.
-   Fontes sans-serif são especificadas diretamente no estilo.

## Exemplo 2: Slide de Conteúdo com Imagem e Texto

```markdown
---
slide_title: "Princípios do Swiss Design"
slide_number: 2
layout: |
  grid-template-columns: 1fr 2fr 2fr 1fr;
  grid-template-rows: 1fr 4fr 1fr;
  display: grid;
---

<div style="grid-column: 2; grid-row: 2;">
  <h2 style="font-family: 'Helvetica Neue', Helvetica, Arial, sans-serif; font-weight: bold; font-size: 2.5em;">{{slide_title}}</h2>
  <ul style="font-family: 'Helvetica Neue', Helvetica, Arial, sans-serif; font-size: 1.2em; line-height: 1.6;">
    <li>Clareza e Legibilidade</li>
    <li>Uso de Grids</li>
    <li>Tipografia Sans-Serif</li>
    <li>Minimalismo</li>
  </ul>
</div>

<div style="grid-column: 3; grid-row: 2; display: flex; align-items: center; justify-content: center;">
  <img src="./assets/grid_example.png" alt="Exemplo de Grid" style="max-width: 90%; max-height: 90%; object-fit: contain;">
</div>
```

**Explicação:**
-   Grid de 4 colunas, com as duas centrais para conteúdo.
-   Texto à esquerda e imagem à direita, ambos alinhados ao grid.
-   Espaço negativo é mantido nas bordas e entre os blocos de conteúdo.

## Exemplo 3: Slide de Dados/Gráfico

```markdown
---
slide_title: "Análise de Dados"
slide_number: 3
layout: |
  grid-template-columns: 1fr 4fr 1fr;
  grid-template-rows: 1fr 4fr 1fr;
  display: grid;
---

<div style="grid-column: 2; grid-row: 2;">
  <h2 style="font-family: 'Helvetica Neue', Helvetica, Arial, sans-serif; font-weight: bold; font-size: 2.5em; margin-bottom: 30px;">{{slide_title}}</h2>
  <p style="font-family: 'Helvetica Neue', Helvetica, Arial, sans-serif; font-size: 1.2em; margin-bottom: 20px;">Gráfico de barras mostrando a distribuição de dados.</p>
  <!-- Placeholder para um gráfico gerado por Chart.js ou similar -->
  <div id="chart-container" style="width: 100%; height: 300px; background-color: #f0f0f0; display: flex; align-items: center; justify-content: center; font-family: 'Helvetica Neue', Helvetica, Arial, sans-serif;">
    [Seu Gráfico Aqui]
  </div>
</div>
```

**Explicação:**
-   Grid simples com uma grande área central para o gráfico e seu contexto.
-   Foco na clareza dos dados, com tipografia limpa para legendas e títulos do gráfico.
-   Espaço negativo ao redor do gráfico para destacá-lo.

**Nota:** Ao usar a ferramenta `slides`, você pode incorporar CSS inline ou referenciar estilos para aplicar a tipografia e o layout desejados. O uso de `grid-template-columns` e `grid-template-rows` no campo `layout` do frontmatter do Markdown é fundamental para definir a estrutura do grid de cada slide.
