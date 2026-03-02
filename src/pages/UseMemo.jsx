const useMemo = () => {
    return(
        <div className="usememo max-w-2xl mx-auto p-6 space-y-4 bg-light rounded-xl shadow-lg">
            <h1 className="text-2xl font-bold">UseMemo</h1>
            <p className="text-base">
                <strong>useMemo</strong> memoriza el resultado de una función
                costosa y solo la recalcula cuando cambian las dependencias.
                Evita cálculos innecesarios en cada render.
            </p>
            <h2 className="text-xl font-semibold">Sintaxis</h2>
            <pre className="bg-gray-100 p-2 rounded">
{`const memoizedValue = useMemo(() => computeExpensiveValue(a, b), [a, b]);`}
            </pre>
            <h2 className="text-xl font-semibold">Ejemplo</h2>
            <pre className="bg-gray-100 p-2 rounded">
{`function ExpensiveComponent({ num }) {
  const factorial = useMemo(() => {
    function calcular(n) {
      return n <= 1 ? 1 : n * calcular(n - 1);
    }
    return calcular(num);
  }, [num]);

  return <div>Factorial: {factorial}</div>;
}`}
            </pre>
            <p className="text-base">
                Solo useMemo cuando el cálculo es pesado o las dependencias cambian
                con poca frecuencia; de lo contrario añade complejidad sin
                beneficio.
            </p>
        </div>
    )
}

export default useMemo;