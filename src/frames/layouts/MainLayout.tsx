import { Outlet } from "react-router";
import Box from "@mui/material/Box";
import AppBarComponent from "../components/AppBarComponent";
import DrawerComponent from "../components/DrawerComponent";
export const MainLayout = () => {
  return (
    <>
      <Box sx={{ flexGrow: 1 }}>
        <AppBarComponent />
        <DrawerComponent />
      </Box>
    </>
  );
};
