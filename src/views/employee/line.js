import React from "react";
import Resizer from "react-image-file-resizer";
import {
  Paper,
  Button,
  Grid,
  Box,
  Card,
  TextField,
  Select,
  MenuItem,
  Avatar,
} from "@mui/material";
import liff from "@line/liff";
import { Calendar } from "primereact/calendar";
import DeleteIcon from "@mui/icons-material/Delete";
import EditIcon from "@mui/icons-material/Edit";
import AddIcon from "@mui/icons-material/Add";
import CloudUploadOutlinedIcon from "@mui/icons-material/CloudUploadOutlined";
import {
  LineModel,
} from "../../models";
import Swal from "sweetalert2";
import dateFormat from "../../utils/date-format";
import { Link } from "react-router-dom";
const line_model = new LineModel();
let user_local = localStorage.getItem("session-user");
const { user_table_uuid } = JSON.parse(user_local);

function createData(name, code, population, size) {
  const density = population / size;
  return { name, code, population, size, density };
}

class Update extends React.Component {
  constructor(props) {
    super(props);
    this.state = {
      employee: [],
      page: 0,
      rowsPerPage: 10,
    };
  }

  async componentDidMount() {
    this._fetchData();
  }
  _fetchData = (params = { pagination: this.state.pagination }) =>
    this.setState({ loading: true }, async () => {
      let line = await line_model.getLineTableById({
        primaryKey: user_table_uuid,
      });
      console.log("line", line);
      this.setState({
        line_table_uuid: line.line_table_uuid,
        user_id: line.user_id,
        email: line.email,
        access_token: line.access_token,
      });
    });

  // signInWithLine = async () => {
  //   await liff.init({ liffId: "2000650758-3gOj5wMZ" }).catch((err) => {
  //     throw err;
  //   });
  //   try {
  //     if (liff.isLoggedIn()) {
  //       console.log("success");
  //       // const accessToken = liff.getAccessToken();
  //       // console.log("accessToken", accessToken);
  //       liff.getAccessToken()
  //         .then((accessToken) => {
  //           console.log("got accessToken", accessToken);
  //           if (accessToken) {
  //             console.log("accessToken send to backend");
  //             fetch(
  //               "https://pao-visa-api.vercel.app/api/lineTable/verifyAccessToken",
  //               {
  //                 headers: {
  //                   "Content-Type": "application/json",
  //                   Authorization: `Bearer ${accessToken}`,
  //                 },
  //               }
  //             );
  //           } else {
  //             console.error("Access token is not available");
  //           }
  //         })
  //         .catch((err) => {
  //           console.error(err);
  //         });
  //     } else {
  //       console.log("pls login");
  //       liff.login();
  //     }
  //   } catch (err) {
  //     console.log(err);
  //   }
  // };

  signInWithLine1 = async () => {
    await liff.init({ liffId: "2000650758-3gOj5wMZ" }).catch((err) => {
      throw err;
    });
    try {
      if (liff.isLoggedIn()) {
        liff
          .getAccessToken()
          .then((accessToken) => {
            liff
              .getProfile()
              .then((profile) => {
                const userProfile = profile.userId;
                const email = liff.getDecodedIDToken().email;

                const LineObject = {
                  line_table_uuid: this.state.line_table_uuid,
                  user_id: userProfile,
                  email,
                  user_table_uuid: user_table_uuid,
                  access_token: accessToken,
                };
                console.log('LineObject', LineObject)
                this.setState(
                  {
                    user_id: userProfile ,
                    email,
                    access_token: accessToken
                  },
                  () => {
                    console.log("id", this.state.user_id);
                    console.log("email", this.state.email);
                    console.log("access_token", this.state.access_token);
                    this.setState({ loading: true }, async () => {
                      try {
                        const promise1 = line_model.editLineTable(LineObject);
                      } catch (err) {
                        console.error(err);
                      }
                    });
                  }
                );
              })
              .catch((err) => {
                console.error(err);
              });
          })
          .catch((err) => {
            console.error(err);
          });
      } else {
        console.log("pls login");
        liff.login();
      }
    } catch (err) {
      console.log(err);
    }
  };

  signInWithLine2 = async () => {
    await liff.init({ liffId: "2000650758-3gOj5wMZ" }).catch((err) => {
      throw err;
    });
    try { 
      if (liff.isLoggedIn()) {
        console.log("success");
        liff.getProfile().then(profile => {
          const userProfile = profile.userId;
          const email = liff.getDecodedIDToken().email; 
          this.setState({
            userProfile,
            email
          });
        }).catch(
            err => console.error(err)
          );     
        console.log('id', this.state.userProfile)
        console.log('email', this.state.email)
        const LineObject = {
          line_table_uuid: this.state.line_table_uuid,
          user_id: this.state.userProfile,
          email: this.state.email,
          user_table_uuid: user_table_uuid,
        };
        console.log("LineObject", LineObject)
            this.setState({ loading: true }, async () => {
              try {
                const promise1 = line_model.editLineTable(LineObject);
              } catch (err) {
                console.log(err);
              }
            })
      } else {
        console.log("pls login");
        liff.login();
      }
    } catch (err) {
      console.log(err);
    }
  };

  signInWithLine3 = async () => {
    await liff.init({ liffId: "2000650758-3gOj5wMZ" }).catch((err) => {
      throw err;
    });
    try {
      
      if (liff.isLoggedIn()) {
        console.log("success");
        liff.getProfile().then(profile => {
          const userProfile = profile.userId;
          const email = liff.getDecodedIDToken().email; 
          this.setState({
            userProfile,
            email
          });
        }).catch(
            err => console.error(err)
          );
          liff
          .getAccessToken()
          .then((accessToken) => {
            console.log("Access Token:", accessToken);
            this.setState({
              accessToken
            });
          }).catch(
            err => console.error(err)
          );
          
        console.log('id', this.state.userProfile)
        console.log('email', this.state.email)
        console.log("Access Token:", this.state.accessToken);
        const LineObject = {
          line_table_uuid: this.state.line_table_uuid,
          user_id: this.state.userProfile,
          email: this.state.email,
          user_table_uuid: user_table_uuid,
          access_token: this.state.accessToken
        };
        console.log("LineObject", LineObject)
            this.setState({ loading: true }, async () => {
              try {
                const promise1 = line_model.editLineTable(LineObject);
              } catch (err) {
                console.log(err);
              }
            })
      } else {
        console.log("pls login");
        liff.login();
      }
    } catch (err) {
      console.log(err);
    }
  };

  signInWithLine4 = async () => {
    await liff.init({ liffId: "2000650758-3gOj5wMZ" }).catch((err) => {
      throw err;
    });
    try {
      
      if (liff.isLoggedIn()) {
        console.log("success");
         let profile = await liff.getProfile();
        this.setState({
           userProfile: profile.userId,
          email: liff.getDecodedIDToken().email,
        });
        // liff.getProfile().then(profile => {
        //   const userProfile = profile.userId;
        //   const email = liff.getDecodedIDToken().email; 
        //   this.setState({
        //     userProfile,
        //     email
        //   });
        // }).catch(
        //     err => console.error(err)
        //   );     
        console.log('id', this.state.userProfile)
        console.log('email', this.state.email)
        const LineObject = {
          line_table_uuid: this.state.line_table_uuid,
          user_id: this.state.userProfile,
          email: this.state.email,
          user_table_uuid: user_table_uuid,
        };
        console.log("LineObject", LineObject)
            this.setState({ loading: true }, async () => {
              try {
                const promise1 = line_model.editLineTable(LineObject);
              } catch (err) {
                console.log(err);
              }
            })
      } else {
        console.log("pls login");
        liff.login();
      }
    } catch (err) {
      console.log(err);
    }
  };

  signInWithLine5 = async () => {
    await liff.init({ liffId: "2000650758-3gOj5wMZ" }).catch((err) => {
      throw err;
    });
    try {
        if (liff.isLoggedIn()) {
          liff.getProfile().then(profile => {
            const userProfile = profile.userId;
            const email = liff.getDecodedIDToken().email;
            
            const LineObject = {
              line_table_uuid: this.state.line_table_uuid,
              user_id: userProfile,
              email,
              user_table_uuid: user_table_uuid,
            };
        
            this.setState({
              userProfile,
              email
            }, () => {
              console.log('id', this.state.userProfile);
              console.log('email', this.state.email);
        
              this.setState({ loading: true }, async () => {
                try {
                  const promise1 = line_model.editLineTable(LineObject);
                } catch (err) {
                  console.error(err);
                }
              });
            });
          }).catch(err => {
            console.error(err);
          });
        } else {
          liff.login();
        }
      } catch (err) {
        console.log(err);
      }
  };

  signInWithLine6 = async () => {
    await liff.init({ liffId: "2000650758-3gOj5wMZ" }).catch((err) => {
      throw err;
    });
    try {
      if (liff.isLoggedIn()) {
        liff.getAccessToken()
          .then((accessToken) => {
            console.log("Access Token:", accessToken);
  
            liff.getProfile()
              .then((profile) => {
                const userProfile = profile.userId;
                const email = liff.getDecodedIDToken().email;
  
                const LineObject = {
                  line_table_uuid: this.state.line_table_uuid,
                  user_id: userProfile,
                  email,
                  ref_uuid: user_table_uuid,
                  access_token: accessToken, // Include the access token in the LineObject
                };
  
                this.setState({
                  userProfile,
                  email,
                  accessToken, // Set the access token in the component state
                }, () => {
                  console.log('id', this.state.userProfile);
                  console.log('email', this.state.email);
                  console.log('accessToken', this.state.accessToken)
                  this.setState({ loading: true }, async () => {
                    try {
                      const promise1 = line_model.editLineTable(LineObject);
                    } catch (err) {
                      console.error(err);
                    }
                  });
                });
              })
              .catch((err) => {
                console.error(err);
              });
          })
          .catch((err) => {
            console.error(err);
          });
      } else {
        liff.login();
      }
    } catch (err) {
      console.log(err);
    }
  };

  render() {
    const { page, rowsPerPage } = this.state;

    return (
      <div
        className="site-layout"
        style={{
          marginTop: "3rem",
          marginBottom: "3rem",
          padding: "0 30px",
        }}
      >
        <Paper sx={{ width: "100%", overflow: "hidden" }}>
          <Box>
            <Card>
              {/* <Typography>เพิ่มข้อมูลพนักงาน</Typography> */}
              <Grid sx={{ paddingTop: "1rem" }} container spacing={1}>
                <Grid item xs={12}>
                  <label
                    style={{
                      marginTop: "1rem",
                      marginLeft: "1rem",
                      fontSize: "20px",
                    }}
                  >
                    เพิ่มบัญชีไลน์
                  </label>
                </Grid>
              </Grid>
              <Grid container sx={{ padding: "1rem" }} spacing={1}>
                <Grid item md={3} sm={6} xs={12}>
                  <Button
                    // fullWidth
                    color="success"
                    type="submit"
                    variant="contained"
                    // endIcon={<SendIcon />}
                    sx={{ margin: 2 }}
                    onClick={this.signInWithLine1}
                  >
                    Login1
                  </Button>
                </Grid>
                <Grid item md={3} sm={6} xs={12}>
                  <Button
                    // fullWidth
                    color="success"
                    type="submit"
                    variant="contained"
                    // endIcon={<SendIcon />}
                    sx={{ margin: 2 }}
                    onClick={this.signInWithLine2}
                  >
                    Login2
                  </Button>
                </Grid>
                <Grid item md={3} sm={6} xs={12}>
                  <Button
                    // fullWidth
                    color="success"
                    type="submit"
                    variant="contained"
                    // endIcon={<SendIcon />}
                    sx={{ margin: 2 }}
                    onClick={this.signInWithLine3}
                  >
                    Login3
                  </Button>
                </Grid>
                <Grid item md={3} sm={6} xs={12}>
                  <Button
                    // fullWidth
                    color="success"
                    type="submit"
                    variant="contained"
                    // endIcon={<SendIcon />}
                    sx={{ margin: 2 }}
                    onClick={this.signInWithLine4}
                  >
                    Login4
                  </Button>
                </Grid>
                <Grid item md={3} sm={6} xs={12}>
                  <Button
                    // fullWidth
                    color="success"
                    type="submit"
                    variant="contained"
                    // endIcon={<SendIcon />}
                    sx={{ margin: 2 }}
                    onClick={this.signInWithLine5}
                  >
                    Login5
                  </Button>
                </Grid>
                <Grid item md={3} sm={6} xs={12}>
                  <Button
                    // fullWidth
                    color="success"
                    type="submit"
                    variant="contained"
                    // endIcon={<SendIcon />}
                    sx={{ margin: 2 }}
                    onClick={this.signInWithLine6}
                  >
                    Login6
                  </Button>
                </Grid>
                </Grid>
                <Grid container sx={{ padding: "1rem" }} spacing={1}>
                <Grid item md={3} sm={6} xs={12}>
                  <label style={{ textAlign: "left" }}>email</label>
                  <TextField
                    style={{ marginTop: ".5rem" }}
                    margin="normal"
                    fullWidth
                    required
                    id=""
                    name=""
                    value={this.state.email}
                    // onChange={(e) =>
                    //   this.setState({ name: e.target.value })
                    // }
                    disabled
                  />
                </Grid>
                <Grid item md={3} sm={6} xs={12}>
                  <label style={{ textAlign: "left" }}>userid</label>
                  <TextField
                    style={{ marginTop: ".5rem" }}
                    margin="normal"
                    fullWidth
                    required
                    id=""
                    name=""
                    value={this.state.user_id}
                    // onChange={(e) =>
                    //   this.setState({ name: e.target.value })
                    // }
                    disabled
                  />
                </Grid>
                <Grid item md={3} sm={6} xs={12}>
                  <label style={{ textAlign: "left" }}>accesstoken</label>
                  <TextField
                    style={{ marginTop: ".5rem" }}
                    margin="normal"
                    fullWidth
                    required
                    id=""
                    name=""
                    value={this.state.access_token}
                    // onChange={(e) =>
                    //   this.setState({ name: e.target.value })
                    // }
                    disabled
                    multiline rows={4}
                  />
                </Grid>
              </Grid>

              <Grid container spacing={1}>
                <Grid item md={5} sm={3} xs={3}></Grid>
                <Grid item md={1} sm={3} xs={3}>
                  <Button
                    fullWidth
                    color="error"
                    variant="contained"
                    component={Link}
                    to="/line"
                    sx={{ margin: 2 }}
                  >
                    ยกเลิก
                  </Button>
                </Grid>
                <Grid item md={5} sm={3} xs={3}></Grid>
              </Grid>
            </Card>
          </Box>
        </Paper>
      </div>
    );
  }
}

export default Update;
