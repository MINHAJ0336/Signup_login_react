import { BrowserRouter, Routes, Route } from "react-router-dom";
import Login from "./pages/Login";
import ItemDetail from "./pages/ItemDetail.jsx";
import Signup from "./pages/Signup.jsx";
import Item from "./pages/Item.jsx";

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/Signup" element={<Signup />} />
        <Route path="/Item" element={<Item />} />
        <Route path="/Item/:id" element={<ItemDetail />} />
      </Routes>
    </BrowserRouter>
  );
}