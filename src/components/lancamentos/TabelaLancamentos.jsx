import logoIfood from "../../assets/apps/ifood.png";
import logo99Food from "../../assets/apps/99food.png";
import logoLalamove from "../../assets/apps/lalamove.png";
import logoMercadoLivre from "../../assets/apps/mercadolivre.png";

import { formatarDataSimples } from "../../utils/formatarDatas.js";

import { useState } from "react";

import "./TabelaLancamentos.css";

import { Pencil, Trash2, List } from "lucide-react";

function formatarData(dataTexto) {
  const [ano, mes, dia] = dataTexto.split("-");

  const data = new Date(Number(ano), Number(mes) - 1, Number(dia));

  const diasSemana = ["Dom", "Seg", "Ter", "Qua", "Qui", "Sex", "Sab"];

  const diaSemana = diasSemana[data.getDay()];

  return `${dia}/${mes}/${ano}  (${diaSemana})`;
}

const aplicativos = {
  ifood: {
    nome: "iFood",
    logo: logoIfood,
  },
  "99food": {
    nome: "99Food",
    logo: logo99Food,
  },
  lalamove: {
    nome: "Lalamove",
    logo: logoLalamove,
  },
  mercadolivre: {
    nome: "Mercado Livre",
    logo: logoMercadoLivre,
  },
};

function TabelaLancamentos({ lancamentos, onExcluir, onEditar }) {
  const [lancamentoSelecionado, setLancamentoSelecionado] = useState(null);

  return (
    <section className="tabela-lancamentos">
      <div className="tabela-lancamentos-cabecalho">
        <List size={20} />
        <h2>Lançamentos da semana</h2>
      </div>

      <table>
        <thead>
          <tr>
            <th>Data</th>
            <th>App</th>
            <th>Valor</th>
            <th>Ações</th>
          </tr>
        </thead>

        <tbody>
          {lancamentos.map((lancamento) => (
            <tr
              key={lancamento.id}
              onClick={() => {
                setLancamentoSelecionado(lancamento);
                console.log(lancamento);
              }}
            >
              <td>{formatarData(lancamento.data)}</td>

              <td>
                <div className="tabela-aplicativo">
                  {aplicativos[lancamento.aplicativo] && (
                    <img
                      src={aplicativos[lancamento.aplicativo].logo}
                      alt=""
                      className={`tabela-aplicativo-logo ${
                        lancamento.aplicativo === "99food" ? "logo-99food" : ""
                      }`}
                    />
                  )}

                  <span>
                    {aplicativos[lancamento.aplicativo]?.nome ??
                      lancamento.aplicativo}
                  </span>
                </div>
              </td>

              <td>
                {(lancamento.valor_centavos / 100).toLocaleString("pt-BR", {
                  style: "currency",
                  currency: "BRL",
                })}
              </td>

              <td>
                <div className="tabela-acoes">
                  <button
                    type="button"
                    className="acao-editar"
                    title="Editar lançamento"
                    onClick={() => onEditar(lancamento)}
                  >
                    <Pencil size={16} />
                  </button>

                  <button
                    type="button"
                    className="acao-excluir"
                    title="Excluir lançamento"
                    aria-label={`Excluir lançamento ${lancamento.id}`}
                    onClick={() => onExcluir(lancamento.id)}
                  >
                    <Trash2 size={16} />
                  </button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {lancamentoSelecionado && (
        <div className="detalhes-lancamento-tabela">
          <h3>Detalhes do lançamento</h3>
          <div className="detalhes-conteudo-lancamentos">
            <div className="detalhes-app-lancamentos">
              <p>Aplicativo </p>
              <span>{lancamentoSelecionado.aplicativo}</span>
            </div>

            <div className="detalhes-valor-lancamentos">
              <p>Valor do lançamento</p>
              <span>
                {(lancamentoSelecionado.valor_centavos / 100).toLocaleString(
                  "pt-BR",
                  {
                    style: "currency",
                    currency: "BRL",
                  },
                )}
              </span>
            </div>

            <div className="detalhes-data-lancamentos">
              <p>Data do lançamento</p>
              <span>{formatarDataSimples(lancamentoSelecionado.data)}</span>
            </div>
          </div>

          <div className="detalhes-observacoes-lancamentos">
            <div className="detalhes-observaloes-textos-lancamentos">
              <p>Observações</p>
              <span>
                {lancamentoSelecionado.observacoes
                  ? lancamentoSelecionado.observacoes
                  : "Sem observações"}
              </span>
            </div>
          </div>
          <button
            className="botao-detalhes-lancamento"
            onClick={() => setLancamentoSelecionado(null)}
          >
            Fechar
          </button>
        </div>
      )}
    </section>
  );
}

export default TabelaLancamentos;
