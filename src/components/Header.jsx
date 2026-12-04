import logo from '../assets/logo_texto.png';

function Header() {
    return (
        <header id="introducao">
            <h1>
                <img src={logo} alt="FertiMétrica" id="logo" />
            </h1>

            <p>Conversão de nutrientes e cálculo de fertilizantes agrícolas.</p>

            <nav aria-label="Navegação principal">
                <ul>
                    <li><a href="#introducao">Início</a></li>
                    <li><a href="#ferramentas">Ferramentas</a></li>
                    <li><a href="#soilgrids">Consulta de solo</a></li>
                    <li><a href="#instrucoes">Instruções</a></li>
                    <li><a href="#conteudo">Conteúdo Complementar</a></li>
                    <li><a href="#referencias">Referências</a></li>
                </ul>
            </nav>
        </header>
    );
}

export default Header;