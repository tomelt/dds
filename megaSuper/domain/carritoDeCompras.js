export class CarritoDeCompras {
  constructor(productos) {
    this.productos = productos;
  }

  agregarProducto(unProducto) {
    this.productos.push(unProducto);
  }

  precioMasCaro() {
    return Math.max(...this.preciosDeProductos());
  }

  preciosDeProductos() {
    return this.productos.map((producto) => producto.precios);
  }

  productoMasCaro() {
    return this.productos.filter(
      (producto) => producto.precio >= this.precioMasCaro,
    );
  }

  productosConPrecioMenorA(monto) {
    return this.productos.filter((producto) => producto.precioFinal() <= monto);
  }

  totalAPagar() {
    return this.productos.reduce((acumulador, producto) => {
      return acumulador + producto.precioFinal();
    }, 0);
  }

  ordenarCompras() {
    return this.productos.sort(
      (primerProducto, productoSiguiente) =>
        primerProducto.precio - productoSiguiente.precio,
    );
  }
}
