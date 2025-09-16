import { Component } from '@angular/core';

@Component({
  selector: 'app-apolice-de-seguro',
  standalone: false,
  templateUrl: './apolice-de-seguro.html',
  styleUrl: './apolice-de-seguro.css'
})
export class ApoliceDeSeguro {
  nome: string = '';
  sexo: string = '';
  idade: number = 0;
  valorAutomovel: number = 0;
  resultado: string = '';

  CalcularApolice(): void {
    let valorApolice = 0;

    if (this.sexo === 'M') {
      if (this.idade <= 25) {
        valorApolice = this.valorAutomovel * 0.15;
      } else {
        valorApolice = this.valorAutomovel * 0.10;
      }
    } else if (this.sexo === 'F') {
      valorApolice = this.valorAutomovel * 0.08;
    }

    this.resultado = 'R$' + valorApolice.toFixed(2);
  }
}
