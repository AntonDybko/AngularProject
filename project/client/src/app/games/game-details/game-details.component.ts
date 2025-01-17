import { Component, OnInit } from '@angular/core';
import { Game } from '../../module/game.module';
import { GameService } from '../../service/game.service';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import { catchError, map, of } from 'rxjs';
import { DeleteConfirmationComponent } from '../../modal/delete-confirmation/delete-confirmation.component';

@Component({
  selector: 'app-game-details',
  standalone: true,
  imports: [ RouterModule, DeleteConfirmationComponent ],
  templateUrl: './game-details.component.html',
  styleUrl: './game-details.component.scss'
})
export class GameDetailsComponent implements OnInit {
  protected modalMessage = "Are you sure that you want to delete this game?";
  protected game?: Game;
  protected isModalVisible: boolean = false;
  protected id?: string;

  public constructor(
    private gameService: GameService,
    private route: ActivatedRoute, 
    private router: Router,
  ) {}

  public ngOnInit(): void {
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
          }

          return this.game;
        }),
        catchError(() => {
          return of(null);
        })
      ).subscribe((game) => {
        if (game === undefined) {
          this.router.navigate(['/not-found']);
        }
      });
    }
  }

  protected removeGame(): void {
    this.gameService.deleteGame(this.id!).subscribe((response) => {
      if(response != false){
        this.router.navigate(['/']);
      }
    });
  }

  protected openDeleteModal(): void {
    this.isModalVisible = true;
  }

  protected closeModal(): void {
    this.isModalVisible = false;
  }
  
}
