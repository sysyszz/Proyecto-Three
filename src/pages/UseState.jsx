const useState = () => {
    return(
        <div className="usestate max-w-2xl mx-auto p-6 space-y-4 bg-light rounded-xl shadow-lg">
            <h1 className="text-2xl font-bold">UseState</h1>
            <p className="text-base">
                <strong>useState</strong> es un <em>hook</em> de React que permite
                añadir estado local a componentes funcionales. Se importa desde
                <code>react</code> y devuelve un par: el valor actual del estado y
                una función para actualizarlo.
            </p>
            <h2 className="text-xl font-semibold">Sintaxis básica</h2>
            <pre className="bg-gray-100 p-2 rounded">
{`const [estado, setEstado] = useState(valorInicial);`}
            </pre>
            <p className="text-base">Ejemplo sencillo: un contador.</p>
            <pre className="bg-gray-100 p-2 rounded">
{`import { useState } from 'react';

function Contador() {
  const [cuenta, setCuenta] = useState(0);

  return (
    <div>
      <p>Has hecho clic {cuenta} veces</p>
      <button onClick={() => setCuenta(cuenta + 1)}>
        Incrementar
      </button>
    </div>
  );
}`}
            </pre>
            <h2 className="text-xl font-semibold">Estados múltiples</h2>
            <p className="text-base">En lugar de un objeto único, puedes tener varios estados individuales:</p>
            <pre className="bg-gray-100 p-2 rounded">
{`const [nombre, setNombre] = useState('');
const [edad, setEdad] = useState(0);`}
            </pre>
            <h2 className="text-xl font-semibold">Estado como objeto</h2>
            <p className="text-base">Al usar un objeto, asegúrate de conservar las propiedades existentes:</p>
            <pre className="bg-gray-100 p-2 rounded">
{`const [persona, setPersona] = useState({ nombre: '', edad: 0 });

// actualizar sólo una propiedad
setPersona(prev => ({ ...prev, edad: prev.edad + 1 }));`}
            </pre>
            <h2 className="text-xl font-semibold">Valor inicial perezoso</h2>
            <p className="text-base">Si el valor inicial requiere cálculo costoso, pasa una función:</p>
            <pre className="bg-gray-100 p-2 rounded">
{`const [expensive, setExpensive] = useState(() => {
  // cálculo caro solo una vez
  return calcularAlgo();
});`}
            </pre>
            <h2 className="text-xl font-semibold">Actualizaciones funcionales</h2>
            <p className="text-base">Cuando el nuevo estado depende del anterior, usa una función:</p>
            <pre className="bg-gray-100 p-2 rounded">
{`setCuenta(prev => prev + 1);`}
            </pre>
            <p className="text-base">
                Estos patrones cubren la mayoría de los casos para gestionar estado
                en componentes funcionales con <code>useState</code>. Practica con
                tus propios ejemplos para entender cómo reacciona la interfaz al
                cambiar el valor de estado.
            </p>
        </div>
    )
}

export default useState;