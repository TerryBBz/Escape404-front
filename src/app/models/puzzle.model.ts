export interface Puzzle {
    id: string;
    type: string;
    image: string;
    prompt: string;
    idParcours: string;
    route: Map<string, string>;
    choices: string[];
}