import { useEffect, useState } from "react";

function getCurrentTime() {
    return new Date().toLocaleTimeString([], {
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit",
        hour12: false,
    });
}

function Clock() {
    const [time, setTime] = useState(getCurrentTime);

    useEffect(() => {
        const timer = window.setInterval(() => setTime(getCurrentTime()), 1000);
        return () => window.clearInterval(timer);
    }, []);

    const [hours, minutes, seconds] = time.split(":");

    return (
        <div className="digital-display" role="timer" aria-live="polite">
            <span>{hours}</span>
            <span className="time-separator" aria-hidden="true">:</span>
            <span>{minutes}</span>
            <span className="time-separator" aria-hidden="true">:</span>
            <span>{seconds}</span>
        </div>
    );
}

export default Clock;
