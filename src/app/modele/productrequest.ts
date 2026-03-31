export interface ProductRequest {
    id: number;
    name: string;
    categoryId: number;
    description: string;
    price: number;
    stock: number;
    active: boolean;
}