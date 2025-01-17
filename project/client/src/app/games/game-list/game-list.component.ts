import { Component, OnInit } from '@angular/core';
import { GameResponse } from '../../service/dto/response/game.response.dto';
import { GameService } from '../../service/game.service';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [ RouterModule ],
  templateUrl: './game-list.component.html',
  styleUrl: './game-list.component.scss'
})
export class GameListComponent implements OnInit {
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
