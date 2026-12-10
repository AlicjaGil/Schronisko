const validateAdoptionRequest =
    require("../../utils/validateAdoptionRequest");

describe("UT-02 - Walidacja zgłoszenia adopcyjnego", () => {

    const validData = {
        animalName: "Burek",
        userName: "Jan Kowalski",
        email: "jan@example.com",
        phone: "123456789",
        meetingDate: "2026-12-10",
        meetingHour: "14:00",
        meetingType: "Poznanie zwierzaka",
        message: "Chciałbym poznać psa."
    };

    test("Powinien zaakceptować kompletne dane zgłoszenia", () => {
        const result = validateAdoptionRequest(validData);

        expect(result).toBe(true);
    });

    test("Powinien odrzucić zgłoszenie bez adresu email", () => {
        const invalidData = {
            ...validData,
            email: ""
        };

        const result = validateAdoptionRequest(invalidData);

        expect(result).toBe(false);
    });

    test("Powinien odrzucić zgłoszenie bez daty i godziny spotkania", () => {
        const invalidData = {
            ...validData,
            meetingDate: "",
            meetingHour: ""
        };

        const result = validateAdoptionRequest(invalidData);

        expect(result).toBe(false);
    });

});