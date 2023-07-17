import React from "react"
import {
  Card,
  Grid,
  CardContent,
  CardActions,
  Button,
  Box,
  Typography,
  TextField,
  Select,
  MenuItem,
  Link,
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
            การอนุมัติใช้ยานพาหนะ
          </Typography>
          <Card
            style={{
              padding: "30px",
              backgroundColor: "#FFF4F8",
              minHeight: "100vh",
            }}
          >
            <Grid container sx={{ padding: "1rem" }} spacing={1}>
              <Grid item md={4} sm={6} xs={12}>
                <label style={{ textAlign: "left" }}>ผู้ขอชื่อ</label>
                <TextField
                  style={{ marginTop: ".5rem" }}
                  margin="normal"
                  fullWidth
                  required
                  id=""
                  name=""
                  value={this.state.employee_code}
                  onChange={(e) =>
                    this.setState({ employee_code: e.target.value })
                  }
                />
              </Grid>
              <Grid item md={4} sm={6} xs={12}>
                <label style={{ textAlign: "left" }}>นามสกุล</label>
                <TextField
                  style={{ marginTop: ".5rem" }}
                  margin="normal"
                  fullWidth
                  required
                  id=""
                  name=""
                />
              </Grid>
              <Grid item md={4} sm={6} xs={12}>
                <label style={{ textAlign: "left" }}>ตำแหน่ง</label>
                <TextField
                  style={{ marginTop: ".5rem" }}
                  margin="normal"
                  fullWidth
                  required
                  id=""
                  name=""
                  value={this.state.first_name}
                  onChange={(e) =>
                    this.setState({ first_name: e.target.value })
                  }
                />
              </Grid>
              <Grid item md={4} sm={6} xs={12}>
                <label style={{ textAlign: "left" }}>สังกัด</label>

                <TextField
                  style={{ marginTop: ".5rem" }}
                  margin="normal"
                  fullWidth
                  required
                  id=""
                  name=""
                  value={this.state.last_name}
                  onChange={(e) => this.setState({ last_name: e.target.value })}
                />
              </Grid>
              <Grid item md={8} sm={6} xs={12}>
                <label style={{ textAlign: "left" }}>
                  ได้รับคำสั่งหรือได้รับอนุญาตให้ไปราชการ
                  เพื่อปฏิบัติราชการเกี่ยวกับ
                </label>
                <TextField
                  style={{ marginTop: ".5rem" }}
                  margin="normal"
                  fullWidth
                  required
                  id=""
                  name=""
                  value={this.state.birthday}
                  onChange={(e) => this.setState({ birthday: e.target.value })}
                />
              </Grid>
              <Grid item md={4} sm={6} xs={12}>
                <label style={{ textAlign: "left" }}>สถานที่ไปราชการ</label>
                <TextField
                  style={{ marginTop: ".5rem" }}
                  margin="normal"
                  fullWidth
                  required
                  id=""
                  name=""
                  value={this.state.citizen_id}
                  onChange={(e) =>
                    this.setState({ citizen_id: e.target.value })
                  }
                />
              </Grid>
              <Grid item md={2} sm={6} xs={12}>
                <label style={{ textAlign: "left" }}>วัน/เดือน/ปี ที่ไป</label>
                <Select
                  style={{ marginTop: ".5rem" }}
                  fullWidth
                  required
                  id=""
                  name=""
                  value={this.state.department_table_uuid || ""}
                  onChange={(e) =>
                    this.setState({ department_table_uuid: e.target.value })
                  }
                ></Select>
              </Grid>
              <Grid item md={2} sm={6} xs={12}>
                <label style={{ textAlign: "left" }}>
                  วัน/เดือน/ปี ที่กลับ
                </label>
                <TextField
                  style={{ marginTop: ".5rem" }}
                  margin="normal"
                  fullWidth
                  required
                  id=""
                  name=""
                  value={this.state.contact_telephone}
                  onChange={(e) =>
                    this.setState({ contact_telephone: e.target.value })
                  }
                />
              </Grid>
              <Grid item md={1} sm={6} xs={12}>
                <label style={{ textAlign: "left" }}>รวม (กี่วัน)</label>
                <TextField
                  style={{ marginTop: ".5rem" }}
                  margin="normal"
                  fullWidth
                  required
                  value={this.state.contact_email}
                  id=""
                  name=""
                  onChange={(e) =>
                    this.setState({ contact_email: e.target.value })
                  }
                />
              </Grid>
              <Grid item md={3} sm={6} xs={12}>
                <label style={{ textAlign: "left" }}>ระยะทางไปกลับ</label>
                <TextField
                  style={{ marginTop: ".5rem" }}
                  margin="normal"
                  fullWidth
                  required
                  id=""
                  name=""
                  value={this.state.startdate}
                  onChange={(e) => this.setState({ startdate: e.target.value })}
                />
              </Grid>
              <Grid container spacing={1}>
                <Grid item md={5} sm={3} xs={3}></Grid>
                <Grid item md={1} sm={3} xs={3}>
                  <Button
                    fullWidth
                    color="success"
                    type="submit"
                    variant="contained"
                    // endIcon={<SendIcon />}
                    sx={{ margin: 2 }}
                    onClick={this._onSubmit}
                  >
                    บันทึก
                  </Button>
                </Grid>
                <Grid item md={1} sm={3} xs={3}>
                  <Button
                    fullWidth
                    color="error"
                    variant="contained"
                    component={Link}
                    to="/employee"
                    sx={{ margin: 2 }}
                  >
                    ยกเลิก
                  </Button>
                </Grid>
                <Grid item md={5} sm={3} xs={3}></Grid>
              </Grid>
            </Grid>
          </Card>
        </div>
      </>
    )
  }
}
