import React, { useState } from "react"
import AppBar2 from "./AppBar2"

import Content from "./Content"
import { AuthConsumer } from "../role-access/authContext"
const Login = React.lazy(() => import("../views/pages/Login"))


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
            <AppBar2
              open={open}
              toggleDrawer={toggleDrawer}
              PERMISSIONS={permissions}
              USER={user}
            />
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
