import React from "react";
import { Routes, Route } from "react-router-dom"; 
import Home from "./pages/Home";
import Explore from "./pages/Explore";
import EventDetails from "./pages/EventDetails";
import OrganizerDashboard from "./pages/OrganizerDashboard";
import Reviews from "./pages/Reviews";
import Login from "./pages/Login";          
import Register from "./pages/Register"; 
import ProtectedRoute from "./components/ProtectedRoute";      
import OrganizerRoute from "./components/OrganizerRoute";
import Navbar from "./components/Navbar";  
import Profile from "./pages/Profile";
import Footer from "./components/Footer"; 

function App() {
  return (
    <>
      <Navbar />  {/* Replace all that hardcoded nav with this single line */}

      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/explore" element={<Explore />} />
          <Route path="/event/:id" element={<EventDetails />} />
          
          {/* Protected route - only organizers can access */}
          <Route 
            path="/organizer" 
            element={
              <OrganizerRoute>
                <OrganizerDashboard />
              </OrganizerRoute>
            } 
          />
          
          {/* Protected route - only logged-in users */}
          {/*<Route 
            path="/reviews" 
            element={
              <ProtectedRoute>
                <Reviews />
              </ProtectedRoute>
            } 
          />*/}
           <Route 
    path="/profile" 
    element={
      <ProtectedRoute>
        <Profile />
      </ProtectedRoute>
    } 
  />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
        </Routes>
          <Footer />  
      </main>
    </>
  );
}

export default App;