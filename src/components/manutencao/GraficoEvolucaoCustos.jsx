import { TrendingUp } from 'lucide-react'
import {
    ResponsiveContainer,
    LineChart,
    Line,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip
} from 'recharts'

import './GraficoEvolucaoCustos.css'

import { agruparGastosManutencao } from '../../utils/agruparGastosManutencao'

function GraficoEvolucaoCustos({ manutencoes }) {

    const dadosGrafico = agruparGastosManutencao(manutencoes)

    console.log('Dados grafico do novo grafico: ', dadosGrafico)

    return (
        <section className="grafico-evolucao-custos">

            <div className='cabecalho-evolucao-custos'>

                <TrendingUp size={35} />

                <h2>Evolução dos custos</h2>

            </div>

            <div className='area-grafico-evolucao'>
                <ResponsiveContainer
                    width='100%'
                    heigth='100%'
                >
                    <LineChart data={dadosGrafico}>
                        <Line
                            type='monotone'
                            dataKey='valor'
                            stroke='#fb923c'
                            strokeWidth={2}
                            dot={true}
                        />

                        <XAxis dataKey='data' />
                        <YAxis
                            tickFormatter={(valor) => valor.toLocaleString('pt-BR', {
                                style: 'currency', currency: 'BRL'
                            })}
                            width={80}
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
                                borderRadius: '10px'
                            }}
                            itemStyle={{
                                color: '#000',
                                fontWeight: '700'
                            }}
                            />
                    </LineChart>
                </ResponsiveContainer>
            </div>



        </section>
    )
}
export default GraficoEvolucaoCustos