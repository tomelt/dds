export class DescuentoPorcentual {
  constructor(porcentaje) {
    this.porcentaje = porcentaje;
  }

  valorDescontado(producto) {
    return (producto.precioTotalBase() * this.porcentaje) / 100;
  }
}
