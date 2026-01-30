import { Component, NgModule } from '@angular/core';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators} from '@angular/forms';
import { UserService } from '../../services/pseudo.service';
import { ParcoursService } from '../../services/parcours.service';
import { PuzzleService } from '../../services/puzzle.service';
import { Puzzle } from '../../models/puzzle.model';
import { Parcours } from '../../models/parcours.model';


@Component({
  selector: 'app-enigme',
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './puzzle.component.html',
  styleUrls: ['./puzzle.component.scss']
})
export class PuzzleComponent {
  // Initialisation des variables
  heroName: string = 'Player';
  puzzles: Puzzle[] = [];
  currentPuzzle: Puzzle | null = null;
  /*
  currentQuestion: number = 1;
  totalQuestions: number = 0;
  */
  progress: number = 0;
  reponseProchainParcours : string = '';
  puzzleName : string = '';
  parcours: Parcours | null = null;
  fin: string = '';
  premierPuzzle: boolean = true;
  //reponseCorrecte: boolean = false;

  // Formulaires pour les types d'puzzles
  qcmForm: FormGroup;
  textForm: FormGroup;
  // Constructeur avec injection de dépendances
  constructor(private router: Router, 
    private fb: FormBuilder, 
    private userService: UserService, 
    private puzzleService: PuzzleService, 
    private parcoursService: ParcoursService,) {
      // Initialiser les formulaires
      
    this.qcmForm = this.fb.group({
      answer: [null, Validators.required]
    });
    this.textForm = this.fb.group({
      answer: [null, Validators.required]
    });
  }

  ngOnInit(): void {
    // Récupérer le User
    const user = this.userService.getUser();
    // Récupérer le parcours sélectionné
    this.parcours = this.parcoursService.getParcours();
    // Vérifier si le parcours est défini
    if (!user || !this.parcours) {
      console.warn("Utilisateur ou parcours non défini, redirection vers accueil");
      this.router.navigate(['/accueil']);
      return;
    }
    // Récupérer le pseudo de l'utilisateur
    this.heroName = user.pseudo;
    this.userService.setResultat('en_cours');
    this.premierPuzzle = true;
    // Vérifie le parcours.id
    if (!this.parcours.id) {
      console.warn("ID du parcours invalide, redirection vers accueil");
      this.router.navigate(['/accueil']);
      return;
    }
    // Récupérer les puzzles associées au parcours
    this.puzzleService
      .getAllpuzzlesByParcoursId(this.parcours.id)
      .subscribe({
        next: (puzzles : Puzzle[]) => {
          if (!puzzles || puzzles.length === 0) {
            console.warn("Aucun puzzle trouvé, redirection vers accueil");
            this.router.navigate(['/accueil']);
            return;
          }
          this.puzzles = puzzles;
          /*
          this.totalQuestions = this.puzzles.length;
          this.progress = ((this.currentQuestion - 1) / this.puzzles.length) * 100;
          */
          this.chargerPuzzle();
        },
        error: (err) => {console.error(err);
          console.error("Erreur lors de la récupération des puzzles :", err);
           this.router.navigate(['/accueil']);
        }
      });
  }

  chargerPuzzle() {
    // Charger le puzzle actuelle
    if (this.premierPuzzle == true && this.parcours) {
      this.currentPuzzle = this.parcoursService.getPuzzleByStart(this.puzzles, this.parcours);
      this.premierPuzzle = false;
    } else if (this.currentPuzzle && this.userService.getResultat() == 'en_cours') {
      this.currentPuzzle = this.puzzleService.getPuzzleByAnswer(this.puzzles, this.reponseProchainParcours, this.currentPuzzle);
    } else if (this.currentPuzzle){
      console.log("On est sur la fin")
    } else {
      throw new Error('Puzzle courant non défini');
    }

    if (!this.currentPuzzle) {
        console.warn(`Aucun puzzle trouvée`);
        return;
    }
  }

  validerReponse() {

    // Valider la réponse en fonction du type d'puzzle
    if (this.currentPuzzle && (this.currentPuzzle.type === 'qcm' || this.currentPuzzle.type === 'boolean') && this.qcmForm.invalid) {
      this.qcmForm.markAllAsTouched();
      return;
    }
    if (this.currentPuzzle && this.currentPuzzle.type === 'text' && this.textForm.invalid) {
      this.textForm.markAllAsTouched();
      return;
    }

    // Vérifier la réponse avant de continuer
    if (this.currentPuzzle?.type === 'qcm') {
      const index = this.qcmForm.value.answer - 1;
      this.reponseProchainParcours = this.currentPuzzle.choices[index];
    } else if (this.currentPuzzle?.type === 'boolean') {
      this.reponseProchainParcours = String(this.qcmForm.value.answer);
    } else {
      this.reponseProchainParcours = this.textForm.value.answer;
    }
    if (this.currentPuzzle)
      this.fin = this.puzzleService.getValueByKey(this.reponseProchainParcours, this.currentPuzzle)
    console.log("fin = " + this.fin);
    /*
    // Passer à la question suivante
    this.currentQuestion++;
    // Mettre à jour la progression
    this.progress = ((this.currentQuestion - 1) / this.totalQuestions) * 100;
    */
    // Réinitialiser les formulaires
    this.textForm.reset();
    this.qcmForm.reset();
    
    // Vérifier si toutes les questions ont été répondues
    if (this.fin == 'end_win' || this.fin == 'end_lose') {
        this.userService.setResultat(this.fin);
      this.router.navigate(['/resultats']);
    }
    this.chargerPuzzle();
  }

  abandonner() {
    const abandon = confirm('Vous êtes sur de vouloir abandonner ?');
    if (abandon) {
      //this.scoreService.reset();
      this.userService.setResultat("abandon");
      this.router.navigate(['/pseudo']);
    }
  }

}
  