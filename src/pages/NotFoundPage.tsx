
import { Link } from "react-router-dom";

function NotFoundPage() {

    return (

        <main className="contenedor">

            <h1>Error 404</h1>

            <h2>Página no encontrada</h2>

            <p>
                La dirección que intentas visitar
                no existe en CryptoPrice.
            </p>

            <Link to="/">
                Volver a la página principal
            </Link>

        </main>
    );
}

export default NotFoundPage;
