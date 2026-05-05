# language: pt

Funcionalidade: Geração Baseada no Triplo Contexto (Perfil, Vaga e Empresa)
  Como um usuário buscando vagas
  Eu quero fornecer meu perfil, a descrição da vaga e o nome da empresa
  Para que o sistema gere uma carta de apresentação altamente personalizada e otimizada para ATS

  Cenário: Geração de carta com sucesso usando um payload válido
    Dado que o usuário aceitou os termos de privacidade
    E informou o perfil do candidato "Desenvolvedor Pleno com 4 anos de experiência em React."
    E informou a descrição da vaga "Buscamos um dev para o time de interface e usabilidade."
    E informou o nome da empresa "Tech Frontend SA"
    Quando o usuário solicita a geração da carta
    Então o sistema deve retornar a carta de apresentação gerada
    E a carta não deve conter jargões anti-IA

  Cenário: Refinamento da carta gerada (Chat Iterativo)
    Dado que o usuário preencheu o formulário base corretamente
    E incluiu o feedback de refinamento "Mude o tom para algo mais agressivo comercialmente."
    Quando o usuário solicita o refinamento da carta
    Então o sistema deve processar o refinamento e retornar a nova carta
