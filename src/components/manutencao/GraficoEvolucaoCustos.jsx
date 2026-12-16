import { TrendingUp } from 'lucide-react'
import {
    ResponsiveContainer,
    LineChart,
    Line
} from 'recharts'

import './GraficoEvolucaoCustos.css'

function GraficoEvolucaoCustos() {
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
                    <LineChart>

                    </LineChart>
                </ResponsiveContainer>
            </div>



        </section>
    )
}
export default GraficoEvolucaoCustos