import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { isAdmin, isVolunteer } from "../../utils/auth";
import styles from "./styles.module.css";
import axios from "axios";

const VolunteerCalendarPage = () => {
    const [entries, setEntries] = useState([]);
    const [loading, setLoading] = useState(true);
    const [currentDate, setCurrentDate] = useState(new Date());
    const [isDragging, setIsDragging] = useState(false);
    const [selectedDates, setSelectedDates] = useState([]);
    const [showPastDates, setShowPastDates] = useState(false);
    const user = JSON.parse(localStorage.getItem("user"));

    const isV = user?.role === "VOLUNTEER";
    const isA = user?.role === "ADMIN";
    const token = localStorage.getItem("token");
    const navigate = useNavigate();
    const handleLogout = () => {
        localStorage.removeItem("token");
        localStorage.removeItem("user");
        navigate("/");
    };

    const getHeaders = () => {
        return {
            headers: {
                "x-auth-token": token
            }
        };
    };

    const fetchCalendar = async () => {
        try {
            setLoading(true);
            const response = await axios.get(
                "http://localhost:8080/api/volunteer-calendar",
                getHeaders()
            );
            setEntries(response.data);
        } catch (error) {
            console.error("Błąd pobierania kalendarza:", error);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchCalendar();
    }, []);

    const formatDate = (date) => {
        const year = date.getFullYear();
        const month = String(date.getMonth() + 1).padStart(2, "0");
        const day = String(date.getDate()).padStart(2, "0");
        return `${year}-${month}-${day}`;
    };

    const year = currentDate.getFullYear();
    const month = currentDate.getMonth();

    const firstDay = new Date(year, month, 1).getDay();
    const startOffset = firstDay === 0 ? 6 : firstDay - 1;
    const daysInMonth = new Date(year, month + 1, 0).getDate();

    const days = [];
    for (let i = 0; i < startOffset; i++) {
        days.push(null);
    }
    for (let day = 1; day <= daysInMonth; day++) {
        days.push(day);
    }

    const getEntriesForDate = (dateString) => {
        return entries.filter((entry) => entry.date === dateString);
    };

    const selectDate = (dateString) => {
        setSelectedDates((previous) => {
            if (previous.includes(dateString)) {
                return previous;
            }
            return [...previous, dateString];
        });
    };

    const handleMouseDown = (dateString) => {
        setIsDragging(true);
        selectDate(dateString);
    };

    const handleMouseEnter = (dateString) => {
        if (!isDragging) return;
        selectDate(dateString);
    };

    const handleMouseUp = () => {
        setIsDragging(false);
    };

    const saveDates = async () => {
        if (selectedDates.length === 0) {
            alert("Najpierw wybierz przynajmniej jeden dzień.");
            return;
        }

        try {
            const response = await axios.post(
                "http://localhost:8080/api/volunteer-calendar",
                { dates: selectedDates },
                getHeaders()
            );

            alert(`Zapisano ${response.data.added} dni.`);
            setSelectedDates([]);
            await fetchCalendar();
        } catch (error) {
            console.error("Błąd zapisu:", error);
            alert(
                error.response?.data?.message ||
                "Nie udało się zapisać terminów."
            );
        }
    };

    const removeDate = async (dateString) => {
        try {
            await axios.delete(
                `http://localhost:8080/api/volunteer-calendar/${dateString}`,
                getHeaders()
            );
            await fetchCalendar();
        } catch (error) {
            console.error("Błąd usuwania terminu:", error);
        }
    };

    const previousMonth = () => {
        setCurrentDate(new Date(year, month - 1, 1));
    };

    const nextMonth = () => {
        setCurrentDate(new Date(year, month + 1, 1));
    };

    const monthNames = [
        "Styczeń", "Luty", "Marzec", "Kwiecień", "Maj", "Czerwiec",
        "Lipiec", "Sierpień", "Wrzesień", "Październik", "Listopad", "Grudzień"
    ];

    if (loading) {
        return (
            <div style={{ padding: "40px", textAlign: "center" }}>
                <h2>Ładowanie kalendarza...</h2>
            </div>
        );
    }

    if (!isVolunteer() && !isAdmin()) {
        return (
            <div style={{ padding: "40px" }}>
                <h1>Brak dostępu</h1>
                <p>Ta strona jest dostępna tylko dla wolontariuszy.</p>
                <button onClick={() => navigate("/")}>Powrót</button>
            </div>
        );
    }

    return (
        <div onMouseUp={handleMouseUp} className={styles.main_container}>
            <div className={styles.menu_sidebar}>
                {isA && (
                    <button className={styles.reverse_btn} onClick={() => navigate("/admin")}>
                        ← Wróć
                    </button>
                )}
                <p className={styles.profile}>
                    <img alt="ikona_profilu" src="https://img.icons8.com/?size=100&id=CxsfjQ9qnPcX&format=png&color=FFFFFF" />
                    {isA && (
                        <p>Administrator</p>
                    )}
                    {isV && (
                        <p>Wolontariusz</p>
                    )}
                </p>
                <div className={styles.dropdown}>
                    <div className={styles.dropdown_content}>
                        <p className={styles.admin_menu}>
                            {isA && (
                                <div style={{ display: "flex", flexDirection: "column" }}>
                                    <a href="/admin/zwierzeta">Zwierzęta</a>
                                    <a href="/admin/wolontariusze">Wolontariusze</a>
                                    <a href="/admin/aktualnosci">Aktualności</a>
                                    <a href="/kalendarz">Kalendarz</a>
                                </div>
                            )}
                            {isV && (
                                <div style={{ display: "flex", flexDirection: "column" }}>
                                    <a href="/admin/aktualnosci">Aktualności</a>
                                    <a href="/kalendarz">Kalendarz</a>
                                </div>
                            )}
                            <button className={styles.logout_btn} onClick={handleLogout}>
                                Wyloguj się
                            </button>
                        </p>
                    </div>
                </div>
            </div>
            <div className={styles.admin_right}>
                <div className={styles.admin_navbar}></div>
                <div className={styles.admin_animal_content}>
                    <div className={styles.admin_animal_block}>
                        <h1>Kalendarz wolontariuszy</h1>
                    </div>

                    <div className={styles.admin_animal_block}>
                        <h2>{monthNames[month]} {year}</h2>
                        <div className={styles.months}>
                            <button className={styles.calendar_buttons} onClick={previousMonth}>← Poprzedni miesiąc</button>
                            <button className={styles.calendar_buttons} onClick={nextMonth}>Następny miesiąc →</button>
                        </div>
                    </div>

                    <div className={styles.calendar_month}>
                        {["PON", "WT", "ŚR", "CZW", "PT", "SOB", "NDZ"].map((dayName) => (
                            <div className={styles.dayName} key={dayName} style={{ textAlign: "center" }}>
                                <h2 style={{ color: "black", marginTop: "2rem" }}>{dayName}</h2>
                            </div>
                        ))}

                        {days.map((day, index) => {
                            if (!day) {
                                return <div className={styles.empty_calendar_field} key={`empty-${index}`} />;
                            }
                            const dayNames = ["Poniedziałek", "Wtorek", "Środa", "Czwartek", "Piątek", "Sobota", "Niedziela"];
                            const date = new Date(year, month, day);
                            const dateString = formatDate(date);
                            const weekDay = date.getDay(date);
                            const dayEntries = getEntriesForDate(dateString);
                            const isSelected = selectedDates.includes(dateString);
                            const dateLocal = date.toLocaleDateString();
                            const today = new Date().toLocaleDateString();
                            return (
                                <div>
                                    <div className={styles.calendar_field}
                                        key={dateString}
                                        onMouseDown={() => handleMouseDown(dateString)}
                                        onMouseEnter={() => handleMouseEnter(dateString)}
                                        style={{
                                            border: isSelected ? "2px solid black" : "none",
                                            backgroundColor: dateLocal == today ? "#77735840" : "white"
                                        }}
                                    >
                                        <div className={styles.date}>
                                            <p>{dayNames[weekDay]},</p>
                                            <b>{day}</b>
                                            <br />
                                        </div>
                                        {dayEntries.map((entry) => (
                                            <div
                                                key={entry._id}
                                                style={{
                                                    backgroundColor: entry.user.color,
                                                    color: "white",
                                                    padding: "4px",
                                                    marginTop: "4px",
                                                    fontSize: "12px"
                                                }}
                                            >
                                                {entry.user.firstName} {entry.user.lastName}
                                            </div>
                                        ))}

                                        {dayEntries.length < 5 && (
                                            <small style={{ display: "block", marginTop: "5px", position: "relative", zIindex: "3", top: "5px" }}>
                                                {dayEntries.length}/5 wolontariuszy
                                            </small>
                                        )}

                                        {dayEntries.length >= 5 && (
                                            <small style={{ display: "block", marginTop: "5px", color: "red" }}>
                                                Maksymalna liczba wolontariuszy.
                                            </small>
                                        )}
                                    </div>
                                </div>
                            );
                        })}
                    </div>

                    <br />

                    <div>
                        <h3>Wybrane dni: {selectedDates.length}</h3>

                        {selectedDates.length > 0 && (
                            <div style={{ display: "flex", flexWrap: "wrap", gap: "10px", marginBottom: "15px" }}>
                                {selectedDates.map((date) => (
                                    <div
                                        key={date}
                                        style={{
                                            padding: "5px 10px",
                                            border: "1px solid #ddd",
                                            borderRadius: "4px",
                                            backgroundColor: "#f5f5f5"
                                        }}
                                    >
                                        <span>{date}</span>{" "}
                                        <button
                                            onClick={() =>
                                                setSelectedDates((previous) =>
                                                    previous.filter((item) => item !== date)
                                                )
                                            }
                                        >
                                            Usuń z wyboru
                                        </button>
                                    </div>
                                ))}
                            </div>
                        )}

                        <button className={styles.primary_btn} onClick={saveDates}>Zapisz wybrane dni</button>
                    </div>


                    {(() => {
                        const today = new Date();
                        const todayString = formatDate(today);

                        const myEntries = entries.filter((entry) => entry.isMine);
                        const futureEntries = myEntries.filter((entry) => entry.date > todayString);
                        const pastEntries = myEntries.filter((entry) => entry.date <= todayString);

                        return (
                            <>
                                <div>
                                    <h2 style={{ color: "black", marginTop: "1rem" }}>Najbliższe dyżury</h2>
                                    {futureEntries.length === 0 ? (
                                        <p>Brak zapisanych przyszłych terminów.</p>
                                    ) : (
                                        futureEntries.map((entry) => (
                                            <div key={entry._id} style={{ marginBottom: "10px" }}>
                                                <span>{entry.date}</span>{" "}
                                                <button style={{ paddingTop: "5px", paddingBottom: "5px", fontSize: "12px" }} className={styles.primary_btn} onClick={() => removeDate(entry.date)}>
                                                    Usuń
                                                </button>
                                            </div>
                                        ))
                                    )}
                                </div>

                                {pastEntries.length > 0 && (
                                    <div style={{ marginTop: "25px" }}>
                                        <button className={styles.primary_btn}
                                            onClick={() =>
                                                setShowPastDates((previous) => !previous)
                                            }
                                        >
                                            {showPastDates
                                                ? "▲ Ukryj wcześniejsze dyżury"
                                                : "▼ Pokaż wcześniejsze dyżury"}{" "}
                                            ({pastEntries.length})
                                        </button>

                                        {showPastDates && (
                                            <div style={{ marginTop: "10px", paddingLeft: "15px" }}>
                                                {pastEntries.map((entry) => (
                                                    <div
                                                        key={entry._id}
                                                        style={{ color: "#666", marginBottom: "5px" }}
                                                    >
                                                        <span>{entry.date}</span>
                                                    </div>
                                                ))}
                                            </div>
                                        )}
                                    </div>
                                )}
                            </>
                        );
                    })()}
                </div>
            </div>
        </div>
    );
};

export default VolunteerCalendarPage;