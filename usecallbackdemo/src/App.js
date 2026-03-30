import logo from './logo.svg';
import './App.css';
import ChildComp from './ChildComp';
import { useCallback, useState } from 'react';

function App() {
  const [count, setcount] = useState(0)
 
  console.log("App rendering")
  const updateCount = useCallback(()=>{
     console.log("parent calling")
  },[])

  return (
    <div className="App">
      
      <ChildComp updateCount={updateCount}/>
        <h1>{count}</h1>
       <button onClick={() => setcount(count + 1)}>update count</button>
    </div>
  );
}

export default App;
