import { describe, it, expect } from 'vitest';
// Este arquivo ainda não existe (Fase RED)
import { POST } from '@/app/api/generate/route';

describe('Endpoint POST /api/generate', () => {

  it('Deve retornar erro 401 (Unauthorized) se o cabeçalho Authorization estiver ausente', async () => {
    // Simulamos um objeto NextRequest sem o cabeçalho de Authorization
    const req = new Request('http://localhost/api/generate', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({})
    });

    const response = await POST(req);
    
    expect(response.status).toBe(401);
    
    const json = await response.json();
    expect(json.error).toContain('Authorization');
  });

  it('Deve retornar erro 401 se o cabeçalho Authorization estiver mal formatado (sem Bearer)', async () => {
    const req = new Request('http://localhost/api/generate', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': 'minha-chave-api-crua' // Formato incorreto
      },
      body: JSON.stringify({})
    });

    const response = await POST(req);
    expect(response.status).toBe(401);
  });

});
