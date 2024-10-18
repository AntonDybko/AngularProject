import { Product } from "./Product"

export interface DigitalProduct extends Product {
    fileSizeMB: number
    downloadLink: string
}