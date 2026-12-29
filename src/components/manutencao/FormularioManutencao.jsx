import { BadgePlusIcon } from 'lucide-react'
import { useState, useEffect } from 'react'

import './FormularioManutencao.css'
import { cadastrarManutencao } from '../../api/manutencoesApi'


function FormularioManutencao({ aoCadastrar }) {

    const [servico, setServico] = useState('')
    const [data, setData] = useState('')
    const [valor, setValor] = useState('')
    const [quilometragem, setQuilometragem] = useState('')
    const [observacoes, setObservacoes] = useState('')
    const [mensagemErro, setMensagemErro] = useState('')
    const [mensagemSucesso, setMensagemSucesso] = useState('')
    const [salvando, setSalvando] = useState(false)


    useEffect(() => {
        if (!mensagemSucesso && !mensagemErro) return

        const temporizador = setTimeout(() => {
            setMensagemSucesso('')
            setMensagemErro('')
        }, 6000)

        return () => clearTimeout(temporizador)
    }),[mensagemSucesso, mensagemErro]



    async function enviarFormularioManutenção(evento) {
        evento.preventDefault()

        setMensagemErro('')
        setMensagemSucesso('')

        const valorReais = Number(valor)
        const quilometragemConvertida = Number(quilometragem)

        const valorCentavosConvertido = Math.round(valorReais * 100)

        if (!Number.isInteger(quilometragemConvertida) || quilometragemConvertida < 0) {
            setMensagemErro('❌ Valor de quilometragem inválido.')
            return
        }

        if (!Number.isSafeInteger(valorCentavosConvertido) || valorCentavosConvertido <= 0) {
            setMensagemErro('❌ Valor de gasto inválido.')
            return
        }

        const novaManutencao = {
            data,
            servico,
            valor_centavos: valorCentavosConvertido,
            quilometragem: quilometragemConvertida,
            observacoes
        }

        try {

            setSalvando(true)

            await cadastrarManutencao(novaManutencao)

            setMensagemSucesso('✅ Manutenção cadastrada com sucesso!')

            setServico('')
            setData('')
            setValor('')
            setQuilometragem('')
            setObservacoes('')

            try {
                await aoCadastrar()
            } catch (erro) {
                console.error(erro)
                setMensagemErro(`Manutenção salva, mas não foi possivel atualizar os indicadores.`)
            }

        } catch (erro) {
            console.error(erro)
            setMensagemErro(`❌ Erro ao salvar manutenção: ${erro.message}`)
        } finally {
            setSalvando(false)
        }
    }


    return (

        <form
            className="formulario-manutencao"
            onSubmit={enviarFormularioManutenção}
        >

            <div className='titulo-formulario'>
                <BadgePlusIcon size={32} />
                <h2>Nova manutenção</h2>
            </div>

            <div className='campos-formulario-grid'>

                <div className='formulario-campo-manutencao'>
                    <label htmlFor="data">
                        Data
                    </label>

                    <input
                        type="date"
                        id='data'
                        value={data}
                        onChange={(evento) => setData(evento.target.value)}
                        required
                    />
                </div>


                <div className='formulario-campo-manutencao'>
                    <label htmlFor="servico">
                        Serviço
                    </label>

                    <input
                        type="text"
                        id='servico'
                        value={servico}
                        onChange={(evento) => setServico(evento.target.value)}
                        required
                    />
                </div>

                <div className='formulario-campo-manutencao'>
                    <label htmlFor="valor">
                        Valor gasto
                    </label>

                    <input
                        type="number"
                        min={0.01}
                        step={0.01}
                        id='valor'
                        value={valor}
                        onChange={(evento) => (setValor(evento.target.value))}
                        required
                    />
                </div>


                <div className='formulario-campo-manutencao'>
                    <label htmlFor="quilometragem">
                        Quilometragem
                    </label>

                    <input
                        type="number"
                        min={0}
                        step={1}
                        id='quilometragem'
                        value={quilometragem}
                        onChange={(evento) => (setQuilometragem(evento.target.value))}
                        required
                    />
                </div>

            </div>


            <div className='formulario-campo-observacoes'>
                <label htmlFor="obs">
                    Observações (opcional)
                </label>

                <textarea
                    id="obs"
                    rows={3}
                    placeholder='Descreva os detalhes da manutenção...'
                    value={observacoes}
                    onChange={(evento) => setObservacoes(evento.target.value)}
                />

            </div>

            <button
                className='botao-adicionar-manutencao'
                type='submit'
                disabled={salvando}
            >
                {salvando ? 'Salvando manutenção' : 'Adicionar manutenção'}
            </button>

            {mensagemSucesso &&
                <p className='mensagem-sucesso-formulario'>{mensagemSucesso}</p>}

            {mensagemErro &&
                <p className='mensagem-erro-formulario'>{mensagemErro}</p>}

        </form>
    )
}

export default FormularioManutencao