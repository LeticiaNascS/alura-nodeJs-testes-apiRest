import db from '../../db/dbconfig.js';
import { describe, expect, test } from '@jest/globals';

describe('testando configDB' , () => {
    test('Teste de conexão com o banco de dados', async() => {
        const autorMock ={
            nome: 'Raphael',
            nacionalidade : 'Brasileiro',
            created_at: new Date().toISOString(),
            updated_at: new Date().toISOString()
        };

        const autorSalvo = await db('autores')
        .insert(autorMock)
        .then((retorno) => db('autores')
        .where('id', retorno[0]))
        .then((autorSelecionado) => autorSelecionado[0])

        expect(autorSalvo.nome).toBe(autorMock.nome)
    });
});