const calculateScore = require("../../utils/calculateScore");

describe("UT-01 - Algorytm dopasowania zwierząt", () => {

    test("Powinien przyznać punkty za zgodność wszystkich preferencji", () => {
        const form = {
            preferences: {
                gatunek: "Pies",
                wielkosc: "Średni",
                temperament: "Spokojny",
                poziomAktywnosci: "wysoki"
            },
            family: {
                dzieci: true
            },
            otherAnimals: {
                pies: true,
                kot: true
            },
            home: {
                ogrod: false
            },
            experience: {
                pierwszeZwierze: true
            },
            lifestyle: {
                aktywnosc: "wysoka"
            }
        };

        const animal = {
            gatunek: "Pies",
            rozmiar: "Średni",
            temperament: "Spokojny",
            poziomAktywnosci: "wysoki",
            czyAkceptujeDzieci: true,
            czyAkceptujePsy: true,
            czyAkceptujeKoty: true,
            wymagaOgrodu: false,
            dobryDlaPoczatkujacych: true
        };

        const result = calculateScore(form, animal);

        expect(result).toBe(100);
    });

    test("Powinien zwrócić zero punktów, gdy preferencje nie pasują", () => {
        const form = {
            preferences: {
                gatunek: "Kot",
                wielkosc: "Mały",
                temperament: "Aktywny",
                poziomAktywnosci: "niski"
            },
            family: {
                dzieci: true
            },
            otherAnimals: {
                pies: true,
                kot: true
            },
            home: {
                ogrod: true
            },
            experience: {
                pierwszeZwierze: true
            },
            lifestyle: {
                aktywnosc: "niska"
            }
        };

        const animal = {
            gatunek: "Pies",
            rozmiar: "Duży",
            temperament: "Spokojny",
            poziomAktywnosci: "wysoki",
            czyAkceptujeDzieci: false,
            czyAkceptujePsy: false,
            czyAkceptujeKoty: false,
            wymagaOgrodu: true,
            dobryDlaPoczatkujacych: false
        };

        const result = calculateScore(form, animal);

        expect(result).toBe(0);
    });

    test("Powinien przyznać punkty tylko za zgodne kryteria", () => {
        const form = {
            preferences: {
                gatunek: "Pies",
                wielkosc: "Mały",
                temperament: "Spokojny",
                poziomAktywnosci: "niski"
            },
            family: {
                dzieci: false
            },
            otherAnimals: {
                pies: false,
                kot: false
            },
            home: {
                ogrod: true
            },
            experience: {
                pierwszeZwierze: false
            },
            lifestyle: {
                aktywnosc: "niska"
            }
        };

        const animal = {
            gatunek: "Pies",
            rozmiar: "Duży",
            temperament: "Spokojny",
            poziomAktywnosci: "wysoki",
            czyAkceptujeDzieci: true,
            czyAkceptujePsy: true,
            czyAkceptujeKoty: true,
            wymagaOgrodu: false,
            dobryDlaPoczatkujacych: true
        };

        const result = calculateScore(form, animal);

        expect(result).toBe(35);
    });

});