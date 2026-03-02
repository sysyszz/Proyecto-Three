const useCallback = () => {
    return(
        <div className="usecallback max-w-2xl mx-auto p-6 space-y-4 bg-light rounded-xl shadow-lg">
            <h1 className="text-2xl font-bold">UseCallback</h1>
            <p className="text-base">
                <strong>useCallback</strong> memoriza una función y solo la recrea
                cuando cambian sus dependencias. Es útil para pasar callbacks a
                componentes hijos que dependen de referencias estables.
            </p>
            <h2 className="text-xl font-semibold">Sintaxis</h2>
            <pre className="bg-gray-100 p-2 rounded">
{`const memoizedCallback = useCallback(() => {
  doSomething(a, b);
}, [a, b]);`}
            </pre>
            <h2 className="text-xl font-semibold">Ejemplo</h2>
            <pre className="bg-gray-100 p-2 rounded">
{`function Padre() {
  const [count, setCount] = useState(0);
  const increment = useCallback(() => {
    setCount(c => c + 1);
  }, []);

  return <Hijo onClick={increment} />;
}

const Hijo = React.memo(({ onClick }) => {
  console.log('render Hijo');
  return <button onClick={onClick}>Incrementar</button>;
});`}
            </pre>
            <p className="text-base">
                La memoización evita renders innecesarios de <code>Hijo</code> si
                <code>increment</code> no cambia.
            </p>
        </div>
    )
}

export default useCallback;