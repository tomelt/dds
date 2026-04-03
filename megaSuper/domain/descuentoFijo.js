export class DescuentoFijo {
  constructor(valor) {
    this.valor = valor;
  }

  valorDescontadoahorro(_producto) {
    return this.valor;
  }
}
