import { useState } from "react";

export default function App({value}){ // value mein languages hai
    // language se ek ek kar ke TS,JS,JAVA AAYEGI
    
    const [count,setCount] = useState(0);
    return(
        <>
        <h1>{value}: {count}</h1>
        <button onClick={()=>setCount(count+1)}>Vote</button>
        </>
    )
} 