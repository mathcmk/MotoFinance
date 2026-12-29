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

import { agruparGastosManutencao } from '../../utils/agruparGastosManutencao'

function GraficoGastoManutencao({ manutencoes }) {

    const dadosGrafico = agruparGastosManutencao(manutencoes)
    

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
                            itemStyle={{
                                color: 'black',
                                fontWeight: '700'
                            }}
                        />

                        
                    </BarChart>
                </ResponsiveContainer>
            </div>


        </section>
    )
}

export default GraficoGastoManutencao