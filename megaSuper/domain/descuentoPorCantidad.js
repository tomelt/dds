export class DescuentoPorCantidad {
  constructor(llevas, pagas) {
    this.pagas = pagas;
    this.llevas = llevas;
  }

  //revisar
  valorDescontado(producto) {
    if (producto.cantidad < llevas) {
      return 0;
    } else {
      return (
        producto.precioUnitario() *
        this.cantidadDePromos(producto.cantidad) *
        this.llevaGratis()
      );
    }
  }

  cantidadDePromos(cantidadDeProductos) {
    return Math.trunc(cantidadDeProductos / this.pagas);
  }

  llevaGratis() {
    return this.llevas - this.pagas;
  }
}
