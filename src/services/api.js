import axios from 'axios';

export const api = axios.create({
    baseURL: "https://ledev.com.br/api",
    timeout: 5000,
})