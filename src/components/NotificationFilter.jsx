import { FormControl, Select, MenuItem } from "@mui/material";

export const NotificationFilter = ({ value, onChange }) => {
  return (
    <FormControl fullWidth>
      <Select
        value={value || "All"}
        onChange={(e) => onChange(e.target.value)}
      >
        <MenuItem value="All">All</MenuItem>
        <MenuItem value="Placement">Placement</MenuItem>
        <MenuItem value="Result">Result</MenuItem>
        <MenuItem value="Event">Event</MenuItem>
      </Select>
    </FormControl>
  );
};