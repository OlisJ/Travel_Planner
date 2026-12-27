import { createTheme } from "@mui/material/styles";

const headingFont = '"Poppins", system-ui, sans-serif';

// Same design tokens as css/style.css in the main project.
const theme = createTheme({
  palette: {
    primary: { main: "#0f766e", dark: "#115e59", light: "#ccfbf1" },
    secondary: { main: "#f97360", dark: "#e85a45", light: "#ffe4de", contrastText: "#fff" },
    info: { main: "#0284c7" },
    error: { main: "#dc2626" },
    background: { default: "#f8fafc", paper: "#ffffff" },
    text: { primary: "#0f172a", secondary: "#64748b" },
    divider: "#e2e8f0",
    surfaceAlt: "#f1f5f9",
  },
  shape: { borderRadius: 14 },
  typography: {
    fontFamily: '"Inter", system-ui, sans-serif',
    h1: { fontFamily: headingFont, fontWeight: 700, fontSize: "clamp(2rem, 5vw, 3.25rem)", lineHeight: 1.2 },
    h2: { fontFamily: headingFont, fontWeight: 600, fontSize: "clamp(1.5rem, 3.5vw, 2.1rem)", lineHeight: 1.2 },
    h3: { fontFamily: headingFont, fontWeight: 600, fontSize: "1.25rem", lineHeight: 1.2 },
    h4: { fontFamily: headingFont, fontWeight: 600, fontSize: "1.05rem", lineHeight: 1.2 },
    button: { textTransform: "none", fontWeight: 600 },
    overline: { fontWeight: 600, fontSize: "0.8rem", letterSpacing: "0.12em" },
  },
  components: {
    MuiButton: {
      defaultProps: { disableElevation: true },
      styleOverrides: { root: { borderRadius: 999 } },
    },
    MuiContainer: {
      styleOverrides: { maxWidthLg: { "@media (min-width:1200px)": { maxWidth: 1180 } } },
    },
  },
});

export default theme;
