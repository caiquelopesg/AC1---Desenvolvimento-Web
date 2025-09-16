import { Component } from '@angular/core';

@Component({
  selector: 'app-calcular-media',
  standalone: false,
  templateUrl: './calcular-media.html',
  styleUrls: ['./calcular-media.css'] // precisa ser styleUrls e array
})
export class CalcularMedia {
  ac1: number = 0;
  ac2: number = 0;
  ag: number = 0;
  af: number = 0;
  media: number = 0;
  resultado: string = '';

  Calcular(): void {
    this.media = (this.ac1 * 0.15) + (this.ac2 * 0.30) + (this.ag * 0.10) + (this.af * 0.45);

    if (this.media >= 5) {
      this.resultado = 'Aprovado '+ '(' + this.media.toFixed(2) + ')';
    } else {
      this.resultado = 'Reprovado '+ '(' + this.media.toFixed(2) + ')';
    }
  }
}
