import { Component } from '@angular/core';

@Component({
  selector: 'app-conversor-de-temperatura',
  standalone: false,
  templateUrl: './conversor-de-temperatura.html',
  styleUrl: './conversor-de-temperatura.css'
})
export class ConversorDeTemperatura {
  celsius: number = 0;
  fahrenheit: string | null = null;
  kelvin: string | null = null;

  converter(): void {
    const f = (this.celsius * 9/5) + 32;
    const k = this.celsius + 273.15;

    this.fahrenheit = f.toFixed(2);
    this.kelvin = k.toFixed(2);
  }
}
