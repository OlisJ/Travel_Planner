import { useState } from "react";
import { Button, InputBase, Paper } from "@mui/material";
import BiIcon from "../common/BiIcon.jsx";

export default function CitySearchForm({ initialValue, loading, onSearch }) {
  const [value, setValue] = useState(initialValue);
  const [invalid, setInvalid] = useState(false);

  function handleSubmit(event) {
    event.preventDefault();
    setInvalid(!value.trim());
    onSearch(value);
  }

  function handleChange(event) {
    setValue(event.target.value);
    setInvalid(false);
  }

  return (
    <Paper
      component="form"
      onSubmit={handleSubmit}
      autoComplete="off"
      elevation={6}
      sx={{
        display: "flex",
        flexDirection: { xs: "column", sm: "row" },
        gap: 1,
        p: 1,
        maxWidth: 600,
        borderRadius: { xs: "14px", sm: 999 },
        outline: invalid ? "2px solid" : "none",
        outlineColor: "error.main",
      }}
    >
      <InputBase
        value={value}
        onChange={handleChange}
        error={invalid}
        placeholder="Search a city, e.g. Lisbon"
        inputProps={{ "aria-label": "City name" }}
        sx={{ flex: 1, px: 2, py: 0.5 }}
      />
      <Button type="submit" variant="contained" color="secondary" disabled={loading} startIcon={<BiIcon name="bi-search" />} sx={{ px: 3 }}>
        Search
      </Button>
    </Paper>
  );
}
