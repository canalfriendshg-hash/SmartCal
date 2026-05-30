---
name: swiss-slides
description: Criação de slides com os princípios do Swiss Design (Estilo Tipográfico Internacional), focando em clareza, objetividade, grids, tipografia sans-serif e uso de espaço negativo. Use para gerar apresentações profissionais e minimalistas.
license: Complete terms in LICENSE.txt
---

# Skill: Swiss Slides

Esta skill guia a criação de apresentações que aderem aos princípios do Swiss Design, também conhecido como Estilo Tipográfico Internacional. O objetivo é produzir slides com alta legibilidade, clareza e uma estética minimalista e funcional.

## Princípios Fundamentais do Swiss Design para Slides

Para garantir que sua apresentação siga o Swiss Design, foque nos seguintes pilares:

1.  **Sistema de Grid:** Utilize um sistema de grid rigoroso para organizar e alinhar todos os elementos visuais. Isso garante consistência, equilíbrio e uma estrutura clara. O espaço negativo (espaço em branco) é tão importante quanto o conteúdo, ajudando a focar a atenção.

2.  **Tipografia:** Priorize fontes **sans-serif** (como Helvetica, Arial, Univers) para máxima legibilidade. Estabeleça uma hierarquia tipográfica clara usando variações de tamanho e peso (bold, regular) para diferenciar títulos, subtítulos e corpo de texto. O alinhamento do texto deve ser preferencialmente à esquerda, sem justificação.

3.  **Cores e Imagens:** Opte por uma paleta de cores limitada e contrastante, frequentemente com fundos neutros (branco, cinza claro, preto) e uma ou duas cores de destaque. Imagens e gráficos devem ser de alta qualidade, objetivos e funcionais, complementando a mensagem sem distrair.

4.  **Minimalismo e Objetividade:** Remova qualquer elemento decorativo ou informação desnecessária. Cada componente do slide deve ter um propósito claro e contribuir para a comunicação eficiente da mensagem. A forma segue a função.

## Fluxo de Trabalho para Criação de Slides com Swiss Design

Siga estes passos para criar sua apresentação:

1.  **Preparação do Conteúdo:** Elabore o conteúdo de cada slide focando na concisão e na mensagem principal. Utilize o template `swiss-content-template.md` (disponível em `templates/`) como base para estruturar seu texto de forma organizada.

2.  **Estruturação com Grid:** Ao descrever o layout para a ferramenta de slides, pense em como os elementos se encaixarão em um grid invisível. Utilize as diretrizes em `references/layout-examples.md` para exemplos de como descrever layouts que respeitem o grid e o espaço negativo.

3.  **Definição Tipográfica:** Especifique as fontes sans-serif e a hierarquia de texto no seu conteúdo. A ferramenta de slides aplicará essas diretrizes.

4.  **Paleta de Cores:** Indique uma paleta de cores simples e funcional. Se não for especificado, a ferramenta de slides usará um esquema neutro com um toque de cor.

5.  **Geração:** Utilize a ferramenta `slides` com o arquivo de conteúdo Markdown preparado. Certifique-se de que o `slide_content_file_path` aponte para o seu arquivo Markdown.

## Recursos Adicionais

-   `references/principles.md`: Detalhamento aprofundado dos princípios do Swiss Design.
-   `references/layout-examples.md`: Exemplos práticos de como descrever layouts de slides baseados em grid.
-   `templates/swiss-content-template.md`: Template de Markdown para iniciar a criação do conteúdo dos seus slides.
