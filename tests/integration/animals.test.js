const request = require("supertest");
const app = require("../../app");
const Animal = require("../../models/Animal");

describe("IT-01 - Pobieranie zwierząt z API", () => {

    test("Powinien zwrócić listę zwierząt posortowaną według daty przyjęcia", async () => {

        await Animal.create([
            {
                imie: "Burek",
                gatunek: "Pies",
                rasa: "Labrador",
                data_przyjecia: new Date("2026-01-10")
            },
            {
                imie: "Mruczek",
                gatunek: "Kot",
                rasa: "Dachowiec",
                data_przyjecia: new Date("2026-03-15")
            }
        ]);

        const response = await request(app)
            .get("/api/animals");

        expect(response.status).toBe(200);

        expect(response.body).toHaveLength(2);

        expect(response.body[0].imie).toBe("Mruczek");
        expect(response.body[1].imie).toBe("Burek");
    });

    test("Powinien zwrócić pustą tablicę, gdy baza nie zawiera zwierząt", async () => {

        const response = await request(app)
            .get("/api/animals");

        expect(response.status).toBe(200);
        expect(response.body).toEqual([]);
    });

});