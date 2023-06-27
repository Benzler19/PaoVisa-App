import React, { useState } from "react"
import { styled, createTheme, ThemeProvider } from "@mui/material/styles"
import CssBaseline from "@mui/material/CssBaseline"
import AppBar from "./AppBar"
import Drawer from "./Drawer"
import Content from "./Content"
import { AuthConsumer } from "../role-access/authContext"
const Login = React.lazy(() => import("../views/pages/Login"))

const defaultTheme = createTheme()

const TheLayout = () => {
  const [open, setOpen] = useState(true)

  const toggleDrawer = () => {
    setOpen((prevOpen) => !prevOpen)
  }

  return (
    <AuthConsumer>
      {({ authenticated, user, permissions }) =>
        authenticated ? (
          <div>
            <CssBaseline />
            <AppBar
              open={open}
              toggleDrawer={toggleDrawer}
              PERMISSIONS={permissions}
              USER={user}
            />
            {/* <Drawer
              open={open}
              toggleDrawer={toggleDrawer}
              PERMISSIONS={permissions}
              USER={user}
            /> */}
            <Content/>
          </div>
        ) : (
          <Login />
        )
      }
    </AuthConsumer>
  )
}

export default TheLayout
