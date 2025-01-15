import { EventRequest } from "./base/create.event.request.dto";

export interface UpdateEventRequest extends EventRequest{
    readonly id: string | null;
}