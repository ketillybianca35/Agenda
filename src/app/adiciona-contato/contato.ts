export enum TipoContato {
    AMIGO = 'Amigo(a)', 
    FAMILIA = 'Família',
    IFRN = 'IFRN', 
    TRAB = 'Trabalho', 
    OUTRO = 'Outro'
}

export class Contato {
    private nome: string
    private tipo: TipoContato
    private  telefone: string;
    private email: string;
    private aniversario: string


    constructor(nome: string, tipo: TipoContato, telefone:string , email:string, aniversario:string) {
        this.nome = nome
        this.tipo = tipo
        this.telefone = telefone;
        this.email = email;
        this.aniversario =aniversario
    }

 }
