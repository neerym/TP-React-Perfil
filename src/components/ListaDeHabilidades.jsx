function ListaDeHabilidades({ habilidades }) {
  return (
    <div>
      {habilidades.length > 0 ? (
        <ul>
          {habilidades.map((habilidad, index) => (
            <li key={index}>{habilidad}</li>
          ))}
        </ul>
      ) : (
        <p>No hay habilidades</p>
      )}
    </div>
  );
}

export default ListaDeHabilidades;