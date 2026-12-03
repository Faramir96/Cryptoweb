
import type {
    CryptoId,
    CryptoResponse,
    Cryptocurrency
} from "../types/crypto";

import { cryptoOptions } from "../types/crypto";

const API_URL =
    "https://api.coingecko.com/api/v3/simple/price";

function adaptCryptoResponse(
    ids: CryptoId[],
    data: CryptoResponse
): Cryptocurrency[] {

    return ids.flatMap((id) => {

        const price = data[id];

        if (!price || typeof price.usd !== "number") {
            return [];
        }

        const crypto = cryptoOptions.find(
            (item) => item.id === id
        );

        if (!crypto) {
            return [];
        }

        return [{
            ...crypto,
            price: price.usd
        }];
    });
}

export async function getCryptoPrices(
    ids: CryptoId[],
    signal?: AbortSignal
): Promise<Cryptocurrency[]> {

    if (ids.length === 0) {
        return [];
    }

    const params = new URLSearchParams({
        ids: ids.join(","),
        vs_currencies: "usd"
    });

    const response = await fetch(
        `${API_URL}?${params.toString()}`,
        {
            method: "GET",
            signal
        }
    );

    if (!response.ok) {
        throw new Error(
            `Error HTTP: ${response.status}`
        );
    }

    const data: CryptoResponse = await response.json();

    return adaptCryptoResponse(ids, data);
}