import request from 'supertest';
import { describe, test, expect, beforeEach, afterEach } from '@jest/globals';
import app from '../../app.js';

let servidor;

beforeEach(() =>{
    const porta = 3000;
    servidor = app.listen(porta);
});

afterEach(() => {
    servidor.close();
})

describe('testando a rota logins (POST)' , () => {
    test('O login deve possuir um email e uma senha para se autenticar' , async () => {
        const loginMock = {
            email:'raphael@teste.com.br'
        }

        await request(servidor).post('/login').send(loginMock).expect(500).expect('"A senha de usuario é obrigatório."')
    })
});

test('O login deve validar se o usuário está cadastrado', async () => {
    const loginMock = {
      email: 'raphael.teste@teste.com.br',
      senha: '123456',
    };
    await request(app)
      .post('/login')
      .set('Accept', 'application/json')
      .send(loginMock)
      .expect(500)
      .expect('"Usuario não cadastrado."');
  });

test('O login deve validar email e senha incorreto', async () => {
    const loginMock = {
      email: 'raphael@teste.com.br',
      senha: '12345',
    };
    await request(app)
      .post('/login')
      .set('Accept', 'application/json')
      .send(loginMock)
      .expect(500)
      .expect('"Usuario ou senha invalido."');
  });

test('O login deve validar se está sendo retornado um accessToken', async () => {
    const loginMock = {
      email: 'raphael@teste.com.br',
      senha: '123456',
    };
    const resposta = await request(app)
      .post('/login')
      .set('Accept', 'application/json')
      .send(loginMock)
      .expect(201);
    expect(resposta.body.message).toBe('Usuario conectado');
    expect(resposta.body).toHaveProperty('accessToken');
  });
