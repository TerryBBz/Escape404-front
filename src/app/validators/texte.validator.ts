export function texteValidator(control: any) {
  const texte = control.value;
    if (!texte) {
        return null;
    } else {
        const textRegex = /^[a-zA-Z0-9À-ÿœŒæÆ .,'!?;:()\-\n]{1,300}$/;
        return textRegex.test(texte) ? { pseudoInvalid: false } : { pseudoInvalid: true };
    }
}