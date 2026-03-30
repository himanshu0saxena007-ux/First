
import './App.css';
import { useMemo, useState } from 'react';

function App() {
  const [count, setcount] = useState(0)
  const calculation = useMemo(()=>{
    expensiveCalculation(count);
  },[])



  return (
    <div className="App">
      <h1>Count : {count}</h1>
      <button onClick={()=>setcount(count+1)}>update count</button>
      <h3>calculation : {calculation}</h3>
    </div>
  );


   function expensiveCalculation(count){
   console.log("calculating ............")
    for(let i = 1; i<1000000000; i++){
      count *= i
    }
    return count;
  }
}

export default App;
