import { useState } from 'react';
import { fatores, nomes, equivalentes } from '../data/dados.js';
import {
    converterQuimica,
    converterUnidades
} from '../utils/conversor.js';
import { formatar } from '../utils/formatacao.js';
import Resultado from './Resultado.jsx';

function Conversor({ ativo }) {
    const [tipo, setTipo] = useState('quimica');
    const [nutriente, setNutriente] = useState('');
    const [valor, setValor] = useState('');
    const [origem, setOrigem] = useState('');
    const [destino, setDestino] = useState('');
    const [profundidade, setProfundidade] = useState('20');
    const [resultado, setResultado] = useState(null);

    const quimica = tipo === 'quimica';

    const unidades = ['mg/dm³', 'kg/ha'];

    if (equivalentes[nutriente]) {
        unidades.push('cmolc/dm³');
    }

    const origens = quimica
        ? Object.keys(fatores[nutriente] || {})
        : unidades;

    const destinos = !origem
        ? []
        : quimica
            ? Object.keys(fatores[nutriente]?.[origem] || {})
            : unidades.filter(unidade => unidade !== origem);

    const mostrarProfundidade =
        !quimica && [origem, destino].includes('kg/ha');

    function alterarTipo(evento) {
        setTipo(evento.target.value);
        setOrigem('');
        setDestino('');
        setResultado(null);
    }

    function alterarNutriente(evento) {
        setNutriente(evento.target.value);
        setOrigem('');
        setDestino('');
        setResultado(null);
    }

    function alterarOrigem(evento) {
        setOrigem(evento.target.value);
        setDestino('');
        setResultado(null);
    }

    function limpar(evento) {
        evento.preventDefault();

        setTipo('quimica');
        setNutriente('');
        setValor('');
        setOrigem('');
        setDestino('');
        setProfundidade('20');
        setResultado(null);
    }

    function converter(evento) {
        evento.preventDefault();

        try {
            const entrada = Number(valor);

            const calculo = quimica
                ? converterQuimica(
                    entrada, nutriente, origem, destino
                )
                : converterUnidades(
                    entrada, nutriente, origem, destino,
                    Number(profundidade)
                );

            const explicacao = quimica
                ? 'Equivalência de massa na mesma unidade de entrada.'
                : 'Equivalência matemática; não representa alteração prevista na análise do solo.';

            setResultado({
                valor: `${formatar(calculo.resultado)} ${nomes[destino] || destino}`,

                memoria:
                    `${formatar(entrada)} × ${formatar(calculo.fator)} ` +
                    `≈ ${formatar(calculo.resultado)}. ${explicacao}`
            });
        } catch (erro) {
            alert(erro.message);
        }
    }

    return (
        <section id="painel-conversor" hidden={!ativo}>
            <h3>Conversor de nutrientes</h3>

            <p>
                Converta nutrientes entre diferentes formas químicas
                e unidades de medida.
            </p>

            <form
                id="form-conversor"
                onSubmit={converter}
                onReset={limpar}
            >
                <fieldset>
                    <legend>Dados da conversão</legend>

                    <p>
                        <label htmlFor="tipo-conversao">
                            Tipo de conversão:
                        </label>

                        <select
                            id="tipo-conversao"
                            value={tipo}
                            onChange={alterarTipo}
                            required
                        >
                            <option value="quimica">Formas químicas</option>
                            <option value="unidades">Unidades de medida</option>
                        </select>
                    </p>

                    <p id="campo-nutriente">
                        <label htmlFor="nutriente">Nutriente:</label>

                        <select
                            id="nutriente"
                            value={nutriente}
                            onChange={alterarNutriente}
                            required={quimica}
                        >
                            <option value="">Selecione um nutriente</option>
                            <option value="N">Nitrogênio (N)</option>
                            <option value="P">Fósforo (P)</option>
                            <option value="K">Potássio (K)</option>
                            <option value="Ca">Cálcio (Ca)</option>
                            <option value="Mg">Magnésio (Mg)</option>
                            <option value="S">Enxofre (S)</option>
                        </select>
                    </p>

                    <p>
                        <label htmlFor="valor-conversao">
                            Valor a converter:
                        </label>

                        <input
                            type="number"
                            id="valor-conversao"
                            min="0"
                            step="any"
                            placeholder="Ex.: 200"
                            value={valor}
                            onChange={evento => {
                                setValor(evento.target.value);
                                setResultado(null);
                            }}
                            required
                        />
                    </p>

                    <p>
                        <label htmlFor="origem">Converter de:</label>

                        <select
                            id="origem"
                            value={origem}
                            onChange={alterarOrigem}
                            required
                        >
                            <option value="">Selecione</option>

                            {origens.map(item => (
                                <option key={item} value={item}>
                                    {nomes[item] || item}
                                </option>
                            ))}
                        </select>
                    </p>

                    <p>
                        <label htmlFor="destino">Converter para:</label>

                        <select
                            id="destino"
                            value={destino}
                            onChange={evento => {
                                setDestino(evento.target.value);
                                setResultado(null);
                            }}
                            required
                        >
                            <option value="">Selecione</option>

                            {destinos.map(item => (
                                <option key={item} value={item}>
                                    {nomes[item] || item}
                                </option>
                            ))}
                        </select>
                    </p>

                    <p
                        id="campo-profundidade"
                        hidden={!mostrarProfundidade}
                    >
                        <label htmlFor="profundidade">
                            Espessura da camada de solo (cm):
                        </label>

                        <input
                            type="number"
                            id="profundidade"
                            min="0.01"
                            step="any"
                            value={profundidade}
                            disabled={!mostrarProfundidade}
                            required={mostrarProfundidade}
                            onChange={evento => {
                                setProfundidade(evento.target.value);
                                setResultado(null);
                            }}
                        />
                    </p>

                    <button type="submit">Converter</button>
                    <button type="reset">Limpar</button>
                </fieldset>
            </form>

            {resultado && (
                <Resultado
                    id="resultado-conversor"
                    idBotao="copiar-conversao"
                    texto={
                        `Resultado da conversão\n` +
                        `${resultado.valor}\n${resultado.memoria}`
                    }
                >
                    <h4>Resultado da conversão</h4>

                    <output id="valor-resultado" aria-live="polite">
                        {resultado.valor}
                    </output>

                    <p id="memoria-conversao">
                        {resultado.memoria}
                    </p>
                </Resultado>
            )}
        </section>
    );
}

export default Conversor;