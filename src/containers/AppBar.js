import React, { useState, useEffect } from "react";
import Resizer from "react-image-file-resizer";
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
import { Link } from "react-router-dom";
import { AttachmentModel } from "../models";
const attachment_model = new AttachmentModel();

const pages = [
  "หน้าหลัก",
  "ข้อมูลส่วนตัว",
  "ปฏิทินการประชุม",
  "การลา",
  "การลงมติ",
  "อนุมัติยานพาหนะ",
  "การทำงาน",
  "ติดต่อเจ้าหน้าที่",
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
    localStorage.setItem("first_name", "logout");
    localStorage.setItem("last_name", "logout");
    localStorage.setItem("employee_table_uuid", "logout");
    localStorage.setItem("role_code", "logout");
    localStorage.clear();
    window.location.reload();
  };

  useEffect(() => {
    fetchData();
  }, []);

  let fetchData = async () => {
    try {
      let attachment = await attachment_model.getAttachmentTableByLeave({
        ref_uuid: employee_table_uuid,
      });
      console.log("attachment", attachment);
      setBase64StringFirst(attachment.file_content);
    } catch (error) {}
  };

  const resizeFile = (event) =>
    new Promise((resolve) => {
      const file = event.target.files[0];
      Resizer.imageFileResizer(
        file,
        300,
        300,
        "JPEG",
        100,
        0,
        (uri) => {
          setBase64StringFirst(uri);
        },
        "base64"
      );
    });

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
              <CardContent sx={{ flex: "1 0 auto" }} align="center">
                <Typography style={{ color: "#FB7CA9" }}>
                  องค์การบริหารส่วนจังหวัด
                </Typography>
                <Typography style={{ color: "#FB7CA9" }}>นครราชสีมา</Typography>
              </CardContent>
            </Card>

            <Box sx={{ flexGrow: 1, display: { xs: "flex", md: "none" } }}>
              <IconButton
                size="large"
                aria-label="account of current user"
                aria-controls="menu-appbar"
                aria-haspopup="true"
                onClick={handleOpenNavMenu}
                color="inherit"
              >
                <MenuIcon />
              </IconButton>
              <Menu
                id="menu-appbar"
                anchorEl={anchorElNav}
                anchorOrigin={{
                  vertical: "bottom",
                  horizontal: "left",
                }}
                keepMounted
                transformOrigin={{
                  vertical: "top",
                  horizontal: "left",
                }}
                open={Boolean(anchorElNav)}
                onClose={handleCloseNavMenu}
                sx={{
                  display: { xs: "block", md: "none" },
                }}
              >
                {pages.map((page) => (
                  <MenuItem key={page} onClick={handleCloseNavMenu}>
                    <Typography textAlign="center">{page}</Typography>
                  </MenuItem>
                ))}
              </Menu>
            </Box>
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
              <Button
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
                <MenuItem component={Link} to="/leave">
                  <ListItemIcon>
                    <ArrowRightIcon fontSize="small" />
                  </ListItemIcon>
                  <Typography textAlign="center">สำหรับบุคคลากร</Typography>
                </MenuItem>
                {/* <Divider /> */}
                {(role_code === "R06" || role_code === "R01") && (
                  <>
                    <MenuItem component={Link} to="/w-adminofficer">
                      <ListItemIcon>
                        <ArrowRightIcon fontSize="small" />
                      </ListItemIcon>
                      <Typography textAlign="center">
                        สำหรับเจ้าหน้าที่
                      </Typography>
                    </MenuItem>
                    {/* <Divider /> */}
                  </>
                )}
                {(role_code === "R04" || role_code === "R01") && (
                  <>
                    <MenuItem component={Link} to="/w-lead">
                      <ListItemIcon>
                        <ArrowRightIcon fontSize="small" />
                      </ListItemIcon>
                      <Typography textAlign="center">
                        สำหรับหัวหน้าฝ่าย
                      </Typography>
                    </MenuItem>
                    {/* <Divider /> */}
                  </>
                )}
                {(role_code === "R03" || role_code === "R01") && (
                  <>
                    <MenuItem component={Link} to="/w-director">
                      <ListItemIcon>
                        <ArrowRightIcon fontSize="small" />
                      </ListItemIcon>
                      <Typography textAlign="center">
                        สำหรับผู้อำนวยการฯ
                      </Typography>
                    </MenuItem>
                    {/* <Divider /> */}
                  </>
                )}
                {(role_code === "R02" || role_code === "R01") && (
                  <>
                    <MenuItem component={Link} to="/w-president">
                      <ListItemIcon>
                        <ArrowRightIcon fontSize="small" />
                      </ListItemIcon>
                      <Typography textAlign="center">สำหรับนายกฯ</Typography>
                    </MenuItem>
                  </>
                )}
              </Menu>
              <Button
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
                startIcon={<ContactPhoneIcon />}
              >
                ติดต่อเจ้าหน้าที่
              </Button>
            </Box>

            <Box sx={{ flexGrow: 0 }}>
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
