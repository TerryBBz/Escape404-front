import { Component, OnInit } from '@angular/core';
import { FormBuilder } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { UserService } from '../../services/pseudo.service';
import { ParcoursService } from '../../services/parcours.service';
import { PuzzleService } from '../../services/puzzle.service';
import { Puzzle } from '../../models/puzzle.model';
import { CommonModule } from '@angular/common';
import { User } from '../../models/user.model';

@Component({
  selector: 'app-resultats',
  standalone: true,
  imports: [RouterLink,CommonModule],
  templateUrl: './resultats.component.html',
  styleUrl: './resultats.component.scss'
})
export class ResultatsComponent implements OnInit {

  heroName: string;
  correct!: number;
  total!: number;
  user : User | null = null

  constructor(
    private router: Router,
    private fb: FormBuilder,
    private userService: UserService,
    private parcoursService: ParcoursService,
    private puzzleService: PuzzleService
  ) {
    this.heroName = this.userService.getUser().pseudo;
  }

  ngOnInit(): void {
    const parcours = this.parcoursService.getParcours();
    this.user = this.userService.getUser()
    // Vérifier si le parcours est défini
    if (!parcours || parcours.id === '') {
      this.router.navigate(['/accueil']);
      return;
    }
    /*
    this.correct = this.userService.getScore();
    this.userService.setScore(0); // Reset score for next game
    */
    // Récupérer les énigmes associées au parcours
    this.puzzleService
      .getAllpuzzlesByParcoursId(parcours.id)
      .subscribe({
        next: (puzzles : Puzzle[]) =>  this.total = puzzles.length,
        error: (err) => console.error(err)
      });

  }


  get message(): string {

    if (this.user?.resultat == 'end_win') {
      return "Vous avez su faire confiance à votre instinct… et il ne vous a pas trahis !!";
    } else {
      return "Vous avez exploré une autre voie… mais pas la bonne.";
    }
  }
}
