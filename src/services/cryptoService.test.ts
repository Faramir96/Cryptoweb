
import {
    describe,
    it,
    expect,
    vi,
    afterEach
} from "vitest";

import { getCryptoPrices } from "./cryptoService";

describe("cryptoService - getCryptoPrices", () => {

    afterEach(() => {
        vi.unstubAllGlobals();
    });

    it("debe transformar correctamente una respuesta HTTP exitosa", async () => {

        // Simulamos la respuesta externa de CoinGecko.
        const fetchMock = vi.fn().mockResolvedValue({
            ok: true,
            status: 200,

            json: vi.fn().mockResolvedValue({
                bitcoin: {
                    usd: 65000
                },
                ethereum: {
                    usd: 3000
                }
            })
        });

        vi.stubGlobal("fetch", fetchMock);

        const result = await getCryptoPrices([
            "bitcoin",
            "ethereum"
        ]);

        // Comprobamos que los datos fueron transformados.
        expect(result).toEqual([
            {
                id: "bitcoin",
                name: "Bitcoin",
                symbol: "BTC",
                emoji: "₿",
                price: 65000
            },
            {
                id: "ethereum",
                name: "Ethereum",
                symbol: "ETH",
                emoji: "Ξ",
                price: 3000
            }
        ]);

        expect(fetchMock).toHaveBeenCalledTimes(1);

    });

    it("debe lanzar un error cuando la respuesta HTTP no es exitosa", async () => {

        const fetchMock = vi.fn().mockResolvedValue({
            ok: false,
            status: 500,

            json: vi.fn()
        });

        vi.stubGlobal("fetch", fetchMock);

        await expect(
            getCryptoPrices(["bitcoin"])
        ).rejects.toThrow("Error HTTP: 500");

        expect(fetchMock).toHaveBeenCalledTimes(1);

    });

});
