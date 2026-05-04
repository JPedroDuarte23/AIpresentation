# Documento de Requisitos Funcionais e Não Funcionais

Este documento consolida as definições arquiteturais, o fluxo de interface, as diretrizes técnicas e as regras de negócio de segurança (*guardrails*) do Gerador de Cartas de Apresentação. Ele servirá como o contrato base para o desenvolvimento do sistema.

---

## 1. Requisitos Funcionais (RF)

Os Requisitos Funcionais descrevem **o que** o sistema deve fazer (as funcionalidades visíveis para o usuário e comportamentos do sistema).

*   **RF01 - Fluxo em Wizard:** O sistema deve possuir uma interface dividida em etapas (Wizard) para guiar o usuário na inserção de dados.
*   **RF02 - Ingestão de API Key:** O sistema deve permitir que o usuário insira sua própria chave de API do Google Gemini.
*   **RF03 - Aceite de Privacidade:** O sistema deve exibir um checkbox de aceite das políticas de privacidade (LGPD) que bloqueie a geração da carta caso não seja marcado.
*   **RF04 - Input do Candidato:** O sistema deve possuir um campo de texto livre de alta capacidade para a inserção do currículo ou perfil profissional desestruturado do usuário.
*   **RF05 - Input da Oportunidade:** O sistema deve possuir campos para a descrição da vaga (obrigatório), nome da empresa (obrigatório) e informações adicionais sobre a cultura da empresa (opcional).
*   **RF06 - Parâmetros de Geração:** O usuário deve poder configurar o Idioma da carta, o Setor/Área de atuação e definir um limite numérico máximo de caracteres.
*   **RF07 - Motor de Geração IA:** O sistema deve enviar os dados da vaga, empresa, perfil do candidato e configurações via backend para um LLM (Gemini) a fim de redigir a carta.
*   **RF08 - Resposta Imediata (No Streaming):** O sistema deve processar a carta com uma tela de carregamento (Loading) e apresentar o resultado final gerado em um único bloco de texto, sem o efeito de máquina de escrever (streaming).
*   **RF09 - Aplicação de Guardrails (Regras de Negócio):** Durante a geração, a IA deve estritamente obedecer aos *guardrails* definidos:
    *   *RF09.1:* Não inventar fatos ou experiências inexistentes, mas ter permissão para extrapolar volumetrias/métricas de forma plausível.
    *   *RF09.2:* Aplicar filtro Anti-IA (remover jargões de LLM).
    *   *RF09.3:* Garantir reciprocidade de valor (focar no que o candidato entrega, não no que quer ganhar).
    *   *RF09.4:* Adequar a linguagem à senioridade do candidato e ao setor da empresa.
    *   *RF09.5:* Ignorar informações sensíveis (idade, religião, etc) para evitar viés.
*   **RF10 - Refinamento (Chat Iterativo):** O sistema deve possuir um campo de "Ajustes" na tela final, onde o usuário pode dar instruções (ex: "faça mais curto") para que a carta seja regerada com as devidas alterações.
*   **RF11 - Exportação de Texto:** O sistema deve permitir que o usuário copie a carta finalizada para a área de transferência com um clique.
*   **RF12 - Exportação em PDF:** O sistema deve gerar e baixar um arquivo `.pdf` contendo o texto da carta em uma formatação limpa e profissional.

---

## 2. Requisitos Não Funcionais (RNF)

Os Requisitos Não Funcionais descrevem **como** o sistema deve fazer (restrições técnicas, arquitetura, performance, segurança e qualidade).

### 2.1. Arquitetura e Stack Tecnológica
*   **RNF01 - Core UI:** O frontend deve ser desenvolvido em **React** e **TypeScript** utilizando o framework **Next.js** (obrigatoriamente usando o padrão *App Router*).
*   **RNF02 - Estilização:** A interface será construída com **TailwindCSS**, utilizando a biblioteca de componentes **ShadcnUI** e os ícones **Lucide-react**.
*   **RNF03 - Gestão de Estado:** O estado global da aplicação (dados do Wizard e configurações) deve ser gerenciado através da biblioteca **Zustand**.
*   **RNF04 - Inteligência Artificial:** A orquestração dos prompts e comunicação com os LLMs deve ser feita através do **LangChain** no ecossistema Node.js.
*   **RNF05 - Monolito:** O projeto deve adotar uma arquitetura de Monolito, dada a sua baixa complexidade inicial de escopo.

### 2.2. Segurança e Tratamento de Dados
*   **RNF06 - Proxy de Segurança:** O Frontend é estritamente proibido de realizar chamadas HTTP diretas à API do Gemini. Toda geração de carta deve passar pelos Route Handlers do backend do Next.js para ocultar o *System Prompt* (com os guardrails valiosos) e evitar vazamentos no DevTools do navegador. A API Key deve ser enviada do Frontend para o Backend através do cabeçalho de *Authorization*.
*   **RNF07 - Persistência Local Segura:** A API Key inserida pelo usuário deve ser persistida criptografada ou ofuscada utilizando o **LocalStorage** do navegador.
*   **RNF08 - Stateless & LGPD:** A aplicação backend não possuirá banco de dados (stateless). Nenhum dado pessoal (PII) extraído do perfil do candidato ou das cartas geradas deve ser salvo em banco de dados ou utilizado para treinamento do modelo.

### 2.3. Qualidade de Código e Entregas
*   **RNF09 - Metodologia TDD:** O desenvolvimento das funcionalidades deve ser guiado por testes (*Test-Driven Development*). Os testes unitários devem ser escritos primeiro.
*   **RNF10 - Stack de Testes:** A suíte de testes deve utilizar **Vitest** (Testes Unitários/Integração), **Playwright** (Testes E2E/Interface) e **Zod** (Validação de contratos de dados).
*   **RNF11 - Clean Code:** O projeto deve respeitar os princípios de desenvolvimento: Orientação a Objetos, SOLID, DRY (Don't Repeat Yourself), KISS (Keep It Simple, Stupid) e YAGNI (You Aren't Gonna Need It).
*   **RNF12 - CI/CD e Versionamento:** O controle de código fonte deve utilizar o **GitHub**, aplicando *Husky* e *Lint-Staged* nos *commits* e utilizando *Semantic Versioning* nas releases.
*   **RNF13 - Acessibilidade de Deploy:** O projeto deve possuir um botão **"Deploy to Vercel"** no repositório, mitigando a necessidade de infraestrutura manual e permitindo que leigos instalem instâncias privadas com facilidade.
