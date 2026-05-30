---
slide_title: "[Título da Apresentação]"
slide_number: 1
layout: |
  grid-template-columns: 1fr 4fr 1fr;
  grid-template-rows: 1fr 4fr 1fr;
  display: grid;
---

<div style="grid-column: 2; grid-row: 2; text-align: center;">
  <h1 style="font-family: 'Helvetica Neue', Helvetica, Arial, sans-serif; font-weight: bold; font-size: 4em;">{{slide_title}}</h1>
  <p style="font-family: 'Helvetica Neue', Helvetica, Arial, sans-serif; font-size: 1.5em; margin-top: 20px;">[Subtítulo da Apresentação]</p>
</div>

---
slide_title: "[Seção 1: Título]"
slide_number: 2
layout: |
  grid-template-columns: 1fr 2fr 2fr 1fr;
  grid-template-rows: 1fr 4fr 1fr;
  display: grid;
---

<div style="grid-column: 2; grid-row: 2;">
  <h2 style="font-family: 'Helvetica Neue', Helvetica, Arial, sans-serif; font-weight: bold; font-size: 2.5em;">{{slide_title}}</h2>
  <p style="font-family: 'Helvetica Neue', Helvetica, Arial, sans-serif; font-size: 1.2em; line-height: 1.6; text-align: left;">
    [Texto conciso sobre o tópico da seção. Lembre-se: menos é mais no Swiss Design. Use frases curtas e diretas.]
  </p>
  <ul style="font-family: 'Helvetica Neue', Helvetica, Arial, sans-serif; font-size: 1.2em; line-height: 1.6; text-align: left; margin-top: 20px;">
    <li>[Ponto chave 1]</li>
    <li>[Ponto chave 2]</li>
    <li>[Ponto chave 3]</li>
  </ul>
</div>

<div style="grid-column: 3; grid-row: 2; display: flex; align-items: center; justify-content: center;">
  <!-- Imagem relevante e de alta qualidade. Ex: ./assets/imagem_secao1.png -->
  <img src="[caminho/para/sua/imagem.png]" alt="[Descrição da Imagem]" style="max-width: 90%; max-height: 90%; object-fit: contain;">
</div>

---
slide_title: "[Seção 2: Título]"
slide_number: 3
layout: |
  grid-template-columns: 1fr 4fr 1fr;
  grid-template-rows: 1fr 4fr 1fr;
  display: grid;
---

<div style="grid-column: 2; grid-row: 2;">
  <h2 style="font-family: 'Helvetica Neue', Helvetica, Arial, sans-serif; font-weight: bold; font-size: 2.5em; margin-bottom: 30px;">{{slide_title}}</h2>
  <p style="font-family: 'Helvetica Neue', Helvetica, Arial, sans-serif; font-size: 1.2em; margin-bottom: 20px;">
    [Texto explicativo para dados ou gráficos. Mantenha a objetividade.]
  </p>
  <!-- Placeholder para um gráfico ou tabela. Priorize a clareza e a simplicidade visual. -->
  <div id="data-visualization" style="width: 100%; height: 300px; background-color: #f0f0f0; display: flex; align-items: center; justify-content: center; font-family: 'Helvetica Neue', Helvetica, Arial, sans-serif;">
    [Seu Gráfico ou Tabela Aqui]
  </div>
</div>

---
slide_title: "[Conclusão]"
slide_number: 4
layout: |
  grid-template-columns: 1fr 4fr 1fr;
  grid-template-rows: 1fr 2fr 1fr;
  display: grid;
---

<div style="grid-column: 2; grid-row: 2; text-align: center;">
  <h2 style="font-family: 'Helvetica Neue', Helvetica, Arial, sans-serif; font-weight: bold; font-size: 3em;">{{slide_title}}</h2>
  <p style="font-family: 'Helvetica Neue', Helvetica, Arial, sans-serif; font-size: 1.8em; margin-top: 20px;">
    [Mensagem final ou Call to Action. Clara e impactante.]
  </p>
</div>
