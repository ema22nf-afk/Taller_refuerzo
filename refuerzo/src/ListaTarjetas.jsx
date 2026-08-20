function ListaTarjetas() {
  const estudiantes = ['Alejandro', 'Mariana', 'Carlos', 'Valentina'];

  return (
    <div style={{ marginTop: '20px' }}>
      <h2>Lista de Estudiantes</h2>
      <ul>
        {estudiantes.map((nombre, indice) => (
          <li key={indice}>{nombre}</li>
        ))}
      </ul>
    </div>
  );
}

export default ListaTarjetas;



