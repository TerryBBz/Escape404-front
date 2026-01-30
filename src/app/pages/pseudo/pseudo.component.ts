import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule, FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { pseudoValidator } from '../../validators/pseudo.validator';
import { ParcoursService } from '../../services/parcours.service';
import { Parcours } from '../../models/parcours.model';
import { UserService } from '../../services/pseudo.service';

@Component({
  selector: 'app-pseudo',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, FormsModule],
  templateUrl: './pseudo.component.html',
  styleUrl: './pseudo.component.scss'
})
export class PseudoComponent implements OnInit{

  pseudoForm: FormGroup
  constructor(private router: Router, private fb: FormBuilder, private parcoursService: ParcoursService, private userService: UserService) {
    this.pseudoForm = this.fb.group({
      pseudo: ['', [Validators.required, pseudoValidator]],
      parcours: ['', Validators.required]
    });
  }

  ngOnInit(): void {
    this.loadParcours();
    const pseudo = this.userService.getUser().pseudo;
    if (pseudo) {
      this.pseudoForm.get('pseudo')?.setValue(pseudo);
    }
  }

  loadParcours(): void {
    this.parcoursService.getAllParcours().subscribe({
      next: (parcours) => {
        this.parcoursList = parcours;
      },
      error: (error) => {
        console.error('Erreur lors du chargement des parcours:', error);
        // En cas d'erreur, on peut garder une liste par défaut ou afficher un message
      }
    });
  }


  // Parcours disponible
  parcoursList: Parcours[] = [];
  parcoursSelectionne: number = 0;



  get peutDemarrer(): boolean {
    return this.parcoursSelectionne > 0;
  }

  validerPseudo() {
    if (this.pseudoForm.invalid) {
      this.pseudoForm.markAllAsTouched();
      return;
    }
    const pseudo = this.pseudoForm.value.pseudo;
    const parcoursId = this.pseudoForm.value.parcours;
    console.log('Parcours sélectionné ID:', parcoursId);
    if (!parcoursId) {
      console.error('Parcours sélectionné invalide');
      return;
    }
    this.parcoursService.setParcours(parcoursId);
    this.userService.setUser({ idUser: 0, pseudo, resultat: 'en_cours' });
    this.router.navigate(['/puzzle']);
  }
  
}