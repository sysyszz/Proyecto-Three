const useReducer = () => {
    return(
        <div className="usereducer max-w-2xl mx-auto p-6 space-y-4 bg-light rounded-xl shadow-lg">
            <h1 className="text-2xl font-bold">UseReducer</h1>
            <p className="text-base">
                <strong>useReducer</strong> es un hook que maneja estado complejo
                utilizando un <em>reducer</em> parecido a Redux. Ideal para lógica
                relacionada o cuando el próximo estado depende del anterior.
            </p>
            <h2 className="text-xl font-semibold">Sintaxis</h2>
            <pre className="bg-gray-100 p-2 rounded">
{`const [state, dispatch] = useReducer(reducer, initialState, init);`}
            </pre>
            <h2 className="text-xl font-semibold">Ejemplo de contador</h2>
            <pre className="bg-gray-100 p-2 rounded">
{`function reducer(state, action) {
  switch (action.type) {
    case 'increment':
      return { count: state.count + 1 };
    case 'decrement':
      return { count: state.count - 1 };
    default:
      throw new Error();
  }
}

function Contador() {
  const [state, dispatch] = useReducer(reducer, { count: 0 });
  return (
    <>
      Cuenta: {state.count}
      <button onClick={() => dispatch({ type: 'increment' })}>+</button>
      <button onClick={() => dispatch({ type: 'decrement' })}>-</button>
    </>
  );
}`}
            </pre>
            <p className="text-base">
                También puedes pasar una función <code>init</code> para inicializar
                el estado de forma perezosa.
            </p>
        </div>
    )
}

export default useReducer;