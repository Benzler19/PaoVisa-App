import { Link } from "react-router-dom";
import { AuthConsumer } from "../../role-access/authContext";
import icon_ta from "../../assets/image/abg.png";
// import bg_login from "../../assets/image/zzzz.png"
import React, { useState } from "react";
import { InputText } from "primereact/inputtext";
import { Button } from "primereact/button";
import { Password } from "primereact/password";
import styled from "styled-components";
// import Swal from "sweetalert2"
// import TheRadio from "../../share/component/akp-radio/akp-radio"
import { Divider, Typography, Grid, Card, CardContent, Avatar, useMediaQuery } from "@mui/material";
import SocialAuth from "../../component/auth/SocialAuth";

// const RootStyle = styled("div")({
//   background: "rgb(249, 250, 251)",
//   height: "100vh",
//   display: "grid",
//   placeItems: "center",
// })

// const ContentStyle = styled("div")({
//   maxWidth: 480,
//   padding: 25,
//   margin: "auto",
//   display: "flex",
//   justifyContent: "center",
//   flexDirection: "column",
//   background: "#fff",
// })

let easing = [0.6, -0.05, 0.01, 0.99];
const fadeInUp = {
  initial: {
    y: 60,
    opacity: 0,
    transition: { duration: 0.6, ease: easing },
  },
  animate: {
    y: 0,
    opacity: 1,
    transition: {
      duration: 0.6,
      ease: easing,
    },
  },
};
const GradientBackground = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;
  min-height: 100vh;
  min-width: 100vw;
  overflow: hidden;
  background: linear-gradient(45deg, #ff4081, #f5f4f2);
  // background: linear-gradient(45deg, #F47B7B, #FFFFFF);
`;

const Login = () => {
  const [state, setState] = React.useState({
    user_name: "",
    user_password: "",
  });
  const [loading, setLoading] = useState(false);
  const load = () => {
    setLoading(true);

    setTimeout(() => {
      setLoading(false);
    }, 2000);
  };

  const isMdScreenSize = useMediaQuery("(min-width: 768px)");

  return (
    <AuthConsumer>
      {({ _handleLogin }) => (
        <GradientBackground>
          {/* <div className="flex flex-column align-items-center justify-content-center"> */}
          {/* <div
              style={{
                borderRadius: "10%",
                backgroundColor: "#9933FF",
              }}
            > */}
          {/* <div
              className="w-auto surface-card py-8 px-5 sm:px-8"
              style={{
                borderRadius: "53px",
                opacity: "0.94",
              }}
            > */}
          {/* <Card sx={{ width: "55%", borderRadius: "20px" }}> */}
          <Card
            sx={{
              width: isMdScreenSize ? "55%" : "85%",
              borderRadius: "20px",
              padding: isMdScreenSize ? "4rem 4rem 2rem 4rem" : "1.5rem 1rem 1.5rem 1rem",
            }}
          >
            <Grid container spacing={1} sx={{ display: "flex", alignItems: "center", justifyContent: "center" }}>
              <Grid item xs={12} md={5} sm={12}>
                <CardContent sx={{ display: "flex", alignItems: "center", justifyContent: "center" }}>
                  {/* <div className="text-center mb-12"> */}
                  {/* <img src={icon_ta} alt="icon_ta" width="150" height="150" className="mb-3" /> */}
                  <div style={{ textAlign: "center" }}>
                    <Avatar
                      style={{
                        // marginTop: "0.5rem",
                        marginLeft: "auto",
                        marginRight: "auto",
                      }}
                      sx={{ width: 140, height: 140 }}
                      src={icon_ta}
                    />

                    {/* <div className="text-900 text-xl font-medium mb-6">ระบบการลาองค์การบริหารส่วนจังหวัดนครราชสีมา</div> */}
                    <div>
                      <Typography style={{ marginTop: ".5rem", fontSize: "16px", textAlign: "center" }}>
                        ระบบการลาองค์การบริหารส่วนจังหวัดนครราชสีมา
                      </Typography>
                    </div>
                  </div>
                  {/* <span className="text-400 font-medium"></span> */}
                  {/* </div> */}
                </CardContent>
              </Grid>

              {/* <Grid item xs={12} md={1} sm={12} sx={{ display: { xs: "none", md: "flex" } }}>
                  <Divider orientation="vertical" variant="middle" flexItem />
                </Grid> */}

              <Grid item xs={12} md={7} sm={12}>
                {/* <Box height="auto" width="auto" my={4} gap={4}  p={2} display="flex" alignItems="center" sx={{ border: "2px solid grey" }}> */}
                <CardContent
                  sx={{
                    padding: isMdScreenSize ? "0 0 0 3rem" : "",
                  }}
                >
                  <form
                    onSubmit={(e) => {
                      e.preventDefault();
                      _handleLogin(state);
                    }}
                  >
                    {/* <label htmlFor="email1" className="block text-900 text-m font-medium mb-2" style={{  marginTop: "6rem" }}>
                      ชื่อผู้ใช้งาน
                    </label> */}
                    <Grid item md={12} sm={12} xs={12}>
                      {/* <Typography sx={{ marginTop: "2rem" }}>ชื่อผู้ใช้งาน</Typography> */}
                      <Typography>ชื่อผู้ใช้งาน</Typography>
                      <InputText
                        type="text"
                        className="w-full h-3rem md:w-full mb-3"
                        // inputClassName="w-full p-3 md:w-full"
                        // style={{ fontSize: "16px", padding: "0.5rem" }}
                        // style={{ marginRight: isMdScreenSize ? '2rem' : '2rem', }}
                        value={state.user_name}
                        onChange={(e) => setState({ ...state, user_name: e.target.value })}
                        required
                      />
                    </Grid>
                    {/* <label htmlFor="password1" className="block text-900 font-medium text-m mb-2">
                      รหัสผ่าน
                    </label> */}
                    <Grid item md={12} sm={12} xs={12}>
                      <Typography>รหัสผ่าน</Typography>
                      <Password
                        className="w-full md:w-full mb-2 "
                        inputClassName="w-full h-3rem md:w-full "
                        feedback={false}
                        value={state.user_password || ""}
                        onChange={(e) => setState({ ...state, user_password: e.target.value })}
                        toggleMask
                        inputStyle={{ fontSize: "16px" }}
                        required
                      ></Password>
                    </Grid>
                    <Grid item md={12} sm={12} xs={12}>
                      <div className="flex align-items-center justify-content-end mb-5 gap-5">
                        {/* <a
                          href="/register"
                          className="font-medium no-underline ml-2 text-right cursor-pointer mt-2"
                          style={{ color: "var(--primary-color)" }}
                        >
                          สมัครสมาชิก
                        </a> */}
                        <Typography className="font-medium no-underline ml-2 text-right cursor-pointer mt-2">
                        <Link to="/register" style={{ color: '#EE3A8C', textDecoration: 'none' }}>สมัครสมาชิก</Link>
                      </Typography>
                      </div>
                      {/* <div className="flex align-items-center justify-content-end mb-2 gap-2">
                          <Button
                            label="สมัครสมาชิก"
                            link
                            component={Link}
                            to={`/register`}
                          />
                        </div> */}
                    </Grid>
                    <LayoutButton>
                      <div>
                        <Button
                          className="w-full md:w-full"
                          type="submit"
                          label="เข้าสู่ระบบ"
                          // icon="pi pi-user"
                          color="primary"
                          // loading={loading}
                          // onClick={load}
                          style={{ background: "linear-gradient(45deg, #ff0844, #ffb199)", border: "none" }}
                        />
                      </div>

                      {/* <div className="col-5">
                          <Link key={"detail"} to={`/register`} title="ดูรายละเอียด" style={{ textAlign: "center" }}>
                            <Button
                              // icon="pi pi-key"
                              color="primary"
                              label="ลืมรหัสผ่าน"
                            /> <div style={{ padding: "0 1rem" }}>
                          </Link>
                        </div> */}
                    </LayoutButton>
                  </form>

                  <Divider sx={{ my: 3 }} className="w-full md:w-full">
                    <Typography variant="body2" sx={{ color: "text.secondary" }}>
                      หรือ
                    </Typography>
                  </Divider>
                  <LayoutButton>
                    <div className="w-6rem md:w-6rem">
                      {/* <div {...fadeInUp}> */}
                      <SocialAuth />
                      {/* </div> */}
                    </div>
                  </LayoutButton>
                </CardContent>
                {/* </Box> */}
              </Grid>
            </Grid>
          </Card>
          {/* </div> */}
          {/* </div> */}
          {/* </div> */}
        </GradientBackground>
      )}
    </AuthConsumer>
  );
};
export default Login;

export const LayoutButton = styled.div`
  display: flex;
  justify-content: center;
  align-items: center;
  height: 100%;
  width: 100%;
  // margin-left: 1rem;
`;

export const Button1 = styled.button`
  color: red !important;
`;
