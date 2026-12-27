import { List, ListItem, ListItemIcon, ListItemText, Typography } from "@mui/material";
import { buildTravelTips } from "../../utils/travelTips.js";
import BiIcon from "../common/BiIcon.jsx";
import SectionCard from "../common/SectionCard.jsx";

export default function TravelTips({ weather }) {
  const tips = buildTravelTips(weather);

  return (
    <SectionCard header={<Typography variant="h3">Travel tips</Typography>}>
      <Typography variant="body2" color="text.secondary" sx={{ px: 3, pt: 3 }}>
        Packing advice based on the current conditions and the week ahead.
      </Typography>
      <List sx={{ px: 3, pt: 2, pb: 2 }}>
        {tips.map((tip) => (
          <ListItem key={tip.icon} sx={{ mb: 1, borderRadius: "8px", bgcolor: "surfaceAlt" }}>
            <ListItemIcon sx={{ minWidth: 36, fontSize: "1.25rem", color: "primary.main" }}>
              <BiIcon name={tip.icon} />
            </ListItemIcon>
            <ListItemText primary={tip.text} slotProps={{ primary: { color: "text.secondary", fontSize: "0.93rem" } }} />
          </ListItem>
        ))}
      </List>
    </SectionCard>
  );
}
