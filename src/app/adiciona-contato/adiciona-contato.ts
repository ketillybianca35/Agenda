import { Component } from '@angular/core';
import { Contato } from './contato';
import { CommonModule } from '@angular/common';



@Component({
  selector: 'app-adiciona-contato',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './adiciona-contato.html',
  styleUrls: ['./adiciona-contato.scss']
})

export class AdicionaContato {

  contatos: Contato[] = [];

  constructor() {
    this.contatos = [];
  }

  adicionar(
    nome: string,
    tipo: string,
    telefone: string,
    email: string,
    aniversario: string
  ) {
  
    this.contatos.push();
  }
}
