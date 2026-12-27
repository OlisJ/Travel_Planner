import { Box, Link } from "@mui/material";
import { HOME_URL } from "../../constants/navigation.js";

export default function Logo({ light = false }) {
  return (
    <Link
      href={HOME_URL}
      underline="none"
      sx={{
        display: "inline-flex",
        alignItems: "center",
        gap: 1,
        fontFamily: "h1.fontFamily",
        fontWeight: 700,
        fontSize: "1.35rem",
        color: light ? "#fff" : "text.primary",
      }}
    >
      <Box
        component="span"
        aria-hidden
        sx={{
          width: 34,
          height: 34,
          borderRadius: "10px",
          display: "grid",
          placeItems: "center",
          color: "#fff",
          fontSize: "1.05rem",
          background: (theme) =>
            `linear-gradient(135deg, ${theme.palette.primary.main}, ${theme.palette.secondary.main})`,
        }}
      >
        ✈
      </Box>
      <span>
        Wander
        <Box component="span" sx={{ color: light ? "inherit" : "primary.main" }}>ly</Box>
      </span>
    </Link>
  );
}
