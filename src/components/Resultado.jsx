import BotaoCopiar from './BotaoCopiar.jsx';

function Resultado({ id, idBotao, texto, children }) {
    return (
        <section id={id} className="resultado">
            {children}

            <BotaoCopiar
                id={idBotao}
                texto={texto}
            />
        </section>
    );
}

export default Resultado;