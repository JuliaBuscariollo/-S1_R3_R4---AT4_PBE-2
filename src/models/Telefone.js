export class Telefone {
    #id;
    #numero;
    #idCliente;

    constructor(pNumero, pId) {
        this.numero = pNumero;
        this.id = pId;
    }

    get id() {
        return this.#id;
    }
    set id(value) {
        this.#validarId(value);
        this.#id = value;
    }

    get numero() {
        return this.#numero;
    }
    set numero(value) {
        this.#validarNumero(value);
        this.#numero = value;
    }

    get idCliente() {
        return this.#idCliente;
    }
    set idCliente(value) {
        this.#validarIdCliente(value);
        this.#idCliente = value;
    }


    #validarId(value) {
        if (value && value <= 0) {
            throw new Error("Verifique o ID informado");
        }
    }

    #validarNumero(value) {
        console.log(value);
        
        if (!value || value.trim().length < 9 || value.trim().length > 20) {
            throw new Error("O número de telefone é obrigatório e deve ter entre 9 e 20 caracteres");
        }
    }

    #validarIdCliente(value) {
        if (value && value <= 0) {
            throw new Error("ID do cliente é obrigatório");
        }
    }

    static criar(dados) {
        return new Telefone(dados.telefones, null);
    }

    static alterar(dados, id) {
        return new Telefone(dados.telefones, dados.idTel);
    }
}