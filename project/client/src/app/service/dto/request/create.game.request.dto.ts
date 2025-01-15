import { CreateEventRequest } from "./create.event.request.dto";

export interface CreateGameRequest {
    readonly title: string;
    readonly author: string;
    readonly price: number;
    readonly publishingDate: string;
    readonly events: CreateEventRequest[];
}