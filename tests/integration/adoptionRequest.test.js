const request = require("supertest");
const app = require("../../app");
const AdoptionRequest = require("../../models/AdoptionRequest");

describe("IT-02 - Zapisywanie zgłoszenia adopcyjnego", () => {

    const validRequest = {
        animalName: "Burek",
        userName: "Jan Kowalski",
        email: "jan@example.com",
        phone: "123456789",
        meetingDate: "2026-12-10",
        meetingHour: "14:00",
        meetingType: "Poznanie zwierzaka",
        message: "Chciałbym poznać psa."
    };

    test("Powinien zapisać poprawne zgłoszenie w bazie MongoDB", async () => {

        const response = await request(app)
            .post("/api/adoption-request")
            .send(validRequest);

        expect(response.status).toBe(201);

        expect(response.body).toEqual({
            success: true,
            message: "Zgłoszenie zostało zapisane."
        });

        const savedRequest = await AdoptionRequest.findOne({
            email: "jan@example.com"
        });

        expect(savedRequest).not.toBeNull();

        expect(savedRequest.animalName).toBe("Burek");
        expect(savedRequest.userName).toBe("Jan Kowalski");
        expect(savedRequest.meetingDate).toBe("2026-12-10");
        expect(savedRequest.meetingHour).toBe("14:00");
        expect(savedRequest.meetingType).toBe("Poznanie zwierzaka");
    });

    test("Powinien odrzucić zgłoszenie bez wymaganych danych", async () => {

        const invalidRequest = {
            animalName: "Burek",
            userName: "Jan Kowalski",
            email: "",
            phone: "123456789",
            meetingDate: "2026-12-10",
            meetingHour: "14:00",
            meetingType: "Poznanie zwierzaka"
        };

        const response = await request(app)
            .post("/api/adoption-request")
            .send(invalidRequest);

        expect(response.status).toBe(400);

        expect(response.body).toEqual({
            message: "Brakuje wymaganych danych."
        });

        const savedRequest = await AdoptionRequest.findOne({
            userName: "Jan Kowalski"
        });

        expect(savedRequest).toBeNull();
    });

});