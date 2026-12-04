
# FertiMetrica

![FertiMetrica](src/assets/logo_texto.png)

## Sobre o projeto

O FertiMetrica é uma ferramenta web gratuita desenvolvida para auxiliar técnicos agrícolas, engenheiros agrônomos e estudantes da área de Ciências Agrárias na realização de cálculos relacionados à fertilidade do solo e à nutrição vegetal.

A ideia surgiu a partir da formação técnica agrícola do desenvolvedor e da experiência com cálculos de conversão de nutrientes e quantidades de fertilizantes.

O projeto foi desenvolvido na disciplina de Programação para Web do curso de Engenharia de Software da Universidade Tecnológica Federal do Paraná (UTFPR), Campus Dois Vizinhos.

Esta versão corresponde à evolução do [projeto original](https://github.com/LucasBueno01/FertiMetrica), desenvolvido inicialmente em JavaScript puro, para uma aplicação baseada em React, como parte do projeto final da disciplina.

## Objetivo

Facilitar a realização de cálculos agrícolas por meio de uma interface simples, responsiva e acessível, reduzindo o tempo necessário para a realização de conversões e cálculos manuais.

## Funcionalidades

### Conversor de nutrientes

- Conversão entre diferentes formas químicas dos nutrientes.
- Conversão entre unidades de medida: mg/dm³, kg/ha e cmolc/dm³, quando aplicável.
- Conversões envolvendo nitrogênio, fósforo, potássio, cálcio, magnésio e enxofre.
- Apresentação da memória de cálculo.

### Calculadora de fertilizantes

- Seleção de fertilizantes previamente cadastrados.
- Possibilidade de informar fertilizantes personalizados.
- Ajuste da concentração do nutriente.
- Cálculo da quantidade de fertilizante por hectare.
- Cálculo da quantidade total conforme a área de aplicação.

### Consulta de propriedades do solo

Integração com a API pública SoilGrids para consultar estimativas das propriedades do solo:

- Argila;
- Areia;
- Silte;
- pH em água.

A consulta pode ser realizada mediante coordenadas geográficas informadas manualmente ou utilizando a localização do dispositivo.

### Recursos complementares

- Interface responsiva.
- Instruções de utilização.
- Exemplos de cálculos.
- Conteúdo educativo sobre fertilidade do solo.
- Perguntas frequentes.
- Referências técnicas.
- Cópia dos resultados para a área de transferência.
- Armazenamento local da ferramenta selecionada.
- Espaço reservado para publicidade.

## Tecnologias utilizadas

- HTML5
- CSS3
- JavaScript (ES Modules e JSX)
- React
- Vite
- Node.js e npm
- ESLint
- SoilGrids API
- Git
- GitHub
- GitHub Pages

O projeto utiliza React para a construção da interface e Vite para o desenvolvimento e a geração do build de produção. A aplicação é executada no navegador, sem backend próprio ou banco de dados.

## Migração para React

A versão original foi refatorada para utilizar uma arquitetura baseada em componentes, mantendo as principais funcionalidades e os recursos do navegador.

- Componentização da interface e reutilização de componentes.
- Comunicação entre componentes por meio de props.
- Gerenciamento de estados com `useState`.
- Gerenciamento de efeitos e limpeza de recursos com `useEffect`.
- Utilização de `useRef` para referências persistentes entre renderizações.
- Tratamento de eventos e renderização declarativa e condicional.
- Consumo da API SoilGrids com `fetch` e operações assíncronas com `async/await`.
- Tratamento de erros, estados de carregamento e cancelamento de requisições.
- Utilização das APIs LocalStorage, Clipboard e Geolocation.
- Navegação entre seções por meio de âncoras, sem necessidade de uma biblioteca de roteamento.
- Verificação do código com ESLint e geração do build de produção com Vite.

## Estrutura do projeto

```text
FertiMetricaReact/
├── public/
│   └── favicon.png
├── src/
│   ├── assets/
│   │   └── logo_texto.png
│   ├── components/
│   │   ├── Header.jsx
│   │   ├── Sobre.jsx
│   │   ├── Ferramentas.jsx
│   │   ├── Conversor.jsx
│   │   ├── Calculadora.jsx
│   │   ├── ConsultaSolo.jsx
│   │   ├── Resultado.jsx
│   │   ├── BotaoCopiar.jsx
│   │   ├── Instrucoes.jsx
│   │   ├── Conteudo.jsx
│   │   ├── Duvidas.jsx
│   │   ├── Referencias.jsx
│   │   └── Footer.jsx
│   ├── data/
│   │   └── dados.js
│   ├── services/
│   │   └── soilgrids.js
│   ├── utils/
│   │   ├── conversor.js
│   │   ├── fertilizantes.js
│   │   └── formatacao.js
│   ├── App.jsx
│   ├── App.css
│   ├── index.css
│   └── main.jsx
├── index.html
├── package.json
├── package-lock.json
├── eslint.config.js
├── vite.config.js
└── README.md
```

Os componentes `Resultado` e `BotaoCopiar` são reutilizados pelo conversor de nutrientes, pela calculadora de fertilizantes e pela consulta de propriedades do solo. As funções de cálculo, os dados técnicos e a integração com a API são mantidos em módulos separados da interface.

## Como executar localmente

É necessário possuir Node.js e npm instalados.

Clone o repositório:

```bash
git clone https://github.com/LucasBueno01/FertiMetricaReact.git
```

Acesse o diretório:

```bash
cd FertiMetricaReact
```

Instale as dependências:

```bash
npm install
```

Inicie o servidor de desenvolvimento:

```bash
npm run dev
```

Acesse pelo navegador o endereço informado pelo Vite (normalmente http://localhost:5173/FertiMetricaReact/).

## Verificação e publicação

Para verificar o código com ESLint:

```bash
npm run lint
```

Para gerar o build de produção:

```bash
npm run build
```

Para visualizar o build localmente:

```bash
npm run preview
```

A publicação é realizada por meio do pacote `gh-pages`, que disponibiliza o conteúdo do diretório `dist` na branch `gh-pages`. Para publicar uma nova versão, com as permissões necessárias no repositório:

```bash
npm run deploy
```

## Acesso ao projeto

O projeto está disponibilizado por meio do GitHub Pages:

https://lucasbueno01.github.io/FertiMetricaReact/

Repositório do projeto:

https://github.com/LucasBueno01/FertiMetricaReact

## Referências técnicas

- Sociedade Brasileira de Ciência do Solo — Núcleo Estadual Paraná (SBCS-NEPAR). Manual de Adubação e Calagem para o Estado do Paraná. Capítulo 6 — Adubos e inoculantes.
- [Embrapa — Empresa Brasileira de Pesquisa Agropecuária](https://www.embrapa.br/)
- [ISRIC — World Soil Information (SoilGrids)](https://soilgrids.org/)

## Considerações importantes

Os resultados apresentados pelo FertiMetrica possuem caráter matemático e não constituem recomendações de adubação.

Os dados disponibilizados pelo SoilGrids são estimativas obtidas por modelagem digital e não substituem análises laboratoriais de solo, mas podem auxiliar na interpretação delas.

A utilização dos resultados em atividades agrícolas deve considerar a avaliação de um profissional habilitado.

## Desenvolvedor

**Lucas Bueno dos Santos**

- Técnico Agrícola.
- Acadêmico de Engenharia de Software.
- UTFPR — Campus Dois Vizinhos.

[GitHub](https://github.com/LucasBueno01) |
[Portfólio pessoal da disciplina web1](https://lucasbueno01.github.io/portfolioAtvWeb/03_responsivo/)

---

2026
