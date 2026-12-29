import { useState } from "react";

function Counter() {

    const [count, setCount] = useState(0);

    console.log("Counter component rendered");

    return (
        <div>
            <h2>Count: {count}</h2>

            <button onClick={() => setCount(count + 1)}>
                Increment
            </button>
        </div>
    );
}

export default Counter;