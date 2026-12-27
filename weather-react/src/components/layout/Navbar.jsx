import { useState } from "react";
import { AppBar, Box, Button, Collapse, Container, IconButton, Stack } from "@mui/material";
import { NAV_LINKS } from "../../constants/navigation.js";
import BiIcon from "../common/BiIcon.jsx";
import Logo from "./Logo.jsx";

function NavLink({ link }) {
  if (!link.href) {
    return (
      <Button disabled sx={{ px: 2, justifyContent: "flex-start", fontWeight: 500 }}>
        {link.label} (soon)
      </Button>
    );
  }
  return (
    <Button
      href={link.href}
      variant={link.active ? "contained" : "text"}
      aria-current={link.active ? "page" : undefined}
      sx={{
        px: 2,
        justifyContent: "flex-start",
        fontWeight: 500,
        fontSize: "0.95rem",
        ...(!link.active && {
          color: "text.secondary",
          "&:hover": { color: "primary.main", bgcolor: "primary.light" },
        }),
      }}
    >
      {link.label}
    </Button>
  );
}

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const links = NAV_LINKS.map((link) => <NavLink key={link.label} link={link} />);

  return (
    <AppBar
      position="sticky"
      color="inherit"
      elevation={0}
      sx={{ bgcolor: "rgba(255,255,255,0.92)", backdropFilter: "blur(10px)", borderBottom: 1, borderColor: "divider" }}
    >
      <Container maxWidth="lg">
        <Box sx={{ height: 68, display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <Logo />
          <Stack component="nav" aria-label="Main" direction="row" spacing={0.5} sx={{ display: { xs: "none", md: "flex" } }}>
            {links}
          </Stack>
          <IconButton
            onClick={() => setMenuOpen((open) => !open)}
            aria-label="Toggle menu"
            aria-expanded={menuOpen}
            sx={{ display: { md: "none" }, color: "text.primary" }}
          >
            <BiIcon name={menuOpen ? "bi-x-lg" : "bi-list"} sx={{ display: "flex" }} />
          </IconButton>
        </Box>
        <Collapse in={menuOpen} sx={{ display: { md: "none" } }}>
          <Stack component="nav" aria-label="Mobile" sx={{ pb: 2 }}>
            {links}
          </Stack>
        </Collapse>
      </Container>
    </AppBar>
  );
}
