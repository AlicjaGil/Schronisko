const request = require("supertest");
const app = require("../../app");

describe("Testy integracyjne API", () => {

    test("GET /api/test powinien zwrócić status 200 i poprawną odpowiedź", async () => {
        const response = await request(app)
            .get("/api/test");

        expect(response.status).toBe(200);

        expect(response.body).toEqual({
            status: "OK",
            message: "Backend działa!"
        });
    });

});