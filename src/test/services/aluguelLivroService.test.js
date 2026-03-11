import { describe, test } from "@jest/globals";
import AluguelLivroService from '../../services/aluguelLivroService.js';

const aluguelLivroService = new AluguelLivroService();

describe('Testando AluguelLivroService', () =>{
    test('Retornar a data de devolução do livro validando a quantidade de dias alugados', async () =>{
        const dataALugado = new Date('2023-01-01');
        const numeroDiasAlugados = 5;
        const dataDevolucaoMock = new Date('2023-01-06');

        const dataDevolucao = await aluguelLivroService.calcularDataDevolucao(dataALugado,numeroDiasAlugados);

        expect(dataDevolucao).toStrictEqual(dataDevolucaoMock);
    })
})