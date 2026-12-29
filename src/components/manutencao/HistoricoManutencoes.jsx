import { RotateCcwClock, CalendarDays, Wrench, Gauge, Coins } from 'lucide-react'
import { useState } from 'react';

import './HistoricoManutencoes.css'

const HistoricoManutencoes = ({ manutencoes }) => {


    const [manutencaoSelecionada, setManutencaoSelecionada] = useState(null)

    function formatarData(data) {
        if (!data) return ''

        const dataInvertida = data.split('-').reverse().join('/')

        return dataInvertida
    }

    function formatarValor(valor) {
        if (valor < 0) return

        const valorReais = valor / 100

        return valorReais.toLocaleString('pt-BR', {
            style: 'currency',
            currency: 'BRL'
        })
    }
    return (


        <section className='historico-manutencoes'>

            <div className='cabecalho-historico-manutencoes'>

                <div className='icone-container'>
                    <RotateCcwClock size={55} className='icone-cabecalho-historico-manutencoes' />
                </div>
                <div className='titulos-cabecalho-historico-manutencoes'>
                    <h2>Histórico de manutenções</h2>
                    <span>{manutencoes.length} registros</span>
                </div>

            </div>

            <div className='tabela-historico-manutencao'>
                <table>
                    <thead>
                        <tr className='cabecalho-tabela-historico'>
                            <th><CalendarDays /> Data</th>
                            <th><Wrench /> Serviço</th>
                            <th><Gauge /> Km</th>
                            <th><Coins /> Valor</th>
                        </tr>
                    </thead>

                    <tbody>
                        {manutencoes.map((manutencao) => {
                            return (
                                <tr key={manutencao.id} onClick={() => {
                                    setManutencaoSelecionada(manutencao)
                                    console.log('Manutenção clicada: ', manutencaoSelecionada)
                                }}>
                                    <td>{formatarData(manutencao.data)}</td>
                                    <td>{manutencao.servico}</td>
                                    <td>{manutencao.quilometragem.toLocaleString('pt-BR')}</td>
                                    <td>{formatarValor(manutencao.valor_centavos)}</td>
                                </tr>
                            )
                        })}
                    </tbody>
                </table>

                {manutencaoSelecionada && (
                    <div className='detalhes-manutencao'>
                        <h3>Detalhes da manutencao</h3>
                        <div className='valores-topo-detalhes'>
                            <p>Servico <span>{manutencaoSelecionada.servico}</span></p>
                            <p>Valor <span>{formatarValor(manutencaoSelecionada.valor_centavos)}</span></p>
                        </div>
                        <p>Observações <span>{manutencaoSelecionada.observacoes}</span></p>

                        <button
                            className='btn-fechar-detalhes-manutencao'
                            onClick={(() => {
                                setManutencaoSelecionada(null)
                            })}
                        >
                            Fechar
                        </button>
                    </div>
                )}
            </div>


        </section>
    )
}
export default HistoricoManutencoes

