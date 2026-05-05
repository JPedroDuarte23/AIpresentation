import { describe, it, expect } from 'vitest';
import { generateRequestSchema } from '@/lib/schemas/generateRequest.schema';
import { GenerateRequestDTO } from '@/lib/models/GenerateRequest';

describe('Generate Request Payload Validation (Zod)', () => {

  // US 2.1: Geração Baseada no Triplo Contexto
  it('Deve aceitar um payload válido contendo todos os dados obrigatórios', () => {
    const validPayload = new GenerateRequestDTO({
      hasAcceptedPrivacy: true,
      candidateProfile: 'Desenvolvedor Backend Pleno com experiência em Node.js, TypeScript e arquitetura de microsserviços.',
      jobDescription: 'Buscamos um desenvolvedor para atuar na criação de sistemas web escaláveis. O profissional lidará com integrações de IA e infraestrutura cloud.',
      companyName: 'Tech Innovators',
      settings: { language: 'pt-BR', industry: 'Tecnologia' }
    });

    const result = generateRequestSchema.safeParse(validPayload);
    expect(result.success).toBe(true);
  });

  // US 1.4: Aceite de Privacidade e LGPD [Nova Lacuna]
  it('Deve rejeitar a requisição se o termo de privacidade (LGPD) não for aceito ou estiver ausente', () => {
    // Simulamos um cast as any para forçar um estado inválido no DTO (ausência do LGPD)
    const invalidPayload = new GenerateRequestDTO({
      candidateProfile: 'Desenvolvedor Pleno com experiência em Node.',
      jobDescription: 'Buscamos um desenvolvedor para atuar na criação de sistemas web escaláveis com Next.js.',
      companyName: 'Tech Innovators',
      settings: { language: 'pt-BR', industry: 'Tecnologia' }
    } as any);

    const result = generateRequestSchema.safeParse(invalidPayload);
    expect(result.success).toBe(false);

    invalidPayload.hasAcceptedPrivacy = false;
    const resultFalse = generateRequestSchema.safeParse(invalidPayload);
    expect(resultFalse.success).toBe(false);
  });

  // US 1.1: Formulário de Perfil do Candidato / Lacuna 2 (Tratamento de Entradas Pobres)
  it('Deve rejeitar a requisição se o perfil do candidato (candidateProfile) for vazio ou muito curto', () => {
    const invalidPayload = new GenerateRequestDTO({
      hasAcceptedPrivacy: true,
      candidateProfile: 'Dev', // Muito curto
      jobDescription: 'Buscamos um desenvolvedor para atuar na criação de sistemas web escaláveis com integrações.',
      companyName: 'Tech Innovators',
      settings: { language: 'pt-BR', industry: 'Tecnologia' }
    });

    const result = generateRequestSchema.safeParse(invalidPayload);
    expect(result.success).toBe(false);
  });

  // US 1.2: Inserção de Dados da Vaga e Empresa (Alerta de descrição curta)
  it('Deve rejeitar a requisição se a descrição da vaga (jobDescription) tiver menos de 50 caracteres', () => {
    const invalidPayload = new GenerateRequestDTO({
      hasAcceptedPrivacy: true,
      candidateProfile: 'Desenvolvedor Pleno com vasta experiência em arquiteturas web e nuvem.',
      jobDescription: 'Vaga para programador backend.', // Menos de 50 caracteres
      companyName: 'Tech Innovators',
      settings: { language: 'pt-BR', industry: 'Tecnologia' }
    });

    const result = generateRequestSchema.safeParse(invalidPayload);
    expect(result.success).toBe(false);
  });

  // US 1.2: Inserção de Dados da Vaga e Empresa (Obrigatoriedade da Empresa)
  it('Deve rejeitar a requisição se o nome da empresa (companyName) estiver vazio', () => {
    const invalidPayload = new GenerateRequestDTO({
      hasAcceptedPrivacy: true,
      candidateProfile: 'Desenvolvedor Pleno com vasta experiência em arquiteturas web e nuvem.',
      jobDescription: 'Buscamos um desenvolvedor para atuar na criação de sistemas web escaláveis e microsserviços.',
      companyName: '', // Vazio
      settings: { language: 'pt-BR', industry: 'Tecnologia' }
    });

    const result = generateRequestSchema.safeParse(invalidPayload);
    expect(result.success).toBe(false);
  });

  // US 1.3: Configurações de Geração
  it('Deve rejeitar a requisição se o idioma (language) ou setor (industry) forem inválidos', () => {
    const invalidPayload = new GenerateRequestDTO({
      hasAcceptedPrivacy: true,
      candidateProfile: 'Desenvolvedor Pleno com experiência em nuvem.',
      jobDescription: 'Buscamos um desenvolvedor para atuar na criação de sistemas web escaláveis e microsserviços.',
      companyName: 'Tech Innovators',
      settings: { language: 'es-ES' as any, industry: '' } // Idioma não mapeado e Setor vazio
    });

    const result = generateRequestSchema.safeParse(invalidPayload);
    expect(result.success).toBe(false);
  });

  // US 3.2: Controle de Tamanho e Limite de Caracteres
  it('Deve aceitar a requisição se o limite de caracteres for válido (ex: 2000)', () => {
    const validPayloadWithLimit = new GenerateRequestDTO({
      hasAcceptedPrivacy: true,
      candidateProfile: 'Desenvolvedor Pleno com experiência em nuvem.',
      jobDescription: 'Buscamos um desenvolvedor para atuar na criação de sistemas web escaláveis e microsserviços.',
      companyName: 'Tech Innovators',
      settings: { language: 'pt-BR', industry: 'Tecnologia', characterLimit: 2000 }
    });

    const result = generateRequestSchema.safeParse(validPayloadWithLimit);
    expect(result.success).toBe(true);
  });

  it('Deve rejeitar a requisição se o limite de caracteres for negativo ou baixo demais (ex: < 100)', () => {
    const invalidPayloadNegative = new GenerateRequestDTO({
      hasAcceptedPrivacy: true,
      candidateProfile: 'Desenvolvedor Pleno com experiência em nuvem.',
      jobDescription: 'Buscamos um desenvolvedor para atuar na criação de sistemas web escaláveis e microsserviços.',
      companyName: 'Tech Innovators',
      settings: { language: 'pt-BR', industry: 'Tecnologia', characterLimit: -500 }
    });

    const resultNegative = generateRequestSchema.safeParse(invalidPayloadNegative);
    expect(resultNegative.success).toBe(false);

    invalidPayloadNegative.settings.characterLimit = 50;
    const resultTooLow = generateRequestSchema.safeParse(invalidPayloadNegative);
    expect(resultTooLow.success).toBe(false);
  });

  // US 3.1: Editor Interativo Pós-Geração
  it('Deve rejeitar um feedback de refinamento (refinementFeedback) muito curto', () => {
    const invalidPayload = new GenerateRequestDTO({
      hasAcceptedPrivacy: true,
      candidateProfile: 'Desenvolvedor Pleno com experiência em nuvem.',
      jobDescription: 'Buscamos um desenvolvedor para atuar na criação de sistemas web escaláveis e microsserviços.',
      companyName: 'Tech Innovators',
      settings: { language: 'pt-BR', industry: 'Tecnologia' },
      refinementFeedback: 'Oi' // Curto demais
    });

    const result = generateRequestSchema.safeParse(invalidPayload);
    expect(result.success).toBe(false);
  });
  });

  // Limite Máximo de Caracteres (Proteção contra Token Limits e DOS)
  it('Deve rejeitar a requisição se os dados excederem os limites máximos de segurança', () => {
    // String absurdamente longa
    const hugeString = 'a'.repeat(20000); // 20k chars

    // Teste 1: Perfil do candidato gigante
    const payloadHugeProfile = new GenerateRequestDTO({
      hasAcceptedPrivacy: true,
      candidateProfile: hugeString,
      jobDescription: 'Buscamos um desenvolvedor para atuar na criação de sistemas web escaláveis e microsserviços.',
      companyName: 'Tech Innovators',
      settings: { language: 'pt-BR', industry: 'Tecnologia' }
    });
    expect(generateRequestSchema.safeParse(payloadHugeProfile).success).toBe(false);

    // Teste 2: Descrição da vaga gigante
    const payloadHugeJob = new GenerateRequestDTO({
      hasAcceptedPrivacy: true,
      candidateProfile: 'Desenvolvedor Pleno com experiência em nuvem.',
      jobDescription: hugeString,
      companyName: 'Tech Innovators',
      settings: { language: 'pt-BR', industry: 'Tecnologia' }
    });
    expect(generateRequestSchema.safeParse(payloadHugeJob).success).toBe(false);

    // Teste 3: Nome da empresa e descrição muito longos
    const payloadHugeCompany = new GenerateRequestDTO({
      hasAcceptedPrivacy: true,
      candidateProfile: 'Desenvolvedor Pleno com experiência em nuvem.',
      jobDescription: 'Buscamos um desenvolvedor para atuar na criação de sistemas web escaláveis e microsserviços.',
      companyName: 'a'.repeat(300), // Max sugerido: 200
      companyDescription: 'a'.repeat(6000), // Max sugerido: 5000
      settings: { language: 'pt-BR', industry: 'Tecnologia' }
    });
    expect(generateRequestSchema.safeParse(payloadHugeCompany).success).toBe(false);

    // Teste 4: Limite de caracteres solicitado excedendo o máximo tolerado
    const payloadHugeLimit = new GenerateRequestDTO({
      hasAcceptedPrivacy: true,
      candidateProfile: 'Desenvolvedor Pleno com experiência em nuvem.',
      jobDescription: 'Buscamos um desenvolvedor para atuar na criação de sistemas web escaláveis e microsserviços.',
      companyName: 'Tech Innovators',
      settings: { language: 'pt-BR', industry: 'a'.repeat(200), characterLimit: 15000 } // Indústria enorme e limite > 4000
    });
    expect(generateRequestSchema.safeParse(payloadHugeLimit).success).toBe(false);
  });
});
