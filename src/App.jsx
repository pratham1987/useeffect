import Counter from "./counter";
import "./App.css"
import { useState } from "react";

function App(){
  const [exist, setExist] = useState(true);
  
  const handleToggle = () =>{
    setExist(!exist)
  }

  return(
    <div>
      <button onClick={handleToggle}>toggle</button>
     {
       exist ? (<div>
        <Counter />
       </div>) : (
        <div>
          <h1>counter not found </h1> </div>
       )
     }
    </div>
  )
}

export default App;