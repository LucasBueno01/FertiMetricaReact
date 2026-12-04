import { useState, useEffect } from 'react';
import Conversor from './Conversor.jsx';
import Calculadora from './Calculadora.jsx';

function Ferramentas() {
    const [aba, setAba] = useState(() => {
        try {
            return localStorage.getItem('fertimetrica:aba') === 'fertilizantes'
                ? 'fertilizantes'
                : 'conversor';
        } catch {
            return 'conversor';
        }
    });

    useEffect(() => {
        try {
            localStorage.setItem('fertimetrica:aba', aba);
        } catch {
            // A aplicação continua funcionando sem armazenamento local.
        }
    }, [aba]);

    return (
        <section id="ferramentas">
            <h2>Ferramentas agrícolas</h2>
            <p>Selecione a ferramenta de acordo com sua necessidade.</p>

            <div className="ferramentas-layout">
                <section id="calculadora">
                    <div className="abas">
                        <button
                            type="button"
                            id="btn-conversor"
                            aria-controls="painel-conversor"
                            aria-pressed={aba === 'conversor'}
                            onClick={() => setAba('conversor')}
                        >
                            Conversor de Nutrientes
                        </button>

                        <button
                            type="button"
                            id="btn-fertilizantes"
                            aria-controls="painel-fertilizantes"
                            aria-pressed={aba === 'fertilizantes'}
                            onClick={() => setAba('fertilizantes')}
                        >
                            Calculadora de Fertilizantes
                        </button>
                    </div>

                    <Conversor ativo={aba === 'conversor'} />

                    <Calculadora ativo={aba === 'fertilizantes'} />
                </section>

                <aside id="publicidade" aria-label="Publicidade">
                    <small>Publicidade</small>

                    <div id="banner-publicitario">
                        <p>Espaço publicitário</p>
                        <small>300 × 250 px</small>
                    </div>
                </aside>
            </div>

            <p className="aviso">
                <strong>Atenção:</strong> Os resultados apresentados possuem
                caráter matemático e não substituem uma recomendação
                agronômica profissional.
            </p>
        </section>
    );
}

export default Ferramentas;