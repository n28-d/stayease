import './App.css';
import {Routes,Route} from 'react-router-dom';
import Header from  "./components/Header";
import Home from "./pages/Home";
import Hotels from "./pages/Hotels";
import About from "./pages/About";
import Contact from "./pages/Contact";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Footer from "./components/Footer";
import Hoteldetail from "./pages/Hoteldetail";

function App() {
  return (
     <>
      <Header />
      <Routes>
        <Route path='/' element={<Home/>} />
        <Route path='/Hotels' element={<Hotels/>} />
        <Route path='/About' element={<About/>} />
        <Route path='/Contact' element={<Contact/>} />
        <Route path='/Login' element={<Login />} />
        <Route path='/Register' element={<Register />} />
      </Routes>
      <Hoteldetail />
      <Footer />
    </>
  );
}

export default App;
