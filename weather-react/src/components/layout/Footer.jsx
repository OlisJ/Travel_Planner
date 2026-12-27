import { Box, Container, Grid, Link, Stack, Typography } from "@mui/material";
import { FOOTER_SECTIONS } from "../../constants/navigation.js";
import Logo from "./Logo.jsx";

function FooterLink({ link }) {
  if (!link.href) return <Typography sx={{ opacity: 0.6 }}>{link.label} (soon)</Typography>;
  return (
    <Link href={link.href} color="inherit" underline="none" sx={{ "&:hover": { color: "#fff" } }}>
      {link.label}
    </Link>
  );
}

export default function Footer() {
  return (
    <Box component="footer" sx={{ mt: 8, pt: 6, pb: 3, bgcolor: "text.primary", color: "rgba(255,255,255,0.7)" }}>
      <Container maxWidth="lg">
        <Grid container spacing={4} sx={{ mb: 4 }}>
          <Grid size={{ xs: 12, sm: 6 }}>
            <Logo light />
            <Typography sx={{ mt: 2 }}>
              Plan smarter trips: destinations, weather, itineraries and budgets in one place.
            </Typography>
          </Grid>
          {FOOTER_SECTIONS.map((section) => (
            <Grid key={section.title} size={{ xs: 6, sm: 3 }}>
              <Typography variant="h4" component="h2" sx={{ mb: 1.5, color: "#fff" }}>{section.title}</Typography>
              <Stack spacing={1} sx={{ alignItems: "flex-start" }}>
                {section.links.map((link) => <FooterLink key={link.label} link={link} />)}
              </Stack>
            </Grid>
          ))}
        </Grid>
        <Typography
          variant="body2"
          sx={{ pt: 3, borderTop: "1px solid rgba(255,255,255,0.1)", textAlign: "center" }}
        >
          © {new Date().getFullYear()} Wanderly · Group Travel Planner Project
        </Typography>
      </Container>
    </Box>
  );
}
