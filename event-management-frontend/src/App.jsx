import './App.css'

import { BrowserRouter, Routes, Route } from "react-router-dom";
import EventList from "./pages/EventList";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<EventList />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
