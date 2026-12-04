const perguntas = [
    {
        pergunta: 'O FertiMetrica é gratuito?',
        resposta:
            'Sim. Todas as ferramentas são disponibilizadas gratuitamente.'
    },
    {
        pergunta: 'Qual é a diferença entre P e P₂O₅?',
        resposta:
            'P representa o fósforo, enquanto P₂O₅ é uma forma ' +
            'convencional de expressar seu teor em fertilizantes.'
    },
    {
        pergunta: 'Por que informar a espessura da camada de solo?',
        resposta:
            'Essa informação é necessária em determinadas conversões ' +
            'entre concentração volumétrica e quantidade de nutrientes ' +
            'por hectare.'
    },
    {
        pergunta: 'O FertiMetrica realiza recomendações de adubação?',
        resposta:
            'Não. A ferramenta realiza cálculos com base nos dados ' +
            'informados pelo usuário, sem substituir a avaliação ' +
            'de um profissional habilitado.'
    }
];

function Duvidas() {
    return (
        <section id="duvidas">
            <h2>Perguntas frequentes</h2>

            {perguntas.map(item => (
                <details key={item.pergunta}>
                    <summary>{item.pergunta}</summary>
                    <p>{item.resposta}</p>
                </details>
            ))}
        </section>
    );
}

export default Duvidas;