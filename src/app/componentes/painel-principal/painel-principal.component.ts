import { Component } from '@angular/core';

@Component({
  selector: 'app-painel-principal',
  templateUrl: './painel-principal.component.html',
  styleUrls: ['./painel-principal.component.css']
})
export class PainelPrincipalComponent {
  // Um ARRAY de objetos. Cada { } é um jogo, com suas propriedades.
  jogos = [
    { titulo: 'Jogo 1', descricao: 'Jogo do ano',      preco: 182, foto: 'img/jogo1.PNG' },
    { titulo: 'Jogo 2', descricao: 'Jogo top de linha', preco: 152, foto: 'img/jogo2.PNG' },
    { titulo: 'Jogo 3', descricao: 'Melhor de todos',   preco: 172, foto: 'img/jogo3.PNG' },
  ];
}
