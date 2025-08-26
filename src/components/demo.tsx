import React, { useState } from "react";

interface Props {
    name: string;
    age: number;
}

function DemoComponent({name, age}: Props) {
    const [count, setCount] = useState(0);
    setCount(1)
    return (
        <>
            <h2>Demo Component</h2>
            <p>Name: {name}</p>
            <p>Age: {age}</p>
            <p>Count: {count}</p>
        </>
    )
}

export default DemoComponent;