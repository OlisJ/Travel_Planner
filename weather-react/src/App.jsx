import { Box } from "@mui/material";
import Footer from "./components/layout/Footer.jsx";
import Navbar from "./components/layout/Navbar.jsx";
import WeatherPage from "./components/weather/WeatherPage.jsx";

export default function App() {
  return (
    <Box sx={{ minHeight: "100vh", display: "flex", flexDirection: "column" }}>
      <Navbar />
      <Box component="main" sx={{ flex: 1 }}>
        <WeatherPage />
      </Box>
      <Footer />
    </Box>
  );
}
