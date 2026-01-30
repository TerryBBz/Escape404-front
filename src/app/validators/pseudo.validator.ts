import { AbstractControl, ValidationErrors } from "@angular/forms";

export function pseudoValidator(control: AbstractControl): ValidationErrors | null {
  const pseudo = control.value;
  if (!pseudo) {
    return null;
  } else {
  const pseudoRegex = /^[a-zA-Z0-9]{3,10}$/;
  return pseudoRegex.test(pseudo) ? null : { pseudoInvalid: true };
  }
}