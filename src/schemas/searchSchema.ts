
import { z } from "zod";

export const searchSchema = z.object({

    query: z.string()
        .trim()
        .min(2, "Escribe al menos 2 caracteres."),

    coin: z.enum([
        "all",
        "bitcoin",
        "ethereum",
        "solana"
    ], {
        error: "Selecciona una criptomoneda válida."
    })

});

export type SearchFormData = z.infer<typeof searchSchema>;
