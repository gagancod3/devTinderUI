import React from "react";
import Navbar from "./components/Navbar";
import { Routes, Route } from "react-router";

//* components
import Login from "./components/Login";
import Connections from "./components/Connections";
import Profile from "./components/Profile";
import Home from "./components/Home";


function App() {
  return (
    <>
      <Navbar/>
      <Routes>
      <Route path="/" element={<Home/>}/>
      <Route path="/login" element={<Login/>}/>
      <Route path="/connections" element={<Connections/>}/>
      <Route path="/profile" element={<Profile/>}/>
      </Routes>
      {/* <h1 className="text-3xl font-bold">Hello world!</h1> */}
    </>
  );
}

export default App;
