import logo from './logo.svg';
import './App.css';
import Home from './components/Home';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import Todos from './components/Todos';

function App() {
  return (
   <BrowserRouter>
    <Routes>
      <Route path='/' element={<Home/>}/>
      <Route path='/todos' element={<Todos/>}/>
    </Routes>
   </BrowserRouter>
  );
}

export default App;
