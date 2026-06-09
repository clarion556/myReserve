// import { useState } from 'react';
import { BrowserRouter, Routes, Route } from "react-router-dom";
import NavBar from "./NavBar";       
import Home from "./Home";           
import SeatList from "./SeatList";
import SeatDetail from "./SeatDetail";
import LoginForm from "./LoginForm";
import Error from "./Error";         
import UserProvider from "./UserContext";

export default function App() {
  return (
    <UserProvider>
      <BrowserRouter>
        <NavBar />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/seats" element={<SeatList />} />
          <Route path="/seats/:id" element={<SeatDetail />} />
          <Route path="/login" element={<LoginForm />} />
          <Route path="*" element={<Error />} />
        </Routes>
      </BrowserRouter>
    </UserProvider>
  );
}