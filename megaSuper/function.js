import { Producto } from "./domain/producto.js";

export function aumentarPrecioBase(monto, unProducto) {
  unProducto.aumentarPrecioBase(monto);
}

export function precioMasCaro(carrito) {
  return carrito.precioMasCaro();
}

export function productoMasCaro(carrito) {
  return carrito.productoMasCaro();
}

export function productosConPrecioMenorA(monto, carrito) {
  return carrito.productosConPrecioMenorA(monto);
}

export function totalAPagar(carrito) {
  return carrito.totalAPagar();
}

export function ordenarCarrito(carrito) {
  return carrito.ordenarCarrito();
}
