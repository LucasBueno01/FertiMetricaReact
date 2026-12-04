import { useState } from 'react';
import { fertilizantes } from '../data/dados.js';
import { calcularFertilizante } from '../utils/fertilizantes.js';
import { formatar } from '../utils/formatacao.js';
import Resultado from './Resultado.jsx';

const nutrientes = [
    ['N', 'Nitrogênio (N)'],
    ['P', 'Fósforo (P)'],
    ['P2O5', 'Pentóxido de fósforo (P₂O₅)'],
    ['K', 'Potássio (K)'],
    ['K2O', 'Óxido de potássio (K₂O)'],
    ['Ca', 'Cálcio (Ca)'],
    ['CaO', 'Óxido de cálcio (CaO)'],
    ['Mg', 'Magnésio (Mg)'],
    ['MgO', 'Óxido de magnésio (MgO)'],
    ['S', 'Enxofre (S)']
];

function Calculadora({ ativo }) {
    const [fertilizante, setFertilizante] = useState('');
    const [nutriente, setNutriente] = useState('');
    const [concentracao, setConcentracao] = useState('');
    const [dose, setDose] = useState('');
    const [area, setArea] = useState('1');
    const [resultado, setResultado] = useState(null);

    const produto = fertilizantes.find(
        item => item.id === fertilizante
    );

    const nutrientesDisponiveis = nutrientes.filter(
        ([valor]) => !produto || Object.hasOwn(produto.teores, valor)
    );

    function selecionarProduto(evento) {
        const id = evento.target.value;

        const selecionado = fertilizantes.find(
            item => item.id === id
        );

        const teores = Object.keys(selecionado?.teores || {});

        const novoNutriente = teores.length === 1
            ? teores[0]
            : '';

        setFertilizante(id);
        setNutriente(novoNutriente);
        setConcentracao(
            selecionado?.teores[novoNutriente] ?? ''
        );
        setResultado(null);
    }

    function selecionarNutriente(evento) {
        const valor = evento.target.value;

        setNutriente(valor);
        setConcentracao(produto?.teores[valor] ?? '');
        setResultado(null);
    }

    function limpar(evento) {
        evento.preventDefault();

        setFertilizante('');
        setNutriente('');
        setConcentracao('');
        setDose('');
        setArea('1');
        setResultado(null);
    }

    function calcular(evento) {
        evento.preventDefault();

        try {
            const { porHectare, total } = calcularFertilizante(
                Number(dose),
                Number(concentracao),
                Number(area)
            );

            setResultado({
                hectare: `${formatar(porHectare, 2)} kg/ha`,
                total: `${formatar(total, 2)} kg`,

                memoria:
                    `${formatar(Number(dose))} ÷ ` +
                    `(${formatar(Number(concentracao))} ÷ 100) ` +
                    `≈ ${formatar(porHectare, 2)} kg/ha; ` +
                    `multiplicado por ${formatar(Number(area))} ha ` +
                    `≈ ${formatar(total, 2)} kg. ` +
                    'Confira a garantia no rótulo e utilize a mesma ' +
                    'forma química na dose e no teor.'
            });
        } catch (erro) {
            alert(erro.message);
        }
    }

    return (
        <section id="painel-fertilizantes" hidden={!ativo}>
            <h3>Calculadora de fertilizantes</h3>

            <p>
                Calcule a quantidade de fertilizante necessária para
                fornecer uma dose informada de determinado nutriente.
            </p>

            <form
                id="form-fertilizantes"
                onSubmit={calcular}
                onReset={limpar}
            >
                <fieldset>
                    <legend>Dados do fertilizante</legend>

                    <p>
                        <label htmlFor="fertilizante">Fertilizante:</label>

                        <select
                            id="fertilizante"
                            value={fertilizante}
                            onChange={selecionarProduto}
                            required
                        >
                            <option value="">
                                Selecione um fertilizante
                            </option>

                            {fertilizantes.map(item => (
                                <option key={item.id} value={item.id}>
                                    {item.nome}
                                </option>
                            ))}

                            <option value="personalizado">
                                Fertilizante personalizado
                            </option>
                        </select>
                    </p>

                    <p>
                        <label htmlFor="nutriente-fertilizante">
                            Nutriente desejado:
                        </label>

                        <select
                            id="nutriente-fertilizante"
                            value={nutriente}
                            onChange={selecionarNutriente}
                            required
                        >
                            <option value="">
                                Selecione um nutriente
                            </option>

                            {nutrientesDisponiveis.map(([valor, nome]) => (
                                <option key={valor} value={valor}>
                                    {nome}
                                </option>
                            ))}
                        </select>
                    </p>

                    <p>
                        <label htmlFor="concentracao">
                            Teor do nutriente no fertilizante (%):
                        </label>

                        <input
                            type="number"
                            id="concentracao"
                            min="0.01"
                            max="100"
                            step="any"
                            placeholder="Ex.: 45"
                            value={concentracao}
                            onChange={evento => {
                                setConcentracao(evento.target.value);
                                setResultado(null);
                            }}
                            required
                        />
                    </p>

                    <p>
                        <label htmlFor="dose">
                            Dose desejada do nutriente (kg/ha):
                        </label>

                        <input
                            type="number"
                            id="dose"
                            min="0"
                            step="any"
                            placeholder="Ex.: 80"
                            value={dose}
                            onChange={evento => {
                                setDose(evento.target.value);
                                setResultado(null);
                            }}
                            required
                        />
                    </p>

                    <p>
                        <label htmlFor="area">
                            Área de aplicação (ha):
                        </label>

                        <input
                            type="number"
                            id="area"
                            min="0.01"
                            step="any"
                            value={area}
                            onChange={evento => {
                                setArea(evento.target.value);
                                setResultado(null);
                            }}
                            required
                        />
                    </p>

                    <button type="submit">Calcular</button>
                    <button type="reset">Limpar</button>
                </fieldset>
            </form>

            {resultado && (
                <Resultado
                    id="resultado-fertilizantes"
                    idBotao="copiar-fertilizantes"
                    texto={
                        `Resultado do cálculo\n` +
                        `Quantidade por hectare: ${resultado.hectare}\n` +
                        `Quantidade total: ${resultado.total}\n` +
                        resultado.memoria
                    }
                >
                    <h4>Resultado do cálculo</h4>

                    <p>
                        Quantidade por hectare:{' '}
                        <output id="resultado-hectare" aria-live="polite">
                            {resultado.hectare}
                        </output>
                    </p>

                    <p>
                        Quantidade total:{' '}
                        <output id="resultado-total" aria-live="polite">
                            {resultado.total}
                        </output>
                    </p>

                    <p id="memoria-fertilizantes">
                        {resultado.memoria}
                    </p>
                </Resultado>
            )}
        </section>
    );
}

export default Calculadora;