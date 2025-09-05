import { useState } from 'react';
import Titulo from './components/Titulo';
import TarjetaDePerfil from './components/TarjetaDePerfil';
import ListaDeHabilidades from './components/ListaDeHabilidades';

function App() {
  const usuario = {
    nombre: 'Nery',
    profesion: 'Desarrollador Web',
    edad: 25
  };

  const habilidades = ['React', 'JavaScript', 'HTML'];

  const [mostrarLista, setMostrarLista] = useState(true);

  const toggleLista = () => {
    setMostrarLista(!mostrarLista);
  };

  return (
    <div>
      <Titulo />
      <TarjetaDePerfil usuario={usuario} />

      <button onClick={toggleLista}>
        {mostrarLista ? 'Ocultar habilidades' : 'Mostrar habilidades'}
      </button>

      {mostrarLista && <ListaDeHabilidades habilidades={habilidades} />}
    </div>
  );
}

export default App;