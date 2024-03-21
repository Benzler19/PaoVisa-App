import React from "react";
import { Link } from "react-router-dom";
import { Card, Grid, CardContent, CardActions, Button, Box, Typography } from "@mui/material";
import { createTheme, responsiveFontSizes, ThemeProvider } from "@mui/material/styles";

export default class view extends React.Component {
  constructor(props) {
    super(props);
    this.state = {
      employee: [],
      page: 0,
      rowsPerPage: 10,
      loading: true,
    };
  }
  async componentDidMount() {
    setTimeout(() => {
      this.setState({ loading: false });
    }, 2000);
    // this._fetchData()
  }
  //   _fetchData = (params = { pagination: this.state.pagination }) =>
  //     this.setState({ loading: true }, async () => {
  //       let employee = await employee_model.getEmployeeList()
  //       this.setState({
  //         employee,
  //       })
  //     })

  leaveTypeLabel = [
    { label: "แบบขออนุญาตไปราชการ", path: "/government-duty" },
    // { label: "แบบใบลาไปปฏิบัติงานในองค์กรระหว่างประเทศ", path: "/leave-and-approvals" },
    // { label: "แบบใบลาติดตามคู่สมรส", path: "/leave-and-approvals" },
    // { label: "แบบใบลาไปช่วยเหลือภริยาที่คลอดบุตร", path: "/leave-and-approvals" },
    // { label: "แบบใบลาไปศึกษา ฝึกอบรม ดูงาน หรือปฏิบัติการวิจัย", path: "/leave-and-approvals" },
    // { label: "แบบใบลาอุปสมบท", path: "/leave-and-approvals" },
    // { label: "แบบขอลาเข้ารับตรวจเลือก หรือเข้ารับเตรียมพล", path: "/leave-and-approvals" },
    { label: "แบบขอลาป่วย/ลากิจส่วนตัว/ลาคลอดบุตร", path: "/leave" },
    // { label: "แบบขอยกเลิกวันลา", path: "/leave-and-approvals" },
    { label: "แบบขอลาพักผ่อน", path: "/leave" },
  ];

  render() {
    return (
      <>
        {/* {loading && <Authoring />} */}
        <div className="site-layout" style={{ margin: "3rem 1rem 3rem 1rem", padding: "0 20px" }}>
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
              marginTop: "1rem",
              padding: "30px",
              backgroundColor: "#FFF4F8",
              // minHeight: "100vh",
              height: "100%",
            }}
          >
            <Grid container spacing={4}>
              {this.leaveTypeLabel.map((leaveType, index) => (
                <Grid item xs={6} sm={4} md={3} key={index}>
                  <Card sx={{ height: "100%" }}>
                    <CardContent
                      sx={{
                        textAlign: "center",
                        display: "flex",
                        flexDirection: "column",
                        justifyContent: "space-between",
                        alignItems: "center",
                        minHeight: "25vh",
                        height: "100%",
                        padding: "24px",
                      }}
                    >
                      <Typography
                        sx={{
                          fontSize: {
                            xs: "14px",
                            sm: "21px",
                            md: "24px",
                          },
                        }}
                      >
                        {leaveType.label}
                      </Typography>
                      <Button
                        size="medium"
                        color="primary"
                        variant="contained"
                        sx={{ borderRadius: "20px" }}
                        component={Link}
                        to={`${leaveType.path}`}
                      >
                        เลือก
                      </Button>
                    </CardContent>
                  </Card>
                </Grid>
              ))}
            </Grid>
          </Card>
        </div>
      </>
    );
  }
}
