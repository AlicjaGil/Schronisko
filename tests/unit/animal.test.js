const Animal = require("../../models/Animal");

describe("UT-03 - Walidacja modelu zwierzęcia", () => {

    test("Powinien poprawnie utworzyć zwierzę z wymaganymi danymi", () => {
        const animal = new Animal({
            imie: "Burek",
            gatunek: "Pies",
            rasa: "Labrador",
            wiek: "5",
            rozmiar: "Duży"
        });

        const error = animal.validateSync();

        expect(error).toBeUndefined();
        expect(animal.imie).toBe("Burek");
        expect(animal.gatunek).toBe("Pies");
    });

    test("Powinien odrzucić zwierzę bez imienia", () => {
        const animal = new Animal({
            gatunek: "Pies"
        });

        const error = animal.validateSync();

        expect(error).toBeDefined();
        expect(error.errors.imie).toBeDefined();
    });

    test("Powinien odrzucić zwierzę bez gatunku", () => {
        const animal = new Animal({
            imie: "Burek"
        });

        const error = animal.validateSync();

        expect(error).toBeDefined();
        expect(error.errors.gatunek).toBeDefined();
    });

});