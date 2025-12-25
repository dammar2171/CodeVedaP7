import "./App.css";
import "bootstrap/dist/css/bootstrap.min.css";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Home from "./pages/Home";

import Information from "./pages/Information";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import StoreContextProvider from "./store/Store";
import UpdateModal from "./components/UpdateModal";
function App() {
  return (
    <StoreContextProvider>
      <Router>
        <Navbar />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/information" element={<Information />} />
        </Routes>
        <Footer />
      </Router>
    </StoreContextProvider>
  );
}

export default App;
