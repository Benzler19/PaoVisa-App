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
import { EmployeeModel } from "../../models"
import Swal from "sweetalert2"
import { Link } from "react-router-dom"
import { LeaveModel } from "../../models"
const leave_model = new LeaveModel()

function createData(name, code, population, size) {
  const density = population / size
  return { name, code, population, size, density }
}

class Update extends React.Component {
  constructor(props) {
    super(props)
    this.state = {
      leave: [],
      LeaveTypeDropDown: [],
      DocumentStatusDropDown: [],
      page: 0,
      rowsPerPage: 10,
    }
  }

  async componentDidMount() {
    this._fetchData()
  }
  _fetchData = (params = { pagination: this.state.pagination }) =>
    this.setState({ loading: true }, async () => {
      let leavetypeDropDown = await leave_model.getLeaveTypeDropDown()
      let documentstatusDropDown = await leave_model.getDocumentStatusDropDown()
      let { code } = this.props.match.params

      let leave = await leave_model.getLeaveTableById({
        primaryKey: code,
      })
      const {
        leave_table_uuid,
        leave_type_table_uuid,
        startdate,
        enddate,
        starttime,
        endtime,
        employee_table_uuid,
        first_name,
        last_name,
        document_status_table_uuid,
        description,
      } = leave

      this.setState({
        LeaveTypeDropDown: leavetypeDropDown,
        DocumentStatusDropDown: documentstatusDropDown,
        leave,
        leave_table_uuid,
        leave_type_table_uuid,
        startdate,
        enddate,
        starttime,
        endtime,
        employee_table_uuid,
        first_name,
        last_name,
        document_status_table_uuid,
        description,
      })
    })

  _onSubmit = (e) => {
    e.preventDefault()
    const { history } = this.props
    const LeaveObject = {
        leave_table_uuid: this.state.leave_table_uuid,
        leave_type_table_uuid: this.state.leave_type_table_uuid,
        startdate: this.state.startdate,
        enddate: this.state.enddate,
        starttime: this.state.starttime,
        endtime: this.state.endtime,
        employee: this.state.employee_table_uuid,
        first_name: this.state.first_name,
        last_name: this.state.last_name,
        document_status_table_uuid: this.state.document_status_table_uuid,
        description: this.state.description,
    }
    console.log("LeaveObject",LeaveObject);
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
                const res = leave_model.editLeaveTable(LeaveObject);
            
        //   const { code, error_message, message } = res
            if (res !== 400) {
                Swal.fire({
                    title: "แก้ไขรายการแล้ว !",
                    text: "",
                    icon: "success", 
                }).then(() => {
                    history.push("/leave")
                })
            } else {
                this.setState({ loading: false }, () => {
                    Swal.fire({
                        title: "เกิดข้อผิดพลาด !",
                        text: "ไม่สามารถดำเนินการได้ !",
                        icon: "error",
                })
              }
            )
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
              {/* <Typography>แก้ไขข้อมูลพนักงาน</Typography> */}
              <Grid sx={{ paddingTop: "1rem" }} container spacing={1}>
                <Grid item xs={12}>
                  <label
                    style={{
                      marginTop: "1rem",
                      marginLeft: "1rem",
                      fontSize: "20px",
                    }}
                  >
                    แก้ไขข้อมูลการลา
                  </label>
                </Grid>
              </Grid>
              <Grid container sx={{ padding: "1rem" }} spacing={1}>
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
                  <label style={{ textAlign: "left" }}>วันที่ลาเริ่มต้น</label>
                  <TextField
                    type="date"
                    style={{ marginTop: ".5rem" }}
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
                <Grid item md={3} sm={6} xs={12}>
                  <label style={{ textAlign: "left" }}>วันที่ลาสิ้นสุด</label>
                  <TextField
                    type="date"
                    style={{ marginTop: ".5rem" }}
                    margin="normal"
                    fullWidth
                    required
                    id=""
                    name=""
                    value={this.state.enddate}
                    onChange={(e) =>
                      this.setState({ enddate: e.target.value })
                    }
                  />
                </Grid>
                <Grid item md={3} sm={6} xs={12}>
                  <label style={{ textAlign: "left" }}>เวลาลาเริ่มต้น</label>
                  <TextField
                    style={{ marginTop: ".5rem" }}
                    margin="normal"
                    fullWidth
                    required
                    id=""
                    name=""
                    value={this.state.starttime}
                    onChange={(e) =>
                      this.setState({ starttime: e.target.value })
                    }
                  />
                </Grid>
                <Grid item md={3} sm={6} xs={12}>
                  <label style={{ textAlign: "left" }}>เวลาลาสิ้นสุด</label>
                  <TextField
                    style={{ marginTop: ".5rem" }}
                    margin="normal"
                    fullWidth
                    required
                    id=""
                    name=""
                    value={this.state.endtime}
                    onChange={(e) =>
                      this.setState({ endtime: e.target.value })
                    }
                  />
                </Grid>
                <Grid item md={3} sm={6} xs={12}>
                  <label style={{ textAlign: "left" }}>ประเภทการลา</label>
                  <Select
                    style={{ marginTop: ".5rem" }}
                    fullWidth
                    required
                    id=""
                    name=""
                    value={this.state.leave_type_table_uuid || ""}
                    onChange={(e) =>
                      this.setState({ leave_type_table_uuid: e.target.value })
                    }
                  >
                    {this.state.LeaveTypeDropDown.map((option) => (
                      <MenuItem key={option.value} value={option.value}>
                        {option.label}
                      </MenuItem>
                    ))}
                  </Select>
                </Grid>
                <Grid item md={3} sm={6} xs={12}>
                  <label style={{ textAlign: "left" }}>สาเหตุการลา</label>
                  <TextField
                    style={{ marginTop: ".5rem" }}
                    margin="normal"
                    fullWidth
                    required
                    id=""
                    name=""
                    value={this.state.description}
                    onChange={(e) =>
                      this.setState({ description: e.target.value })
                    }
                  />
                </Grid>
                <Grid item md={3} sm={6} xs={12}>
                  <label style={{ textAlign: "left" }}>สถานะเอกสาร</label>
                  <Select
                    style={{ marginTop: ".5rem" }}
                    fullWidth
                    required
                    id=""
                    name=""
                    value={this.state.document_status_table_uuid || ""}
                    onChange={(e) =>
                      this.setState({ document_status_table_uuid: e.target.value })
                    }
                  >
                    {this.state.DocumentStatusDropDown.map((option) => (
                      <MenuItem key={option.value} value={option.value}>
                        {option.label}
                      </MenuItem>
                    ))}
                  </Select>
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
                      to="/leave"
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
