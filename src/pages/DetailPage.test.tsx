
import { describe, it, expect, vi, beforeEach } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { MemoryRouter, Routes, Route } from "react-router-dom";

import DetailPage from "./DetailPage";
import { getCryptoPrices } from "../services/cryptoService";
import { useFavoritesStore } from "../store/useFavoritesStore";

import type { Cryptocurrency } from "../types/crypto";

// Simulamos el servicio externo.
vi.mock("../services/cryptoService", () => ({
    getCryptoPrices: vi.fn()
}));

const mockedGetCryptoPrices = vi.mocked(getCryptoPrices);

// Datos simulados de Bitcoin.
const bitcoin: Cryptocurrency = {
    id: "bitcoin",
    name: "Bitcoin",
    symbol: "BTC",
    emoji: "₿",
    price: 65000
};

describe("DetailPage - Favoritos", () => {

    beforeEach(() => {

        // Limpiamos los favoritos entre pruebas.
        localStorage.clear();

        useFavoritesStore.setState({
            favorites: []
        });

        vi.clearAllMocks();

        mockedGetCryptoPrices.mockResolvedValue([bitcoin]);

    });

    it("debe permitir marcar y desmarcar una criptomoneda como favorita", async () => {

        const user = userEvent.setup();

        render(
            <MemoryRouter initialEntries={["/criptomonedas/bitcoin"]}>
                <Routes>
                    <Route
                        path="/criptomonedas/:id"
                        element={<DetailPage />}
                    />
                </Routes>
            </MemoryRouter>
        );

        // Esperamos que se cargue Bitcoin.
        expect(
            await screen.findByRole("heading", {
                name: "Bitcoin"
            })
        ).toBeInTheDocument();

        // Comprobamos el estado inicial.
        const markButton = screen.getByRole("button", {
            name: /marcar favorito/i
        });

        expect(markButton).toHaveAttribute("aria-pressed", "false");

        // Marcamos Bitcoin como favorito.
        await user.click(markButton);

        expect(
            screen.getByRole("button", {
                name: /quitar favorito/i
            })
        ).toHaveAttribute("aria-pressed", "true");

        // Quitamos Bitcoin de favoritos.
        await user.click(
            screen.getByRole("button", {
                name: /quitar favorito/i
            })
        );

        // Comprobamos que vuelve al estado inicial.
        expect(
            screen.getByRole("button", {
                name: /marcar favorito/i
            })
        ).toHaveAttribute("aria-pressed", "false");

    });

});
