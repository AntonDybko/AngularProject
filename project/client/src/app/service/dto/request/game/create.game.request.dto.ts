import { EventRequest } from "./base/create.event.request.dto";
import { GameRequest } from "./base/game.request.dto";

export interface CreateGameRequest extends GameRequest{
    readonly events: EventRequest[];
}