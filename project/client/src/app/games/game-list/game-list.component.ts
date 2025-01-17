import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { GameResponse } from '../../service/dto/response/game.response.dto';
import { GameService } from '../../service/game.service';
import { RouterModule } from '@angular/router';
import { FilterAndSortRequestDto } from '../../service/dto/request/game/filter.sort.request.dto';

@Component({
  selector: 'app-game-list',
  standalone: true,
  imports: [ RouterModule, ReactiveFormsModule ],
  templateUrl: './game-list.component.html',
  styleUrl: './game-list.component.scss'
})
export class GameListComponent implements OnInit {
  protected authorsList!:  string[] | null;
  protected gamesList: GameResponse[] | null = [];
  protected sortingForm!: FormGroup<{
    title: FormControl<boolean | null>;
    author: FormControl<boolean | null>;
    price: FormControl<boolean | null>;
    publishingDate: FormControl<boolean | null>;
  }>;
  protected filterForm!: FormGroup<{
    title: FormControl<string | null>;
    onlyRecent: FormControl<boolean | null>;
    author: FormControl<string | null>;
    minPrice: FormControl<number | null>;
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
          this.authorsList = this.gameService.getAuthors(this.gamesList);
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
      author: ["", [Validators.required]],
      minPrice: [0, [Validators.required]],
    });
  }

  private subscribeToForms(): void {
    this.filterForm.valueChanges.subscribe(() => {
      this.gamesList = this.gameService.applyFilterAndSort(this.createFilterAndSortRequest());
    });
    this.sortingForm.valueChanges.subscribe(() => {
      this.gamesList = this.gameService.applyFilterAndSort(this.createFilterAndSortRequest());
    });
  }

  private createFilterAndSortRequest(): FilterAndSortRequestDto { 
    const filter = this.filterForm.value;
    const sort = this.sortingForm.value;

    return {
      filterRequest: {
        title: filter.title!,
        onlyRecent: filter.onlyRecent!,
        author: filter.author!,
        minPrice: filter.minPrice!
      },
      sortRequest: {
        title: sort.title!,
        author: sort.author!,
        price: sort.price!,
        publishingDate: sort.publishingDate!,
      }
    };
  }
}
