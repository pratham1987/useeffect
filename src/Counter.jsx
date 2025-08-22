import { useEffect, useState } from "react";
import "./counter.css";
function Counter() {
    const [count, setCount] = useState(0);

    useEffect(() =>{
        console.log("counter is mounted");  

        return function (){
            console.log("counter is unmounted");
        }
    }, [])

    useEffect(() =>{
        console.log("counter is inreased",count);  
    }, [count])

    const handlerCount = () => {
        setCount(count+1);
    }

    return (
        <div className="div-container">
            <h1>Count : {count}</h1>
            <button onClick = {handlerCount}>Add</button>
        </div>
    )
}

export default Counter