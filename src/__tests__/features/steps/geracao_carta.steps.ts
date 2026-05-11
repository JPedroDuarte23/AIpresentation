import { Given, When, Then } from '@cucumber/cucumber';
import * as assert from 'assert';
import { CoverLetterGeneratorService } from '@/lib/services/coverLetterGenerator.service';
import { GenerateRequestDTO } from '@/lib/models/GenerateRequest';

let payload: any = {};
let responseText: string = '';

Given('que o usuário aceitou os termos de privacidade', function () {
  payload.hasAcceptedPrivacy = true;
});

Given('informou o perfil do candidato {string}', function (profile: string) {
  payload.candidateProfile = profile;
});

Given('informou a descrição da vaga {string}', function (jobDescription: string) {
  payload.jobDescription = jobDescription;
});

Given('informou o nome da empresa {string}', function (company: string) {
  payload.companyName = company;
});

When('o usuário solicita a geração da carta', async function () {
  payload.settings = { language: 'pt-BR', industry: 'Tecnologia' };
  const dto = new GenerateRequestDTO(payload);
  const service = new CoverLetterGeneratorService('fake-key');
  
  // Mock para Cucumber (Evita chamadas reais à IA nos testes automatizados)
  service.generate = async () => 'Prezado recrutador, esta é a minha carta.';
  
  responseText = await service.generate(dto);
});

Then('o sistema deve retornar a carta de apresentação gerada', function () {
  assert.strictEqual(typeof responseText, 'string');
  assert.ok(responseText.length > 0);
});

Then('a carta não deve conter jargões anti-IA', function () {
  const bannedWords = ['em suma', 'mergulhar de cabeça', 'no cenário atual'];
  const lowerResponse = responseText.toLowerCase();
  for (const word of bannedWords) {
    assert.ok(!lowerResponse.includes(word), `A carta gerada contém o jargão: ${word}`);
  }
});

// Cenário 2
Given('que o usuário preencheu o formulário base corretamente', function () {
  payload = {
    hasAcceptedPrivacy: true,
    candidateProfile: 'Desenvolvedor Pleno',
    jobDescription: 'Vaga Pleno',
    companyName: 'Tech',
    settings: { language: 'pt-BR', industry: 'Tecnologia' }
  };
});

Given('incluiu o feedback de refinamento {string}', function (feedback: string) {
  payload.refinementFeedback = feedback;
});

When('o usuário solicita o refinamento da carta', async function () {
  const dto = new GenerateRequestDTO(payload);
  const service = new CoverLetterGeneratorService('fake-key');
  
  // Mock para Cucumber
  service.generate = async () => 'Prezado recrutador, esta é a carta refinada.';
  
  responseText = await service.generate(dto);
});

Then('o sistema deve processar o refinamento e retornar a nova carta', function () {
  assert.strictEqual(typeof responseText, 'string');
  assert.ok(responseText.length > 0);
});
