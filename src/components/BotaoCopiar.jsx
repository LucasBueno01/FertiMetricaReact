import { useState, useEffect, useRef } from 'react';

function BotaoCopiar({ id, texto }) {
    const [copiado, setCopiado] = useState(false);
    const timer = useRef(null);

    useEffect(() => {
        return () => clearTimeout(timer.current);
    }, []);

    async function copiar() {
        try {
            await navigator.clipboard.writeText(texto);

            setCopiado(true);

            clearTimeout(timer.current);

            timer.current = setTimeout(() => {
                setCopiado(false);
            }, 1800);
        } catch {
            alert(
                'Não foi possível copiar automaticamente. ' +
                'Selecione o resultado e copie manualmente.'
            );
        }
    }

    return (
        <button type="button" id={id} onClick={copiar}>
            {copiado ? 'Copiado!' : 'Copiar resultado'}
        </button>
    );
}

export default BotaoCopiar;