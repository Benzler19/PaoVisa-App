import React, { useState, useEffect } from "react";
import AppBar from "@mui/material/AppBar";
import Box from "@mui/material/Box";
import Toolbar from "@mui/material/Toolbar";
import IconButton from "@mui/material/IconButton";
import Typography from "@mui/material/Typography";
import Menu from "@mui/material/Menu";
import MenuList from "@mui/material/MenuList";
import MenuIcon from "@mui/icons-material/Menu";
import Container from "@mui/material/Container";
import Avatar from "@mui/material/Avatar";
import Button from "@mui/material/Button";
import Tooltip from "@mui/material/Tooltip";
import MenuItem from "@mui/material/MenuItem";
import AdbIcon from "@mui/icons-material/Adb";
import icon_ta from "../assets/image/abg.png";
import Card from "@mui/material/Card";
import CardContent from "@mui/material/CardContent";
import accessMenu from "./menu";
import HomeIcon from "@mui/icons-material/Home";
import PersonIcon from "@mui/icons-material/Person";
import CalendarMonthIcon from "@mui/icons-material/CalendarMonth";
import DescriptionIcon from "@mui/icons-material/Description";
import ListAltIcon from "@mui/icons-material/ListAlt";
import HowToVoteIcon from "@mui/icons-material/HowToVote";
import DirectionsCarIcon from "@mui/icons-material/DirectionsCar";
import WorkIcon from "@mui/icons-material/Work";
import ContactPhoneIcon from "@mui/icons-material/ContactPhone";
import AccountCircleIcon from "@mui/icons-material/AccountCircle";
import ArrowDropDownIcon from "@mui/icons-material/ArrowDropDown";
import Divider from "@mui/material/Divider";
import ListItemIcon from "@mui/material/ListItemIcon";
import Logout from "@mui/icons-material/Logout";
import ArrowRightIcon from "@mui/icons-material/ArrowRight";
import AssignmentIndIcon from "@mui/icons-material/AssignmentInd";
import DrawIcon from "@mui/icons-material/Draw";
import ManageAccountsIcon from "@mui/icons-material/ManageAccounts";
import SidebarMenu from "./Sidebar";
import { Link } from "react-router-dom";
import { AttachmentModel } from "../models";
import liff from "@line/liff";
const attachment_model = new AttachmentModel();

const pages = [
  "หน้าหลัก",
  "ข้อมูลส่วนตัว",
  "ลายเซ็น",
  "การลา",
  "การมอบหมายงาน",
  "การติดต่อ",
];
const iconMap = {
  Products: <HomeIcon />,
  Pricing: <PersonIcon />,
  Blog: <CalendarMonthIcon />,
};
const settings = ["Profile", "Account", "Dashboard", "Logout"];

const ResponsiveAppBar = ({ PERMISSIONS, USER }) => {
  let user_local = localStorage.getItem("session-user");
  const { role_code, first_name, last_name, employee_table_uuid } =
    JSON.parse(user_local);
  const [anchorElNav, setAnchorElNav] = useState(null);
  const [anchorElUser, setAnchorElUser] = useState(null);
  const [navigations, setNavigation] = useState([]);
  const [anchorElLeave, setAnchorElLeave] = React.useState(false);
  const [base64StringFirst, setBase64StringFirst] = useState("");

  const handleOpenNavMenu = (event) => {
    setAnchorElNav(event.currentTarget);
  };

  const handleOpenUserMenu = (event) => {
    setAnchorElUser(event.currentTarget);
  };

  const handleOpenMenuLeave = (event) => {
    setAnchorElLeave(event.currentTarget);
  };

  const handleCloseNavMenu = () => {
    setAnchorElNav(null);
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
      <AppBar position="static" style={{ backgroundColor: "#FB7CA9" }}>
        <Container maxWidth="xl">
          <Toolbar disableGutters>
            {/* <AdbIcon sx={{ display: { xs: "none", md: "flex" }, mr: 1 }} /> */}
            <Card
              sx={{
                display: { xs: "none", md: "flex" },
                fontFamily: "monospace",
                fontWeight: 700,
                letterSpacing: ".3rem",
                color: "#212121",
                textDecoration: "none",
                height: "5rem",
                borderRadius: "40px",
              }}
              component={Link}
              to={"/"}
            >
              <Box sx={{ display: "flex", flexDirection: "column" }}>
                <CardContent sx={{ flex: "1 0 auto" }}>
                  <Avatar
                    alt="logo"
                    src={icon_ta}
                    sx={{ width: 56, height: 56 }}
                  />
                </CardContent>
              </Box>
              <CardContent
                style={{
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "center",
                  alignItems: "center",
                  height: "100%",
                }}
              >
                <Typography style={{ color: "#FB7CA9" }}>
                  องค์การบริหารส่วนจังหวัดนครราชสีมา
                </Typography>
              </CardContent>
            </Card>

            <SidebarMenu
              pages={pages}
              anchorElNav={anchorElNav}
              handleCloseNavMenu={handleCloseNavMenu}
              handleOpenNavMenu={handleOpenNavMenu}
            />
            {/* <AdbIcon sx={{ display: { xs: "flex", md: "none" }, mr: 1 }} />
          <Typography
            variant="h5"
            noWrap
            component="a"
            href=""
            sx={{
              mr: 2,
              display: { xs: "flex", md: "none" },
              flexGrow: 1,
              fontFamily: "monospace",
              fontWeight: 700,
              letterSpacing: ".3rem",
              color: "inherit",
              textDecoration: "none",
            }}
          >
            LOGO
          </Typography> */}
            <Box sx={{ flexGrow: 1, display: { xs: "none", md: "flex" } }}>
              {/* {pages.map((page) => (
              <Button
                key={page}
                onClick={handleCloseNavMenu}
                sx={{ my: 2, color: "white", display: "block" }}
              >
                {page}
              </Button>
            ))} */}
              <Button
                sx={{
                  flexGrow: 1,
                  my: 0,
                  color: "white",
                  display: "flex",
                  flexDirection: "column",
                  // alignItems: "center",
                  // justifyContent: "center",
                }}
                startIcon={<HomeIcon />}
                fullWidth
                href="/"
              >
                <span style={{ marginTop: "auto" }}>หน้าหลัก</span>
              </Button>
              <Button
                sx={{
                  flexGrow: 1,
                  my: 0,
                  color: "white",
                  display: "flex",
                  flexDirection: "column",
                }}
                startIcon={<PersonIcon />}
                fullWidth
                href="/employee"
              >
                <span style={{ marginTop: "auto" }}>ข้อมูลส่วนตัว</span>
              </Button>
              {/* <Button
                sx={{
                  flexGrow: 1,
                  my: 0,
                  color: "white",
                  display: "flex",
                  flexDirection: "column",
                }}
                startIcon={<CalendarMonthIcon />}
                fullWidth
              >
                <span style={{ marginTop: "auto" }}>ปฏิทินการประชุม</span>
              </Button> */}
              <Button
                sx={{
                  flexGrow: 1,
                  my: 0,
                  color: "white",
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "center",
                  alignItems: "center",
                }}
                fullWidth
                startIcon={<DrawIcon />}
                component={Link}
                to={`/employee/signature/${employee_table_uuid}`}
              >
                ลายเซ็น
              </Button>
              <Button
                sx={{
                  flexGrow: 1,
                  my: 0,
                  color: "white",
                  display: "flex",
                  flexDirection: "column",
                  // textDecoration: 'none', // Add underline when clicked
                  // '&:focus': {
                  //   textDecoration: 'underline', // Underline on focus (click)
                  // },
                }}
                startIcon={<ListAltIcon />}
                fullWidth
                // href="/leave"
                onClick={handleOpenMenuLeave}
              >
                <span style={{ marginTop: "auto" }}>การลา</span>
              </Button>
              <Menu
                sx={{ mt: "45px" }}
                // id="menu-appbar"
                anchorEl={anchorElLeave}
                anchorOrigin={{
                  vertical: "top",
                  horizontal: "left",
                }}
                keepMounted
                transformOrigin={{
                  vertical: "bottom",
                  horizontal: "left",
                }}
                open={Boolean(anchorElLeave)}
                onClose={handleCloseMenuLeave}
              >
                {[
                  <MenuItem component={Link} to="/leave" key="leave">
                    <ListItemIcon>
                      <ArrowRightIcon fontSize="small" />
                    </ListItemIcon>
                    <Typography textAlign="center">สำหรับบุคคลากร</Typography>
                  </MenuItem>,
                  role_code === "R06" || role_code === "R01" ? (
                    <MenuItem
                      component={Link}
                      to="/w-adminofficer"
                      key="adminofficer"
                    >
                      <ListItemIcon>
                        <ArrowRightIcon fontSize="small" />
                      </ListItemIcon>
                      <Typography textAlign="center">
                        สำหรับเจ้าหน้าที่
                      </Typography>
                    </MenuItem>
                  ) : null,
                  role_code === "R04" || role_code === "R01" ? (
                    <MenuItem component={Link} to="/w-lead" key="lead">
                      <ListItemIcon>
                        <ArrowRightIcon fontSize="small" />
                      </ListItemIcon>
                      <Typography textAlign="center">
                        สำหรับหัวหน้าฝ่าย
                      </Typography>
                    </MenuItem>
                  ) : null,
                  role_code === "R03" || role_code === "R01" ? (
                    <MenuItem component={Link} to="/w-director" key="director">
                      <ListItemIcon>
                        <ArrowRightIcon fontSize="small" />
                      </ListItemIcon>
                      <Typography textAlign="center">
                        สำหรับผู้อำนวยการฯ
                      </Typography>
                    </MenuItem>
                  ) : null,
                  role_code === "R02" || role_code === "R01" ? (
                    <MenuItem
                      component={Link}
                      to="/w-president"
                      key="president"
                    >
                      <ListItemIcon>
                        <ArrowRightIcon fontSize="small" />
                      </ListItemIcon>
                      <Typography textAlign="center">สำหรับนายกฯ</Typography>
                    </MenuItem>
                  ) : null,
                ]}
              </Menu>
              <Button
                sx={{
                  flexGrow: 1,
                  my: 0,
                  color: "white",
                  display: "flex",
                  flexDirection: "column",
                }}
                startIcon={<AssignmentIndIcon />}
                fullWidth
                href="/assignment"
              >
                <span style={{ marginTop: "auto" }}>การมอบหมายงาน</span>
              </Button>

              {/* <Button
                sx={{
                  flexGrow: 1,
                  my: 0,
                  color: "white",
                  display: "flex",
                  flexDirection: "column",
                }}
                fullWidth
                startIcon={<HowToVoteIcon />}
              >
                <span style={{ marginTop: "auto" }}>การลงมติ</span>
              </Button>
              <Button
                sx={{
                  flexGrow: 1,
                  my: 0,
                  color: "white",
                  display: "block",
                  flexDirection: "column",
                }}
                fullWidth
                startIcon={<DirectionsCarIcon />}
              >
                อนุมัติยานพาหนะ
              </Button>
              <Button
                sx={{
                  flexGrow: 1,
                  my: 0,
                  color: "white",
                  display: "block",
                  flexDirection: "column",
                }}
                fullWidth
                startIcon={<WorkIcon />}
              >
                การทำงาน
              </Button> */}
              {/* <Button
                sx={{
                  flexGrow: 1,
                  my: 0,
                  color: "white",
                  display: "block",
                  flexDirection: "column",
                }}
                fullWidth
                startIcon={<ContactPhoneIcon />}
              >
                ติดต่อเจ้าหน้าที่
              </Button> */}
              <Button
                sx={{
                  flexGrow: 1,
                  my: 0,
                  color: "white",
                  display: "flex",
                  flexDirection: "column",
                }}
                startIcon={<ContactPhoneIcon />}
                fullWidth
                href="/contact"
              >
                <span style={{ marginTop: "auto" }}>การติดต่อ</span>
              </Button>
              {role_code === "R01" && (
                <Button
                  sx={{
                    flexGrow: 1,
                    my: 0,
                    color: "white",
                    display: "flex",
                    flexDirection: "column",
                  }}
                  startIcon={<ManageAccountsIcon />}
                  fullWidth
                  href="/user"
                >
                  <span style={{ marginTop: "auto" }}>จัดการผู้ใช้</span>
                </Button>
              )}
            </Box>

            <Box sx={{ flexGrow: 0}}>
              <Tooltip title="Open settings">
                <IconButton onClick={handleOpenUserMenu} sx={{ p: 0 }}>
                  <Avatar
                    sx={{ width: 50, height: 50 }}
                    src={base64StringFirst}
                  />
                  <ArrowDropDownIcon />
                </IconButton>
              </Tooltip>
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
                <MenuList
                  key="avatar"
                  sx={{ display: "flex", justifyContent: "center" }}
                >
                  <Avatar
                    sx={{ width: 80, height: 80 }}
                    src={base64StringFirst}
                  />
                </MenuList>
                <MenuList align="center">
                  ชื่อ {`${first_name} ${last_name}`}
                </MenuList>
                <Divider />
                <MenuItem
                  key="name"
                  component={Link}
                  to={`/employee/update/${employee_table_uuid}`}
                >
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
    </>
  );
};

export default ResponsiveAppBar;
