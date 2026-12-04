function Instrucoes() {
    return (
        <section id="instrucoes">
            <h2>Instruções de utilização</h2>

            <article>
                <h3>Conversor de nutrientes</h3>

                <ol>
                    <li>Selecione o tipo de conversão desejada.</li>
                    <li>Informe o nutriente, quando necessário.</li>
                    <li>Digite o valor que deseja converter.</li>
                    <li>Selecione a forma química ou unidade de origem e destino.</li>
                    <li>Clique em Converter para visualizar o resultado.</li>
                </ol>

                <p>
                    <strong>Exemplo:</strong> A conversão de 200 kg de P
                    para P₂O₅ resulta em 458 kg de P₂O₅, utilizando o
                    fator de conversão 2,29.
                </p>
            </article>

            <article>
                <h3>Calculadora de fertilizantes</h3>

                <ol>
                    <li>Selecione o fertilizante desejado.</li>
                    <li>Informe o nutriente que deseja fornecer.</li>
                    <li>Confira a concentração do nutriente indicada na embalagem.</li>
                    <li>Informe a dose desejada e a área de aplicação.</li>
                    <li>Clique em Calcular para visualizar o resultado.</li>
                </ol>

                <p>
                    <strong>Exemplo:</strong> Para fornecer 90 kg/ha de N
                    utilizando um fertilizante com 45% de N, são necessários
                    200 kg/ha do produto.
                </p>
            </article>

            <article>
                <h3>Consulta de propriedades do solo</h3>

                <ol>
                    <li>
                        Informe a latitude e a longitude do local
                        ou utilize sua localização atual.
                    </li>
                    <li>Selecione a profundidade do solo.</li>
                    <li>Clique em Consultar propriedades.</li>
                    <li>
                        Visualize os dados estimados disponibilizados
                        pelo SoilGrids.
                    </li>
                </ol>
            </article>
        </section>
    );
}

export default Instrucoes;