import { useEffect, useState } from "react";
function StudentDashboard() {
    const [count, setCount] = useState(0);
    useEffect(() => {
        console.log("Dashboard mounted");
        return () => {
            console.log("Dashboard unmounted");
        };
    }, []);
    useEffect(() => {
        console.log("Count updated:", count);
    }, [count]);
    return (
        <div>
            <h2>Student Dashboard</h2>
            <p>Activity Count: {count}</p>
            <button onClick={() => setCount(prev => prev + 1)}>
                Update Activity
            </button>
        </div>
    );
}
export default StudentDashboard;