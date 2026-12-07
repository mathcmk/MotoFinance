import { ChartColumnDecreasing, Wrench, Cog, Calendar, RotateCwFadingClock } from 'lucide-react'

import './ResumoManutencao.css'

function ResumoManutencao({ manutencoes }) {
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
                    <span className='valor-media'>R$168,00</span>
                </div>
            </div>

            <div className='dados-resumo-manutencoes'>

                <div className='indicadores'>
                    <Cog size={32} />
                    <p>Total de manutenções</p>
                    <span>5</span>
                </div>

                <div className='indicadores'>
                    <Calendar size={32} />
                    <p>Manutenções este mês</p>
                    <span>5</span>
                </div>

                <div className='indicadores-baixo'>
                    <RotateCwFadingClock size={32} />
                    <p>Intervalo médio</p>
                    <span>5</span>
                </div>
            </div>
        </section>
    )
}

export default ResumoManutencao