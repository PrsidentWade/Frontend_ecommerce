export interface Product {
    id: number;
    name: string;
    categoryName: string;
    categoryId: number;
    description: string;
    price: number;
    stock: number;
    active: boolean;
    createdAt: string; // ISO date (LocalDateTime)
}