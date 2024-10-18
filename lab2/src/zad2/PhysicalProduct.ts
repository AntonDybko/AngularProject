import { Product } from "./Product"

export interface PhysicalProduct extends Product {
    weightKg: number
    dimensions: number
}