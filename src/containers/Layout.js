import React, { useState } from "react";
import AppBar from "./AppBar";
import Content from "./Content";
import Box from "@mui/material/Box"
import Typography from "@mui/material/Typography"
import { AuthConsumer } from "../role-access/authContext";
const Login = React.lazy(() => import("../views/pages/Login"));

function Copyright() {
  return (
    <Typography variant="body2" color="text.secondary" align="center">
      {"© 2023 - PAO Visa | v.1.0.0.1 | Power by Thai Akitech Pro | Dev"}
    </Typography>
  );
}

const TheLayout = () => {
  const [open, setOpen] = useState(true);

  const toggleDrawer = () => {
    setOpen((prevOpen) => !prevOpen);
  };

  return (
    <AuthConsumer>
      {({ authenticated, user, permissions }) =>
        authenticated ? (
          <div>
            <AppBar open={open} toggleDrawer={toggleDrawer} PERMISSIONS={permissions} USER={user} />
            <Content />
            <Box component="footer" sx={{ p: 2, bgcolor: "#ffffff" }}>
              <Copyright />
            </Box>
          </div>
        ) : (
          <Login />
        )
      }
    </AuthConsumer>
  );
};

export default TheLayout;
