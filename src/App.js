import Navbar from "./components/Navbar/Navbar";
import FirstComponent from "./components/FirstComponent/FirstComponent";
import "./App.css";
import Home from "./pages/Home";
import Footer from "./components/Footer/Footer";

function App() {
   return (
    <>
      <div className="header">
        <FirstComponent/>
        <Navbar/>
      </div>
      <Home/>
      <Footer/>
    </>
  );
}

export default App;
