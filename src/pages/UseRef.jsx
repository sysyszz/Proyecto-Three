const useRef = () => {
    return(
        <div className="useref max-w-2xl mx-auto p-6 space-y-4 bg-light rounded-xl shadow-lg">
            <h1 className="text-2xl font-bold">UseRef</h1>
            <p className="text-base">
                <strong>useRef</strong> proporciona un objeto mutable cuya propiedad
                <code>current</code> se mantiene entre renderizados. Se suele usar
                para acceder directamente a elementos del DOM o mantener valores
                que no provocan re-render cuando cambian.
            </p>
            <h2 className="text-xl font-semibold">Sintaxis</h2>
            <pre className="bg-gray-100 p-2 rounded">
{`const refContainer = useRef(initialValue);`}
            </pre>
            <h2 className="text-xl font-semibold">Accediendo al DOM</h2>
            <pre className="bg-gray-100 p-2 rounded">
{`function InputEnfocado() {
  const inputRef = useRef();

  const enfocar = () => {
    inputRef.current.focus();
  };

  return (
    <div>
      <input ref={inputRef} type="text" />
      <button onClick={enfocar}>Enfocar</button>
    </div>
  );
}`}
            </pre>
            <h2 className="text-xl font-semibold">Valor mutable que no desencadena render</h2>
            <pre className="bg-gray-100 p-2 rounded">
{`const contadorRef = useRef(0);

function incrementar() {
  contadorRef.current += 1;
}`}
            </pre>
            <p className="text-base">
                <strong>useRef</strong> es útil cuando necesitas persistir datos
                entre renders sin provocar nuevos renders.
            </p>
        </div>
    )
}

export default useRef;