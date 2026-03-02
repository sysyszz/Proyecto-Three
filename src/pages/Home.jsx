const Home = () => {
    return (
        <div className="home max-w-3xl mx-auto p-6 space-y-4 bg-light rounded-xl shadow-xl">
            <h1 className="text-3xl font-bold">Bienvenido a la guía de Hooks de React</h1>
            <p className="text-lg">
                Este pequeño proyecto contiene páginas que explican los hooks
                más comunes de React. Cada componente de la carpeta <code>pages</code>
                (como <code>UseState</code>, <code>UseEffect</code>, etc.) ofrece
                información y ejemplos sobre su funcionamiento.
            </p>
            <h2 className="text-2xl font-semibold">Navegación</h2>
            <ul className="list-disc list-inside space-y-1">
                <li><a className="text-blue-600 hover:underline" href="/usestate">useState</a> – Estado local en componentes funcionales.</li>
                <li><a className="text-blue-600 hover:underline" href="/useeffect">useEffect</a> – Efectos secundarios y ciclo de vida.</li>
                <li><a className="text-blue-600 hover:underline" href="/usecontext">useContext</a> – Consumo de contextos.</li>
                <li><a className="text-blue-600 hover:underline" href="/usememo">useMemo</a> – Memoriza cálculos costosos.</li>
                <li><a className="text-blue-600 hover:underline" href="/usecallback">useCallback</a> – Memoriza funciones.</li>
                <li><a className="text-blue-600 hover:underline" href="/usereducer">useReducer</a> – Manejo de estado complejo con reducer.</li>
                <li><a className="text-blue-600 hover:underline" href="/useref">useRef</a> – Referencias y valores mutables.</li>
            </ul>
            <h2 className="text-2xl font-semibold">¿Qué encontrarás aquí?</h2>
            <p className="text-base">
                - Descripciones claras de cada hook.<br />
                - Ejemplos de uso básicos y avanzados.<br />
                - Consejos sobre cuándo y cómo aplicarlos en tus propios
                componentes.
            </p>
            <p className="text-base">
                Siéntete libre de explorar las páginas y experimentar con los
                ejemplos. El código fuente de los componentes también puede ser
                una buena referencia para aprender React de manera práctica.
            </p>
        </div>
    )
}

export default Home;