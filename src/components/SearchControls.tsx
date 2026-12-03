
import type { FormEvent } from "react";
import type { SearchFormData } from "../schemas/searchSchema";

interface SearchControlsProps {
    query: string;
    coin: SearchFormData["coin"];
    errors: {
        query?: string;
        coin?: string;
    };
    onQueryChange: (value: string) => void;
    onCoinChange: (value: SearchFormData["coin"]) => void;
    onSubmit: (event: FormEvent<HTMLFormElement>) => void;
}

function SearchControls({
    query,
    coin,
    errors,
    onQueryChange,
    onCoinChange,
    onSubmit
}: SearchControlsProps) {

    return (
        <section className="buscador">

            <h2>Buscar criptomonedas</h2>

            <form onSubmit={onSubmit} noValidate>

                <label htmlFor="query">
                    Nombre o símbolo de la criptomoneda
                </label>

                <input
                    id="query"
                    type="text"
                    value={query}
                    placeholder="Ej. Bitcoin o BTC"
                    onChange={(event) =>
                        onQueryChange(event.target.value)
                    }
                    aria-invalid={Boolean(errors.query)}
                    aria-describedby={
                        errors.query ? "query-error" : undefined
                    }
                />

                {errors.query && (
                    <p id="query-error" className="error">
                        {errors.query}
                    </p>
                )}

                <label htmlFor="coin">
                    Seleccionar criptomoneda
                </label>

                <select
                    id="coin"
                    value={coin}
                    onChange={(event) =>
                        onCoinChange(
                            event.target.value as SearchFormData["coin"]
                        )
                    }
                    aria-invalid={Boolean(errors.coin)}
                    aria-describedby={
                        errors.coin ? "coin-error" : undefined
                    }
                >
                    <option value="all">Todas las criptomonedas</option>
                    <option value="bitcoin">Bitcoin</option>
                    <option value="ethereum">Ethereum</option>
                    <option value="solana">Solana</option>
                </select>

                {errors.coin && (
                    <p id="coin-error" className="error">
                        {errors.coin}
                    </p>
                )}

                <button type="submit">
                    Buscar precios
                </button>

            </form>

        </section>
    );
}

export default SearchControls;
