

import {
    describe,
    it,
    expect,
    vi,
    beforeEach,
    afterEach
} from "vitest";

import {
    render,
    screen
} from "@testing-library/react";

import userEvent from "@testing-library/user-event";

import { act } from "react";

import HomePage from "./HomePage";

import { getCryptoPrices } from "../services/cryptoService";

import type { Cryptocurrency } from "../types/crypto";


// SIMULACIÓN DEL SERVICIO COINGECKO

vi.mock("../services/cryptoService", () => ({
    getCryptoPrices: vi.fn()
}));

const mockedGetCryptoPrices = vi.mocked(getCryptoPrices);


// DATOS SIMULADOS

const bitcoin: Cryptocurrency = {
    id: "bitcoin",
    name: "Bitcoin",
    symbol: "BTC",
    emoji: "₿",
    price: 65000
};


// PRUEBAS DE HOMEPAGE

describe("HomePage - Pruebas de consulta", () => {

    beforeEach(() => {

        vi.clearAllMocks();

    });

    afterEach(() => {

        vi.restoreAllMocks();

    });


    // PRUEBA B: CARGA Y RESULTADO EXITOSO


    it("debe mostrar la carga y posteriormente el resultado exitoso", async () => {

        // Controlamos manualmente cuándo termina la petición.

        let resolveRequest!: (
            data: Cryptocurrency[]
        ) => void;

        mockedGetCryptoPrices.mockImplementation(() => {

            return new Promise((resolve) => {

                resolveRequest = resolve;

            });

        });


      

        render(<HomePage />);




        expect(screen.getByRole("status"))
            .toHaveTextContent("Consultando CoinGecko...");



        await act(async () => {

            resolveRequest([bitcoin]);

        });



        expect(
            await screen.findByRole("status")
        ).toHaveTextContent(
            "Precios actualizados correctamente"
        );


       

        expect(mockedGetCryptoPrices)
            .toHaveBeenCalledTimes(1);

    });


  

    it("debe mostrar un error y permitir recuperar la consulta", async () => {

        const user = userEvent.setup();


      

        mockedGetCryptoPrices
            .mockRejectedValueOnce(
                new Error("No se pudo conectar con CoinGecko.")
            )
            .mockResolvedValueOnce([bitcoin]);


        

        vi.spyOn(console, "error")
            .mockImplementation(() => {});


      

        render(<HomePage />);


      

        expect(
            await screen.findByRole("status")
        ).toHaveTextContent(
            "No se pudo conectar con CoinGecko."
        );


     

        const retryButton = screen.getByRole("button", {
            name: /reintentar consulta/i
        });


     

        await user.click(retryButton);


     

        expect(
            await screen.findByRole("status")
        ).toHaveTextContent(
            "Precios actualizados correctamente"
        );


      

        expect(mockedGetCryptoPrices)
            .toHaveBeenCalledTimes(2);

    });

});

