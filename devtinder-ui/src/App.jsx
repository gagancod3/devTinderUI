import React from "react";
//* React Router
import { Routes, Route, BrowserRouter } from "react-router";

//* components
import Login from "./components/Login";
import Connections from "./components/Connections";
import Profile from "./components/Profile";
import Home from "./components/Footer";
import Body from "./components/Body";


function App() {
  return (
    <>
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Body/>}>
          <Route path="/login" element={<Login/>}/>
          <Route path="/connections" element={<Connections/>}/>
          <Route path="/profile" element={<Profile/>}/>
        </Route>
      </Routes>
      </BrowserRouter>
      </>
  );
}

export default App;
