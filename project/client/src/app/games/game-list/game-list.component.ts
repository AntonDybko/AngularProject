import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormControl, FormGroup, ReactiveFormsModule, Validators, FormArray } from '@angular/forms';
import { GameResponse } from '../../service/dto/response/game.response.dto';
import { GameService } from '../../service/game.service';
import { RouterModule } from '@angular/router';
import { FilterRequestDto } from '../../service/dto/request/game/filter.request.dto';
import { SortRequestDto } from '../../service/dto/request/game/sort.request.dto';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [ RouterModule, ReactiveFormsModule ],
  templateUrl: './game-list.component.html',
  styleUrl: './game-list.component.scss'
})
export class GameListComponent implements OnInit {
  protected authorsList!:  string; //get from game-service
  protected gamesList: GameResponse[] = [];
  protected sortingForm!: FormGroup<{
    title: FormControl<boolean | null>;
    author: FormControl<boolean | null>;
    price: FormControl<boolean | null>;
    publishingDate: FormControl<boolean | null>;
  }>;
  protected filterForm!: FormGroup<{
    title: FormControl<string | null>;
    onlyRecent: FormControl<boolean | null>;
    author: FormControl<string[] | null>;
    minPrice: FormControl<number | null>;
    minPublishingDate: FormControl<string | null>;
    maxPublishingDate: FormControl<string | null>;
  }>;

  public constructor(
    private gameService: GameService,
    private formBuilder: FormBuilder
  ) {}

  public ngOnInit(): void {
    this.createFormGroups();
    this.fetchGames();
    this.subscribeToForms();
  }

  private fetchGames(): void {
    this.gameService.fetchGames().subscribe({
      next: (data) => {
        if (data !== null) {
          this.gamesList = data;
        }
      }
    });
  }

  private createFormGroups(): void {
    this.sortingForm = this.formBuilder.group({
      title: [false, [Validators.required]],
      author: [false, [Validators.required]],
      price: [false, [Validators.required]],
      publishingDate: [false, [Validators.required]],
    });
    this.filterForm = this.formBuilder.group({
      title: ["", [Validators.required]],
      onlyRecent: [false, [Validators.required]],
      author: [this.authorsList, [Validators.required]],
      minPrice: [0, [Validators.required]],
      minPublishingDate: [false, [Validators.required]],
      maxPublishingDate: [false, [Validators.required]],
    });
  }

  private subscribeToForms(): void {
    this.filterForm.valueChanges.subscribe(() => {
      this.gameService.filter(this.createFilterRequest());
    })
    this.sortingForm.valueChanges.subscribe(() => {
      this.gameService.sort(this.createSortingRequest());
    })
  }

  protected get authors(): FormArray {
    return this.filterForm.get('authors') as FormArray;
  }

  private createFilterRequest(): FilterRequestDto { 
    const value = this.filterForm.value;

    return {
      title: value.title!,
      onlyRecent: value.onlyRecent!,
      author: value.author!,
      minPrice: value.minPrice!,
      minPublishingDate: value.minPublishingDate!,
      maxPublishingDate: value.maxPublishingDate!,
    };
  }

  private createSortingRequest(): SortRequestDto { 
    const value = this.sortingForm.value;

    return {
      title: value.title!,
      author: value.author!,
      price: value.price!,
      publishingDate: value.minPublishingDate!,
    };
  }
}
