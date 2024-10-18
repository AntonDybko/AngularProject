import { DigitalProduct } from "./DigitalProduct";
import { PhysicalProduct } from "./PhysicalProduct";
import { Product } from "./Product";

function getProductSummary(product: Product): string {
    if(isPhysicalProduct(product))
        return `Weight: ${product.weightKg}, dimenstions: ${product.dimensions}.`;
    else if(isDigitalProduct(product))
        return `File siza: ${product.fileSizeMB}, link: ${product.downloadLink}.`;
    else 
        return "Wrong type";
}

function isPhysicalProduct(product: Object): product is PhysicalProduct {
    return "weightKg" in product;
}

function isDigitalProduct(product: Object): product is DigitalProduct {
    return "fileSizeMB" in product;
}