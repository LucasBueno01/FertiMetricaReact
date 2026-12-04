import { useState, useEffect, useRef } from 'react';
import { consultarSolo } from '../services/soilgrids.js';
import { formatar } from '../utils/formatacao.js';
import Resultado from './Resultado.jsx';

const profundidades = [
    ['0-5cm', '0–5 cm'],
    ['5-15cm', '5–15 cm'],
    ['15-30cm', '15–30 cm'],
    ['30-60cm', '30–60 cm'],
    ['60-100cm', '60–100 cm'],
    ['100-200cm', '100–200 cm']
];

function ConsultaSolo() {
    const [latitude, setLatitude] = useState('');
    const [longitude, setLongitude] = useState('');
    const [profundidade, setProfundidade] = useState('0-5cm');

    const [mensagem, setMensagem] = useState('');
    const [consultando, setConsultando] = useState(false);
    const [localizando, setLocalizando] = useState(false);
    const [resultado, setResultado] = useState(null);

    const consulta = useRef(null);
    const geracao = useRef(0);

    useEffect(() => {
        return () => {
        // Invalida as operações assíncronas pendentes.
        // eslint-disable-next-line react-hooks/exhaustive-deps
        geracao.current++;
        consulta.current?.abort();
    };
    }, []);

    function cancelarConsulta() {
        geracao.current++;
        consulta.current?.abort();

        setConsultando(false);
        setLocalizando(false);
        setResultado(null);
        setMensagem('');
    }

    function limpar(evento) {
        evento.preventDefault();

        cancelarConsulta();

        setLatitude('');
        setLongitude('');
        setProfundidade('0-5cm');
    }

    function obterLocalizacao() {
        cancelarConsulta();

        const atual = geracao.current;

        if (!navigator.geolocation) {
            setMensagem(
                'Geolocalização indisponível. Informe as coordenadas.'
            );
            return;
        }

        setLocalizando(true);
        setMensagem('Obtendo localização...');

        navigator.geolocation.getCurrentPosition(
            posicao => {
                if (atual !== geracao.current) {
                    return;
                }

                setLatitude(
                    posicao.coords.latitude.toFixed(6)
                );

                setLongitude(
                    posicao.coords.longitude.toFixed(6)
                );

                setLocalizando(false);

                setMensagem(
                    'Localização obtida. Clique em consultar propriedades.'
                );
            },

            () => {
                if (atual !== geracao.current) {
                    return;
                }

                setLocalizando(false);

                setMensagem(
                    'Não foi possível obter a localização. ' +
                    'Informe as coordenadas manualmente.'
                );
            },

            {
                timeout: 15000,
                maximumAge: 0
            }
        );
    }

    async function consultar(evento) {
        evento.preventDefault();

        cancelarConsulta();

        const atual = geracao.current;

        const controle = new AbortController();

        consulta.current = controle;

        const timer = setTimeout(() => {
            controle.abort();
        }, 30000);

        setConsultando(true);
        setMensagem('Consultando SoilGrids...');

        try {
            const dados = await consultarSolo(
                Number(latitude),
                Number(longitude),
                profundidade,
                controle.signal
            );

            if (atual !== geracao.current) {
                return;
            }

            setResultado({
                dados,
                localizacao:
                    `Latitude: ${Number(latitude)}; ` +
                    `longitude: ${Number(longitude)}; ` +
                    `profundidade: ${profundidade}.`
            });

            const indisponivel = dados.every(
                dado => dado.valor === null
            );

            setMensagem(
                indisponivel
                    ? 'Nenhum dado disponível para este ponto.'
                    : 'Consulta concluída.'
            );
        } catch (erro) {
            if (atual === geracao.current) {
                setMensagem(
                    erro.name === 'AbortError'
                        ? 'Tempo limite da consulta excedido. Tente novamente.'
                        : `Não foi possível consultar o solo. ${erro.message}`
                );
            }
        } finally {
            clearTimeout(timer);

            if (atual === geracao.current) {
                setConsultando(false);
            }
        }
    }

    function formatarDado(dado) {
        return dado.valor === null
            ? 'Não disponível'
            : `${formatar(dado.valor)} ${dado.unidade}`.trim();
    }

    return (
        <section id="soilgrids">
            <h2>Consulta de propriedades do solo</h2>

            <p>
                Consulte estimativas das propriedades físicas e químicas
                do solo de uma região por meio da plataforma SoilGrids.
            </p>

            <form
                id="form-soilgrids"
                onSubmit={consultar}
                onReset={limpar}
            >
                <fieldset>
                    <legend>Localização e profundidade</legend>

                    <p>
                        <label htmlFor="latitude">Latitude:</label>

                        <input
                            type="number"
                            id="latitude"
                            min="-90"
                            max="90"
                            step="any"
                            placeholder="Ex.: -25.7500"
                            value={latitude}
                            onChange={evento => {
                                cancelarConsulta();
                                setLatitude(evento.target.value);
                            }}
                            required
                        />
                    </p>

                    <p>
                        <label htmlFor="longitude">Longitude:</label>

                        <input
                            type="number"
                            id="longitude"
                            min="-180"
                            max="180"
                            step="any"
                            placeholder="Ex.: -53.1000"
                            value={longitude}
                            onChange={evento => {
                                cancelarConsulta();
                                setLongitude(evento.target.value);
                            }}
                            required
                        />
                    </p>

                    <button
                        type="button"
                        id="btn-localizacao"
                        onClick={obterLocalizacao}
                        disabled={localizando}
                    >
                        Utilizar minha localização
                    </button>

                    <p>
                        <label htmlFor="profundidade-solo">
                            Profundidade:
                        </label>

                        <select
                            id="profundidade-solo"
                            value={profundidade}
                            onChange={evento => {
                                cancelarConsulta();
                                setProfundidade(evento.target.value);
                            }}
                            required
                        >
                            {profundidades.map(([valor, nome]) => (
                                <option key={valor} value={valor}>
                                    {nome}
                                </option>
                            ))}
                        </select>
                    </p>

                    <button
                        type="submit"
                        id="btn-consultar-solo"
                        disabled={consultando}
                    >
                        Consultar propriedades
                    </button>

                    <button type="reset">Limpar</button>
                </fieldset>
            </form>

            <p id="status-soilgrids" role="status">
                {mensagem}
            </p>

            {resultado && (
                <Resultado
                    id="resultado-soilgrids"
                    idBotao="copiar-soilgrids"
                    texto={[
                        'Propriedades estimadas do solo',
                        ...resultado.dados.map(
                            dado => `${dado.nome}: ${formatarDado(dado)}`
                        ),
                        resultado.localizacao,
                        'Fonte: ISRIC — SoilGrids.'
                    ].join('\n')}
                >
                    <h3>Propriedades estimadas do solo</h3>

                    <table>
                        <thead>
                            <tr>
                                <th scope="col">Propriedade</th>
                                <th scope="col">Resultado</th>
                            </tr>
                        </thead>

                        <tbody id="dados-soilgrids">
                            {resultado.dados.map(dado => (
                                <tr key={dado.nome}>
                                    <td>{dado.nome}</td>
                                    <td>{formatarDado(dado)}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>

                    <p id="localizacao-consultada">
                        {resultado.localizacao}
                    </p>

                    <p>Fonte: ISRIC — SoilGrids.</p>
                </Resultado>
            )}

            <p className="aviso">
                <strong>Atenção:</strong> Os dados do SoilGrids são
                estimativas obtidas por modelagem digital, com resolução
                espacial de 250 metros. Não substituem a coleta de amostras,
                a análise laboratorial ou a avaliação agronômica profissional.
            </p>
        </section>
    );
}

export default ConsultaSolo;