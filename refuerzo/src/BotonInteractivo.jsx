function BotonInteractivo() {
  const mostrarAlerta = () => {
    alert("¡Hiciste clic en el botón!");
  };

  return (
    <button onClick={mostrarAlerta}>
      Hacer Clic Aquí
    </button>
  );
}

export default BotonInteractivo;
