# Taller_refuerzo

Parte 1: Teoría básica
¿Qué es un evento?
Un evento es una acción del usuario, como hacer clic o escribir. En JavaScript se usa onclick, mientras que en React se usa onClick.

¿Por qué usar useState?
Porque React necesita saber cuándo un dato cambia para actualizar la pantalla. Por eso usamos setState en lugar de cambiar variables directamente.

¿Para qué sirve .map()?
Sirve para recorrer un arreglo y mostrar cada elemento, por ejemplo, crear un <li> por cada estudiante.

Parte 2: Preparación
En la terminal:

node -v
npm -v
npm start

Luego abrimos http://localhost:3000 en el navegador.

Parte 3: Actividades
Botón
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

Formulario
import { useState } from 'react';

function FormularioTexto() {
  const [texto, setTexto] = useState('');

  return (
    <div>
      <input
        value={texto}
        onChange={(e) => setTexto(e.target.value)}
        placeholder="Escribe tu nombre..."
      />

      <h3>Tu nombre es: {texto || '...'}</h3>
    </div>
  );
}

export default FormularioTexto;

Lista
function ListaTarjetas() {
  const estudiantes = ['Alejandro', 'Mariana', 'Carlos', 'Valentina'];

  return (
    <ul>
      {estudiantes.map((nombre, indice) => (
        <li key={indice}>{nombre}</li>
      ))}
    </ul>
  );
}

export default ListaTarjetas;

Parte 4: Investigación
1. ¿Qué es key?
Es un identificador que ayuda a React a reconocer cada elemento de una lista.

<li key={indice}>{nombre}</li>

2. ¿Qué es el renderizado condicional?
Es mostrar algo dependiendo de una condición. Se puede usar ? :.

{conectado ? 'Bienvenido' : 'Inicia sesión'}

3. ¿Qué hace onChange?
Detecta cuando cambia un input y permite actualizar el estado.

onChange={(e) => setNombre(e.target.value)}

4. ¿Qué es Single Source of Truth?
Significa que el estado es el lugar principal donde se guarda la información del formulario.

5. onClick={miFuncion} vs onClick={miFuncion()}

onClick={miFuncion} ejecuta la función cuando hacemos clic.

onClick={miFuncion()} ejecuta la función inmediatamente.