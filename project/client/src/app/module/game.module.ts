import { Event } from "./event.module";

export interface Game {
    readonly id: string;
    readonly title: string;
    readonly author: string;
    readonly price: number;
    readonly publishingDate: string;
    readonly events: Event[];
}