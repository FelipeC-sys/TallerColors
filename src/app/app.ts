import { Component } from '@angular/core';
import { ColorBox } from './color-box/color-box';
import { BotonesColor } from './botones-color/botones-color';

@Component({
  selector: 'app-root',
  imports: [ColorBox, BotonesColor],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {

  colorActual = 'white';
  nombreColor = 'Blanco';

  actualizarColor(event:any){
    this.colorActual = event.color;
    this.nombreColor = event.nombre;
  }

}