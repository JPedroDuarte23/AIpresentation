# language: pt

Funcionalidade: Validação de Segurança e Entrada de Dados (Zod Schema)
  Como o sistema de Backend
  Eu quero validar todos os dados de entrada
  Para garantir a segurança, a obediência à LGPD e prevenir custos desnecessários na API da IA

  Cenário: Bloqueio da geração por falta de aceite da Privacidade (LGPD)
    Dado que o usuário preencheu os dados corretamente
    Mas recusou os termos de privacidade e LGPD
    Quando o payload for validado
    Então o sistema deve rejeitar a requisição com erro de obrigatoriedade da LGPD

  Cenário: Perfil do candidato ou descrição da vaga insuficientes
    Dado que o candidato informou um perfil muito curto com apenas "Dev"
    Quando o payload for validado
    Então o sistema deve rejeitar a requisição com erro sobre o perfil muito curto

  Cenário: Limite de caracteres inválido configurado pelo usuário
    Dado que o usuário solicitou um limite de caracteres de -500
    Quando o payload for validado
    Então o sistema deve rejeitar a requisição com erro de configuração inválida

  Cenário: Excesso de limite de segurança nos campos de texto livre (Proteção contra DOS/Tokens)
    Dado que o usuário informou um perfil do candidato ou descrição da vaga com mais de 15000 caracteres
    Quando o payload for validado
    Então o sistema deve rejeitar a requisição com erro sobre o limite máximo de segurança excedido
