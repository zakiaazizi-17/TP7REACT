import { useState } from 'react';

const CounterWidget = () => {
  const [value, setValue] = useState(0);

  const increment = () => setValue(value + 1);
  const decrement = () => setValue(value - 1);
  const reset = () => setValue(0);

  return (
    <div style={{ textAlign: 'center', padding: '20px', fontFamily: 'sans-serif' }}>
      <h2>Mon Compteur</h2>
      <p style={{ fontSize: '2rem', fontWeight: 'bold' }}>{value}</p>
      <div style={{ display: 'flex', gap: '10px', justifyContent: 'center' }}>
        <button onClick={decrement} style={buttonStyle}>−</button>
        <button onClick={reset} style={{ ...buttonStyle, backgroundColor: '#ffc107' }}>Réinitialiser</button>
        <button onClick={increment} style={buttonStyle}>+</button>
      </div>
    </div>
  );
};

const buttonStyle = {
  padding: '10px 20px',
  fontSize: '1.2rem',
  backgroundColor: '#007bff',
  color: '#fff',
  border: 'none',
  borderRadius: '5px',
  cursor: 'pointer',
};

export default CounterWidget;