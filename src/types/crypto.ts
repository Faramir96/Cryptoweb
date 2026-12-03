
export type CryptoId = "bitcoin" | "ethereum" | "solana";

export interface CryptoPrice {
    usd: number;
}

export interface CryptoResponse {
    bitcoin?: CryptoPrice;
    ethereum?: CryptoPrice;
    solana?: CryptoPrice;
}

export interface Cryptocurrency {
    id: CryptoId;
    name: string;
    symbol: string;
    emoji: string;
    price: number;
}

export type RequestStatus =
    | "idle"
    | "loading"
    | "success"
    | "empty"
    | "error";

export const cryptoOptions = [
    { id: "bitcoin", name: "Bitcoin", symbol: "BTC", emoji: "₿" },
    { id: "ethereum", name: "Ethereum", symbol: "ETH", emoji: "Ξ" },
    { id: "solana", name: "Solana", symbol: "SOL", emoji: "◎" }
] as const;

export function isCryptoId(value: string): value is CryptoId {
    return cryptoOptions.some((crypto) => crypto.id === value);
}
