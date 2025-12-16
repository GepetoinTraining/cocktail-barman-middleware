import { BrowserRouter, Routes, Route } from "react-router-dom";
import Totem from "./pages/Totem";
import Stock from "./pages/Stock";
import Bartender from "./pages/Bartender";
import Menu from "./pages/Menu";
import MyTab from "./pages/MyTab";
import QRCodePage from "./pages/QRCode";
import Customers from "./pages/Customers";
import ComingSoon from "./pages/ComingSoon";

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Totem />} />
        <Route path="/stock" element={<Stock />} />
        <Route path="/bartender" element={<Bartender />} />
        <Route path="/menu" element={<Menu />} />
        <Route path="/mytab" element={<MyTab />} />
        <Route path="/qrcode" element={<QRCodePage />} />
        <Route path="/customers" element={<Customers />} />
        <Route path="/coming-soon" element={<ComingSoon />} />
      </Routes>
    </BrowserRouter>
  );
}
