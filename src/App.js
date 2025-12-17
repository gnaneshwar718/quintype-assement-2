import Navbar from "./components/Navbar";
import FirstComponent from "./components/FirstComponent";
import "./App.css";
import Home from "./pages/Home";
import { Routes, Route } from "react-router-dom";
function App() {
   return (
    <>

      <div className="header">
        <FirstComponent />
        <Navbar />
      </div>

      <Routes>
        <Route path="/" element={<Home />} />
      </Routes>
    </>
  );
}

export default App;
