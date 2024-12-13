import { User } from "./user.module";

export interface Adult extends User {
    profession: string;
}