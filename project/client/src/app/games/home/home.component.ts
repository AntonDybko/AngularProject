import { Component, OnInit } from '@angular/core';
import { GameResponse } from '../../service/dto/response/game.response.dto';
import { GameService } from '../../service/game.service';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [],
  templateUrl: './home.component.html',
  styleUrl: './home.component.scss'
})
export class HomeComponent implements OnInit {
  protected gamesList: GameResponse[] = [];

  public constructor(
    private gameService: GameService
  ) {}

  public ngOnInit(): void {
    this.fetchGames();
  }

  private fetchGames(): void {
    this.gameService.getGames().subscribe({
      next: (data) => {
        if (data !== null) {
          this.gamesList = data;
        }
      }
    });
  }
}
