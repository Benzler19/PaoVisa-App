import React from "react"
import { Link } from "react-router-dom";
import {
  Card,
  Grid,
  CardContent,
  CardActions,
  Button,
  Box,
  Typography,
} from "@mui/material"
import {
  createTheme,
  responsiveFontSizes,
  ThemeProvider,
} from "@mui/material/styles"

export default class view extends React.Component {
  constructor(props) {
    super(props)
    this.state = {
      employee: [],
      page: 0,
      rowsPerPage: 10,
      loading: true,
    }
  }
  async componentDidMount() {
    setTimeout(() => {
      this.setState({ loading: false })
    }, 2000)
    // this._fetchData()
  }
  //   _fetchData = (params = { pagination: this.state.pagination }) =>
  //     this.setState({ loading: true }, async () => {
  //       let employee = await employee_model.getEmployeeList()
  //       this.setState({
  //         employee,
  //       })
  //     })
  render() {
    return (
      <>
        {/* {loading && <Authoring />} */}
        <div
          className="site-layout"
          style={{ margin: "3rem", padding: "0 30px" }}
        >
          <Typography
            variant="h4"
            sx={{
              ml: { xs: "2rem", md: "2rem" },
              fontSize: {
                xs: "1rem",
                sm: "2rem",
                md: "2rem",
                lg: "2rem",
                xl: "2rem",
              },
            }}
          >
            การลาและการขออนุมัติ
          </Typography>
          <Card
            style={{
              padding: "30px",
              backgroundColor: "#FFF4F8",
              minHeight: "100vh",
            }}
          >
            <Grid container>
              <Grid container spacing={2}>
                <Grid item xs={12} sm={4} md={3}>
                  <Card
                    sx={{
                      display: "flex",
                      flexDirection: "row",
                      justifyContent: "center",
                      alignItems: "center",
                      height: "100%",
                      textAlign: "center",
                    }}
                  >
                    <CardContent
                      // sx={{
                      //   textAlign: "center",
                      //   display: "flex",
                      //   flexDirection: "row",
                      //   justifyContent: "center",
                      //   alignItems: "center",
                      //   minHeight: "100%",
                      // }}
                    >
                      <Typography
                        variant="h5"
                        sx={{
                        //   fontSize: {
                        //     xs: "1rem",
                        //     sm: "2rem",
                        //     md: "2rem",
                        //     lg: "2rem",
                        //     xl: "2rem",
                        //   },
                        maringBottom: "6rem"
                        }}
                      >
                        แบบขออนุญาตไปราชการ
                      </Typography>

                      {/* <div style={{ flexGrow: 1 }}></div> */}
                      <Button
                        size="medium"
                        color="primary"
                        variant="contained"
                        sx={{ borderRadius: "20px", mt: "auto" }}
                        component={Link} to="/government-duty"
                      >
                        เลือก
                      </Button>
                    </CardContent>
                  </Card>
                </Grid>
                <Grid item xs={12} sm={4} md={3}>
                  <Card
                    sx={{
                      display: "flex",
                      flexDirection: "column",
                      justifyContent: "center",
                      alignItems: "center",
                      height: "100%",
                    }}
                  >
                    <CardContent
                      // sx={{
                      //   textAlign: "center",
                      //   display: "flex",
                      //   flexDirection: "column",
                      //   justifyContent: "space-between",
                      //   alignItems: "center",
                      //   minHeight: "100%",
                      // }}
                    >
                      <Typography
                        variant="h5"
                        // sx={{
                        //   fontSize: {
                        //     xs: "1rem",
                        //     sm: "2rem",
                        //     md: "2rem",
                        //     lg: "2rem",
                        //     xl: "2rem",
                        //   },
                        // }}
                      >
                        แบบใบลาไปปฏิบัติงาน ในองค์กรระหว่างประเทศ
                      </Typography>
                      <div style={{ flexGrow: 1 }}></div>

                      <Button
                        size="medium"
                        color="primary"
                        variant="contained"
                        sx={{ borderRadius: "20px", mt: "auto" }}
                      >
                        เลือก
                      </Button>
                    </CardContent>
                  </Card>
                </Grid>
                <Grid item xs={12} sm={4} md={3}>
                  <Card
                    sx={{
                      display: "flex",
                      flexDirection: "column",
                      justifyContent: "center",
                      alignItems: "center",
                      height: "100%",
                    }}
                  >
                    <CardContent
                      sx={{
                        textAlign: "center",
                        display: "flex",
                        flexDirection: "column",
                        justifyContent: "space-between",
                        alignItems: "center",
                        minHeight: "100%",
                      }}
                    >
                      <Typography
                        variant="h5"
                        sx={{
                          fontSize: {
                            xs: "1rem",
                            sm: "2rem",
                            md: "2rem",
                            lg: "2rem",
                            xl: "2rem",
                          },
                        }}
                      >
                        แบบใบลาติดตาม คู่สมรส
                      </Typography>
                      <div style={{ flexGrow: 1 }}></div>

                      <Button
                        size="medium"
                        color="primary"
                        variant="contained"
                        sx={{ borderRadius: "20px", mt: "auto" }}
                      >
                        เลือก
                      </Button>
                    </CardContent>
                  </Card>
                </Grid>
                <Grid item xs={12} sm={4} md={3}>
                  <Card
                    sx={{
                      display: "flex",
                      flexDirection: "column",
                      justifyContent: "center",
                      alignItems: "center",
                      height: "100%",
                    }}
                  >
                    <CardContent
                      sx={{
                        textAlign: "center",
                        display: "flex",
                        flexDirection: "column",
                        justifyContent: "space-between",
                        alignItems: "center",
                        minHeight: "100%",
                      }}
                    >
                      <Typography
                        variant="h5"
                        sx={{
                          fontSize: {
                            xs: "1rem",
                            sm: "2rem",
                            md: "2rem",
                            lg: "2rem",
                            xl: "2rem",
                          },
                        }}
                      >
                        แบบใบลาไปช่วยเหลือ ภรรยาที่คลอดบุตร
                      </Typography>
                      <div style={{ flexGrow: 1 }}></div>

                      <Button
                        size="medium"
                        color="primary"
                        variant="contained"
                        sx={{ borderRadius: "20px", mt: "auto" }}
                      >
                        เลือก
                      </Button>
                    </CardContent>
                  </Card>
                </Grid>

                <Grid item xs={12} sm={4} md={3}>
                  <Card
                    sx={{
                      display: "flex",
                      flexDirection: "column",
                      justifyContent: "center",
                      alignItems: "center",
                      height: "100%",
                    }}
                  >
                    <CardContent
                      sx={{
                        textAlign: "center",
                        display: "flex",
                        flexDirection: "column",
                        justifyContent: "space-between",
                        alignItems: "center",
                        minHeight: "100%",
                      }}
                    >
                      <Typography
                        variant="h5"
                        sx={{
                          fontSize: {
                            xs: "1rem",
                            sm: "2rem",
                            md: "2rem",
                            lg: "2rem",
                            xl: "2rem",
                          },
                        }}
                      >
                        แบบใบลาไปศึกษา อบรม ดูงานหรือ ปฏิบัติการวิจัย
                      </Typography>
                      <div style={{ flexGrow: 1 }}></div>

                      <Button
                        size="medium"
                        color="primary"
                        variant="contained"
                        sx={{ borderRadius: "20px", mt: "auto" }}
                      >
                        เลือก
                      </Button>
                    </CardContent>
                  </Card>
                </Grid>
                <Grid item xs={12} sm={4} md={3}>
                  <Card
                    sx={{
                      display: "flex",
                      flexDirection: "column",
                      justifyContent: "center",
                      alignItems: "center",
                      height: "100%",
                    }}
                  >
                    <CardContent
                      sx={{
                        textAlign: "center",
                        display: "flex",
                        flexDirection: "column",
                        justifyContent: "space-between",
                        alignItems: "center",
                        minHeight: "100%",
                      }}
                    >
                      <Typography
                        variant="h5"
                        sx={{
                          fontSize: {
                            xs: "1rem",
                            sm: "2rem",
                            md: "2rem",
                            lg: "2rem",
                            xl: "2rem",
                          },
                        }}
                      >
                        แบบใบลาอุปสมบท
                      </Typography>
                      <div style={{ flexGrow: 1 }}></div>

                      <Button
                        size="medium"
                        color="primary"
                        variant="contained"
                        sx={{ borderRadius: "20px", mt: "auto" }}
                      >
                        เลือก
                      </Button>
                    </CardContent>
                  </Card>
                </Grid>
                <Grid item xs={12} sm={4} md={3}>
                  <Card
                    sx={{
                      display: "flex",
                      flexDirection: "column",
                      justifyContent: "center",
                      alignItems: "center",
                      height: "100%",
                    }}
                  >
                    <CardContent
                      sx={{
                        textAlign: "center",
                        display: "flex",
                        flexDirection: "column",
                        justifyContent: "space-between",
                        alignItems: "center",
                        minHeight: "100%",
                      }}
                    >
                      <Typography
                        variant="h5"
                        sx={{
                          fontSize: {
                            xs: "1rem",
                            sm: "2rem",
                            md: "2rem",
                            lg: "2rem",
                            xl: "2rem",
                          },
                        }}
                      >
                        แบบขอลาเข้ารับตรวจเลือก หรือเข้ารับเตรียมพลแบบ
                        ขอลาเข้ารับจรวจเลือก หรือเข้ารับเตรียมพล
                      </Typography>
                      <div style={{ flexGrow: 1 }}></div>

                      <Button
                        size="medium"
                        color="primary"
                        variant="contained"
                        sx={{ borderRadius: "20px", mt: "auto" }}
                      >
                        เลือก
                      </Button>
                    </CardContent>
                  </Card>
                </Grid>
                <Grid item xs={12} sm={4} md={3}>
                  <Card
                    sx={{
                      display: "flex",
                      flexDirection: "column",
                      justifyContent: "center",
                      alignItems: "center",
                      height: "100%",
                    }}
                  >
                    <CardContent
                      sx={{
                        textAlign: "center",
                        display: "flex",
                        flexDirection: "column",
                        justifyContent: "space-between",
                        alignItems: "center",
                        minHeight: "100%",
                      }}
                    >
                      <Typography
                        variant="h5"
                        sx={{
                          fontSize: {
                            xs: "1rem",
                            sm: "2rem",
                            md: "2rem",
                            lg: "2rem",
                            xl: "2rem",
                          },
                        }}
                      >
                        แบบขอลาป่วย/ ลากิจส่วนตัว/ ลาคลอดบุตร
                      </Typography>
                      <div style={{ flexGrow: 1 }}></div>
                      <CardActions sx={{ justifyContent: "center" }}>
                        <Button
                          size="medium"
                          color="primary"
                          variant="contained"
                          sx={{ borderRadius: "20px", mt: "auto" }}
                        >
                          เลือก
                        </Button>
                      </CardActions>
                    </CardContent>
                  </Card>
                </Grid>

                <Grid item xs={12} sm={4} md={3}>
                  <Card
                    sx={{
                      display: "flex",
                      flexDirection: "column",
                      justifyContent: "center",
                      alignItems: "center",
                      height: "100%",
                    }}
                  >
                    <CardContent
                      sx={{
                        textAlign: "center",
                        display: "flex",
                        flexDirection: "column",
                        justifyContent: "space-between",
                        alignItems: "center",
                        minHeight: "100%",
                      }}
                    >
                      <Typography
                        variant="h5"
                        sx={{
                          fontSize: {
                            xs: "1rem",
                            sm: "2rem",
                            md: "2rem",
                            lg: "2rem",
                            xl: "2rem",
                          },
                        }}
                      >
                        แบบขอยกเลิกวันลา
                      </Typography>
                      <div style={{ flexGrow: 1 }}></div>
                      <CardActions sx={{ justifyContent: "center" }}>
                        <Button
                          size="medium"
                          color="primary"
                          variant="contained"
                          sx={{ borderRadius: "20px", mt: "auto" }}
                        >
                          เลือก
                        </Button>
                      </CardActions>
                    </CardContent>
                  </Card>
                </Grid>

                <Grid item xs={12} sm={4} md={3}>
                  <Card
                    sx={{
                      display: "flex",
                      flexDirection: "column",
                      justifyContent: "center",
                      alignItems: "center",
                      height: "100%",
                    }}
                  >
                    <CardContent
                      sx={{
                        textAlign: "center",
                        display: "flex",
                        flexDirection: "column",
                        justifyContent: "space-between",
                        alignItems: "center",
                        minHeight: "100%",
                      }}
                    >
                      <Typography
                        variant="h5"
                        sx={{
                          fontSize: {
                            xs: "1rem",
                            sm: "2rem",
                            md: "2rem",
                            lg: "2rem",
                            xl: "2rem",
                          },
                        }}
                      >
                        แบบขอลาพักผ่อน
                      </Typography>
                      <div style={{ flexGrow: 1 }}></div>
                      <Button
                        size="medium"
                        color="primary"
                        variant="contained"
                        sx={{ borderRadius: "20px", mt: "auto" }}
                      >
                        เลือก
                      </Button>
                    </CardContent>
                  </Card>
                </Grid>
              </Grid>
            </Grid>
          </Card>
        </div>
      </>
    )
  }
}
