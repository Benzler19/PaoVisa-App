import React from "react"
const routes = [
  { key: 'ข้อมูลพนักงาน', name: "ข้อมูลพนักงาน", path: "/employee", component: React.lazy(() => import("./views/employee"))},
  { key: 'ข้อมูลพนักงาน', name: "ข้อมูลพนักงาน", path: "/", component: React.lazy(() => import("./views/employee"))},
]
export default routes
