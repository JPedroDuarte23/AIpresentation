import { Given, When, Then } from '@cucumber/cucumber';
import * as assert from 'assert';
import { generateRequestSchema } from '@/lib/schemas/generateRequest.schema';
import { GenerateRequestDTO } from '@/lib/models/GenerateRequest';

let validationPayload: any = {};
let validationResult: any = null;

Given('que o usuário preencheu os dados corretamente', function () {
  validationPayload = {
    hasAcceptedPrivacy: true,
    candidateProfile: 'Desenvolvedor Senior com 10 anos de experiência',
    jobDescription: 'Vaga para Arquiteto de Software, lidando com microsserviços',
    companyName: 'BigTech',
    settings: { language: 'pt-BR', industry: 'Tecnologia' }
  };
});

Given('recusou os termos de privacidade e LGPD', function () {
  validationPayload.hasAcceptedPrivacy = false;
});

When('o payload for validado', function () {
  // Ignoramos a tipagem do DTO forçadamente aqui pois estamos testando erros estruturais
  const dto = new GenerateRequestDTO(validationPayload as any);
  validationResult = generateRequestSchema.safeParse(dto);
});

Then('o sistema deve rejeitar a requisição com erro de obrigatoriedade da LGPD', function () {
  assert.strictEqual(validationResult.success, false);
});

// Cenário 2
Given('que o candidato informou um perfil muito curto com apenas {string}', function (shortProfile: string) {
  validationPayload = {
    hasAcceptedPrivacy: true,
    candidateProfile: shortProfile,
    jobDescription: 'Vaga para Arquiteto de Software',
    companyName: 'BigTech',
    settings: { language: 'pt-BR', industry: 'Tecnologia' }
  };
});

Then('o sistema deve rejeitar a requisição com erro sobre o perfil muito curto', function () {
  assert.strictEqual(validationResult.success, false);
});

// Cenário 3
Given('que o usuário solicitou um limite de caracteres de {int}', function (limit: number) {
  validationPayload = {
    hasAcceptedPrivacy: true,
    candidateProfile: 'Desenvolvedor com longa experiência.',
    jobDescription: 'Vaga para desenvolvedor.',
    companyName: 'BigTech',
    settings: { language: 'pt-BR', industry: 'Tecnologia', characterLimit: limit }
  };
});

Then('o sistema deve rejeitar a requisição com erro de configuração inválida', function () {
  assert.strictEqual(validationResult.success, false);
});

// Cenário 4 (Excesso de Caracteres / Ataque de Tokens)
Given('que o usuário informou um perfil do candidato ou descrição da vaga com mais de {int} caracteres', function (limit: number) {
  validationPayload = {
    hasAcceptedPrivacy: true,
    candidateProfile: 'a'.repeat(limit + 100),
    jobDescription: 'Vaga para desenvolvedor.',
    companyName: 'BigTech',
    settings: { language: 'pt-BR', industry: 'Tecnologia' }
  };
});

Then('o sistema deve rejeitar a requisição com erro sobre o limite máximo de segurança excedido', function () {
  assert.strictEqual(validationResult.success, false);
});
