# Backlog de Produto: Gerador de Cartas de Apresentação

Este documento centraliza as User Stories do projeto, organizadas por Épicos para facilitar o mapeamento de entregas, o desenvolvimento ágil e a visão de produto.

---

## ÉPICO 1: Gestão de Identidade e Entradas (Data Input & Profile)

**US 1.1: Formulário de Perfil do Candidato**
**Como** Product Owner,
**Quero** que a solução tenha um local para o usuário descrever o seu perfil e suas competências técnicas de forma estruturada ou desestruturada, e que o sistema faça o parsing dessas informações,
**Para que** o usuário não precise se preocupar com a formatação e para abrirmos margem para análise da linguagem e *soft skills* ocultas.
*Critérios de Aceite:*
- [ ] O sistema deve aceitar a entrada de texto longo (desestruturado) ou campos separados.
- [ ] O backend deve ser capaz de extrair entidades (Experiência, Habilidades, Formação) do texto fornecido.
- [ ] Deve haver validação de erro caso o usuário envie um perfil completamente vazio.

**US 1.2: Inserção de Dados da Vaga e Empresa**
**Como** Product Owner,
**Quero** que a solução tenha um local onde o usuário possa inserir a descrição da vaga e da empresa,
**Para que** a IA possa adequar a carta aos desafios específicos e ao fit cultural daquela oportunidade.
*Critérios de Aceite:*
- [ ] O usuário deve poder colar a descrição completa da vaga.
- [ ] O usuário deve poder inserir o nome e uma breve descrição da empresa.
- [ ] O sistema deve emitir um alerta se a descrição da vaga for insuficiente (ex: menos que 50 caracteres), orientando o usuário a fornecer mais contexto.

**US 1.3: Configurações de Geração (Idioma e Setor)**
**Como** Usuário,
**Quero** selecionar o idioma (inglês ou português) e identificar o setor/área da empresa,
**Para que** eu possa utilizar a carta em vagas internacionais e demonstrar *fit cultural* imediato pelo tom de voz correto.
*Critérios de Aceite:*
- [ ] Deve haver um seletor de idiomas (PT-BR, EN-US).
- [ ] Deve haver uma opção para identificar o setor (Ex: Tecnologia, Finanças, Saúde), que servirá de parâmetro de tom de voz para a IA.

**US 1.4: Aceite de Privacidade e LGPD [Nova Lacuna]**
**Como** Product Owner,
**Quero** que o usuário concorde com um termo de privacidade antes de submeter seus dados,
**Para que** o sistema esteja em conformidade com a LGPD, garantindo transparência no uso de dados pessoais (PII).
*Critérios de Aceite:*
- [ ] Checkbox obrigatório de "Aceite de Termos e Privacidade" antes do envio do formulário.
- [ ] Garantia técnica de que, no MVP, os dados operem de forma *stateless* (descartados após a sessão) e não sejam usados para treinar modelos base.

---

## ÉPICO 2: Motor de Inteligência e Geração (AI Core & Guardrails)

**US 2.1: Geração Baseada no Triplo Contexto**
**Como** Usuário,
**Quero** um gerador que una meu Perfil, a Vaga e a Empresa para redigir o documento final,
**Para que** eu tenha uma carta altamente persuasiva e personalizada.
*Critérios de Aceite:*
- [ ] O prompt do sistema deve concatenar as 3 entradas obrigatórias com sucesso.
- [ ] A carta gerada deve conter obrigatoriamente referências ao nome da empresa e ao cargo desejado.

**US 2.2: Otimização para ATS (Applicant Tracking Systems)**
**Como** Especialista em RH,
**Quero** que a ferramenta identifique e utilize automaticamente as principais palavras-chave da vaga,
**Para que** o candidato passe pelos algoritmos de triagem automática sem ser desclassificado prematuramente.
*Critérios de Aceite:*
- [ ] A IA deve extrair as *hard skills* da vaga e cruzar com as *skills* do candidato, inserindo-as naturalmente no corpo da carta.

**US 2.3: Framework de Resolução e Foco em Resultados**
**Como** Recrutador,
**Quero** ler narrativas baseadas em fatos e resolução de dores,
**Para que** eu entenda o que o candidato fará pela empresa, em vez de ler adjetivos vazios ou desejos egocêntricos do candidato.
*Critérios de Aceite:*
- [ ] A IA deve priorizar o uso de métricas e quantificações para sustentar as experiências.
- [ ] A IA está proibida de gerar foco unilateral de ganho (ex: "quero essa vaga para eu crescer").

**US 2.4: Filtros de Guardrails e Léxico Anti-IA**
**Como** Product Owner,
**Quero** que a solução aplique *guardrails* de senioridade e possua um filtro "Anti-IA",
**Para que** a carta não contenha palavras robóticas ("em suma", "cenário atual") e não utilize jargões de alta liderança para candidatos juniores.
*Critérios de Aceite:*
- [ ] O *system prompt* deve possuir uma *blacklist* de expressões robóticas.
- [ ] A IA deve analisar os anos de experiência do candidato e nivelar o tom de autoridade/responsabilidade do texto.

---

## ÉPICO 3: Pós-Geração e Exportação (Output & Iteration)

**US 3.1: Editor Interativo Pós-Geração**
**Como** Usuário,
**Quero** um local onde eu possa iterar sobre a carta gerada, solicitando mudanças,
**Para que** eu possa adequar o documento ao meu gosto pessoal antes da exportação.
*Critérios de Aceite:*
- [ ] Após a geração, a carta deve aparecer em um campo de texto editável manualmente.
- [ ] Deve haver uma barra de chat/prompt de refinamento (Ex: "Faça um texto mais formal" ou "Corte o 2º parágrafo") para a IA reescrever a carta mantendo o contexto.

**US 3.2: Controle de Tamanho e Limite de Caracteres**
**Como** Usuário,
**Quero** poder informar um limite máximo de caracteres esperado,
**Para que** a carta gerada seja compatível com restrições de plataformas como o LinkedIn.
*Critérios de Aceite:*
- [ ] O usuário deve ter a opção de definir um limite de caracteres antes ou durante a geração.
- [ ] A resposta da IA não deve ultrapassar o limite numérico estipulado.

**US 3.3: Exportação e Formatação**
**Como** Usuário,
**Quero** exportar a carta tanto em texto corrido quanto em formato .pdf,
**Para que** eu tenha flexibilidade nas diferentes plataformas de candidatura.
*Critérios de Aceite:*
- [ ] Botão de "Copiar Texto" que salva o conteúdo no *clipboard* do usuário.
- [ ] Botão de "Baixar PDF" gerando um arquivo com formatação limpa (ex: margens corretas e fonte acessível).

**US 3.4: Feedback de Qualidade [Nova Lacuna]**
**Como** Product Owner,
**Quero** que o usuário possa avaliar a carta gerada (Thumbs up/down),
**Para que** possamos monitorar a eficácia e aderência do nosso motor de IA no futuro.
*Critérios de Aceite:*
- [ ] Exibir botões simples de avaliação positiva/negativa que enviem o *feedback* (ainda que de forma anônima) para um log ou banco de dados.