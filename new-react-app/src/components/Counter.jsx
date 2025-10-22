import { useState } from "react";

// Dynamic Component, State changes
const Counter = () => {
    const [count, setCount] = useState(0)
    
    return (
        <div>
            <p>Count: {count}</p>
            <button onClick={() => setCount(count + 1)}>
                Increment
            </button>
        </div>
    )
}

export default Counter;