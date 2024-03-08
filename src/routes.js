import React from "react"
const routes = [
  { key: 'ข้อมูลพนักงาน', name: "ข้อมูลพนักงาน", path: "/employee", component: React.lazy(() => import("./views/employee"))},
  // { key: 'ข้อมูลพนักงาน', name: "ข้อมูลพนักงาน", path: "/", component: React.lazy(() => import("./views/employee"))},
  { key: 'ข้อมูลการลา', name: "ข้อมูลการลา", path: "/leave", component: React.lazy(() => import("./views/leave"))},

  { key: 'ข้อมูลการติดต่อ', name: "ข้อมูลการติดต่อ", path: "/contact", component: React.lazy(() => import("./views/contact"))},
  { key: 'การลาและการขออนุมัติ', name: "การลาและการขออนุมัติ", path: "/leave-and-approvals", component: React.lazy(() => import("./views/Leave-and-approvals"))},
  { key: 'การอนุญาตการใช้ยานพาหนะ', name: "การอนุญาตการใช้ยานพาหนะ", path: "/vehicle", component: React.lazy(() => import("./views/vehicle"))},
  { key: 'หัวหน้าฝ่ายตรวจสอบการลา', name: "หัวหน้าฝ่ายตรวจสอบการลา", path: "/w-lead", component: React.lazy(() => import("./views/w-lead"))},
  { key: 'เจ้าหน้าที่ธุรการตรวจสอบการลา', name: "เจ้าหน้าที่ธุรการตรวจสอบการลา", path: "/w-adminofficer", component: React.lazy(() => import("./views/w-adminofficer"))},
  { key: 'ผู้อำนวยการตรวจสอบการลา', name: "ผู้อำนวยการตรวจสอบการลา", path: "/w-director", component: React.lazy(() => import("./views/w-director"))},
  { key: 'นายกตรวจสอบการลา', name: "นายกตรวจสอบการลา", path: "/w-president", component: React.lazy(() => import("./views/w-president"))},
  { key: 'การมอบหมายงาน', name: "การมอบหมายงาน", path: "/assignment", component: React.lazy(() => import("./views/assignment"))},
  { key: 'จัดการผู้ใช้', name: "จัดการผู้ใช้", path: "/user", component: React.lazy(() => import("./views/user"))},
  { key: 'สรุปผลการลา', name: "สรุปผลการลา", path: "/report/summary-of-leave", component: React.lazy(() => import("./views/report/summary-of-leave"))},
  { key: 'รายงานการลา', name: "รายงานการลา", path: "/export-report/report-leave", component: React.lazy(() => import("./views/export-report/report-leave"))},
  { key: 'แบบขออนุญาตไปราชการ', name: "แบบขออนุญาตไปราชการ", path: "/official-duty", component: React.lazy(() => import("./views/official-duty"))},
  { key: 'แบบขออนุญาตไปราชการ', name: "แบบขออนุญาตไปราชการ", path: "/government-duty", component: React.lazy(() => import("./views/government-duty"))},
  { path: '/',  key: 'dashboard', name: "dashboard",  exact: true, component: React.lazy(() => import("./views/dashboard"))},
]
export default routes
