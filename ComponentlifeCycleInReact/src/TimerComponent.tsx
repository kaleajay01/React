import { useEffect, useState } from "react";
function Timer() {
    const [seconds, setSeconds] = useState(0);
    useEffect(() => {
        const timerId = setInterval(() => {
            setSeconds(prev => prev + 1);
        }, 1000);
        return () => {
            clearInterval(timerId);
            console.log("Timer stopped");
        };
    }, []);
    return (
        <h2>Elapsed: {seconds} seconds</h2>
    );
}
export default Timer;