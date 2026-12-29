import { useState, useEffect } from "react"
import { Wrench, CalendarDays, History, Gauge, Currency } from 'lucide-react'

import { buscarManutencoes } from "../api/manutencoesApi"

import './Manutencoes.css'

import CardIndicador from "../components/manutencao/CardsIndicador"
import CardUltimaManutencao from "../components/manutencao/CardUltimaManutencao"
import FormularioManutencao from "../components/manutencao/FormularioManutencao"
import HistoricoManutencao from "../components/manutencao/HistoricoManutencoes"
import ResumoManutencao from "../components/manutencao/ResumoManutencao"
import GraficoGastoManutencao from "../components/manutencao/GraficoGastoManutencao"
import GraficoEvolucaoCustos from "../components/manutencao/GraficoEvolucaoCustos"



function Manutencoes() {

    const [manutencoes, setManutencoes] = useState([])

    const totalGasto = manutencoes
        .map((manutencao) => manutencao.valor_centavos)
        .reduce((acumulador, valor) => acumulador + valor, 0)

    //dados de gastos gerais
    const totalGastoFormatado = formatadorMoeda(totalGasto / 100)

    //dados de gastos no mês
    const hoje = new Date()

    const ano = hoje.getFullYear()
    const mes = String(hoje.getMonth() + 1).padStart(2, '0')
    const dia = String(hoje.getDate()).padStart(2, '0')

    const inicioMes = `${ano}-${mes}-01`
    const dataAtual = `${ano}-${mes}-${dia}`

    const filtrados = manutencoes
        .filter(manutencao => manutencao.data >= inicioMes && manutencao.data <= dataAtual)


    const gastosMes = filtrados
        .reduce((acumulador, manutencao) => acumulador + Number((manutencao.valor_centavos) || 0), 0)

    const esteMes = formatadorMoeda(gastosMes / 100)


    // dados quilometragem 
    const ultimaManutencao = manutencoes
        .reduce((maisRecente, atual) => {

            if (maisRecente == null) {
                return atual
            }

            return atual.data > maisRecente.data ? atual : maisRecente

        }, null)

    const km = ultimaManutencao?.quilometragem ?? 0
    const kmFormatado = km.toLocaleString('pt-BR') + ' km'

    const ultimoServico = ultimaManutencao?.servico ?? ''
    const ultimaData = ultimaManutencao?.data ?? ''

    const [anoFormatar, mesFormatar, diaFormatar] = ultimaData.split('-')
    const dataUltimaManutencaoFormatada = ultimaData !== '' ? `${diaFormatar}/${mesFormatar}/${anoFormatar}` : '-------'

    async function atualizarManutencoes() {

        const manut = await buscarManutencoes()
        setManutencoes(manut)
    }


    useEffect(() => {

        buscarManutencoes()
            .then(dados => {
                setManutencoes(dados)
            })
            .catch(erro => {
                console.error(erro)
            })
    }, [])


    function formatadorMoeda(valor) {
        return valor.toLocaleString('pt-BR', {
            style: 'currency',
            currency: 'BRL'
        })
    }

    return (
        <main className="manutencoes-page">


            <header>
                <h2>Manutenções</h2>
                <p>Controle os gastos e serviços realizados em sua moto</p>
            </header>


            <div className="cards-indicadores">
                <CardIndicador
                    titulo='Total gasto'
                    valor={totalGastoFormatado}
                    Icone={Wrench}
                    cor='laranja'
                />

                <CardIndicador
                    titulo='Este mês'
                    valor={esteMes}
                    Icone={CalendarDays}
                    cor='branco'
                />

                <CardUltimaManutencao
                    Icone={History}
                    servico={ultimoServico}
                    data={dataUltimaManutencaoFormatada}
                />

                <CardIndicador
                    titulo='Km da ultima revisão'
                    valor={kmFormatado}
                    Icone={Gauge}
                    cor='amarelo'
                />
            </div>

            <div className="form-resumo">
                <FormularioManutencao
                    aoCadastrar={atualizarManutencoes}
                />

                <ResumoManutencao
                    manutencoes={manutencoes}
                />
            </div>

            <div className="graficos-resumo">
                <div className="coluna-graficos">
                    <GraficoGastoManutencao
                        manutencoes={manutencoes}
                    />

                    <GraficoEvolucaoCustos
                        manutencoes={manutencoes}
                    />
                </div>

                <HistoricoManutencao manutencoes={manutencoes} />
            </div>
        </main>
    )

}
export default Manutencoes