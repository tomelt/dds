export class Producto {
  constructor(precio, categoria, nombre) {
    this.nombre = nombre;
    this.categoria = categoria;
    this.precio = precio;
  }

  aumentarPrecioBase(nuevoPrecio) {
    this.precio += nuevoPrecio;
  }
}
