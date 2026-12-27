import { useId, useState } from "react";
import { Box, Card, Collapse, IconButton } from "@mui/material";
import BiIcon from "./BiIcon.jsx";

// Card with a header and a body that can be collapsed.
export default function SectionCard({ header, children, sx }) {
  const [open, setOpen] = useState(true);
  const bodyId = useId();

  return (
    <Card variant="outlined" sx={{ boxShadow: "0 1px 3px rgba(15, 23, 42, 0.08)", ...sx }}>
      <Box
        sx={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          gap: 2,
          px: 3,
          py: 2,
          borderBottom: 1,
          borderColor: "divider",
        }}
      >
        {header}
        <IconButton
          onClick={() => setOpen((value) => !value)}
          aria-expanded={open}
          aria-controls={bodyId}
          aria-label={open ? "Collapse section" : "Expand section"}
          sx={{ width: 38, height: 38, fontSize: "1rem" }}
        >
          <BiIcon
            name="bi-chevron-down"
            sx={{ display: "flex", transition: "transform 0.25s", transform: open ? "rotate(180deg)" : "none" }}
          />
        </IconButton>
      </Box>
      <Collapse in={open} id={bodyId}>
        {children}
      </Collapse>
    </Card>
  );
}
