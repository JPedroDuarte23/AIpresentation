# language: pt

Funcionalidade: Resiliência de Serviço e Tratamento de Quedas
  Como um sistema escalável
  Eu quero lidar de forma elegante com instabilidades da API externa da IA (LangChain/Gemini)
  Para que o usuário receba feedbacks claros em caso de indisponibilidade ou erro de configuração

  Cenário: Tentativa de uso com API Key inválida (Erro de Autenticação)
    Dado que a integração está configurada com uma API Key "invalid-api-key-000"
    Quando o serviço tentar se comunicar com a Inteligência Artificial
    Então o sistema deve capturar a falha
    E lançar um erro informando "API Key inválida ou não autorizada"

  Cenário: Queda de comunicação ou Timeout do Google Gemini
    Dado que a integração está configurada com uma API Key válida "valid-key-but-service-down"
    Mas o provedor de inteligência artificial simulou uma indisponibilidade
    Quando o serviço tentar se comunicar com a Inteligência Artificial
    Então o sistema deve capturar a falha
    E lançar um erro informando "Serviço de Inteligência Artificial temporariamente indisponível"
