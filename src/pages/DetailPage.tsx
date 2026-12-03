import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";

import { getCryptoPrices } from "../services/cryptoService";
import { useFavoritesStore } from "../store/useFavoritesStore";
import { isCryptoId } from "../types/crypto";

import type {
    Cryptocurrency,
    CryptoId,
    RequestStatus
} from "../types/crypto";

function DetailPage() {

    const { id } = useParams<{ id: string }>();

    const validId = id !== undefined && isCryptoId(id);

    const [crypto, setCrypto] =
        useState<Cryptocurrency | null>(null);

    const [status, setStatus] =
        useState<RequestStatus>("idle");

    const [error, setError] = useState("");

    const toggleFavorite = useFavoritesStore((state) => state.toggleFavorite);
    const isFavorite = useFavoritesStore((state) =>
        validId && id ? state.favorites.includes(id) : false
    );

    useEffect(() => {

        if (!validId || !id) return;

        const cryptoId: CryptoId = id;
        const controller = new AbortController();

        async function loadDetail() {

            setStatus("loading");
            setCrypto(null);

            try {

                const data = await getCryptoPrices(
                    [cryptoId],
                    controller.signal
                );

                if (data.length === 0) {
                    setStatus("empty");
                    return;
                }

                setCrypto(data[0]);
                setStatus("success");

            } catch (error) {

                if (controller.signal.aborted) return;

                setStatus("error");

                setError(
                    error instanceof Error
                        ? error.message
                        : "No fue posible obtener los datos."
                );

            }

        }

        loadDetail();

        return () => controller.abort();

    }, [id, validId]);

    if (!validId || !id) {

        return (
            <main className="contenedor">
                <h1>Criptomoneda inexistente</h1>

                <p>
                    La criptomoneda solicitada no existe
                    en nuestra aplicación.
                </p>

                <Link to="/">Volver al inicio</Link>
            </main>
        );
    }

    const cryptoId: CryptoId = id;

    return (

        <main className="contenedor">

            <Link to="/">← Volver a la búsqueda</Link>

            <h1>Detalle de criptomoneda</h1>

            {status === "loading" && (
                <p>Cargando información...</p>
            )}

            {status === "error" && (
                <div>
                    <p role="alert">{error}</p>

                    <button
                        type="button"
                        onClick={() => window.location.reload()}
                    >
                        Reintentar
                    </button>
                </div>
            )}

            {status === "empty" && (
                <p>No se encontraron datos para esta moneda.</p>
            )}

            {status === "success" && crypto && (

                <article className="tarjeta-cripto">

                    <div className="moneda-info">

                        <span className="moneda-icono">
                            {crypto.emoji}
                        </span>

                        <div>
                            <h2>{crypto.name}</h2>
                            <p>{crypto.symbol}</p>
                        </div>

                    </div>

                    <div className="precio-info">

                        <span>Precio actual en USD</span>

                        <h2>
                            ${crypto.price.toLocaleString("en-US", {
                                minimumFractionDigits: 2,
                                maximumFractionDigits: 8
                            })}
                        </h2>

                    </div>

                    <div className="acciones-tarjeta">

                        <button
                            type="button"
                            onClick={() => toggleFavorite(cryptoId)}
                            aria-pressed={isFavorite}
                        >
                            {isFavorite
                                ? "★ Quitar favorito"
                                : "☆ Marcar favorito"}
                        </button>

                    </div>

                    <p>
                        Identificador: {crypto.id}
                    </p>

                    <p>
                        Fuente: CoinGecko API.
                    </p>

                </article>

            )}

        </main>
    );
}

export default DetailPage;
