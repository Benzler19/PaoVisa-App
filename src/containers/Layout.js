import React, { Component } from "react"
import { styled, createTheme, ThemeProvider } from "@mui/material/styles"
import CssBaseline from "@mui/material/CssBaseline"
import AppBar from "./AppBar"
import Drawer from "./Drawer"
import Content from "./Content"
import { AuthConsumer } from "../role-access/authContext"
const Login = React.lazy(() => import("../views/pages/Login"))

const defaultTheme = createTheme()

class TheLayout extends Component {
  constructor(props) {
    super(props)
    this.state = {
      open: true,
    }
  }

  toggleDrawer = () => {
    this.setState((prevState) => ({
      open: !prevState.open,
    }))
  }

  render() {
    const { open } = this.state

    return (
      <AuthConsumer>
        {({ authenticated, user, permissions }) =>
          authenticated ? (
            <div>
              <CssBaseline />
              <AppBar
                open={open}
                toggleDrawer={this.toggleDrawer}
                PERMISSIONS={permissions}
                USER={user}
              />
              <Drawer
                open={open}
                toggleDrawer={this.toggleDrawer}
                PERMISSIONS={permissions}
                USER={user}
              />
            </div>
          ) : (
            <Login />
          )
        }
      </AuthConsumer>
    )
  }
}

export default TheLayout
