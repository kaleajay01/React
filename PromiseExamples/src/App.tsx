import { useState } from "react";

function App() {
    const [result, setResult] = useState<string>("");
    // 1. Promise.all()
    const handlePromiseAll = () => {
        const p1 = Promise.resolve("Student Data");
        const p2 = Promise.resolve("Marks Data");
        const p3 = Promise.resolve("Attendance Data");
        Promise.all([p1, p2, p3])
            .then((data) => {
                setResult(data.join(", "));
            })
            .catch((error) => {
                setResult(error);
            });
    };
    // 2. Promise.race()
    const handlePromiseRace = () => {
        const p1 = new Promise<string>((resolve) => {
            setTimeout(() => resolve("Student Data"), 3000);
        });
        const p2 = new Promise<string>((resolve) => {
            setTimeout(() => resolve("Marks Data"), 1000);
        });
        Promise.race([p1, p2])
            .then((data) => {
                setResult(data);
            });
    };
    // 3. Promise.allSettled()
    const handlePromiseAllSettled = () => {
        const p1 = Promise.resolve("Student Data");
        const p2 = Promise.reject("Marks Error");
        const p3 = Promise.resolve("Attendance Data");
        Promise.allSettled([p1, p2, p3])
            .then((data) => {
                const output = data.map((item) => {
                    if (item.status === "fulfilled") {
                        return item.value;
                    }
                    return item.reason;
                });
                setResult(output.join(", "));
            });
    };
    // 4. Promise.any()
    const handlePromiseAny = () => {
        const p1 = Promise.reject("Student Error");
        const p2 = Promise.resolve("Marks Data");
        const p3 = Promise.resolve("Attendance Data");
        Promise.any([p1, p2, p3])
            .then((data) => {
                setResult(data);
            })
            .catch((error) => {
                setResult(error.message);
            });
    };
    return (
        <div>
            <h1>Promise Methods</h1>
            <button onClick={handlePromiseAll}>
                Promise.all()
            </button>
            <button onClick={handlePromiseRace}>
                Promise.race()
            </button>
            <button onClick={handlePromiseAllSettled}>
                Promise.allSettled()
            </button>
            <button onClick={handlePromiseAny}>
                Promise.any()
            </button>
            <h2>Result:</h2>
            <p>{result}</p>
        </div>
    );
}
export default App;