import React from "react";
import { Formik, Form, Field, ErrorMessage } from "formik";
import * as Yup from "yup";
import axios from "axios";
import styles from "./styles.module.css";
import { useNavigate } from 'react-router-dom';
import Footer from "../Footer";
import Navbar from "../Navbar";
import ScrollToTop from "../ScrollToTop";


const VolunteerForm = () => {
    const navigate = useNavigate();
    // Schemat walidacji Yup
    const VolunteerFormSchema = Yup.object().shape({
        firstName: Yup.string()
            .matches(/^[A-ZĄĆĘŁŃÓŚŹŻ][a-ząćęłńóśźż]*$/, {
                message: "Imię musi zaczynać się od dużej litery i zawierać tylko litery",
                excludeEmptyString: true
            })
            .required("Imię jest wymagane"),
        lastName: Yup.string()
            .matches(/^[A-ZĄĆĘŁŃÓŚŹŻ][a-ząćęłńóśźż]*$/, {
                message: "Nazwisko musi zaczynać się od dużej litery i zawierać tylko litery",
                excludeEmptyString: true
            })
            .required("Nazwisko jest wymagane"),
        age: Yup.number()
            .typeError("Nieprawidłowy wiek")
            .min(18, "Aby zostać wolontariuszem trzeba mieć ukończone 18 lat")
            .required("Wiek jest wymagany"),
        email: Yup.string()
            .email("Nieprawidłowy adres email")
            .required("Email jest wymagany"),
        workingHours: Yup.string()
            .required("Odpowiedź jest wymagana"),
        reason: Yup.string()
            .required("Odpowiedź jest wymagana"),
        character: Yup.string()
            .required("Odpowiedź jest wymagana"),
        courses: Yup.string()
            .required("Odpowiedź jest wymagana"),
        experience: Yup.string()
            .required("Odpowiedź jest wymagana"),
    });

    // Funkcja obsługująca wysłanie formularza
    const handleSubmit = async (values, { setSubmitting, setErrors, resetForm }) => {
        try {
            const url = "http://127.0.0.1:8080/api/users";
            const response = await axios.post(url, values);


            if (response.status === 201) {

                alert(
                    "Zgłoszenie zostało wysłane do administratora. " +
                    "Po zaakceptowaniu otrzymasz informację na podany adres e-mail "
                );

                resetForm();

                navigate("/login");
            }
        } catch (error) {
            if (error.response) {
                // Błąd walidacji (400)
                if (error.response.status === 400 && error.response.data.errors) {
                    const validationErrors = {};
                    error.response.data.errors.forEach(err => {
                        // Mapowanie pól
                        const fieldMap = {
                            'First Name': 'firstName',
                            'Last Name': 'lastName',
                            'Age': 'age',
                            'Email': 'email',
                            'Working hours': 'workingHours',
                            'Reason': 'reason',
                            'Character': 'character',
                            'Courses': 'courses',
                            'Experience': 'experience',
                        };
                        const fieldName = fieldMap[err.field] || err.field;
                        validationErrors[fieldName] = err.message;
                    });
                    setErrors(validationErrors);
                }
                // Konflikt (409)
                else if (error.response.status === 409) {
                    setErrors({ email: error.response.data.message || "Użytkownik o podanym emailu już istnieje" });
                }
                // Inne błędy
                else {
                    alert(error.response.data.message || "Wystąpił błąd podczas rejestracji");
                }
            } else {
                alert("Problem z połączeniem. Sprawdź swoje połączenie internetowe.");
            }
            console.error("Registration error:", error);
        } finally {
            setSubmitting(false);
        }
    };
    return (
        <div className={styles.main_container}>
            <ScrollToTop />
            <Navbar />
            <div className={styles.content}>
                <div style={{ background: `url(https://images.pexels.com/photos/39854536/pexels-photo-39854536.jpeg)`, backgroundSize: "contain", backgroundAttachment: "fixed" }} className={styles.item_1}>.</div>

                <div className={styles.item_2}>
                    <h1>Zgłoś się na wolontariusza</h1>
                    <hr></hr>
                    <Formik
                        initialValues={{ firstName: "", lastName: "", age: "", email: "", workingHours: "", reason: "", character: "", courses: "", experience: "" }}
                        validationSchema={VolunteerFormSchema}
                        onSubmit={handleSubmit}
                    >
                        {({ isSubmitting }) => (
                            <Form className={styles.form}>
                                <h2>Dane osobowe</h2>
                                <div className={styles.input_wrapper}>
                                    <Field
                                        type="text"
                                        name="firstName"
                                        placeholder=""
                                        className={styles.input}
                                    />
                                    <span className={styles.placeholder}>Imię</span>
                                </div>
                                {/* <ErrorMessage name="firstName" component="div" className={styles.error_msg} /> */}
                                <div className={styles.input_wrapper}>
                                    <Field
                                        type="text"
                                        name="lastName"
                                        placeholder=""
                                        className={styles.input}
                                    />
                                    <span className={styles.placeholder}>Nazwisko</span>
                                </div>
                                <ErrorMessage name="lastName" component="div" className={styles.error_msg} />
                                <div className={styles.input_wrapper}>
                                    <Field
                                        type="text"
                                        name="age"
                                        placeholder=""
                                        className={styles.input}
                                    />
                                    <span className={styles.placeholder}>Wiek</span>
                                </div>
                                <ErrorMessage name="age" component="div" className={styles.error_msg} />
                                <div className={styles.input_wrapper}>
                                    <Field
                                        type="email"
                                        name="email"
                                        placeholder=""
                                        className={styles.input}
                                    />
                                    <span className={styles.placeholder}>Email</span>
                                </div>
                                <ErrorMessage name="email" component="div" className={styles.error_msg} />
                                <h2>Formalności</h2>
                                <div className={styles.textarea_wrapper}>
                                    <Field
                                        as="textarea"
                                        type="text"
                                        name="workingHours"
                                        placeholder=""
                                        className={styles.textarea}
                                    />
                                    <span className={styles.placeholder}>Określ w jakie dni oraz w jakim wymiarze czasu możesz wypełniać obowiązki wynikające z zastania wolontariuszem (dzień tygodnia i zakres godziny)</span>
                                </div>
                                <ErrorMessage name="workingHours" component="div" className={styles.error_msg} />
                                <div className={styles.textarea_wrapper}>
                                    <Field
                                        as="textarea"
                                        type="text"
                                        name="experience"
                                        placeholder=""
                                        className={styles.textarea}
                                    />
                                    <span className={styles.placeholder}>Czy posiadasz doświadczenie jako wolontariusz? (jeśli tak opisz jakie i gdzie)</span>
                                </div>
                                <ErrorMessage name="experience" component="div" className={styles.error_msg} />
                                <div className={styles.textarea_wrapper}>
                                    <Field
                                        as="textarea"
                                        type="text"
                                        name="courses"
                                        placeholder=""
                                        className={styles.textarea}
                                    />
                                    <span className={styles.placeholder}>Czy ukończyłeś jakieś kursy związane z pracą ze zwierzętami i/lub tematyką adekwatną do pracy wolontariusza? Jeśli tak, to jakie?</span>
                                </div>
                                <ErrorMessage name="courses" component="div" className={styles.error_msg} />
                                <h2>Powiedz nam coś więcej o sobie</h2>
                                <div className={styles.textarea_wrapper}>
                                    <Field
                                        as="textarea"
                                        type="text"
                                        name="character"
                                        placeholder=""
                                        className={styles.textarea}
                                    />
                                    <span className={styles.placeholder}>Napisz kilka zdań o sobie. Jakie posiadasz umiejętności, niekoniecznie związane ze zwierzętami, cechy charakteru, które mogę być przydatne wolontariuszowi pracującemu ze zwierzętami?</span>
                                </div>
                                <ErrorMessage name="character" component="div" className={styles.error_msg} />
                                <div className={styles.textarea_wrapper}>
                                    <Field
                                        as="textarea"
                                        type="text"
                                        name="reason"
                                        placeholder=""
                                        className={styles.textarea}
                                    />
                                    <span className={styles.placeholder}>Co skłoniło Ci do podjęcia decyzji o zostaniu wolontariuszem?</span>
                                </div>
                                <ErrorMessage name="reason" component="div" className={styles.error_msg} />
                                <button type="submit" disabled={isSubmitting} className={styles.primary_btn}>
                                    {isSubmitting ? "Rejestracja..." : "Zarejestruj się"}
                                </button>
                            </Form>
                        )}
                    </Formik>
                </div>
            </div>
            <Footer />
        </div>
    );
};

export default VolunteerForm;