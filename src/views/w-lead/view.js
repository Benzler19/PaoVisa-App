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
import SearchIcon from "@mui/icons-material/Search";
import Swal from "sweetalert2";
import { Link } from "react-router-dom";
import { LeaveModel, AssignmentModel, EmployeeModel } from "../../models";
import dateFormat from "../../utils/date-format";
const leave_model = new LeaveModel();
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
      leave: [],
      statusforlead: [],
      page: 0,
      rowsPerPage: 10,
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
    this._fetchData();
  }
  _fetchData = (params = { pagination: this.state.pagination }) =>
    this.setState({ loading: true }, async () => {
      let employee = await employee_model.getEmployeeTableById({
        primaryKey: employee_table_uuid
      })
      let statusforlead = await leave_model.getLeaveTableListWaitFromLead({
        primaryKey: employee.department_table_uuid
      });
      this.setState({
        statusforlead,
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
          const promise1 = await leave_model.deleteLeaveTable({
            primaryKey: code,
          });
          const [res1] = await Promise.all([promise1]);
          if (res1) {
            Swal.fire({ title: "ลบรายการแล้ว !", text: "", icon: "success" });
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
          <TableContainer sx={{ maxHeight: "100%" }}>
            <Table stickyHeader aria-label="sticky table">
              <TableHead>
                <TableRow>
                  <TableCell align="center">ชื่อ-สกุล</TableCell>
                  <TableCell align="center">วันที่ลาเริ่มต้น</TableCell>
                  <TableCell align="center">เวลาลาเริ่มต้น</TableCell>
                  <TableCell align="center">วันที่ลาสิ้นสุด</TableCell>
                  <TableCell align="center">เวลาลาสิ้นสุด</TableCell>
                  <TableCell align="center">ประเภทการลา</TableCell>
                  <TableCell align="center">สถานะเอกสาร</TableCell>
                  <TableCell align="center">จัดการ</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {Array.isArray(this.state.statusforlead)
                  ? this.state.statusforlead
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
                              {dateFormat.formattedDate(row.startdate).formattedDateShort}
                            </TableCell>
                            <TableCell align="center">
                              {row.starttime}
                            </TableCell>
                            <TableCell align="center">
                              {dateFormat.formattedDate(row.enddate).formattedDateShort}
                            </TableCell>
                            <TableCell align="center">{row.endtime}</TableCell>
                            <TableCell align="center">
                              {row.leave_type}
                            </TableCell>
                            <TableCell align="center">
                              {row.status_name}
                            </TableCell>
                            <TableCell align="center">
                              <IconButton
                                aria-label="edit"
                                color="warning"
                                title="ข้อมูลการลา"
                                component={Link}
                                to={`/w-lead/approve/${row.leave_table_uuid}`}
                              >
                                <EditIcon />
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
            count={this.state.statusforlead.length}
            rowsPerPage={rowsPerPage}
            page={page}
            onPageChange={this.handleChangePage}
            onRowsPerPageChange={this.handleChangeRowsPerPage}
          />
        </Paper>
      </div>
    );
  }
}

export default StickyHeadTable;
