import Header from './components/Header.jsx';
import Sobre from './components/Sobre.jsx';
import Ferramentas from './components/Ferramentas.jsx';
import ConsultaSolo from './components/ConsultaSolo.jsx';
import Instrucoes from './components/Instrucoes.jsx';
import Conteudo from './components/Conteudo.jsx';
import Duvidas from './components/Duvidas.jsx';
import Referencias from './components/Referencias.jsx';
import Footer from './components/Footer.jsx';

function App() {
    return (
        <>
            <Header />

            <main>
                <Sobre />
                <Ferramentas />
                <ConsultaSolo />
                <Instrucoes />
                <Conteudo />
                <Duvidas />
                <Referencias />
            </main>

            <Footer />
        </>
    );
}

export default App;