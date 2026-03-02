const useContext = () => {
    return(
        <div className="usecontext max-w-2xl mx-auto p-6 space-y-4 bg-light rounded-xl shadow-lg">
            <h1 className="text-2xl font-bold">UseContext</h1>
            <p className="text-base">
                <strong>useContext</strong> permite consumir el valor de un Contexto
                creado con <code>React.createContext</code> sin necesidad de
                componentes envoltura (<code>Consumer</code>).
            </p>
            <h2 className="text-xl font-semibold">Crear y proveer contexto</h2>
            <pre className="bg-gray-100 p-2 rounded">
{`const ThemeContext = React.createContext('light');

function App() {
  return (
    <ThemeContext.Provider value="dark">
      <Toolbar />
    </ThemeContext.Provider>
  );
}`}
            </pre>
            <h2 className="text-xl font-semibold">Uso del hook</h2>
            <pre className="bg-gray-100 p-2 rounded">
{`function Toolbar() {
  const theme = useContext(ThemeContext);
  return <div className={theme}>Barra de herramientas</div>;
}`}
            </pre>
            <p className="text-base">
                El valor se lee directamente; cambios en el provider actualizan
                automáticamente el componente consumidor.
            </p>
        </div>
    )
}

export default useContext;