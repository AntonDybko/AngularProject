import { Address } from "./address.module";

export interface User {
    id: string;
    name: string;
    surname: string;
    email: string;
    addresses: Address[];
}