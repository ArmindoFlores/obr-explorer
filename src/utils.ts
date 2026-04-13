import { config } from "./config";

function arrayEquals<T>(arr1: T[], arr2: T[]): boolean {
    if (arr1.length !== arr2.length) return false;
    for (let i = 0; i < arr1.length; i++) {
        if (arr1[i] !== arr2[i]) return false;
    }
    return true;
}

function id(...path: string[]) {
    return `${config.APP_KEY}/${path.join("/")}`;
}

export const utils = {
    arrayEquals,
    id,
};
