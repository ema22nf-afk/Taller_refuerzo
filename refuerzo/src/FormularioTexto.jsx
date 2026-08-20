import { useState } from 'react';

function FormularioTexto() {
  const [texto, setTexto] = useState('');

  return (
    <div style={{ marginTop: '20px' }}>
      <input 
        type="text" 
        placeholder="Escribe tu nombre..." 
        value={texto}
        onChange={(e) => setTexto(e.target.value)}
      />
      <h3>Tu nombre es: {texto !== '' ? texto : '...'}</h3>
    </div>
  );
}
export default FormularioTexto;
