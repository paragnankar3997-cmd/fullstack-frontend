import axios from 'axios';

const API_URL = import.meta.env.VITE_API_URL || '/api';

export const apiClient = axios.create({
    baseURL: API_URL,
    headers: {
        'Content-Type': 'application/json',
    },
});

export interface Item {
    id?: number;
    name: string;
    description: string;
}

export const itemsApi = {
    getAll: () => apiClient.get<Item[]>('/items'),
    getById: (id: number) => apiClient.get<Item>(`/items/${id}`),
    create: (item: Omit<Item, 'id'>) => apiClient.post<Item>('/items', item),
    update: (id: number, item: Omit<Item, 'id'>) => apiClient.put<Item>(`/items/${id}`, item),
    delete: (id: number) => apiClient.delete(`/items/${id}`),
};
