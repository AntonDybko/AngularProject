import { Component, OnInit } from '@angular/core';
import { FormArray, FormBuilder, FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Game } from '../../module/game.module';
import { priceValidator } from '../../validation/price.validator';
import { Event } from '../../module/event.module';
import { EventRequest } from '../../service/dto/request/game/base/create.event.request.dto';
import { GameService } from '../../service/game.service';
import { CreateGameRequest } from '../../service/dto/request/game/create.game.request.dto';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import { ValidatorsMessageComponent } from '../../validation/validators-message/validators-message.component';
import { UpdateGameRequest } from '../../service/dto/request/game/update.game.request.dto';
import { UpdateEventRequest } from '../../service/dto/request/game/update.event.request.dto';
import { catchError, map, of } from 'rxjs';
import { DeleteConfirmationComponent } from '../../modal/delete-confirmation/delete-confirmation.component';

@Component({
  selector: 'app-game-form',
  standalone: true,
  imports: [ ReactiveFormsModule, ValidatorsMessageComponent, RouterModule, DeleteConfirmationComponent ],
  templateUrl: './game-form.component.html',
  styleUrl: './game-form.component.scss'
})
export class GameFormComponent implements OnInit {
  protected id?: string;
  protected currentEventIndex: number = 0;
  protected modalMessage = "Are you sure that you want to delete this event?";
  protected isModalVisible: boolean = false;
  public editMode: boolean = false;
  protected game!: Game;
  protected gameForm!: FormGroup<{
    title: FormControl<string | null>;
    author: FormControl<string | null>;
    price: FormControl<number | null>;
    publishingDate: FormControl<string | null>;
    events: FormArray<FormGroup<{
      name: FormControl<string | null>;
      dateFrom: FormControl<string | null>;
      dateTo: FormControl<string | null>;
    }>>;
  }>;
  protected hasChanges = {
    title: false,
    author: false,
    price: false,
    publishingDate: false,
    events: [] as boolean[],
  };
  public constructor(
    private formBuilder: FormBuilder,
    private gameService: GameService,
    private route: ActivatedRoute, 
    private router: Router,
  ) {}

  public ngOnInit(): void {
    this.clearGame();
    this.createFormGroup();
    this.route.paramMap.subscribe((res) => {
      this.id = res.get('id') ?? undefined;
      this.getGame();
    });
  }

  private getGame(): void{
    if (this.id) {
      this.gameService.getGame(this.id).pipe(
        map((data) => {
          if (data) {
            this.game = data;
            this.populateForm(this.game);
          }

          return this.game;
        }),
        catchError(() => {
          return of(null);
        })
      ).subscribe((game) => {
        if (game && game.id === "") {
          this.router.navigate(['/not-found']);
        }
      });
    }
  }

  private createFormGroup(): void {
    this.gameForm = this.formBuilder.group({
      title: [this.game.title, [Validators.required, Validators.minLength(3), Validators.maxLength(50)]],
      author: [this.game.author, [Validators.required, Validators.minLength(3), Validators.maxLength(50)]],
      price: [this.game.price, [Validators.required, priceValidator()]],
      publishingDate: ['1999-01-01', [Validators.required]],
      events: this.formBuilder.array<FormGroup>([])
    });
  }

  private populateForm(game: Game): void {
    this.gameForm.patchValue({
      title: game.title,
      author: game.author,
      publishingDate: game.publishingDate.toString(),
      price: game.price
    });

    this.events.clear();
    this.game.events.forEach((event) => {
      this.addEvent(event);
    });
  }



  protected addNewEvent(event?: Event): void {
    if (this.verifyEvent(event)) {
      this.addEvent(event);
  
      // Subscribe to the new event's changes
      // const newIndex = this.events.length - 1;
      // const newEventGroup = this.events.at(newIndex);
      //this.subscribeToEventChanges(newEventGroup, newIndex);
    }
  }

  protected removeEvent(): void {
    const eventGroup = this.events.at(this.currentEventIndex) as FormGroup;
    const idControl = eventGroup.get('id');
    const eventId = idControl?.value as string;

    if (eventId) {
      this.gameService.deleteGameEvent(eventId).subscribe((response) => {
        if(response != false){
          this.events.removeAt(this.currentEventIndex);
        }
      });
    } else {
      this.events.removeAt(this.currentEventIndex);
    }
  }

  protected onSumbit(): void{
    if(this.gameForm.valid) {
      const formValue = this.gameForm.value;

      if(this.id) {
        const events = formValue.events?.map((event: Partial<UpdateEventRequest>) => ({
          id: event.id ?? null,
          name: event.name ?? null,
          dateFrom: event.dateFrom ?? null,
          dateTo: event.dateTo ?? null,
        })) ?? [];
        this.editGame(events);
      } else {
        const events = formValue.events?.map((event: Partial<EventRequest>) => ({
          name: event.name ?? null,
          dateFrom: event.dateFrom ?? null,
          dateTo: event.dateTo ?? null,
        })) ?? [];
        this.createGame(events);
      }
    }
  }

  private createGame(events: EventRequest[]): void {
    this.gameService.createGame(this.createCreateGameRequest(events)).subscribe({
      next: () => {
        this.router.navigate(["/"]);
      },
    });
  }

  private editGame(events: UpdateEventRequest[]): void {
    this.gameService.updateGame(this.createUpdateGameRequest(events), this.id!).subscribe({
      next: () => {
        this.router.navigate(["/"]);
      },
    });
  }

  private addEvent(event?: Event): void {
    const eventsGroup = this.formBuilder.group({
      id: [event?.id ?? null],
      name: [event?.name, [Validators.required, Validators.minLength(3), Validators.maxLength(50)]],
      dateFrom: [event?.dateFrom ?? "1999-01-01", [Validators.required]],
      dateTo: [event?.dateTo ?? "1999-01-01", [Validators.required]],
    });
    this.events.push(eventsGroup);
  }

  private createCreateGameRequest(events: EventRequest[]): CreateGameRequest {
    const value = this.gameForm.value;

    return {
      title: value.title!,
      author: value.author!,
      price: value.price!,
      publishingDate: value.publishingDate!,
      events: events
    };
  }

  private verifyEvent(event?: Event): boolean {
    if(event){
      const existingEvent = this.game.events.find((e) => e.name == event.name);
      if(existingEvent){
        return false;
      }

      return true;
    }

    return true;
  }

  protected get events(): FormArray{
    return this.gameForm.get('events') as FormArray;
  }

  protected clearForm(): void{
    this.editMode = false;
    this.gameForm.reset();
    this.events.clear();
    this.clearGame();
  }

  private clearGame(): void{
    this.game = this.gameService.getEmptyGame();
  }

  private createUpdateGameRequest(events: UpdateEventRequest[]): UpdateGameRequest {
    const value = this.gameForm.value;

    return {
      title: value.title!,
      author: value.author!,
      price: value.price!,
      publishingDate: value.publishingDate!,
      events: events
    };
  }

  protected openDeleteModal(index: number): void {
    this.currentEventIndex = index;
    this.isModalVisible = true;
  }

  protected closeModal(): void {
    this.currentEventIndex = 0;
    this.isModalVisible = false;
  }

  // private createEditGameRequest(): UpdateGameRequest {
  //   const updatedEvents: UpdateEventRequest[] = this.gameForm.get('events')?.value
  //     .map((event, index) => {
  //     // Retrieve the original event from the `game` object
  //       const originalEvent = this.game.events[index];

  //       // Check if the event has changed
  //       if (this.hasChanges.events[index]) {
  //         // If the event has changed, include the `id` in the updated event
  //         return {
  //           ...event,
  //           id: originalEvent!.id,  // Preserve the event ID
  //         };
  //       } 

  //       return null;
  //     })
  //     .filter((event) => event !== null) as UpdateEventRequest[];

  //   const defaultRequest: UpdateGameRequest = {
  //     title: this.hasChanges.title ? this.gameForm.value.title! : null,
  //     author: this.hasChanges.author ? this.gameForm.value.author! : null,
  //     price: this.hasChanges.price ? this.gameForm.value.price! : null,
  //     publishingDate: this.hasChanges.publishingDate ? this.gameForm.value.publishingDate! : null,
  //     events: updatedEvents,
  //   };

  //   return defaultRequest;
  // }

  // private subscribeToGameFormChanges(): void {
  //   // Track changes for game fields
  //   this.gameForm.get('title')?.valueChanges.subscribe((value) => {
  //     this.hasChanges.title = value !== this.game!.title;
  //   });
  //   this.gameForm.get('author')?.valueChanges.subscribe((value) => {
  //     this.hasChanges.author = value !== this.game!.author;
  //   });
  //   this.gameForm.get('price')?.valueChanges.subscribe((value) => {
  //     this.hasChanges.price = value !== this.game!.price;
  //   });
  //   this.gameForm.get('publishingDate')?.valueChanges.subscribe((value) => {
  //     this.hasChanges.publishingDate = value !== this.game!.publishingDate;
  //   });

  //   if ((this.gameForm.get('events') as FormArray).length === 0) {
  //     console.log("shit pants", (this.gameForm.get('events') as FormArray).length);
  //     this.game.events.forEach((event) => {
  //       this.addEvent(event);
  //     });
  //   }

  //   // Track changes for each event
  //   const eventsArray = this.gameForm.get('events') as FormArray;
  //   eventsArray.controls.forEach((eventGroup, index) => {
  //     this.subscribeToEventChanges(eventGroup, index);
  //   });

  // eventsArray.valueChanges.subscribe(() => {
  //   eventsArray.controls.forEach((eventGroup, index) => {
  //     // Only subscribe if not already subscribed
  //     if (!this.hasChanges.events[index]) {
  //       this.subscribeToEventChanges(eventGroup, index);
  //     }
  //   });
  // });
  //}

  // private subscribeToEventChanges(eventGroup: AbstractControl, index: number): void {
  //   eventGroup.valueChanges.subscribe((eventValue: EventRequest) => {
  //     const originalEvent = this.game.events[index];
  //     const eventChanged = !originalEvent ||
  //       eventValue.name !== originalEvent.name || 
  //       eventValue.dateFrom !== originalEvent.dateFrom ||
  //       eventValue.dateTo !== originalEvent.dateTo;
  
  //     this.hasChanges.events[index] = eventChanged;
  //   });
  // }
}
