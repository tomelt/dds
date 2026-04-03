export class DescuentoFijo {
  constructor(valor) {
    this.valor = valor;
  }

  ahorro(_producto) {
    return this.valor;
  }
}
