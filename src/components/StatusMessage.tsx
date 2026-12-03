
import type { RequestStatus } from "../types/crypto";

interface StatusMessageProps {
    status: RequestStatus;
    message: string;
    onRetry: () => void;
}

function StatusMessage({
    status,
    message,
    onRetry
}: StatusMessageProps) {

    return (
        <section aria-labelledby="status-title">

            <h2 id="status-title">
                Estado de la consulta
            </h2>

            <p role="status" aria-live="polite">
                {status === "idle" && "Esperando consulta."}
                {status === "loading" && "Consultando CoinGecko..."}
                {status === "success" && message}
                {status === "empty" && "No se encontraron resultados."}
                {status === "error" && message}
            </p>

            {status === "error" && (
                <button type="button" onClick={onRetry}>
                    Reintentar consulta
                </button>
            )}

        </section>
    );
}

export default StatusMessage;
