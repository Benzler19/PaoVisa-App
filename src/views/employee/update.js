import React from "react"
import {
  Paper,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TablePagination,
  TableRow,
  Button,
  Grid,
  IconButton,
  Divider,
  Typography,
  Box,
  Card,
  TextField,
  Select,
  MenuItem,
} from "@mui/material"
import DeleteIcon from "@mui/icons-material/Delete"
import EditIcon from "@mui/icons-material/Edit"
import AddIcon from "@mui/icons-material/Add"
import { ContactModel, EmployeeModel } from "../../models"
import Swal from "sweetalert2"
import { Link } from "react-router-dom"
const employee_model = new EmployeeModel()
const contact_model = new ContactModel()

function createData(name, code, population, size) {
  const density = population / size
  return { name, code, population, size, density }
}

class Update extends React.Component {
  constructor(props) {
    super(props)
    this.state = {
      employee: [],
      DepartmentDropDown: [],
      page: 0,
      rowsPerPage: 10,
    }
  }

  async componentDidMount() {
    this._fetchData()
  }
  _fetchData = (params = { pagination: this.state.pagination }) =>
    this.setState({ loading: true }, async () => {
      let departmentDropDown = await employee_model.getDepartmentDropDown()
      // console.log(departmentDropDown)
      let { code } = this.props.match.params

      let employee = await employee_model.getEmployeeTableById({
        primaryKey: code,
      })
      const {
        employee_table_uuid,
        employee_code,
        first_name,
        last_name,
        birthday,
        citizen_id,
        department_table_uuid,
        startdate,
      } = employee

      let contact = await contact_model.getContactTableByEmployee({
        primaryKey: employee_table_uuid,
      })
      const {
        contact_table_uuid,
        contact_telephone,
        contact_email
      } = contact

      console.log("contact12334555",contact);
      
      this.setState({
        employee,
        contact,
        employee_table_uuid,
        contact_table_uuid,
        DepartmentDropDown: departmentDropDown,
        employee_code,
        first_name,
        last_name,
        birthday,
        citizen_id,
        department_table_uuid,
        contact_telephone,
        contact_email,
        startdate,
      })
    })

  _onSubmit = (e) => {
    e.preventDefault()
    const { history } = this.props
    const EmployeeObject = {
      employee_table_uuid : this.state.employee_table_uuid,
      employee_code: this.state.employee_code,
      first_name: this.state.first_name,
      last_name: this.state.last_name,
      birthday: this.state.birthday,
      citizen_id: this.state.citizen_id,
      department_table_uuid: this.state.department_table_uuid,
      startdate: this.state.startdate,
    }

    const contactObject ={
      contact_table_uuid : this.state.contact_table_uuid,
      contact_telephone: this.state.contact_telephone,
      contact_email: this.state.contact_email,
      ref_uuid: this.state.employee_table_uuid
    }
    console.log("EmployeeObject",EmployeeObject);
    console.log("contactObject",contactObject);
    Swal.fire({
      title: "คุณแน่ใจหรือไม่ ?",
      text: "ยืนยันแก้ไขรายการนี้",
      icon: "warning",
      showCancelButton: true,
    }).then(
      ({ value }) =>
        value &&
        this.setState({ loading: true }, async () => {
          try {
            const promise1 = employee_model.editEmployeeTable(EmployeeObject);
            const promise2 = contact_model.editContactTable(contactObject);
            const [res1, res2] = await Promise.all([promise1, promise2]);
            
            if (res1 && res2) {
              Swal.fire({
                title: "แก้ไขข้อมูลแล้ว !",
                text: "",
                icon: "success",
              }).then(() => {
                history.push("/employee");
              });
            } else {
              this.setState({ loading: false }, () => {
                Swal.fire({
                  title: "เกิดข้อผิดพลาด !",
                  text: "ไม่สามารถดำเนินการได้ !",
                  icon: "error",
                });
              });
            }
          } catch (error) {
            this.setState({ loading: false }, () => {
              Swal.fire({
                title: "เกิดข้อผิดพลาด !",
                text: "ไม่สามารถดำเนินการได้ !",
                icon: "error",
              });
            });
          }
        })
        
    )
  }

  render() {
    const { page, rowsPerPage } = this.state

    return (
      <div
        className="site-layout"
        style={{
          margin: "3rem",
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
                    แก้ไขข้อมูลพนักงาน
                  </label>
                </Grid>
              </Grid>

              <Grid container sx={{ padding: "1rem" }} spacing={1}>
                <Grid item md={3} sm={6} xs={12}>
                  <label style={{ textAlign: "left" }}>รหัสพนักงาน</label>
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
                <Grid item md={3} sm={6} xs={12}>
                  <label style={{ textAlign: "left" }}>ชื่อต้น</label>
                  <TextField
                    style={{ marginTop: ".5rem" }}
                    margin="normal"
                    fullWidth
                    required
                    id=""
                    name=""
                  />
                </Grid>
                <Grid item md={3} sm={6} xs={12}>
                  <label style={{ textAlign: "left" }}>ชื่อ</label>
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
                <Grid item md={3} sm={6} xs={12}>
                  <label style={{ textAlign: "left" }}>นามสกุล</label>

                  <TextField
                    style={{ marginTop: ".5rem" }}
                    margin="normal"
                    fullWidth
                    required
                    id=""
                    name=""
                    value={this.state.last_name}
                    onChange={(e) =>
                      this.setState({ last_name: e.target.value })
                    }
                  />
                </Grid>
                <Grid item md={3} sm={6} xs={12}>
                  <label style={{ textAlign: "left" }}>วันเกิด</label>
                  <TextField
                    type="date"
                    style={{ marginTop: ".5rem" }}
                    margin="normal"
                    fullWidth
                    required
                    id=""
                    name=""
                    value={this.state.birthday}
                    onChange={(e) =>
                      this.setState({ birthday: e.target.value })
                    }
                  />
                </Grid>
                <Grid item md={3} sm={6} xs={12}>
                  <label style={{ textAlign: "left" }}>รหัสบัตรประชาชน</label>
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
                <Grid item md={3} sm={6} xs={12}>
                  <label style={{ textAlign: "left" }}>แผนก</label>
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
                  >
                    {this.state.DepartmentDropDown.map((option) => (
                      <MenuItem key={option.value} value={option.value}>
                        {option.label}
                      </MenuItem>
                    ))}
                  </Select>
                </Grid>
                <Grid item md={3} sm={6} xs={12}>
                  <label style={{ textAlign: "left" }}>เบอร์โทร</label>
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
                <Grid item md={3} sm={6} xs={12}>
                  <label style={{ textAlign: "left" }}>Email</label>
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
                  <label style={{ textAlign: "left" }}>วันที่่เริ่มงาน</label>
                  <TextField
                    style={{ marginTop: ".5rem" }}
                    type="date"
                    margin="normal"
                    fullWidth
                    required
                    id=""
                    name=""
                    value={this.state.startdate}
                    onChange={(e) =>
                      this.setState({ startdate: e.target.value })
                    }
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
          </Box>
        </Paper>
      </div>
    )
  }
}

export default Update
