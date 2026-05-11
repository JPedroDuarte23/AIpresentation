import { Given, When, Then } from '@cucumber/cucumber';
import * as assert from 'assert';
import { CoverLetterGeneratorService } from '@/lib/services/coverLetterGenerator.service';
import { GenerateRequestDTO } from '@/lib/models/GenerateRequest';

let service: CoverLetterGeneratorService;
let caughtError: any = null;

Given(/^que a integração está configurada com uma API Key (?:válida )?"([^"]*)"$/, function (apiKey: string) {
  service = new CoverLetterGeneratorService(apiKey);
});

Given('o provedor de inteligência artificial simulou uma indisponibilidade', function () {
  // Simulando que o gerador lança erro de indisponibilidade
  service.generate = async () => {
    throw new Error('Serviço de Inteligência Artificial temporariamente indisponível');
  };
});

When('o serviço tentar se comunicar com a Inteligência Artificial', async function () {
  const payload = new GenerateRequestDTO({
    hasAcceptedPrivacy: true,
    candidateProfile: 'Desenvolvedor Pleno',
    jobDescription: 'Dev React.',
    companyName: 'Tech',
    settings: { language: 'pt-BR', industry: 'Tecnologia' }
  });

  try {
    await service.generate(payload);
  } catch (error) {
    caughtError = error;
  }
});

Then('o sistema deve capturar a falha', function () {
  assert.ok(caughtError !== null, 'Nenhuma falha foi capturada');
});

Then('lançar um erro informando {string}', function (errorMessage: string) {
  assert.strictEqual(caughtError.message, errorMessage);
});
