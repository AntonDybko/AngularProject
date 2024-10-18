"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
function getProductSummary(product) {
    if (isPhysicalProduct(product))
        return `Weight: ${product.weightKg}, dimenstions: ${product.dimensions}.`;
    else if (isDigitalProduct(product))
        return `File siza: ${product.fileSizeMB}, link: ${product.downloadLink}.`;
    else
        return "Wrong type";
}
function isPhysicalProduct(product) {
    return "weightKg" in product;
}
function isDigitalProduct(product) {
    return "fileSizeMB" in product;
}
