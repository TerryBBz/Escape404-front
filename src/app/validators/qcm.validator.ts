
export function buttonValidator(control: any) {
    const button = control.value;
    if (!button) {
        return null;
    } else {
        return { buttonInvalid: false };
    }
}