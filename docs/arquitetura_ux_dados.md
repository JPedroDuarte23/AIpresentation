# Arquitetura de UX/UI e Estrutura de Dados

Este documento mapeia o fluxo de telas (Wizard) para o usuário e os contratos de dados que servirão de base para a criação dos testes automatizados (TDD) e do estado global do Frontend.

## 1. Fluxo do Usuário (O "Wizard")

Para reduzir a carga cognitiva, a interface será dividida em etapas sequenciais focadas.

### Passo 1: Autenticação e Privacidade (Setup)
*   **Campos:** 
    *   Input de Senha (ofuscado) para a "Gemini API Key".
    *   Checkbox obrigatório de "Aceite de Política de Privacidade e LGPD".
*   **Regra de Negócio:** O botão "Avançar" só é liberado se a chave for preenchida e a privacidade aceita. A chave deve ser salva no *LocalStorage* (criptografada/ofuscada) para usos futuros.

### Passo 2: O Candidato (Background)
*   **Campos:**
    *   `Textarea` expansível e de grande proporção para colar o currículo, histórico do LinkedIn ou relato livre de experiências.
*   **Regra de Negócio:** Validação mínima de caracteres (ex: mínimo de 100 caracteres) para garantir que a IA tenha contexto suficiente.

### Passo 3: A Oportunidade e Configurações
*   **Campos:**
    *   Input de Texto: "Nome da Empresa".
    *   Input de Texto (Opcional): "Descrição da Empresa (Valores/Missão)".
    *   `Textarea`: "Descrição da Vaga".
    *   Select de Idioma: (Português, Inglês, etc).
    *   Input/Select de Setor: "Área de Atuação" (Ex: Saúde, Varejo, TI, Finanças).
    *   Input Numérico (Opcional): "Limite de Caracteres" (Ex: 2000).
*   **Regra de Negócio:** Todos os campos são obrigatórios, exceto a Descrição da Empresa e o Limite de Caracteres. O botão "Gerar Carta" é acionado ao final desta etapa.

### Passo 4: Geração e Resultado
*   **Comportamento:** Tela de carregamento (*Loading/Skeleton*) enquanto a API processa. **A resposta chegará inteira de uma só vez (sem streaming)**.
*   **Visualização:** O texto gerado aparece em um bloco formatado.
*   **Ações:**
    *   Botão "Copiar Texto".
    *   Botão "Baixar PDF".
    *   *Iteração:* Um input de texto escrito "Ajustes (Ex: Faça mais formal)" acompanhado de um botão "Regerar". Isso dispara a API novamente passando o feedback como instrução adicional.

---

## 2. Contrato de Dados (Estado Global e Payload da API)

Para iniciarmos a fase de TDD (Test Driven Development) focada nos testes unitários e de integração, esta é a estrutura do estado que o *Zustand* deve manter e que a Rota de API do Next.js espera receber.

### Interface do Estado do Zustand (`Store`)

```typescript
type Language = 'pt-BR' | 'en-US';

export interface AppState {
  // --- Passo 1: Setup ---
  apiKey: string;
  hasAcceptedPrivacy: boolean;
  
  // --- Passo 2: Candidato ---
  candidateProfile: string; // Texto desestruturado (currículo livre)
  
  // --- Passo 3: Oportunidade ---
  jobDescription: string;
  companyName: string;
  companyDescription: string;
  
  // Configurações
  settings: {
    language: Language;
    industry: string;
    characterLimit?: number; // Opcional
  };

  // --- Passo 4: Resultados ---
  generatedLetter: string | null;
  isGenerating: boolean;
  error: string | null;

  // --- Actions ---
  setApiKey: (key: string) => void;
  updateProfile: (profile: string) => void;
  updateJobDetails: (details: Partial<AppState>) => void;
  updateSettings: (settings: Partial<AppState['settings']>) => void;
  generateLetter: (refinementFeedback?: string) => Promise<void>; 
}
```

### Contrato da API (Payload do Frontend para o Backend)

Quando o usuário clicar em "Gerar" ou solicitar um "Ajuste", o Frontend montará o seguinte JSON para enviar à rota `/api/generate`:

**POST `/api/generate`**
```json
{
  "candidateProfile": "Profissional com 5 anos de experiência...",
  "jobDescription": "Buscamos um analista pleno para...",
  "companyName": "TechX",
  "companyDescription": "Empresa focada em inovação e sustentabilidade",
  "settings": {
    "language": "pt-BR",
    "industry": "Tecnologia",
    "characterLimit": 2000
  },
  "refinementFeedback": "Deixe o tom mais analítico e focado em números" // (Enviado apenas nas iterações do Passo 4)
}
```

*Nota Técnica:* A chave da API do Gemini **deve ser enviada através do Header de Autenticação** (ex: `Authorization: Bearer <API_KEY>`) para manter as boas práticas de segurança, e não no corpo do JSON de dados.
