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
  Avatar,
  Stack,
} from "@mui/material";
import DeleteIcon from "@mui/icons-material/Delete";
import EditIcon from "@mui/icons-material/Edit";
import AddIcon from "@mui/icons-material/Add";
import SearchIcon from "@mui/icons-material/Search";
import Swal from "sweetalert2";
import icon_detail from "../../assets/image/icon-magnifying-glass.png";
import { Link } from "react-router-dom";
import {
  LeaveModel,
  AssignmentModel,
  employeeModel,
  EmployeeModel,
} from "../../models";
import dateFormat from "../../utils/date-format";
const leave_model = new LeaveModel();
const assignment_model = new AssignmentModel();
const employee_model = new EmployeeModel();
let user_local = localStorage.getItem("session-user");
const { employee_table_uuid } = JSON.parse(user_local);

function createData(name, code, population, size) {
  const density = population / size;
  return { name, code, population, size, density };
}

class StickyHeadTable extends React.Component {
  constructor(props) {
    super(props);
    this.state = {
      leave: [],
      assignment: [],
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
      let leave = await leave_model.getLeaveTableList();
      let assignment = await assignment_model.getAssignmentTableByEmployee({
        primaryKey: employee_table_uuid,
      });
      let employeeDropdown = await employee_model.getEmployeeDropDown();
      this.setState({
        leave,
        assignment,
        employeeDropdown,
      });
    });

  getEmployeeLabel = (dispatcher) => {
    const selectedOption = this.state.employeeDropdown.find(
      (option) => option.value === dispatcher
    );
    return selectedOption ? selectedOption.label : "";
  };

  //    _onClick = (event, row) => {
  //         this.setState({
  //             leave_table_uuid: row.leave_table_uuid,
  //         });
  //         console.log("row.leave_table_uuid",row.leave_table_uuid);
  //       };

  _onSubmit = (e, row) => {
    e.preventDefault();
    const { history } = this.props;
    const AssignmentObject = {
      assignment_table_uuid: row.assignment_table_uuid,
      employee_table_uuid: row.employee_table_uuid,
      assignment_name: row.assignment_name,
      assignment_date: row.assignment_date,
      description: row.description,
      leave_table_uuid: row.leave_table_uuid,
      accept: true,
    };
    Swal.fire({
      title: "คุณแน่ใจหรือไม่ ?",
      text: "ยืนยันการรับมอบหมายงาน",
      icon: "warning",
      showCancelButton: true,
    }).then(
      ({ value }) =>
        value &&
        this.setState({ loading: true }, async () => {
          try {
            const promise =
              assignment_model.editAssignmentTable(AssignmentObject);
            const [res] = await Promise.all([promise]);
            //   const { code, error_message, message } = res
            if (res) {
              Swal.fire({
                title: "รับการมอบหมายงานแล้ว !",
                text: "",
                icon: "success",
                showConfirmButton: false,
                timer: 1500,
              }).then(() => {
                history.push("/assignment");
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
    );
  };

  render() {
    const { page, rowsPerPage } = this.state;

    return (
      <div
        className="site-layout"
        style={{
          margin: "3rem",
          padding: "0 30px",
        }}
      >
        <Paper sx={{ width: "100%", overflow: "hidden" }}>
          <TableContainer sx={{ maxHeight: "100%" }}>
            <Table stickyHeader aria-label="sticky table">
              <TableHead>
                <TableRow>
                <TableCell align="center">ที่</TableCell>
                  <TableCell align="center">ผู้มอบหมายงาน</TableCell>
                  <TableCell align="center">วันที่มอบหมาย</TableCell>
                  <TableCell align="center">งานที่มอบหมาย</TableCell>
                  <TableCell align="center">รายละเอียด</TableCell>
                  <TableCell align="center">สถานะการมอบหมาย</TableCell>
                  <TableCell align="center">จัดการ</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {Array.isArray(this.state.assignment)
                  ? this.state.assignment
                      .slice(
                        page * rowsPerPage,
                        page * rowsPerPage + rowsPerPage
                      )
                      .map((row, index) => {
                        const actualIndex = page * rowsPerPage + index + 1;
                        return (
                          <TableRow
                            hover
                            role="checkbox"
                            tabIndex={0}
                            key={index}
                          >
                            <TableCell align="center">{`${actualIndex}`}</TableCell>
                            <TableCell align="center">
                              {/* {`${row.first_name} ${row.last_name}`} */}
                              {`${
                                row.dispatcher_name
                                  ? this.getEmployeeLabel(row.dispatcher_name)
                                  : ""
                              } `}
                            </TableCell>
                            <TableCell align="center">
                              {
                                dateFormat.formattedDate(row.assignment_date)
                                  .formattedDateShort
                              }
                            </TableCell>
                            <TableCell align="center">
                              {row.assignment_name}
                            </TableCell>
                            <TableCell align="center">
                              {row.description}
                            </TableCell>
                            <TableCell align="center">
                              {row.accept === false
                                ? "ยังไม่รับการมอบหมาย"
                                : "รับการมอบหมายแล้ว"}
                            </TableCell>
                            <TableCell align="center">
                              <Stack
                                direction="row"
                                spacing={1}
                                alignItems="center"
                                justifyContent="center"
                              >
                                {row.accept === false ? (
                                  <Button
                                    // fullWidth
                                    color="success"
                                    type="submit"
                                    variant="outlined"
                                    // endIcon={<SendIcon />}
                                    sx={{ margin: 2 }}
                                    //   onClick={this._onSubmit}
                                    onClick={(e) => this._onSubmit(e, row)}
                                  >
                                    ยืนยัน
                                  </Button>
                                ) : (
                                  ""
                                )}
                                <Avatar
                                  alt="detail"
                                  src={icon_detail}
                                  component={Link}
                                  to={`/assignment/detail/${row.leave_table_uuid}`}
                                />
                              </Stack>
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
            count={this.state.assignment.length}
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
