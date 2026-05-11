import { describe, it, expect, vi } from 'vitest';
import { CoverLetterGeneratorService } from '@/lib/services/coverLetterGenerator.service';
import { GenerateRequestDTO } from '@/lib/models/GenerateRequest';

vi.mock('@langchain/google-genai', () => {
  return {
    ChatGoogleGenerativeAI: class {
      config: any;
      constructor(config: any) {
        this.config = config;
      }
      async invoke() {
        if (this.config.apiKey === 'invalid-api-key-000') {
          throw new Error('401 API key not valid');
        }
        if (this.config.apiKey === 'valid-key-but-service-down') {
          throw new Error('503 Service Unavailable');
        }
        return { content: 'Esta é a carta de apresentação gerada. Sem léxico proibido.' };
      }
    }
  };
});

// Como no serviço usamos promptTemplate.pipe(this.llm), precisamos mockar o core/prompts também para evitar complexidade do pipe
vi.mock('@langchain/core/prompts', () => {
  return {
    PromptTemplate: {
      fromTemplate: vi.fn().mockReturnValue({
        pipe: vi.fn().mockImplementation((llm) => {
          return {
            invoke: (...args: any[]) => llm.invoke(...args)
          };
        })
      })
    }
  };
});
describe('CoverLetterGeneratorService (LangChain Integration)', () => {

  it('Deve instanciar o serviço de geração passando a chave de API (API Key)', () => {
    const apiKey = 'test-api-key-123';
    const service = new CoverLetterGeneratorService(apiKey);

    expect(service).toBeDefined();
    expect(service.apiKey).toBe(apiKey);
  });

  it('Deve possuir um método "generate" que retorna o texto final da carta de apresentação recebendo um DTO', async () => {
    const service = new CoverLetterGeneratorService('test-api-key-123');

    const validPayload = new GenerateRequestDTO({
      hasAcceptedPrivacy: true,
      candidateProfile: 'Desenvolvedor Pleno com 4 anos de experiência em React.',
      jobDescription: 'Buscamos um dev para o time de interface e usabilidade.',
      companyName: 'Tech Frontend SA',
      settings: { language: 'pt-BR', industry: 'Tecnologia' }
    });

    const response = await service.generate(validPayload);

    // O serviço deve abstrair a complexidade do LangChain e devolver apenas a string formatada
    expect(typeof response).toBe('string');
    expect(response.length).toBeGreaterThan(0);
  });

  it('Deve possuir a capacidade de tratar um DTO que contenha instrução de refinamento (Chat Iterativo)', async () => {
    const service = new CoverLetterGeneratorService('test-api-key-123');

    const payloadWithRefinement = new GenerateRequestDTO({
      hasAcceptedPrivacy: true,
      candidateProfile: 'Desenvolvedor Pleno com 4 anos de experiência em React.',
      jobDescription: 'Buscamos um dev para o time de interface.',
      companyName: 'Tech Frontend SA',
      settings: { language: 'pt-BR', industry: 'Tecnologia' },
      refinementFeedback: 'Mude o tom para algo mais agressivo comercialmente e foque nos resultados.'
    });

    // A expectativa é que o método suporte o DTO com o novo campo e repasse isso para o chain do LLM
    const response = await service.generate(payloadWithRefinement);
    expect(typeof response).toBe('string');
  });

  // US 2.4 e RF09.2: Aplicação de Guardrails (Léxico Anti-IA)
  it('A carta gerada não deve conter palavras do Léxico Anti-IA (Guardrails)', async () => {
    const service = new CoverLetterGeneratorService('test-api-key-123');
    const validPayload = new GenerateRequestDTO({
      hasAcceptedPrivacy: true,
      candidateProfile: 'Desenvolvedor Pleno com 4 anos de experiência em React.',
      jobDescription: 'Buscamos um dev para o time de interface e usabilidade.',
      companyName: 'Tech Frontend SA',
      settings: { language: 'pt-BR', industry: 'Tecnologia' }
    });

    const response = await service.generate(validPayload);
    const lowerResponse = response.toLowerCase();

    // Palavras proibidas no documento de guardrails
    const bannedWords = ['em suma', 'mergulhar de cabeça', 'no cenário atual', 'teia', 'em resumo'];
    
    for (const word of bannedWords) {
      expect(lowerResponse).not.toContain(word);
    }
  });

  // Tratamento de Erros: Authentication (API Key Inválida)
  it('Deve lançar um erro de Autenticação caso a API Key seja inválida ou revogada', async () => {
    const service = new CoverLetterGeneratorService('invalid-api-key-000');
    const validPayload = new GenerateRequestDTO({
      hasAcceptedPrivacy: true,
      candidateProfile: 'Desenvolvedor Pleno.',
      jobDescription: 'Dev React.',
      companyName: 'Tech',
      settings: { language: 'pt-BR', industry: 'Tecnologia' }
    });

    await expect(service.generate(validPayload)).rejects.toThrowError('API Key inválida ou não autorizada');
  });

  // Tratamento de Erros: Infraestrutura (Indisponibilidade/Timeout)
  it('Deve lançar um erro de Indisponibilidade caso o Google Gemini esteja fora do ar ou com lentidão extrema', async () => {
    const service = new CoverLetterGeneratorService('valid-key-but-service-down');
    const validPayload = new GenerateRequestDTO({
      hasAcceptedPrivacy: true,
      candidateProfile: 'Desenvolvedor Pleno.',
      jobDescription: 'Dev React.',
      companyName: 'Tech',
      settings: { language: 'pt-BR', industry: 'Tecnologia' }
    });

    // Este teste guiará o tratamento de exceções do tipo 500/503 ou Timeouts
    await expect(service.generate(validPayload)).rejects.toThrowError('Serviço de Inteligência Artificial temporariamente indisponível');
  });

});
