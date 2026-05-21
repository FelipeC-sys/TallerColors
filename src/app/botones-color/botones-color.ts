import { Component, EventEmitter, Output } from '@angular/core';

@Component({
  selector: 'app-botones-color',
  imports: [],
  templateUrl: './botones-color.html',
  styleUrl: './botones-color.css'
})
export class BotonesColor {

  @Output() colorSeleccionado =
    new EventEmitter<any>();

  cambiar(color:string,nombre:string){
    this.colorSeleccionado.emit({
      color,
      nombre
    });
  }

}