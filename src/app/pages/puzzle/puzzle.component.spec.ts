import { ComponentFixture, TestBed } from '@angular/core/testing';
import { PuzzleComponent } from './puzzle.component';
import { Router } from '@angular/router';
import { RouterTestingModule } from '@angular/router/testing';
import { FormBuilder } from '@angular/forms';
import { of } from 'rxjs';

import { UserService } from '../../services/pseudo.service';
import { ParcoursService } from '../../services/parcours.service';
import { PuzzleService } from '../../services/puzzle.service';
import { Puzzle } from '../../models/puzzle.model';
import { Parcours } from '../../models/parcours.model';

describe('PuzzleComponent', () => {
  let component: PuzzleComponent;
  let fixture: ComponentFixture<PuzzleComponent>;
  let router: Router;

  let userServiceMock: jasmine.SpyObj<UserService>;
  let parcoursServiceMock: jasmine.SpyObj<ParcoursService>;
  let puzzleServiceMock: jasmine.SpyObj<PuzzleService>;

  const parcoursMock: Parcours = {
    id: 'parcours1',
    start: 'p1'
  } as Parcours;

  const puzzlesMock: Puzzle[] = [
    {
      id: 'p1',
      type: 'qcm',
      choices: ['A', 'B'],
    } as Puzzle
  ];

  beforeEach(async () => {
    userServiceMock = jasmine.createSpyObj('UserService', [
      'getUser',
      'setResultat',
      'getResultat'
    ]);

    parcoursServiceMock = jasmine.createSpyObj('ParcoursService', [
      'getParcours',
      'getPuzzleByStart'
    ]);

    puzzleServiceMock = jasmine.createSpyObj('PuzzleService', [
      'getAllpuzzlesByParcoursId',
      'getPuzzleByAnswer',
      'getValueByKey'
    ]);

    await TestBed.configureTestingModule({
      imports: [
        PuzzleComponent,
        RouterTestingModule.withRoutes([])
      ],
      providers: [
        FormBuilder,
        { provide: UserService, useValue: userServiceMock },
        { provide: ParcoursService, useValue: parcoursServiceMock },
        { provide: PuzzleService, useValue: puzzleServiceMock }
      ]
    }).compileComponents();

    fixture = TestBed.createComponent(PuzzleComponent);
    component = fixture.componentInstance;
    router = TestBed.inject(Router);
  });

  // Création du vomposant
  it('devrait être créé', () => {
    expect(component).toBeTruthy();
  });

  // ngOnInit
  describe('ngOnInit', () => {

    it('devrait rediriger vers /accueil si aucun parcours', () => {
      userServiceMock.getUser.and.returnValue({ idUser: 0, pseudo: 'John', resultat: 'John' });
      parcoursServiceMock.getParcours.and.returnValue(null as unknown as Parcours); // pour forcer un parcours null
      spyOn(router, 'navigate');

      component.ngOnInit();

      expect(router.navigate).toHaveBeenCalledWith(['/accueil']);
    });

    it('devrait charger les puzzles si parcours présent', () => {
      userServiceMock.getUser.and.returnValue({ idUser: 0, pseudo: 'John', resultat: 'John' });
      parcoursServiceMock.getParcours.and.returnValue(parcoursMock);
      puzzleServiceMock.getAllpuzzlesByParcoursId.and.returnValue(of(puzzlesMock));
      parcoursServiceMock.getPuzzleByStart.and.returnValue(puzzlesMock[0]);

      component.ngOnInit();

      expect(component.puzzles).toEqual(puzzlesMock);
      expect(component.currentPuzzle).toEqual(puzzlesMock[0]);
    });
  });

  // chargerPuzzle
  describe('chargerPuzzle', () => {

    it('devrait charger le premier puzzle', () => {
      component.premierPuzzle = true;
      component.parcours = parcoursMock;
      component.puzzles = puzzlesMock;

      parcoursServiceMock.getPuzzleByStart.and.returnValue(puzzlesMock[0]);

      component.chargerPuzzle();

      expect(component.currentPuzzle).toEqual(puzzlesMock[0]);
    });
  });

  // validerReponse
  describe('validerReponse', () => {

    it('devrait bloquer si formulaire QCM invalide', () => {
      component.currentPuzzle = { type: 'qcm' } as Puzzle;
      spyOn(component.qcmForm, 'markAllAsTouched');

      component.validerReponse();

      expect(component.qcmForm.markAllAsTouched).toHaveBeenCalled();
    });

    it('devrait naviguer vers /resultats en fin de jeu', () => {
      component.currentPuzzle = {
        type: 'qcm',
        choices: ['A']
      } as Puzzle;

      component.qcmForm.setValue({ answer: 1 });
      puzzleServiceMock.getValueByKey.and.returnValue('end_win');
      spyOn(router, 'navigate');

      component.validerReponse();

      expect(userServiceMock.setResultat).toHaveBeenCalledWith('end_win');
      expect(router.navigate).toHaveBeenCalledWith(['/resultats']);
    });
  });

  // abandonner
  describe('abandonner', () => {

    it('devrait naviguer vers /pseudo si confirmation', () => {
      spyOn(window, 'confirm').and.returnValue(true);
      spyOn(router, 'navigate');

      component.abandonner();

      expect(userServiceMock.setResultat).toHaveBeenCalledWith('abandon');
      expect(router.navigate).toHaveBeenCalledWith(['/pseudo']);
    });

    it('ne devrait rien faire si annulation', () => {
      spyOn(window, 'confirm').and.returnValue(false);
      spyOn(router, 'navigate');

      component.abandonner();

      expect(router.navigate).not.toHaveBeenCalled();
    });
  });
});
