export class DescuentoPorcentual {
  constructor(porcentaje) {
    this.porcentaje = porcentaje;
  }

  ahorro(producto) {
    return (producto.precioTotalBase() * this.porcentaje) / 100;
  }
}
