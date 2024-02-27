import React, { Component } from "react";
import { Link } from "react-router-dom";
import icon_ta from "../../assets/image/abg.png";
import { InputText } from "primereact/inputtext";
import { Button } from "primereact/button";
import { Password } from "primereact/password";
import styled from "styled-components";
import Swal from "sweetalert2";
import { Divider, Typography, Card, CardContent, useMediaQuery, Grid, Avatar } from "@mui/material";
import SocialAuth from "../../component/auth/SocialAuth";
import { AuthenModel } from "../../models";

const authen_model = new AuthenModel();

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

const Register = () => {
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
  const isMdScreenSize = useMediaQuery("(min-width: 768px)");

  class Register extends Component {
    state = {
      user_name: "",
      user_password1: "",
      user_password2: "",
    };
    async componentDidMount() {
      this._fetchData();
    }
    _fetchData = (params = { pagination: this.state.pagination }) =>
      this.setState({ loading: true }, async () => {
        this.setState({
          user_name: "",
          user_password1: "",
          user_password2: "",
        });
      });

    _onSubmit = (e) => {
      e.preventDefault();
      const { user_name, user_password1, user_password2 } = this.state;
      const RegisterObject = {
        user_name: this.state.user_name,
        user_password: this.state.user_password1,
      };
      if (user_password1 !== user_password2) {
        Swal.fire({
          title: "ไม่สามารถสมัครสมาชิกได้!",
          text: "รหัสผ่านไม่ตรงกัน",
          icon: "error",
        });
      } else if (user_password1 === user_password2) {
        this.setState({ loading: true }, async () => {
          authen_model
            .register(RegisterObject)
            .then((response) => {
              const { code, error_message, message } = response;
              if (code !== 400) {
                Swal.fire({
                  title: "สมัครสมาชิกเรียบร้อย !",
                  text: "",
                  icon: "success",
                }).then(() => {
                  window.location.href = "/login";
                });
              } else if (code === 400) {
                this.setState(
                  {
                    loading: false,
                  },
                  () => {
                    Swal.fire({
                      title: "เกิดข้อผิดพลาด !",
                      text: error_message,
                      icon: "error",
                    });
                  }
                );
              }
            })
            .catch((error) => {
              console.log(error);
            });
        });
        this.setState({
          user_name: "",
          user_password1: "",
          user_password2: "",
        });
      }
    };

    render() {
      return (
        <>
          <GradientBackground>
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
                <Grid item xs={12} md={7} sm={12}>
                  <CardContent
                    sx={{
                      padding: isMdScreenSize ? "0 0 0 3rem" : "",
                    }}
                  >
                    <form onSubmit={this._onSubmit}>
                      <Grid item md={12} sm={12} xs={12}>
                        <Typography>ชื่อผู้ใช้งาน</Typography>
                        <InputText
                          type="text"
                          className="w-full h-3rem md:w-full mb-3"
                          value={this.state.user_name}
                          onChange={(e) => this.setState({ user_name: e.target.value })}
                          required
                        />
                      </Grid>
                      <Grid item md={12} sm={12} xs={12}>
                        <Typography>รหัสผ่าน</Typography>
                        <Password
                          className="w-full mb-3"
                          inputClassName="w-full md:w-30rem"
                          feedback={false}
                          value={this.state.user_password1}
                          onChange={(e) => this.setState({ user_password1: e.target.value })}
                          toggleMask
                        ></Password>
                      </Grid>
                      <Grid item md={12} sm={12} xs={12}>
                        <Typography>ยืนยันรหัสผ่าน</Typography>
                        <Password
                          className="w-full mb-5"
                          inputClassName="w-full md:w-30rem"
                          feedback={false}
                          value={this.state.user_password2}
                          onChange={(e) => this.setState({ user_password2: e.target.value })}
                          toggleMask
                        ></Password>
                      </Grid>
                      <LayoutButton>
                        <div>
                          <Button
                            className="w-full md:w-full"
                            type="submit"
                            label="สมัครสมาชิก"
                            // icon="pi pi-user"
                            // color="primary"
                            // loading={loading}
                            // onClick={load}
                            style={{ background: "linear-gradient(45deg, #ff0844, #ffb199)", border: "none" }}
                          />
                        </div>
                      </LayoutButton>
                    </form>

                    <Divider sx={{ my: 3 }} className="w-full md:w-full">
                      <Typography variant="body2" sx={{ color: "text.secondary" }}>
                        หากมีบัญชีผู้ใช้แล้ว คุณสามารถ{" "}
                        <Link to="/Login" style={{ color: "#EE3A8C", textDecoration: "none" }}>
                          เข้าสู่ระบบ
                        </Link>
                      </Typography>
                    </Divider>
                  </CardContent>
                </Grid>
              </Grid>
            </Card>
            {/* <div className="flex align-items-center justify-content-center min-h-screen min-w-screen overflow-hidden">
              <div className="flex flex-column align-items-center justify-content-center">
                <div
                  style={{
                    borderRadius: "10%",
                    backgroundColor: "#9933FF",
                  }}
                >
                  <div
                    className="w-full surface-card py-8 px-5 sm:px-8"
                    style={{
                      borderRadius: "53px",
                      opacity: "0.94",
                    }}
                  >
                    <form onSubmit={this._onSubmit}>
                      <div className="text-center mb-5">
                        <img src={icon_ta} alt="icon_ta" width="200" height="200" className="mb-3" />
                        <div className="text-900 text-2xl font-medium mb-3">ระบบการลาองค์การบริหารส่วนจังหวัดนครราชสีมา</div>
                        <span className="text-400 font-medium"></span>
                      </div>

                      <div>
                        <label htmlFor="email1" className="block text-900 text-xl font-medium mb-2">
                          ชื่อผู้ใช้งาน
                        </label>
                        <InputText
                          type="text"
                          className="w-full md:w-30rem mb-5"
                          style={{ padding: "1rem" }}
                          value={this.state.user_name}
                          onChange={(e) => this.setState({ user_name: e.target.value })}
                        />

                        <label htmlFor="password1" className="block text-900 font-medium text-xl mb-2">
                          รหัสผ่าน
                        </label>
                        <Password
                          className="w-full mb-5"
                          inputClassName="w-full p-3 md:w-30rem"
                          feedback={false}
                          value={this.state.user_password1}
                          onChange={(e) => this.setState({ user_password1: e.target.value })}
                          toggleMask
                        ></Password>

                        <label htmlFor="password1" className="block text-900 font-medium text-xl mb-2">
                          ยืนยันรหัสผ่าน
                        </label>
                        <Password
                          className="w-full mb-5"
                          inputClassName="w-full p-3 md:w-30rem"
                          feedback={false}
                          value={this.state.user_password2}
                          onChange={(e) => this.setState({ user_password2: e.target.value })}
                          toggleMask
                        ></Password>

                        <Divider sx={{ my: 3 }} {...fadeInUp}>
                          <Typography variant="body2" sx={{ color: "text.secondary" }}>
                            OR
                          </Typography>
                        </Divider>

                        <div {...fadeInUp}>
                          <SocialAuth />
                        </div>

                        <div className="flex align-items-center justify-content-between mb-5 gap-5">
                          <div className="flex align-items-center"></div>
                        </div>
                        <LayoutButton>
                          <div className="col-6">
                            <Button
                              type="submit"
                              label="สมัครสมาชิก"
                              icon="pi pi-user"
                              color="primary"
                              // loading={loading}
                              // onClick={load}
                            />
                          </div>
                        </LayoutButton>
                      </div>
                    </form>
                  </div>
                </div>
              </div>
            </div> */}
          </GradientBackground>
        </>
      );
    }
  }

  return <Register />;
};

export default Register;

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
