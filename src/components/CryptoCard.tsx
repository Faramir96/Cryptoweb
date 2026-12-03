import { Link } from "react-router-dom";
import type { Cryptocurrency, CryptoId } from "../types/crypto";

interface CryptoCardProps {
    crypto: Cryptocurrency;
    isFavorite: boolean;
    onToggleFavorite: (id: CryptoId) => void;
}

function CryptoCard({
    crypto,
    isFavorite,
    onToggleFavorite
}: CryptoCardProps) {

    return (
        <article className="tarjeta-cripto">

            <div className="moneda-info">

                <span className="moneda-icono">
                    {crypto.emoji}
                </span>

                <div>
                    <h3>{crypto.name}</h3>
                    <p>{crypto.symbol}</p>
                </div>

            </div>

            <div className="precio-info">

                <span>Precio actual</span>

                <h2>
                    ${crypto.price.toLocaleString("en-US", {
                        minimumFractionDigits: 2,
                        maximumFractionDigits: 8
                    })}
                </h2>

                <span>USD</span>

            </div>

            <div className="acciones-tarjeta">

                <button
                    type="button"
                    onClick={() => onToggleFavorite(crypto.id)}
                    aria-pressed={isFavorite}
                >
                    {isFavorite
                        ? "★ Quitar favorito"
                        : "☆ Marcar favorito"}
                </button>

                <Link to={`/criptomonedas/${crypto.id}`}>
                    Ver detalles
                </Link>

            </div>

        </article>
    );
}

export default CryptoCard;
