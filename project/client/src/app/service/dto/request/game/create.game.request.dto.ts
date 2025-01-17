import { EventRequestDto } from "./base/event.request.dto";

export interface CreateGameRequestDto {
    readonly title: string;
    readonly author: string;
    readonly price: number;
    readonly publishingDate: string;
    readonly events: EventRequestDto[];
}