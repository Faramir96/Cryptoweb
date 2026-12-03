
import type { Cryptocurrency, CryptoId } from "../types/crypto";
import CryptoCard from "./CryptoCard";

interface CryptoListProps {
    cryptos: Cryptocurrency[];
    favorites: CryptoId[];
    onToggleFavorite: (id: CryptoId) => void;
}

function CryptoList({
    cryptos,
    favorites,
    onToggleFavorite
}: CryptoListProps) {

    return (
        <section className="resultados">

            <h2>Resultados de la consulta</h2>

            <p>
                Cantidad de resultados: {cryptos.length}
            </p>

            {cryptos.length === 0 ? (

                <p>No hay criptomonedas que coincidan con tu búsqueda.</p>

            ) : (

                <div className="lista-criptos">

                    {cryptos.map((crypto) => (

                        <CryptoCard
                            key={crypto.id}
                            crypto={crypto}
                            isFavorite={favorites.includes(crypto.id)}
                            onToggleFavorite={onToggleFavorite}
                        />

                    ))}

                </div>

            )}

        </section>
    );
}

export default CryptoList;
