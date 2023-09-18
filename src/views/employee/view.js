import React from "react";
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
} from "@mui/material";
import DeleteIcon from "@mui/icons-material/Delete";
import EditIcon from "@mui/icons-material/Edit";
import AddIcon from "@mui/icons-material/Add";
import { EmployeeModel } from "../../models";
import Swal from "sweetalert2";
import { Link } from "react-router-dom";
import Authoring from "../../component/auth/Authoring";
import dateFormat from "../../utils/date-format";
import CircularProgress from "@mui/material/CircularProgress";
const employee_model = new EmployeeModel();
let user_local = localStorage.getItem("session-user");
const { employee_table_uuid, role_code } = JSON.parse(user_local);

function createData(name, code, population, size) {
  const density = population / size;
  return { name, code, population, size, density };
}

class StickyHeadTable extends React.Component {
  constructor(props) {
    super(props);
    this.state = {
      employee: [],
      page: 0,
      rowsPerPage: 10,
      loading: true,
    };
  }

  handleChangePage = (event, newPage) => {
    this.setState({ page: newPage });
  };

  handleChangeRowsPerPage = (event) => {
    this.setState({
      rowsPerPage: +event.target.value,
      page: 0,
    });
  };

  async componentDidMount() {
    setTimeout(() => {
      this.setState({ loading: false });
    }, 2000);
    this._fetchData();
  }
  _fetchData = (params = { pagination: this.state.pagination }) =>
    this.setState({ loading: true }, async () => {

      let employee = await employee_model.getEmployeeList();
      this.setState({
        employee,
      });
    });

  _onDelete = (code) => {
    Swal.fire({
      title: "คุณแน่ใจหรือไม่ ?",
      text: "ยืนยันลบรายการนี้",
      icon: "warning",
      showCancelButton: true,
    }).then(
      ({ value }) =>
        value &&
        this.setState({ loading: true }, async () => {
          const res = await employee_model.deleteEmployeeTable({
            primaryKey: code,
          });
          if (res) {
            Swal.fire({
              title: "ลบรายการแล้ว !",
              text: "",
              icon: "success",
              showConfirmButton: false,
              timer: 1500,
            });
            this._fetchData();
          } else {
            this.setState(
              {
                loading: false,
              },
              () => {
                Swal.fire({
                  title: "เกิดข้อผิดพลาด !",
                  text: "ไม่สามารถดำเนินการได้ !",
                  icon: "error",
                });
              }
            );
          }
        })
    );
  };

  render() {
    const { page, rowsPerPage, loading } = this.state;

    return (
      <>
        {/* {loading && <Authoring />} */}
        <div
          className="site-layout"
          style={{ margin: "3rem", padding: "0 30px" }}
        >
          <Grid sx={{ textAlign: "right" }}>
            <Button
              variant="contained"
              startIcon={<AddIcon />}
              component={Link}
              to="/employee/insert"
            >
              เพิ่มข้อมูล
            </Button>
          </Grid>
          <Paper sx={{ width: "100%", overflow: "hidden" }}>
            {loading && (
              <div
                style={{
                  position: "absolute",
                  top: 0,
                  left: 0,
                  right: 0,
                  bottom: 0,
                  zIndex: 1,
                  backgroundColor: "rgba(255, 255, 255, 0.5)",
                  display: "flex",
                  justifyContent: "center",
                  alignItems: "center",
                }}
              >
                <CircularProgress />
              </div>
            )}
            <TableContainer sx={{ maxHeight: "100%" }}>
              <Table stickyHeader aria-label="sticky table">
                <TableHead>
                  <TableRow>
                    <TableCell align="center">ชื่อ-สกุล</TableCell>
                    <TableCell align="center">สังกัดสำนัก/กอง</TableCell>
                    <TableCell align="center">แผนก</TableCell>
                    <TableCell align="center">ตำแหน่ง</TableCell>
                    <TableCell align="center">ประเภทบุคลากร</TableCell>
                    <TableCell align="center">จัดการ</TableCell>
                  </TableRow>
                </TableHead>
                <TableBody>
                  {Array.isArray(this.state.employee)
                    ? this.state.employee
                        .slice(
                          page * rowsPerPage,
                          page * rowsPerPage + rowsPerPage
                        )
                        .map((row, index) => {
                          return (
                            <TableRow
                              hover
                              role="checkbox"
                              tabIndex={0}
                              key={index}
                            >
                              <TableCell align="center">
                                {`${row.first_name} ${row.last_name}`}
                              </TableCell>
                              <TableCell align="center">
                                {row.bureaus_name}
                              </TableCell>
                              <TableCell align="center">
                                {row.department_name}
                              </TableCell>
                              <TableCell align="center">
                                {row.description}
                              </TableCell>
                              <TableCell align="center">
                                {row.employee_type === 1
                                  ? "ข้าราชการ"
                                  : row.employee_type === 2
                                  ? "พนักงานจ้างทั่วไป"
                                  : row.employee_type === 3
                                  ? "พนักงานจ้างตามภารกิจ"
                                  : ""}
                              </TableCell>
                              <TableCell align="center">
                                <IconButton
                                  aria-label="edit"
                                  color="warning"
                                  title="แก้ไขข้อมูล"
                                  component={Link}
                                  to={`/employee/update/${row.employee_table_uuid}`}
                                >
                                  <EditIcon />
                                </IconButton>
                                <IconButton
                                  aria-label="delete"
                                  color="error"
                                  title="ลบข้อมูล"
                                  onClick={(e) =>
                                    this._onDelete(row.employee_table_uuid)
                                  }
                                >
                                  <DeleteIcon />
                                </IconButton>
                              </TableCell>
                            </TableRow>
                          );
                        })
                    : ""}
                </TableBody>
              </Table>
            </TableContainer>
            <TablePagination
              rowsPerPageOptions={[10, 25, 100]}
              component="div"
              count={this.state.employee.length}
              rowsPerPage={rowsPerPage}
              page={page}
              onPageChange={this.handleChangePage}
              onRowsPerPageChange={this.handleChangeRowsPerPage}
            />
          </Paper>
        </div>
      </>
    );
  }
}

export default StickyHeadTable;
