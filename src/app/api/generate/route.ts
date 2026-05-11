import { NextResponse } from 'next/server';
import { generateRequestSchema } from '@/lib/schemas/generateRequest.schema';
import { CoverLetterGeneratorService } from '@/lib/services/coverLetterGenerator.service';
import { GenerateRequestDTO } from '@/lib/models/GenerateRequest';

export async function POST(req: Request) {
  try {
    // 1. Validar Proxy de Segurança (Header Authorization)
    const authHeader = req.headers.get('Authorization');
    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      return NextResponse.json(
        { error: 'Authorization header com token Bearer é obrigatório.' },
        { status: 401 }
      );
    }

    const apiKey = authHeader.split(' ')[1];
    if (!apiKey) {
      return NextResponse.json(
        { error: 'Token Bearer inválido.' },
        { status: 401 }
      );
    }

    // 2. Extrair Body da requisição
    let body;
    try {
      body = await req.json();
    } catch (e) {
      return NextResponse.json(
        { error: 'Corpo da requisição em formato JSON inválido.' },
        { status: 400 }
      );
    }

    // 3. Transformar no DTO e Validar pelo Gateway (Zod)
    const dto = new GenerateRequestDTO(body);
    const validation = generateRequestSchema.safeParse(dto);

    if (!validation.success) {
      return NextResponse.json(
        { error: 'Dados inválidos.', details: validation.error.format() },
        { status: 400 }
      );
    }

    // 4. Instanciar Serviço de Inteligência e Processar
    const service = new CoverLetterGeneratorService(apiKey);
    const coverLetter = await service.generate(dto);

    // 5. Retornar Sucesso
    return NextResponse.json(
      { data: { coverLetter } },
      { status: 200 }
    );

  } catch (error: any) {
    const message = error.message || 'Erro interno no servidor.';
    
    // Mapeamento de erros conhecidos da Service para o StatusCode correspondente
    if (message === 'API Key inválida ou não autorizada') {
      return NextResponse.json({ error: message }, { status: 401 });
    }
    
    if (message === 'Serviço de Inteligência Artificial temporariamente indisponível') {
      return NextResponse.json({ error: message }, { status: 503 });
    }

    return NextResponse.json(
      { error: message },
      { status: 500 }
    );
  }
}
