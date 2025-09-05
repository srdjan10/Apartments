//import "./App.css";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import MainLayout from "./components/MainLayout";
import "./input.css";
import Home from "./page/Home";
import Contact from "./page/Contact";
import Gallery from "./page/Gallery";
import Reservation from "./page/Reservation";
import { motion as m } from "framer-motion";

function App() {
  return (
    <div>
      <BrowserRouter>
        <Routes>
          <Route
            path="/"
            element={
              <MainLayout>
                <Home />
              </MainLayout>
            }
          ></Route>
          <Route
            path="/Contact"
            element={
              <MainLayout>
                <Contact />
              </MainLayout>
            }
          ></Route>
          <Route
            path="/Gallery"
            element={
              <MainLayout>
                <Gallery />
              </MainLayout>
            }
          ></Route>
          <Route
            path="/Reservation"
            element={
              <MainLayout>
                <Reservation />
              </MainLayout>
            }
          ></Route>
        </Routes>
      </BrowserRouter>
    </div>
  );
}

export default App;
