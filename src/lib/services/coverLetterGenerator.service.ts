import { ChatGoogleGenerativeAI } from '@langchain/google-genai';
import { PromptTemplate } from '@langchain/core/prompts';
import { GenerateRequestDTO } from '../models/GenerateRequest';

export class CoverLetterGeneratorService {
  public apiKey: string;
  private llm: ChatGoogleGenerativeAI;

  constructor(apiKey: string) {
    this.apiKey = apiKey;
    this.llm = new ChatGoogleGenerativeAI({
      apiKey: this.apiKey,
      model: 'gemini-2.5-flash',
      temperature: 0.7,
      maxRetries: 0,
    });
  }

  async generate(payload: GenerateRequestDTO): Promise<string> {
    try {
      const systemPrompt = `
Você é um especialista em recrutamento altamente qualificado. Seu objetivo é gerar uma carta de apresentação personalizada, autêntica e altamente otimizada para sistemas ATS.

Regras Estritas e Léxico Anti-IA (Guardrails):
- JAMAIS utilize as seguintes expressões ou palavras: "em suma", "mergulhar de cabeça", "no cenário atual", "teia", "em resumo".
- A carta deve soar natural, escrita por um ser humano genuíno e confiante. Evite adjetivos vazios ou linguagem clichê corporativa.
- Foque nas habilidades mencionadas no Perfil do Candidato que se alinham com a Descrição da Vaga.
- O idioma da carta deve ser: {language}
- O setor de mercado é: {industry}

Perfil do Candidato:
{candidateProfile}

Descrição da Vaga:
{jobDescription}

Empresa Contratante:
{companyName}

{refinementInstruction}
      `;

      const promptTemplate = PromptTemplate.fromTemplate(systemPrompt);

      const chain = promptTemplate.pipe(this.llm);

      const refinementInstruction = payload.refinementFeedback
        ? `\n[INSTRUÇÃO DE REFINAMENTO (CHAT ITERATIVO)]\nO usuário solicitou um ajuste na carta gerada anteriormente. Modifique a carta seguindo exatamente este feedback: "${payload.refinementFeedback}"`
        : '';

      const response = await chain.invoke({
        language: payload.settings?.language || 'pt-BR',
        industry: payload.settings?.industry || 'Tecnologia',
        candidateProfile: payload.candidateProfile,
        jobDescription: payload.jobDescription,
        companyName: payload.companyName,
        refinementInstruction
      });

      return response.content.toString().trim();

    } catch (error: any) {
      console.error('ERRO REAL DO GEMINI:', error);
      const errorMessage = error?.message?.toLowerCase() || '';

      // Mapeamento de erros de infraestrutura e provedor para contratos da nossa API
      if (
        errorMessage.includes('401') ||
        errorMessage.includes('403') ||
        errorMessage.includes('api key not valid') ||
        errorMessage.includes('invalid api key')
      ) {
        throw new Error('API Key inválida ou não autorizada');
      }

      if (
        errorMessage.includes('503') ||
        errorMessage.includes('500') ||
        errorMessage.includes('fetch failed') ||
        errorMessage.includes('timeout')
      ) {
        throw new Error('Serviço de Inteligência Artificial temporariamente indisponível');
      }

      throw new Error('Serviço de Inteligência Artificial temporariamente indisponível');
    }
  }
}
