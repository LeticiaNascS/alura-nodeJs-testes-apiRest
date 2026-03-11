import { describe, expect,test } from "@jest/globals";
import AuthService from "../../services/authService.js";

const authService = new AuthService();

describe('Testando o athService.cadastrarUsuario', () => {
    test ('o usuario deve possuir um nome, email e senha', async () => {
        const usuarioMock = {
            nome: "Raphael",
            email:"raphael@teste.com.br"
        }

        const usuarioSalvo = authService.cadastrarUsuario(usuarioMock);

        await expect(usuarioSalvo).rejects.toThrowError('A senha de usuario é obrigatório!');

    })
});