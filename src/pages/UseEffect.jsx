const useEffect = () => {
    return(
        <div className="useeffect max-w-2xl mx-auto p-6 space-y-4 bg-light rounded-xl shadow-lg">
            <h1 className="text-2xl font-bold">UseEffect</h1>
            <p className="text-base">
                <strong>useEffect</strong> te permite realizar efectos secundarios
                en componentes funcionales: suscribirte, manipular el DOM, etc.
                Se ejecuta tras el renderizado.
            </p>
            <h2 className="text-xl font-semibold">Sintaxis</h2>
            <pre className="bg-gray-100 p-2 rounded">
{`useEffect(() => {
  // efecto
  return () => {
    // limpieza opcional
  };
}, [deps]);`}
            </pre>
            <h2 className="text-xl font-semibold">Ejemplos comunes</h2>
            <pre className="bg-gray-100 p-2 rounded">
{`// 1. Al montar
useEffect(() => {
  console.log('Componente montado');
}, []);

// 2. Con dependencia
useEffect(() => {
  console.log('propX cambió:', propX);
}, [propX]);

// 3. Limpieza (desmontar)
useEffect(() => {
  const id = setInterval(() => {}, 1000);
  return () => clearInterval(id);
}, []);`}
            </pre>
            <p className="text-base">
                Si omites el array de dependencias, el efecto se ejecuta cada render.
            </p>
        </div>
    )
}

export default useEffect;