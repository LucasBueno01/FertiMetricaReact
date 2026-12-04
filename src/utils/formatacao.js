export function formatar(valor, casas = 6) {
    if (valor !== 0 && Math.abs(valor) < 10 ** (-casas)) {
        return valor.toExponential(casas);
    }

    return valor.toLocaleString('pt-BR', {
        maximumFractionDigits: casas
    });
}