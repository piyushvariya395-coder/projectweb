import logo from './logo.svg';
 import './App.css';
import NavScrollExample from './NavScrollExample';
import BasicExample from './BasicExample';
import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import Ragister from './Ragister';


function App() {
  return (
    <div className="App">
      
      <BrowserRouter>
        <NavScrollExample/> 
      <Routes>
        <Route path="/BasicExample" element={<BasicExample />} />
        <Route path="/Ragister" element={<Ragister/>} />
      </Routes>
      </BrowserRouter>
    </div>
  );
}

export default App;
