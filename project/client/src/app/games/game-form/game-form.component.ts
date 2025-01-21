import { Component, OnInit } from '@angular/core';
import { FormArray, FormBuilder, FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Game } from '../../module/game.module';
import { priceValidator } from '../../validation/price.validator';
import { Event } from '../../module/event.module';
import { EventRequestDto } from '../../service/dto/request/game/base/event.request.dto';
import { GameService } from '../../service/game.service';
import { CreateGameRequestDto } from '../../service/dto/request/game/create.game.request.dto';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import { ValidatorsMessageComponent } from '../../validation/validators-message/validators-message.component';
import { UpdateGameRequestDto } from '../../service/dto/request/game/update.game.request.dto';
import { UpdateEventRequestDto } from '../../service/dto/request/game/update.event.request.dto';
import { catchError, map, of } from 'rxjs';
import { ConfirmationComponent } from '../../modal/confirmation/confirmation.component';
import { eventDateValidator } from '../../validation/event.date.validator';

@Component({
  selector: 'app-game-form',
  standalone: true,
  imports: [ ReactiveFormsModule, ValidatorsMessageComponent, RouterModule, ConfirmationComponent ],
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

    this.gameForm.get('publishingDate')?.valueChanges.subscribe(() => {
      this.gameForm.get('publishingDate')?.updateValueAndValidity({ emitEvent: false });
    });
    this.subscribeToEvents();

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
    },
    { validators: [
      eventDateValidator()
    ]}
    );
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
        const events = formValue.events?.map((event: Partial<UpdateEventRequestDto>) => ({
          id: event.id ?? null,
          name: event.name ?? null,
          dateFrom: event.dateFrom ?? null,
          dateTo: event.dateTo ?? null,
        })) ?? [];
        this.editGame(events);
      } else {
        const events = formValue.events?.map((event: Partial<EventRequestDto>) => ({
          name: event.name ?? null,
          dateFrom: event.dateFrom ?? null,
          dateTo: event.dateTo ?? null,
        })) ?? [];
        this.createGame(events);
      }
    }
  }

  private createGame(events: EventRequestDto[]): void {
    this.gameService.createGame(this.createCreateGameRequest(events)).subscribe({
      next: () => {
        this.router.navigate(["/"]);
      },
    });
  }

  private editGame(events: UpdateEventRequestDto[]): void {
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
      dateFrom: [event?.dateFrom ?? "1999-01-02", [Validators.required]],
      dateTo: [event?.dateTo ?? "1999-01-03", [Validators.required]],
    });
    this.events.push(eventsGroup);
  }

  private subscribeToEvents(): void {
    this.events.get('dateFrom')?.valueChanges.subscribe(() => {
      this.events.get('dateFrom')?.updateValueAndValidity();
    });

    this.events.get('dateTo')?.valueChanges.subscribe(() => {
      this.events.get('dateTo')?.updateValueAndValidity();
    });
  }

  private createCreateGameRequest(events: EventRequestDto[]): CreateGameRequestDto {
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

  private createUpdateGameRequest(events: UpdateEventRequestDto[]): UpdateGameRequestDto {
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
}
