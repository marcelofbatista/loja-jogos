import { Component } from '@angular/core';

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrl: './login.component.css'
})
export class LoginComponent {
  // Campos do login — ligados aos inputs pelo [(ngModel)]
  usuario = '';
  senha = '';

  // Controla se o formulário de cadastro aparece ou não
  mostrarCadastro = false;

  // Campos do cadastro
  novoUsuario = '';
  email = '';
  novaSenha = '';

  entrar() {
    alert('Login enviado: ' + this.usuario);
  }

  cadastrar() {
    alert('Cadastro enviado: ' + this.novoUsuario);
  }
}