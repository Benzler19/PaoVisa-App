import React, { useState, useEffect } from "react";
import { styled, useTheme } from "@mui/material/styles";
import AppBar from "@mui/material/AppBar";
import Box from "@mui/material/Box";
import Toolbar from "@mui/material/Toolbar";
import IconButton from "@mui/material/IconButton";
import Typography from "@mui/material/Typography";
import Menu from "@mui/material/Menu";
import MenuList from "@mui/material/MenuList";
import Container from "@mui/material/Container";
import Avatar from "@mui/material/Avatar";
import Button from "@mui/material/Button";
import Tooltip from "@mui/material/Tooltip";
import MenuItem from "@mui/material/MenuItem";
import icon_ta from "../assets/image/abg.png";
import Card from "@mui/material/Card";
import CardContent from "@mui/material/CardContent";
import accessMenu from "./menu";
import HomeIcon from "@mui/icons-material/Home";
import PersonIcon from "@mui/icons-material/Person";
import CalendarMonthIcon from "@mui/icons-material/CalendarMonth";
import ListAltIcon from "@mui/icons-material/ListAlt";
import ContactPhoneIcon from "@mui/icons-material/ContactPhone";
import ArrowDropDownIcon from "@mui/icons-material/ArrowDropDown";
import Divider from "@mui/material/Divider";
import ListItemIcon from "@mui/material/ListItemIcon";
import Logout from "@mui/icons-material/Logout";
import ArrowRightIcon from "@mui/icons-material/ArrowRight";
import AssignmentIndIcon from "@mui/icons-material/AssignmentInd";
import DrawIcon from "@mui/icons-material/Draw";
import ManageAccountsIcon from "@mui/icons-material/ManageAccounts";
import MuiAppBar from "@mui/material/AppBar";
import MenuIcon from "@mui/icons-material/Menu";
import SidebarMenu from "./Sidebar";
import MiniDrawer from "./Drawer";
import { Link } from "react-router-dom";
import { AttachmentModel } from "../models";
import liff from "@line/liff";
const attachment_model = new AttachmentModel();

const pages = ["หน้าหลัก", "ข้อมูลส่วนตัว", "ลายเซ็น", "การลา", "การมอบหมายงาน", "การติดต่อ"];
const iconMap = {
  Products: <HomeIcon />,
  Pricing: <PersonIcon />,
  Blog: <CalendarMonthIcon />,
};
const settings = ["Profile", "Account", "Dashboard", "Logout"];

const ResponsiveAppBar = ({ PERMISSIONS, USER }) => {
  let user_local = localStorage.getItem("session-user");
  const { role_code, first_name, last_name, employee_table_uuid } = JSON.parse(user_local);
  const [anchorElNav, setAnchorElNav] = useState(null);
  const [anchorElUser, setAnchorElUser] = useState(null);
  const [navigations, setNavigation] = useState([]);
  const [anchorElLeave, setAnchorElLeave] = React.useState(false);
  const [base64StringFirst, setBase64StringFirst] = useState("");
  const [open, setOpen] = React.useState(false);
  const theme = useTheme();

  const handleOpenNavMenu = (event) => {
    setAnchorElNav(event.currentTarget);
    // setAnchorElNav(true);
  };

  const handleOpenUserMenu = (event) => {
    setAnchorElUser(event.currentTarget);
  };

  const handleOpenMenuLeave = (event) => {
    setAnchorElLeave(event.currentTarget);
  };

  const handleCloseNavMenu = () => {
    setAnchorElNav(null);
    // setAnchorElNav(false);
  };

  const handleCloseUserMenu = () => {
    setAnchorElUser(null);
  };

  const handleCloseMenuLeave = () => {
    setAnchorElLeave(null);
  };

  const logout = () => {
    if (liff.isLoggedIn()) {
      liff.logout();
    }
    localStorage.setItem("first_name", "logout");
    localStorage.setItem("last_name", "logout");
    localStorage.setItem("employee_table_uuid", "logout");
    localStorage.setItem("role_code", "logout");
    localStorage.setItem("user_line", "logout");
    localStorage.clear();
    window.location.reload();
  };

  useEffect(() => {
    liff.init({ liffId: "2000650758-3gOj5wMZ" });
    fetchData();
  }, []);

  let fetchData = async () => {
    try {
      let attachment = await attachment_model.getAttachmentTableByProfile({
        ref_uuid: employee_table_uuid,
      });
      setBase64StringFirst(attachment.file_content);
    } catch (error) {}
  };

  const main_menu = accessMenu({ PERMISSIONS });

  return (
    <>
      <Box sx={{ display: "flex" }}>
        <AppBar
          position="static"
          sx={{ height: "3rem", flexDirection: "row", justifyContent: "center", alignItems: "center" }}
          style={{ backgroundColor: "#FB7CA9" }}
        >
          <Container maxWidth="xl">
            <Toolbar disableGutters>
              <Toolbar>
                <IconButton
                  color="inherit"
                  aria-label="open drawer"
                  onClick={handleOpenNavMenu}
                  edge="start"
                  sx={{
                    marginRight: 5,
                    ...(open && { display: "none" }),
                  }}
                >
                  <MenuIcon />
                </IconButton>
              </Toolbar>
              {/* <Typography variant="h6" noWrap component="div" sx={{ flexGrow: 1, display: { xs: "none", sm: "block" } }}>
                MUI
              </Typography> */}
              {/* <AdbIcon sx={{ display: { xs: "none", md: "flex" }, mr: 1 }} /> */}
              <Card
                sx={{
                  display: { xs: "none", md: "flex" },
                  // fontFamily: "monospace",
                  fontWeight: 700,
                  // letterSpacing: ".3rem",
                  padding: "0 30px 0 30px",
                  color: "#FFFFFF",
                  textDecoration: "none",
                  width: "auto",
                  height: "2.6rem",
                  borderRadius: "40px",
                  flexDirection: "row",
                  alignItems: "center", // Center items horizontally
                  justifyContent: "center", // Center items vertically
                }}
                component={Link}
                to={"/"}
              >
                <Avatar alt="logo" src={icon_ta} sx={{ width: 40, height: 40 }} />

                <div
                  style={{
                    marginLeft: "1rem",
                    color: "#FB7CA9",
                    textAlign: "center",
                    fontSize: "1.9vh",
                  }}
                >
                  องค์การบริหารส่วนจังหวัดนครราชสีมา
                </div>
                {/* <Typography
                    style={{
                      marginLeft: "1rem",
                      color: "#FB7CA9",
                      // textAlign: "center",
                      fontSize: "1.9vh",
                    }}
                  >
                    องค์การบริหารส่วนจังหวัดนครราชสีมา
                  </Typography> */}
              
              </Card>

              {/* <SidebarMenu anchorElNav={anchorElNav} handleCloseNavMenu={handleCloseNavMenu} handleOpenNavMenu={handleOpenNavMenu} /> */}

              <Box sx={{ display: "flex", flexGrow: 0, ml: "auto" }}>
                {/* <Tooltip title="Open settings"> */}
                <IconButton onClick={handleOpenUserMenu} sx={{ p: 0 }}>
                  <Avatar sx={{ width: 40, height: 40 }} src={base64StringFirst} />
                  <ArrowDropDownIcon />
                </IconButton>
                {/* </Tooltip> */}
                <Menu
                  sx={{ mt: "45px" }}
                  id="menu-appbar"
                  PaperProps={{ style: { width: 200 } }}
                  anchorEl={anchorElUser}
                  anchorOrigin={{
                    vertical: "top",
                    horizontal: "right",
                  }}
                  keepMounted
                  transformOrigin={{
                    vertical: "top",
                    horizontal: "right",
                  }}
                  open={Boolean(anchorElUser)}
                  onClose={handleCloseUserMenu}
                >
                  <MenuList key="avatar" sx={{ display: "flex", justifyContent: "center" }}>
                    <Avatar sx={{ width: 80, height: 80 }} src={base64StringFirst} />
                  </MenuList>
                  <MenuList align="center">ชื่อ {`${first_name} ${last_name}`}</MenuList>
                  <Divider />
                  <MenuItem key="name" component={Link} to={`/employee/update/${employee_table_uuid}`}>
                    <ListItemIcon>
                      <PersonIcon fontSize="small" />
                    </ListItemIcon>
                    <Typography textAlign="center">ข้อมูลส่วนตัว</Typography>
                  </MenuItem>
                  <Divider />
                  <MenuItem key="logout" onClick={logout}>
                    <ListItemIcon>
                      <Logout fontSize="small" />
                    </ListItemIcon>
                    <Typography textAlign="center">ออกจากระบบ</Typography>
                  </MenuItem>
                </Menu>
              </Box>
            </Toolbar>
          </Container>
        </AppBar>
        {/* <MiniDrawer open={open} handleDrawerOpen={handleDrawerOpen} handleDrawerClose={handleDrawerClose} /> */}
        <SidebarMenu anchorElNav={anchorElNav} handleCloseNavMenu={handleCloseNavMenu} handleOpenNavMenu={handleOpenNavMenu} />
      </Box>
    </>
  );
};

export default ResponsiveAppBar;
