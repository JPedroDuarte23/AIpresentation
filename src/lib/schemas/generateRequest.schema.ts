import { z } from 'zod';

export const generateRequestSchema = z.object({
  hasAcceptedPrivacy: z.literal(true, {
    message: 'Aceite de privacidade (LGPD) é obrigatório.'
  }),
  
  candidateProfile: z.string()
    .min(10, 'O perfil do candidato é muito curto.')
    .max(15000, 'O perfil excedeu o limite máximo de segurança.'),
    
  jobDescription: z.string()
    .min(50, 'A descrição da vaga deve ter no mínimo 50 caracteres.')
    .max(15000, 'A descrição da vaga excedeu o limite máximo de segurança.'),
    
  companyName: z.string()
    .min(1, 'O nome da empresa é obrigatório.')
    .max(200, 'O nome da empresa excedeu o limite máximo.'),
    
  companyDescription: z.string()
    .max(5000, 'A descrição da empresa excedeu o limite máximo.')
    .optional(),
    
  settings: z.object({
    language: z.enum(['pt-BR', 'en-US', 'es-ES'], {
      message: 'Idioma selecionado inválido.'
    }),
    industry: z.string()
      .min(1, 'O setor da empresa é obrigatório.')
      .max(100, 'O setor da empresa excedeu o limite máximo.'),
    characterLimit: z.number()
      .min(100, 'O limite de caracteres deve ser no mínimo 100.')
      .max(4000, 'O limite de caracteres excede o teto máximo permitido.')
      .optional()
  }),
  
  refinementFeedback: z.string()
    .min(5, 'O feedback de refinamento é muito curto.')
    .optional()
});
