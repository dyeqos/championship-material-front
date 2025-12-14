import { Outlet } from "react-router";
import Box from "@mui/material/Box";
import AppBarComponent from "../components/AppBarComponent";
import DrawerComponent from "../components/DrawerComponent";
import { ButtonToggleProvider } from "../context/ButtonToggleContext";
export const MainLayout = () => {
  return (
    <>
    <ButtonToggleProvider>
      <Box sx={{ flexGrow: 1 }}>
        <AppBarComponent />
        <DrawerComponent />
      </Box>
    </ButtonToggleProvider>
    </>
  );
};
