import React from "react"
const routes = [
  { key: 'ข้อมูลพนักงาน', name: "ข้อมูลพนักงาน", path: "/employee", component: React.lazy(() => import("./views/employee"))},
  // { key: 'ข้อมูลพนักงาน', name: "ข้อมูลพนักงาน", path: "/", component: React.lazy(() => import("./views/employee"))},
  { key: 'ข้อมูลการติดต่อ', name: "ข้อมูลการติดต่อ", path: "/contact", component: React.lazy(() => import("./views/contact"))},
]
export default routes
