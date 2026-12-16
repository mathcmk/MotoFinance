export function agruparGastosManutencao(manutencoes) {
    const valorAcumulado =
        manutencoes.reduce(
            (acumulador, atual) => {
                const mesAno = atual.data.slice(0, 7)

                const valorAnterior = acumulador[mesAno] || 0

                acumulador[mesAno] = valorAnterior + atual.valor_centavos

                return acumulador
            }, {}
        )

    const valorAcumuladoFormatado = Object.entries(valorAcumulado)

    const dadosGrafico = valorAcumuladoFormatado
        .sort((a, b) => a[0].localeCompare(b[0]))
        .map((item) => {
            const mes = item[0]
            const data = formatarData(mes)
            const valor = item[1]
            const valorFormatado = valor / 100

            return {
                mes,
                data,
                valor: valorFormatado
            }
        })

    return dadosGrafico
}

function formatarData(data) {
    const meses = [
        'Jan', 'Fev', 'Mar', 'Abr', 'Mai', 'Jun',
        'Jul', 'Ago', 'Set', 'Out', 'Nov', 'Dez'
    ]

    const partesData = data.split('-')
    const mesAno = `${meses[partesData[1] - 1]}/${partesData[0].slice(2, 4)}`
    return mesAno

}