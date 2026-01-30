import { ComponentFixture, TestBed } from '@angular/core/testing';
import { PseudoComponent } from './pseudo.component';
import { Router } from '@angular/router';
import { FormBuilder } from '@angular/forms';
// RxJS pour simuler des Observables
import { of, throwError } from 'rxjs';
import { ParcoursService } from '../../services/parcours.service';
import { UserService } from '../../services/pseudo.service';
import { Parcours } from '../../models/parcours.model';

describe('PseudoComponent', () => {
  let component: PseudoComponent;
  // Wrapper Angular du composant (DOM + change detection)
  let fixture: ComponentFixture<PseudoComponent>;

  // Mocks typés des services
  let parcoursServiceMock: jasmine.SpyObj<ParcoursService>;
  let userServiceMock: jasmine.SpyObj<UserService>;
  let routerMock: jasmine.SpyObj<Router>;

  // Initialisation avant chaque test
  beforeEach(async () => {
    // Création d’un mock du ParcoursService
    parcoursServiceMock = jasmine.createSpyObj('ParcoursService', [
      'getAllParcours',
      'setParcours'
    ]);

    // Création d’un mock du UserService
    userServiceMock = jasmine.createSpyObj('UserService', [
      'getUser',
      'setUser'
    ]);

    // Création d’un mock du Router
    routerMock = jasmine.createSpyObj('Router', ['navigate']);

    // Configuration du module de test Angular
    await TestBed.configureTestingModule({
      imports: [PseudoComponent],
      providers: [
        FormBuilder,
        { provide: ParcoursService, useValue: parcoursServiceMock },
        { provide: UserService, useValue: userServiceMock },
        { provide: Router, useValue: routerMock }
      ]
    }).compileComponents();

    fixture = TestBed.createComponent(PseudoComponent);
    component = fixture.componentInstance;
  });

  // Création du composant
  it('devrait être créé', () => {
    // Vérifie que le composant existe bien
    expect(component).toBeTruthy();
  });

  // ngOnInit
  describe('ngOnInit', () => {
    it('devrait charger les parcours et pré-remplir le pseudo si existant', () => {
      const parcoursMock: Parcours[] = [{ id: 'Test_1', title: 'Test', author: 'Michel', start: 'p1' } as Parcours];

      parcoursServiceMock.getAllParcours.and.returnValue(of(parcoursMock));
      userServiceMock.getUser.and.returnValue({ idUser: 0, pseudo: 'John', resultat: 'John' });

      component.ngOnInit();

      // Vérifie que les parcours sont chargés
      expect(parcoursServiceMock.getAllParcours).toHaveBeenCalled();
      expect(component.parcoursList).toEqual(parcoursMock);
      // Vérifie que le pseudo est pré-rempli
      expect(component.pseudoForm.get('pseudo')?.value).toBe('John');
    });
  });

  // loadParcours
  describe('loadParcours', () => {
    it('devrait remplir la liste des parcours en cas de succès', () => {
      const parcoursMock: Parcours[] = [{ id: 'Test_1', title: 'Test', author: 'Michel', start: 'p1' } as Parcours];
      parcoursServiceMock.getAllParcours.and.returnValue(of(parcoursMock));

      component.loadParcours();

      expect(component.parcoursList).toEqual(parcoursMock);
    });

    it('devrait gérer une erreur sans casser le composant', () => {
      // Espionne console.error
        spyOn(console, 'error');
        // Le service renvoie une erreur
      parcoursServiceMock.getAllParcours.and.returnValue(
        throwError(() => new Error('Erreur API'))
      );

      component.loadParcours();

      // Vérifie que l’erreur est loggée
      expect(console.error).toHaveBeenCalled();
      // La liste reste vide
      expect(component.parcoursList).toEqual([]);
    });
  });

  // Getter peutDemarrer
  describe('peutDemarrer', () => {
    it('devrait retourner false si aucun parcours sélectionné', () => {
      component.parcoursSelectionne = 0;
      expect(component.peutDemarrer).toBeFalse();
    });

    it('devrait retourner true si un parcours est sélectionné', () => {
      component.parcoursSelectionne = 1;
      expect(component.peutDemarrer).toBeTrue();
    });
  });

  // validerPseudo
  describe('validerPseudo', () => {
    it('devrait marquer le formulaire comme touché si invalide', () => {
      spyOn(component.pseudoForm, 'markAllAsTouched');

      // Formulaire vide = invalide
      component.validerPseudo();

      // Vérifie que le formulaire est marqué comme touché
      expect(component.pseudoForm.markAllAsTouched).toHaveBeenCalled();
      // Aucune navigation
      expect(routerMock.navigate).not.toHaveBeenCalled();
    });

    it('devrait marquer le formulaire comme touché si le parcours est manquant', () => {
    spyOn(component.pseudoForm, 'markAllAsTouched');

    // Pseudo valide mais parcours manquant
    component.pseudoForm.setValue({
        pseudo: 'John',
        parcours: null
    });

    component.validerPseudo();

    // Le formulaire est invalide à cause du validator
    expect(component.pseudoForm.markAllAsTouched).toHaveBeenCalled();
    expect(routerMock.navigate).not.toHaveBeenCalled();
    });

    it('devrait enregistrer le parcours, l’utilisateur et naviguer', () => {
    // Faux parcours valide
        const parcoursMock: Parcours = {
        id: 'Test_1',
        title: 'Test',
        author: 'Michel',
        start: 'p1'
    } as Parcours;

    // Formulaire valide
    component.pseudoForm.setValue({
        pseudo: 'John',
        parcours: parcoursMock
    });

    component.validerPseudo();

    // Vérifie l’enregistrement du parcours
    expect(parcoursServiceMock.setParcours).toHaveBeenCalledWith(parcoursMock);
    // Vérifie l’enregistrement de l’utilisateur
    expect(userServiceMock.setUser).toHaveBeenCalledWith({
        idUser: 0,
        pseudo: 'John',
        resultat: 'en_cours'
    });
    // Vérifie la navigation finale
    expect(routerMock.navigate).toHaveBeenCalledWith(['/puzzle']);
    });

  });
});
