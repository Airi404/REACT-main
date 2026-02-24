import { useState } from "react";
import './index.css';
function BuscadorGitHub() {
    const [nombreUsuario, setNombreUsuario] = useState('');
    const [datos, setDatos] = useState(null);
    const [error, setError] = useState(false);

    const buscar = async (e) => {
        e.preventDefault();
        setError(false);
        setDatos(null);

        try {
            const response = await fetch(`https://api.github.com/users/${nombreUsuario}`);

            if (response.status === 404) {
                setError(true);
            } else {
                const json = await response.json();
                setDatos(json);
            }
        } catch (err) {
            console.error("Error al conectar con la API");
        }
    };

    return (
        <div style={{ padding: '20px', textAlign: 'center' }}>
            <h1>Buscador de usuarios de GitHub</h1>

            <form onSubmit={buscar}>
                <input
                    type="text"
                    value={nombreUsuario}
                    onChange={(e) => setNombreUsuario(e.target.value)}
                    placeholder="Escribe un usuario..."
                />
                <button type="submit">Enviar</button>
            </form>

            <hr />

            {error && <p style={{ color: 'red' }}>El usuario no existe</p>}

            {datos && (
                <div>
                    <h3>Login: {datos.login}</h3>
                    <img
                        src={datos.avatar_url}
                        alt="Avatar"
                        width="150"
                        style={{ borderRadius: '50%' }}
                    />
                    <br />
                    <a
                        href={datos.html_url}
                        target="_blank"
                        rel="noreferrer"
                        className="página"
                    >
                        Ver página de GitHub
                    </a>
                </div>
            )}
        </div>
    );
}

export default BuscadorGitHub;
