import { Producto } from "./domain/producto.js";
import { DescuentoFijo } from "./domain/descuentoFijo.js";
import { DescuentoPorcentual } from "./domain/descuentoPorcentual.js";
import {
  aumentarPrecioBase,
  precioMasCaro,
  productoMasCaro,
  totalAPagar,
  ordenarCarrito,
} from "./function.js";

const cocaCola = new Producto(120, "Bebida", "CocaCola");
