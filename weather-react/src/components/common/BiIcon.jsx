import { Box } from "@mui/material";

// Decorative Bootstrap Icon; pass `label` when the icon carries meaning on its own.
export default function BiIcon({ name, label, sx }) {
  return (
    <Box
      component="i"
      className={`bi ${name}`}
      role={label ? "img" : undefined}
      aria-label={label}
      aria-hidden={label ? undefined : true}
      title={label}
      sx={sx}
    />
  );
}
