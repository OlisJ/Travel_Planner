import { Paper, Typography } from "@mui/material";
import BiIcon from "./BiIcon.jsx";

export default function StatTile({ icon, label, value, note, small = false }) {
  return (
    <Paper variant="outlined" sx={{ px: small ? 2 : 3, py: small ? 1.5 : 2, height: "100%" }}>
      <Typography
        color="text.secondary"
        sx={{ fontSize: "0.8rem", fontWeight: 500, textTransform: "uppercase", letterSpacing: "0.06em" }}
      >
        <BiIcon name={icon} sx={{ mr: 0.6, color: "primary.main" }} />
        {label}
      </Typography>
      <Typography
        sx={{ mt: 0.5, fontFamily: "h1.fontFamily", fontWeight: 600, fontSize: small ? "1.1rem" : "1.3rem", wordBreak: "break-word" }}
      >
        {value}
      </Typography>
      {note && <Typography variant="body2" color="text.secondary">{note}</Typography>}
    </Paper>
  );
}
