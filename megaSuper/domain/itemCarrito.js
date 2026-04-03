export class ItemCarrito {
  constructor(producto, cantidad) {
    this.producto = producto;
    this.cantidad = cantidad;
    this.descuentos = [];
  }

  precioTotalBase() {
    return producto.precio * this.cantidad;
  }

  precioFinal() {
    let precioFinal = this.descuentos.reduce((precioAnterior, descuento) => {
      return precioAnterior - descuento.ahorro(this);
    }, this.precioTotalBase());

    return Math.max(precioFinal, 0);
  }

  agregarDescuento(unDescuento) {
    this.descuentos.push(unDescuento);
  }
}
