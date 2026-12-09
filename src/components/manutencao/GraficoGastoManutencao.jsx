import { ChartColumnDecreasing } from 'lucide-react'
import {
    ResponsiveContainer,
    BarChart,
    Bar,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    LabelList
} from 'recharts'


import './GraficoGastoManutencao.css'

function GraficoGastoManutencao({ manutencoes }) {

    const mesesDoAno = [
        'Jan', 'Fev', 'Mar', 'Abr', 'Maio', 'Jun',
        'Jul', 'Ago', 'Set', 'Out', 'Nov', 'Dez'
    ]

    const gastosPorMes = manutencoes.reduce(
        (acumulador, atual) => {
            const mesAno = atual.data.slice(0, 7)

            const valorAnterior = acumulador[mesAno] ?? 0

            acumulador[mesAno] = valorAnterior + atual.valor_centavos

            return acumulador
        },
        {}
    )

    const entradas = Object.entries(gastosPorMes)
    const dadosGrafico = entradas.map(([mesAno, totalCentavos]) => {
        const mes = mesAno
        const mesAnoSeparado = mesAno.split('-')
        const dataFormatada = `${mesesDoAno[mesAnoSeparado[1] - 1]}/${mesAnoSeparado[0].slice(-2)}`
        const totalCentavosConvertido = totalCentavos / 100

        return {
            mes,
            data: dataFormatada,
            valor: totalCentavosConvertido
        }
    })
        .sort((a, b) => a.mes.localeCompare(b.mes))




    return (
        <section className='grafico-gasto-manutencao'>

            <div className='cabecalho-grafico-gastos'>
                <ChartColumnDecreasing size={32} />
                <h2>Gastos com manutenção</h2>
            </div>

            <div className='area-grafico'>
                <ResponsiveContainer width='100%' height='100%'>
                    <BarChart
                        data={dadosGrafico}
                        margin={{
                            top: 25,
                            right: 15,
                            left:5,
                            bottom:5
                        }}
                    >

                        <Bar
                            dataKey='valor'
                            fill='#fb923c'
                            radius={[6, 6, 0, 0]}
                            maxBarSize={65}
                        >
                            <LabelList
                                dataKey='valor'
                                position='top'
                                formatter={(valor) => Number(valor)
                                    .toLocaleString('pt-BR', {
                                        style: 'currency',
                                        currency: 'BRL'
                                    })
                                }
                            />
                        </Bar>

                        <XAxis dataKey='data' />
                        <YAxis 
                            tickFormatter={(valor) => `R$ ${valor.toLocaleString('pt-br')}`}
                            width={75}
                        />

                        <CartesianGrid
                            strokeDasharray='3 3'
                            vertical={false}
                        />

                        <Tooltip
                            formatter={(valor) => Number(valor).toLocaleString('pt-BR', {
                                style: 'currency',
                                currency: 'BRL'
                            })}
                            cursor={false}
                            contentStyle={{
                                backgroundColor: '#fff',
                                border: '1px solid #e5e7eb',
                                borderRadius: '10px',
                                padding: '10px'
                            }}

                        />
                    </BarChart>
                </ResponsiveContainer>
            </div>


        </section>
    )
}

export default GraficoGastoManutencao