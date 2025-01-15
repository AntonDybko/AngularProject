import { Component, OnInit } from '@angular/core';
import { FormArray, FormBuilder, FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Game } from '../../module/game.module';
import { priceValidator } from '../../validation/price.validator';
import { Event } from '../../module/event.module';
import { CreateEventRequest } from '../../service/dto/request/create.event.request.dto';
import { GameService } from '../../service/game.service';
import { CreateGameRequest } from '../../service/dto/request/create.game.request.dto';
import { ActivatedRoute, Router } from '@angular/router';
import { ValidatorsMessageComponent } from '../../validation/validators-message/validators-message.component';

@Component({
  selector: 'app-game-form',
  standalone: true,
  imports: [ ReactiveFormsModule, ValidatorsMessageComponent ],
  templateUrl: './game-form.component.html',
  styleUrl: './game-form.component.scss'
})
export class GameFormComponent implements OnInit {
  protected id?: string;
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
  public constructor(
    private formBuilder: FormBuilder,
    private gameService: GameService,
    private route: ActivatedRoute, 
    private router: Router,
  ) {}

  public ngOnInit(): void {
    this.route.paramMap.subscribe((res) => {
      this.id = res.get('id') ?? undefined;
    });
    if (this.id) {
      this.clearGame();
      // this.gameService.getGame(this.id).subscribe((data) =>{
      //   if(data) {
      //     const event: Event[] = [];
      //     this.gameService.getEventsForGame(this.id).subscribe((data) =>{
      //       data.map((e) => event.push(e));
      //     })
      //     this.game = data;
      //   }
      // })
      // if(this.game.id === ""){
      //   this.router.navigate(['/not-found']);
      // }
    } else {
      this.clearGame();
    }

    this.createFormGroup();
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

  protected addEvent(event?: Event): void {
    if(this.verifyEvent(event)) {

      const eventsGroup = this.formBuilder.group({
        name: [event?.name, [Validators.required, Validators.minLength(3), Validators.maxLength(50)]],
        dateFrom: [event?.dateFrom, [Validators.required]],
        dateTo: [event?.dateTo ?? "1999-01-01", [Validators.required]],
      });
      this.events.push(eventsGroup);
    }
  }

  protected removeEvent(index: number): void {
    this.events.removeAt(index);
  }

  protected onSumbit(): void{
    if(this.gameForm.valid) {
      const formValue = this.gameForm.value;
      const events = formValue.events?.map((event: Partial<CreateEventRequest>) => ({
        name: event.name ?? null,
        dateFrom: event.dateFrom ?? null,
        dateTo: event.dateTo ?? null,
      })) ?? [];

      this.gameService.createGame(this.formCreateGameRequest(events));
      this.gameService.createGame(this.formCreateGameRequest(events)).subscribe({
        next: () => {
          this.router.navigate(["/"]);
        },
      });
    }
  }

  private formCreateGameRequest(events: CreateEventRequest[]): CreateGameRequest {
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
    this.game = {
      id: '',
      title: '',
      author: '',
      price: 0,
      publishingDate: new Date('1999-01-01'),
      events: []
    };
  }
}
