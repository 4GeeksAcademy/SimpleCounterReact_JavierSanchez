import React from "react";
import { useState, useEffect, useRef } from "react";
import "../../styles/counter.css"

// Counter component
const Counter = () => {

    // Declarar contador e intervalo
    const [seconds, setSeconds] = useState(0);
    const interval = useRef(null);

    // Inicializa solo una vez el contador
    useEffect(() => {
        // Actualiza el contador en cada intervalo de 1 segundo, si ya hay un intervalo creado, evitamos crear mas
        if (interval.current) return;

        interval.current = setInterval(() => {
            setSeconds(s => s + 1);
        }, 1000);
    }, []) // "[]" Para que se ejecute solo una vez al inicio del renderizado

    // Retorna html
    return (
        <section className="counter-page">
            <div className="counter-card">
                <h2 className="counter-title">Simple Seconds Counter</h2>
                <div className="counter-display" aria-live="polite">
                    {seconds}
                </div>
                <p className="counter-sub">Updates every second</p>
            </div>
        </section>
    );
}

export default Counter;