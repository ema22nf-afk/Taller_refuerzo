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

1. ¿Qué es la propiedad key en React y por qué es importante?
La propiedad key se utiliza cuando mostramos una lista de elementos en React. Su función es ayudar a React a identificar cada elemento de la lista y saber cuál cambió, cuál se eliminó o cuál se agregó.

Por ejemplo:

const estudiantes = [
  { id: 1, nombre: 'Alejandro' },
  { id: 2, nombre: 'Mariana' },
  { id: 3, nombre: 'Carlos' }
];

function Lista() {
  return (
    <ul>
      {estudiantes.map(estudiante => (
        <li key={estudiante.id}>
          {estudiante.nombre}
        </li>
      ))}
    </ul>
  );
}

En este caso, key={estudiante.id} le da a cada estudiante una identificación única. Esto es importante porque React puede actualizar la lista de una manera más eficiente.

2. ¿Qué es el renderizado condicional y cómo se usa ? :?
El renderizado condicional significa que podemos mostrar algo diferente dependiendo de una condición. Es parecido a un if, pero dentro del JSX podemos usar el operador ternario ? :.

Por ejemplo:

function Usuario({ conectado }) {
  return (
    <h2>
      {conectado ? 'Bienvenido' : 'Inicia sesión'}
    </h2>
  );
}

Aquí React revisa si conectado es verdadero. Si lo es, muestra "Bienvenido"; si no, muestra "Inicia sesión".

La estructura básica sería:

condición ? resultadoSiEsVerdadero : resultadoSiEsFalso

Es una forma bastante práctica de mostrar diferentes contenidos sin tener que escribir un if completo.

3. ¿Qué hace el evento onChange en un <input>?
onChange sirve para detectar cuando cambia el valor de un campo, por ejemplo, cuando una persona escribe algo en un <input>.

Es muy común utilizarlo junto con useState para guardar lo que el usuario está escribiendo.

import { useState } from 'react';

function Formulario() {
  const [nombre, setNombre] = useState('');

  return (
    <input
      value={nombre}
      onChange={e => setNombre(e.target.value)}
    />
  );
}

En este ejemplo, cada vez que el usuario escribe una letra, onChange obtiene el nuevo valor y lo guarda en nombre.

Por ejemplo, si escribe "Carlos", el estado termina teniendo ese mismo valor.

4. ¿Qué es el "Single Source of Truth"?
El Single Source of Truth, o "Única fuente de verdad", significa que debe existir un lugar principal donde se guarde y controle un determinado dato.

En los formularios controlados de React, normalmente ese lugar es el estado (state).

Por ejemplo:

import { useState } from 'react';

function Formulario() {
  const [email, setEmail] = useState('');

  return (
    <input
      value={email}
      onChange={e => setEmail(e.target.value)}
    />
  );
}

Aquí email es la fuente de verdad. El <input> muestra lo que hay en email, y onChange se encarga de actualizarlo cuando el usuario escribe.

En pocas palabras:

El usuario escribe → onChange actualiza el estado → el estado actualiza el input.

Esto ayuda a mantener los datos organizados y sincronizados.

5. Diferencia entre onClick={miFuncion} y onClick={miFuncion()}
La diferencia está en cuándo se ejecuta la función.

Con:

<button onClick={miFuncion}>
  Haz clic
</button>

estamos pasando la función como referencia. React la ejecutará cuando el usuario haga clic.

Por ejemplo:

function saludar() {
  alert('Hola');
}

<button onClick={saludar}>
  Saludar
</button>

En cambio, si escribimos:

<button onClick={saludar()}>
  Saludar
</button>

estamos llamando a la función directamente. Por eso, saludar() se ejecuta inmediatamente durante el renderizado, no cuando hacemos clic.

Si necesitamos enviar un parámetro, podemos usar una función flecha:

<button onClick={() => saludar('Carlos')}>
  Saludar
</button>

Así saludar('Carlos') se ejecutará solamente cuando hagamos clic.