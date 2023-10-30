import React from "react";
import Resizer from "react-image-file-resizer";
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
} from "@mui/material";
import { Calendar } from "primereact/calendar";
import DeleteIcon from "@mui/icons-material/Delete";
import EditIcon from "@mui/icons-material/Edit";
import AddIcon from "@mui/icons-material/Add";
import CloudUploadOutlinedIcon from "@mui/icons-material/CloudUploadOutlined";
import { UserModel, RoleModel, EmployeeModel } from "../../models";
import Swal from "sweetalert2";
import dateFormat from "../../utils/date-format";
import { Link } from "react-router-dom";
const user_model = new UserModel();
const role_model = new RoleModel();
const employee_model = new EmployeeModel();

function createData(name, code, population, size) {
  const density = population / size;
  return { name, code, population, size, density };
}

class Detail extends React.Component {
  constructor(props) {
    super(props);
    this.state = {
      roleDropdown: [],
      employeeDropdown: [],
      page: 0,
      rowsPerPage: 10,
    };
  }

  async componentDidMount() {
    this._fetchData();
  }
  _fetchData = (params = { pagination: this.state.pagination }) =>
    this.setState({ loading: true }, async () => {
      let roleDropdown = await role_model.getRoleDropdown();
      let employeeDropdown = await employee_model.getEmployeeDropDown();
      let { code } = this.props.match.params;
      let user = await user_model.getUserTableById({
        primaryKey: code
      })
      const {
        user_table_uuid,
        user_code,
        user_name,
        user_password,
        role_table_uuid,
        employee_table_uuid,
      } = user;
      console.log('user', user)
      this.setState({
        roleDropdown,
        employeeDropdown,
        user_table_uuid,
        user_name,
        user_password,
        role_table_uuid,
        employee_table_uuid,
      });
    });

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
                    ข้อมูลผู้ใช้
                  </label>
                </Grid>
              </Grid>

              <Grid container sx={{ padding: "1rem" }} spacing={1}>
                <Grid item md={3} sm={6} xs={12}>
                  <label style={{ textAlign: "left" }}>ชื่อผู้ใช้</label>
                  <TextField
                    style={{ marginTop: ".5rem" }}
                    margin="normal"
                    fullWidth
                    required
                    id=""
                    name=""
                    value={this.state.user_name}
                    onChange={(e) =>
                      this.setState({ user_name: e.target.value })
                    }
                    disabled
                  />
                </Grid>
                <Grid item md={3} sm={6} xs={12}>
                  <label style={{ textAlign: "left" }}>ระดับผู้ใช้งาน</label>
                  <Select
                    style={{ marginTop: ".5rem" }}
                    fullWidth
                    required
                    id=""
                    name=""
                    value={this.state.role_table_uuid || ""}
                    onChange={(e) =>
                      this.setState({ role_table_uuid: e.target.value })
                    }
                    disabled
                  >
                    {this.state.roleDropdown.map((option) => (
                      <MenuItem key={option.value} value={option.value}>
                        {option.label}
                      </MenuItem>
                    ))}
                  </Select>
                </Grid>
                <Grid item md={3} sm={6} xs={12}>
                  <label style={{ textAlign: "left" }}>บุคลากร</label>
                  <Select
                    style={{ marginTop: ".5rem" }}
                    fullWidth
                    required
                    id=""
                    name=""
                    value={this.state.employee_table_uuid || ""}
                    onChange={(e) =>
                      this.setState({ employee_table_uuid: e.target.value })
                    }
                    disabled
                  >
                    {this.state.employeeDropdown.map((option) => (
                      <MenuItem key={option.value} value={option.value}>
                        {option.label}
                      </MenuItem>
                    ))}
                  </Select>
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
                    to="/user"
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

export default Detail;
