import { api } from "./api";

export const getStock = async (symbol) => {
    try {
        const response = await api.get(`/cotacoes/${symbol}`);
        const data = response.data;

        return {
            ticker: data.id,
            name: data.title,
            price: Number(data.price),
            high: Number(data.high),
            low: Number(data.low),
            open: Number(data.open),
            close: Number(data.close),
        };
    } catch (error) {
        console.error("Error fetching stock data:", error);
        throw error;
    }
};