# Weather App

Projeto desenvolvido como parte do currículo de JavaScript do [The Odin Project](https://www.theodinproject.com/), com foco em praticar o consumo de APIs externas, requisições e respostas assíncronas (`fetch`, `async/await`).

A aplicação permite consultar as informações climáticas atuais de uma localidade e a previsão para os próximos dias em qualquer região, exibindo os dados em uma interface limpa e responsiva.

## Funcionalidades

- **Busca por cidade** com validação de formulário.
- **Clima atual e previsão para os próximos 7 dias**, com os principais dados retornados pela API.
- **Geolocalização automática** utilizando a `navigator.geolocation` API do navegador.
- **Alternância de unidades** entre Celsius (°C) e Fahrenheit (°F).
- **Ícones e fundo dinâmicos** que mudam de acordo com a condição climática atual.
- **Tratamento de erros** caso a cidade pesquisada não seja encontrada ou ocorra alguma falha na requisição.

## Tecnologias utilizadas

- **JavaScript (ES6+)** — módulos, classes, `async/await` e Fetch API
- **HTML5 e CSS3**
- **Webpack** — empacotamento e servidor de desenvolvimento
- **Visual Crossing Weather API** — fonte dos dados meteorológicos

## Como rodar localmente

Certifique-se de ter o [Node.js](https://nodejs.org/) instalado.

```bash
# Clone o repositório
git clone [https://github.com/fnafelipe/odin-weather-app.git](https://github.com/fnafelipe/odin-weather-app.git)

# Entre na pasta do projeto
cd odin-weather-app

# Instale as dependências
npm install

# Gere os arquivos de build (opcional)
npm run build

# Inicie o servidor local de desenvolvimento
npm run dev
```

## Deploy

Você também pode testar a aplicação diretamente pelo navegador, sem precisar clonar o repositório:

[Acessar Weather App no GitHub Pages](https://fnafelipe.github.io/odin-weather-app/)
