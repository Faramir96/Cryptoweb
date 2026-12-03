import { useEffect, useMemo, useState } from "react";
import type { FormEvent } from "react";

import SearchControls from "../components/SearchControls";
import StatusMessage from "../components/StatusMessage";
import CryptoList from "../components/CryptoList";

import { searchSchema } from "../schemas/searchSchema";
import type { SearchFormData } from "../schemas/searchSchema";

import { getCryptoPrices } from "../services/cryptoService";
import { useFavoritesStore } from "../store/useFavoritesStore";

import type {
    Cryptocurrency,
    CryptoId,
    RequestStatus
} from "../types/crypto";

const allIds: CryptoId[] = [
    "bitcoin",
    "ethereum",
    "solana"
];

function HomePage() {

    const [cryptos, setCryptos] = useState<Cryptocurrency[]>([]);

    const [status, setStatus] = useState<RequestStatus>("idle");

    const [message, setMessage] = useState("");

    const [query, setQuery] = useState("");

    const [coin, setCoin] =
        useState<SearchFormData["coin"]>("all");

    const [appliedFilters, setAppliedFilters] =
        useState<SearchFormData | null>(null);

    const [errors, setErrors] = useState<{
        query?: string;
        coin?: string;
    }>({});

    const [retryCount, setRetryCount] = useState(0);

    // Selectores independientes desde Zustand
    const favorites = useFavoritesStore((state) => state.favorites);
    const toggleFavorite = useFavoritesStore((state) => state.toggleFavorite);

    // Cantidad derivada de la colección existente (no almacenada aparte)
    const favoritesCount = favorites.length;

useEffect(() => {

        const currentRequestId = retryCount + 1;
        let isCurrentRequest = true;

        const controller = new AbortController();

        async function loadCryptos() {

            setStatus("loading");
            setMessage("");

            try {

                const data = await getCryptoPrices(
                    allIds,
                    controller.signal
                );

                if (!isCurrentRequest || controller.signal.aborted) {
                    return;
                }

                setCryptos(data);

                if (data.length === 0) {
                    setStatus("empty");
                } else {
                    setStatus("success");
                    setMessage(
                        `Precios actualizados correctamente (consulta #${currentRequestId}).`
                    );
                }

            } catch (error) {

                if (!isCurrentRequest || controller.signal.aborted) {
                    return;
                }

                console.error(error);

                setStatus("error");

                setMessage(
                    error instanceof Error
                        ? error.message
                        : "No se pudo conectar con CoinGecko."
                );

            }

        }

        loadCryptos();

        return () => {
            isCurrentRequest = false;
            controller.abort();
        };

    }, [retryCount]);

    // Validación del formulario.
    function handleSubmit(event: FormEvent<HTMLFormElement>) {

        event.preventDefault();

        const validation = searchSchema.safeParse({
            query,
            coin
        });

        if (!validation.success) {

            const fieldErrors = validation.error.flatten().fieldErrors;

            setErrors({
                query: fieldErrors.query?.[0],
                coin: fieldErrors.coin?.[0]
            });

            setAppliedFilters(null);

            return;
        }

        setErrors({});

        setAppliedFilters(validation.data);
    }

    // Colección visible: dato derivado.
    const visibleCryptos = useMemo(() => {

        if (status !== "success" || !appliedFilters) {
            return [];
        }

        const normalizedQuery =
            appliedFilters.query.toLowerCase().trim();

        return cryptos.filter((crypto) => {

            const matchesText =
                crypto.name.toLowerCase().includes(normalizedQuery) ||
                crypto.symbol.toLowerCase().includes(normalizedQuery);

            const matchesCoin =
                appliedFilters.coin === "all" ||
                crypto.id === appliedFilters.coin;

            return matchesText && matchesCoin;

        });

    }, [cryptos, appliedFilters, status]);

    function retryRequest() {
        setRetryCount((previous) => previous + 1);
    }

    return (

        <main className="contenedor">

            <header className="encabezado">

                <h1>CryptoPrice</h1>

                <p>
                    Consulta los precios actuales de Bitcoin,
                    Ethereum y Solana en dólares estadounidenses.
                </p>

                <p>
                    Favoritos guardados: {favoritesCount}
                </p>

            </header>

            <SearchControls
                query={query}
                coin={coin}
                errors={errors}
                onQueryChange={setQuery}
                onCoinChange={setCoin}
                onSubmit={handleSubmit}
            />

            <StatusMessage
                status={status}
                message={message}
                onRetry={retryRequest}
            />

            {status === "success" && appliedFilters && (

                <CryptoList
                    cryptos={visibleCryptos}
                    favorites={favorites}
                    onToggleFavorite={toggleFavorite}
                />

            )}

            <footer>
                <p>Fuente de datos: CoinGecko API.</p>
                <p>CryptoPrice © 2026</p>
            </footer>

        </main>

    );
}

export default HomePage;
