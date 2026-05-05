export class Endereco {
    #id;
    #cep;
    #logradouro;
    #numero;
    #complemento;
    #bairro;
    #cidade;
    #estado;
    #idCliente;

    constructor(
        pCep, pLogradouro, pNumero, pComplemento, pBairro, pCidade, pEstado,pId ) {
        this.cep = pCep;
        this.logradouro = pLogradouro;
        this.numero = pNumero;
        this.complemento = pComplemento;
        this.bairro = pBairro;
        this.cidade = pCidade;
        this.estado = pEstado;
        this.id = pId;
    }

    get id() {
        return this.#id;
    }
    set id(value) {
        this.#validarId(value);
        this.#id = value;
    }

    get cep() {
        return this.#cep;
    }
    set cep(value) {
        this.#validarCep(value);
        this.#cep = value;
    }

    get logradouro() {
        return this.#logradouro;
    }
    set logradouro(value) {
        this.#logradouro = value;
    }

    get numero() {
        return this.#numero;
    }
    set numero(value) {
        this.#validarNumero(value);
        this.#numero = value;
    }

    get complemento() {
        return this.#complemento;
    }
    set complemento(value) {
        this.#complemento = value;
    }

    get bairro() {
        return this.#bairro;
    }
    set bairro(value) {
        this.#bairro = value;
    }

    get cidade() {
        return this.#cidade;
    }
    set cidade(value) {
        this.#cidade = value;
    }

    get estado() {
        return this.#estado;
    }
    set estado(value) {
        this.#estado = value;
    }

    // get idCliente() {
    //     return this.#idCliente;
    // }
    // set idCliente(value) {
    //     this.#validarIdCliente(value);
    //     this.#idCliente = value;
    // }


    #validarId(value) {
        if (value && value <= 0) {
            throw new Error("Verifique o ID informado");
        }
    }

    #validarCep(value) {

        if (!value || value.trim().length < 8) {
            throw new Error("CEP é obrigatório");
        }
    }

    #validarNumero(value) {
        if (!value) {
            throw new Error("Número é obrigatório");
        }
    }

    #validarIdCliente(value) {
        if (value && value <= 0) {
            throw new Error("ID do cliente é obrigatório");
        }
    }

  
    static criar(dados) {
        return new Endereco(
            dados.cep,
            dados.logradouro,
            dados.numero,
            dados.complemento,
            dados.bairro,
            dados.cidade,
            dados.uf,
            null
        );
    }

    static alterar(dados) {
        console.log("ghfgfhh",dados);
        
        return new Endereco(
            dados.cep,
            dados.logradouro,
            dados.numero,
            dados.complemento,
            dados.bairro,
            dados.cidade,
            dados.uf,
            dados.idEnd
        );
    }
}