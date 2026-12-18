import './App.css';
import {Routes,Route} from 'react-router-dom';
import Header from  "./components/Header";
import Home from "./pages/Home";
import Hotels from "./pages/Hotels";
import About from "./pages/About";
import Contact from "./pages/Contact";
import Footer from "./components/Footer";
import Hoteldetail from "./pages/Hoteldetail";
import Login from "./pages/Login";

function App() {
  return (
     <>
      <Header />
      <Login />
      <Routes>
        <Route path='/' element={<Home/>} />
        <Route path='/Hotels' element={<Hotels/>} />
        <Route path='/About' element={<About/>} />
        <Route path='/Contact' element={<Contact/>} />
      </Routes>
      <Hoteldetail />
      <Footer />
    </>
  );
}

export default App;
