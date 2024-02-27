import React, { useState, useEffect } from "react";
import {
  Box,
  IconButton,
  Drawer,
  List,
  ListItem,
  ListItemText,
  ListItemButton,
  ListItemIcon,
  Collapse,
  Divider,
} from "@mui/material";
import MenuIcon from "@mui/icons-material/Menu";
import HomeIcon from "@mui/icons-material/Home";
import PersonIcon from "@mui/icons-material/Person";
import DrawIcon from "@mui/icons-material/Draw";
import ListAltIcon from "@mui/icons-material/ListAlt";
import AssignmentIndIcon from "@mui/icons-material/AssignmentInd";
import ContactPhoneIcon from "@mui/icons-material/ContactPhone";
import ExpandLess from "@mui/icons-material/ExpandLess";
import ExpandMore from "@mui/icons-material/ExpandMore";
import ArrowRightIcon from "@mui/icons-material/ArrowRight";
import ManageAccountsIcon from "@mui/icons-material/ManageAccounts";
import { Link } from "react-router-dom";

const SidebarMenu = ({
  anchorElNav,
  handleCloseNavMenu,
  handleOpenNavMenu,
}) => {
  let user_local = localStorage.getItem("session-user");
  const { role_code, employee_table_uuid } = JSON.parse(user_local);
  const [open, setOpen] = React.useState(false);

  const handleClick = () => {
    setOpen(!open);
  };

  return (
    <Box sx={{ flexGrow: 1, display: { xs: "flex", md: "none" } }}>
      {/* <IconButton
        size="large"
        aria-label="account of current user"
        aria-controls="menu-appbar"
        aria-haspopup="true"
        onClick={handleOpenNavMenu}
        color="inherit"
      >
        <MenuIcon />
      </IconButton> */}
      <Drawer
        PaperProps={{ style: { width: 240 } }}
        anchor="left"
        open={Boolean(anchorElNav)}
        onClose={handleCloseNavMenu}
      >
        <List>
          <ListItem disablePadding>
            <ListItemButton
              onClick={handleCloseNavMenu}
              component={Link}
              to={`/`}
            >
              <ListItemIcon>
                <HomeIcon />
              </ListItemIcon>
              <ListItemText primary="หน้าหลัก" />
            </ListItemButton>
          </ListItem>
          <ListItem disablePadding>
            <ListItemButton
              onClick={handleCloseNavMenu}
              component={Link}
              to={`/employee/update/${employee_table_uuid}`}
            >
              <ListItemIcon>
                <PersonIcon />
              </ListItemIcon>
              <ListItemText primary="ข้อมูลส่วนตัว" />
            </ListItemButton>
          </ListItem>
          <ListItem disablePadding>
            <ListItemButton
              onClick={handleCloseNavMenu}
              component={Link}
              to={`/employee/signature/${employee_table_uuid}`}
            >
              <ListItemIcon>
                <DrawIcon />
              </ListItemIcon>
              <ListItemText primary="ลายเซ็น" />
            </ListItemButton>
          </ListItem>
          <ListItemButton onClick={handleClick}>
            <ListItemIcon>
              <ListAltIcon />
            </ListItemIcon>
            <ListItemText primary="การลา" />
            {open ? <ExpandLess /> : <ExpandMore />}
          </ListItemButton>
          <Collapse in={open} timeout="auto" unmountOnExit>
            <List component="div" disablePadding>
              <ListItemButton
                sx={{ pl: 4 }}
                onClick={handleCloseNavMenu}
                component={Link}
                to={`/leave`}
              >
                <ListItemIcon>
                  <ArrowRightIcon />
                </ListItemIcon>
                <ListItemText primary="สำหรับบุคลากร" />
              </ListItemButton>
            </List>
          </Collapse>
          {(role_code === "R06" || role_code === "R01") && (
            <Collapse in={open} timeout="auto" unmountOnExit>
              <List component="div" disablePadding>
                <ListItemButton
                  sx={{ pl: 4 }}
                  onClick={handleCloseNavMenu}
                  component={Link}
                  to={`/w-adminofficer`}
                >
                  <ListItemIcon>
                    <ArrowRightIcon />
                  </ListItemIcon>
                  <ListItemText primary="สำหรับเจ้าหน้าที่" />
                </ListItemButton>
              </List>
            </Collapse>
          )}
          {(role_code === "R04" || role_code === "R01") && (
            <Collapse in={open} timeout="auto" unmountOnExit>
              <List component="div" disablePadding>
                <ListItemButton
                  sx={{ pl: 4 }}
                  onClick={handleCloseNavMenu}
                  component={Link}
                  to={`/w-lead`}
                >
                  <ListItemIcon>
                    <ArrowRightIcon />
                  </ListItemIcon>
                  <ListItemText primary="สำหรับหัวหน้า" />
                </ListItemButton>
              </List>
            </Collapse>
          )}
          {(role_code === "R03" || role_code === "R01") && (
            <Collapse in={open} timeout="auto" unmountOnExit>
              <List component="div" disablePadding>
                <ListItemButton
                  sx={{ pl: 4 }}
                  onClick={handleCloseNavMenu}
                  component={Link}
                  to={`/w-director`}
                >
                  <ListItemIcon>
                    <ArrowRightIcon />
                  </ListItemIcon>
                  <ListItemText primary="สำหรับผู้อำนวยการ" />
                </ListItemButton>
              </List>
            </Collapse>
          )}
          {(role_code === "R02" || role_code === "R01") && (
            <Collapse in={open} timeout="auto" unmountOnExit>
              <List component="div" disablePadding>
                <ListItemButton
                  sx={{ pl: 4 }}
                  onClick={handleCloseNavMenu}
                  component={Link}
                  to={`/w-president`}
                >
                  <ListItemIcon>
                    <ArrowRightIcon />
                  </ListItemIcon>
                  <ListItemText primary="สำหรับนายก" />
                </ListItemButton>
              </List>
            </Collapse>
          )}
          <ListItem disablePadding>
            <ListItemButton
              onClick={handleCloseNavMenu}
              component={Link}
              to={`/assignment/${employee_table_uuid}`}
            >
              <ListItemIcon>
                <AssignmentIndIcon />
              </ListItemIcon>
              <ListItemText primary="การมอบหมายงาน" />
            </ListItemButton>
          </ListItem>
          <ListItem disablePadding>
            <ListItemButton
              onClick={handleCloseNavMenu}
              component={Link}
              to={`/contact/${employee_table_uuid}`}
            >
              <ListItemIcon>
                <ContactPhoneIcon />
              </ListItemIcon>
              <ListItemText primary="การติดต่อ" />
            </ListItemButton>
          </ListItem>
          {role_code === "R01" && (
            <>
              <Divider />
              <ListItem disablePadding>
                <ListItemButton
                  onClick={handleCloseNavMenu}
                  component={Link}
                  to={`/user`}
                >
                  <ListItemIcon>
                    <ManageAccountsIcon />
                  </ListItemIcon>
                  <ListItemText primary="จัดการผู้ใช้" />
                </ListItemButton>
              </ListItem>
            </>
          )}
          <Divider />
          {/* {role_code === "R01" && (
            <>
              <Divider />
              <ListItem disablePadding>
                <ListItemButton
                  onClick={handleCloseNavMenu}
                  component={Link}
                  to={`/employee/line/${employee_table_uuid}`}
                >
                  <ListItemIcon>
                    <ManageAccountsIcon />
                  </ListItemIcon>
                  <ListItemText primary="เพิ่มบัญชีไลน์" />
                </ListItemButton>
              </ListItem>
            </>
          )} */}
        </List>
      </Drawer>
    </Box>
  );
};

export default SidebarMenu;
