import { EventRequestDto } from "./base/event.request.dto";


export interface UpdateEventRequestDto extends EventRequestDto{
    readonly id: string | null;
}