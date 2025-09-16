import { Component } from '@angular/core';

@Component({
  selector: 'app-calculadora-de-imc',
  standalone: false,
  templateUrl: './calculadora-de-imc.html',
  styleUrl: './calculadora-de-imc.css'
})
export class CalculadoraDeIMC {
  peso: number = 0;
  altura: number = 0;
  resultado: string = '';

  calcularIMC(): void {
    if (this.altura <= 0) {
      this.resultado = 'Altura inválida';
      return;
    }

    const imc = this.peso / (this.altura * this.altura);
    let classificacao = '';

    if (imc < 18.5) {
      classificacao = 'Abaixo do peso';
    } else if (imc >= 18.5 && imc <= 24.9) {
      classificacao = 'Peso normal';
    } else if (imc >= 25 && imc <= 29.9) {
      classificacao = 'Sobrepeso';
    } else if (imc >= 30 && imc <= 34.9) {
      classificacao = 'Obesidade grau I';
    } else if (imc >= 35 && imc <= 39.9) {
      classificacao = 'Obesidade grau II';
    } else {
      classificacao = 'Obesidade grau III';
    }

    this.resultado = imc.toFixed(2) + ' - ' + classificacao;

  }
}
