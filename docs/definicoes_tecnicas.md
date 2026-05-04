Eu quero uma ferramenta que gere carta de apresentação
A visão técnica é que deve ter um front-end onde o usuário interage e coloca suas informações e as da vaga + empresa
Por trás um Agente de IA pré programado captura aquelas informações e baseando-se no seu prompt que possui dados previamente levantados sobre como criar uma carta de apresentação crie uma carta de apresentação para esse usuário utilizar em suas candidaturas

O Front-end deve chamar um backend e para o backend chamar o modelo de linguagem para a geração da carta de apresentação, apresentando o system prompt para o LLM, os dados do currículo, dados da empresa + vaga, limitador de tamanho da carta e seletor de linguagem desejada

O Front-end deve ter um local para inserção do token de API (key) para uso do modelo de linguagem da google (GEMINI)

O front-end deve ser desenvolvido em react com nextjs
O backend deve ser desenvolvido em nodejs
O projeto deve ser feito em monolito, tendo em vista que o seu escopo é pequeno
Deve ser de fácil utilização para usuários leigos em programação, sendo possível ser acionado apartir de 1 
comando no terminal

Não possui conexão com bancos de dados, sendo portando stateless

Deve ser delpoyado no github e utilizar versionamento semântico

Deve apresentar todas as boas práticas de desenvolvimento de software como Orientação a Objetos, SOLID, DRY, KISS, YAGNI, etc

O Frontend não deve chamar a API do Gemini diretamente pelo navegador. Isso exporia todo o nosso System Prompt (com os guardrails valiosos que criamos) no painel de rede (DevTools). O fluxo correto é: Frontend envia a User Key e os dados do form -> Backend (Next.js Route Handlers) monta o prompt secreto, usa o LangChain e chama o Gemini -> Devolve a carta gerada.

O desenvolvimento deve ser feito em modo TDD, portanto primeiro vamos criar os testes automatizados e testes unitátios para o desenvolvimento das funcionalidades

Resumo de técnologias para serem utilizadas no projeto:

Core e Frameworks:
- React
- Next.js
    - App Router    
- TypeScript
- TailwindCSS
- Zustand

Inteligência Artificial:
- LangChain

UI/UX:
- ShadcnUI
- Lucide-react

Testes:
- Vitest
- Playwright
- Zod

Backend:
- Node.js
- LangChain

Entregas e versionamento:
- Github
- Husky + Lint-Staged
- Semantic versioning

Gerenciamento de Estado e persistencia:
- Zustand
- LocalStorage

