import Header from "./header.jsx";
import React, { useState, useEffect } from "react";
import "./contact.css";

function Contact() {
    const [seconds, setSeconds] = useState(60);

    useEffect(() => {
        if (seconds <= 0) return;

        const interval = setInterval(() => {
            setSeconds(prev => prev - 1);
        }, 1000);

        return () => clearInterval(interval);
    }, [seconds]);

    return (
        <>
            <Header />
            <main>
                <div className="contactfill">
                    <h2>Встигніть забронювати свою подорож мрії!</h2>

                    <p>
                        Не відкладайте на потім — кількість місць обмежена! Ми пропонуємо тури для будь-якого настрою:
                        від спокійного відпочинку на пляжі до захопливих пригод у горах, культурних екскурсій та гастрономічних турів.
                    </p>

                    <p>Зареєструвавшись зараз, ви отримуєте:</p>
                    <ul>
                        <li>Професійну консультацію наших турагентів.</li>
                        <li>Гарантоване бронювання на обраний тур.</li>
                        <li>Індивідуальний підбір програми під ваші побажання.</li>
                        <li>Зручні способи оплати та підтримку на кожному етапі подорожі.</li>
                    </ul>

                    <p>Не втрачайте шанс подарувати собі та своїм близьким незабутні враження!</p>

                    <p>📧 Пошта: info@yourtravel.com</p>
                    <p>📞 Телефон: +380 99 123 45 67</p>

                    <div className="timer">
                        залишилось {seconds} секунд
                    </div>
                </div>

            </main>
        </>
    );
}
export default Contact;