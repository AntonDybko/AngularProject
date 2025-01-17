import { UpdateEventRequest } from "./update.event.request.dto";

export interface UpdateGameRequest {
    readonly title: string | null;
    readonly author: string | null;
    readonly price: number | null;
    readonly publishingDate: string | null;
    readonly events: UpdateEventRequest[];
}