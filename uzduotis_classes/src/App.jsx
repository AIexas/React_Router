import { Routes, Route } from "react-router-dom"; 
import Crude from "./Crude.jsx"; 
import Props from "./Props.jsx"; 
import States from "./States.jsx"; 
import Home from "./Home.jsx"; 

function App() { 
 return ( 
 <div> 
 <Routes> 
<Route path="/" element={<Home />} /> 
 <Route path="/crude" element={<Crude />} /> 
 <Route path="/props" element={<Props />} /> 
 <Route path="/States" element={<States />} /> 
 </Routes> 
 </div> 
 ); 
} 
 
export default App;