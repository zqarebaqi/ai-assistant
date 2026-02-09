import { createTheme } from "@mui/material/styles";

export const theme = createTheme({
  direction: "rtl",
  typography: {
    fontFamily: "var(--font-dana), system-ui, sans-serif",
  },
  shape: { borderRadius: 12 },
  palette: {
    mode: "light",
    primary: { main: "#30233fff" },
  },
});
