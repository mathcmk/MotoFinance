import { ChartColumnDecreasing, Wrench, Cog, Calendar, RotateCwFadingClock } from 'lucide-react'

import './ResumoManutencao.css'

function ResumoManutencao({ manutencoes }) {

    const manutencoesOrdenadas = [...manutencoes]
        .sort((a, b) => a.quilometragem - b.quilometragem)


    let somaIntervalos = 0
    let quantIntervalosZero = 0

    for (let i = 1; i < manutencoesOrdenadas.length; i++) {
        const atual = manutencoesOrdenadas[i]
        const anterior = manutencoesOrdenadas[i - 1]
        const intervalo = atual.quilometragem - anterior.quilometragem

        if (intervalo === 0) {
            quantIntervalosZero++
        }
        somaIntervalos += intervalo
    }

    const intervalosValidos =
        manutencoesOrdenadas.length - (quantIntervalosZero + 1)

    const mediaIntervalos =
        intervalosValidos > 0
            ? somaIntervalos / intervalosValidos
            : 0

    const mediaintervalorFormatada = `${Math.round(mediaIntervalos).toLocaleString('pt-BR')} km`



    const totalDeManutencoes = manutencoes.length
    const soma = manutencoes.reduce((acumulador, atual) => acumulador + atual.valor_centavos, 0)
    const mediaPorManutencao = totalDeManutencoes > 0 ? (soma / totalDeManutencoes) / 100 : 0
    const mediaFormatada = mediaPorManutencao.toLocaleString(`pt-BR`, {
        style: 'currency',
        currency: 'BRL'
    })
    const ano = new Date().getFullYear()
    const mes = new Date().getMonth() + 1
    const mesAno = `${ano}-${String(mes).padStart(2, '0')}`
    const manutencoesMesAtual = manutencoes
        .filter((manutencao) => manutencao.data.startsWith(mesAno))
        .length




    return (

        <section className='resumo-manutencao'>
            <div className='cabecalho'>
                <ChartColumnDecreasing size={32} />
                <h3>Resumo da manutenção</h3>
            </div>

            <div className='media-manutencao'>
                <Wrench
                    size={60}
                    className='icone-chave-boca'
                />

                <div>
                    <h3>Média por manutenção</h3>
                    <span className='valor-media'>{mediaFormatada}</span>
                </div>
            </div>

            <div className='dados-resumo-manutencoes'>

                <div className='indicadores'>
                    <Cog size={32} />
                    <p>Total de manutenções</p>
                    <span>{totalDeManutencoes}</span>
                </div>

                <div className='indicadores'>
                    <Calendar size={32} />
                    <p>Manutenções este mês</p>
                    <span>{manutencoesMesAtual}</span>
                </div>

                <div className='indicadores-baixo'>
                    <RotateCwFadingClock size={32} />
                    <p>Intervalo médio</p>
                    <span>{mediaintervalorFormatada}</span>
                </div>
            </div>
        </section>
    )
}

export default ResumoManutencao

