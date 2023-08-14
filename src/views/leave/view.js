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
import EventBusyIcon from '@mui/icons-material/EventBusy';
import Swal from "sweetalert2";
import { Link } from "react-router-dom";
import { LeaveModel, AssignmentModel } from "../../models";
const leave_model = new LeaveModel();
const assignment_model = new AssignmentModel();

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
      let assignment = await assignment_model.getAssignmentTableList();
      this.setState({
        leave,
        assignment,
      });
    });

  _onDelete = (code, assignment) => {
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
          const promise2 = await assignment_model.deleteAssignmentTable({
            primaryKey: assignment,
          });
          const [res1, res2] = await Promise.all([promise1, promise2]);
          if (res1 && res2) {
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
          margin: "3rem",
          padding: "0 30px",
        }}
      >
        <Grid sx={{ textAlign: "right" }}>
          <Button
            variant="contained"
            startIcon={<AddIcon />}
            component={Link}
            to="/leave/insert"
          >
            เพิ่มข้อมูล
          </Button>
        </Grid>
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
                {Array.isArray(this.state.leave) &&
                Array.isArray(this.state.assignment)
                  ? this.state.leave
                      .slice(
                        page * rowsPerPage,
                        page * rowsPerPage + rowsPerPage
                      )
                      .map((row, index) => {
                        const assignmentRow = this.state.assignment[index];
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
                              {row.startdate}
                            </TableCell>
                            <TableCell align="center">
                              {row.starttime}
                            </TableCell>
                            <TableCell align="center">{row.enddate}</TableCell>
                            <TableCell align="center">{row.endtime}</TableCell>
                            <TableCell align="center">
                              {row.leave_type}
                            </TableCell>
                            <TableCell align="center">
                              {row.status_name}
                            </TableCell>
                            <TableCell align="center">
                              {row.status_name !== "แบบร่าง" && (
                                <>
                                  <IconButton
                                    aria-label="search"
                                    color="disabled"
                                    title="ข้อมูลการลา"
                                    component={Link}
                                    to={`/leave/detail/${row.leave_table_uuid}`}
                                  >
                                    <SearchIcon />
                                  </IconButton> 
                                </>
                              )}
                              {row.status_name == "เสร็จสิ้น" && (
                                <>
                                  <IconButton
                                    aria-label="cancel"
                                    color="error"
                                    title="ยกเลิกการลา"
                                    component={Link}
                                    to={`/leave/cancel/${row.leave_table_uuid}`}
                                  >
                                    <EventBusyIcon />
                                  </IconButton> 
                                </>
                              )}

                              {row.status_name === "แบบร่าง" && (
                                <>
                                  <IconButton
                                    aria-label="edit"
                                    color="warning"
                                    title="แก้ไขข้อมูล"
                                    component={Link}
                                    to={`/leave/update/${row.leave_table_uuid}`}
                                  >
                                    <EditIcon />
                                  </IconButton>
                                  <IconButton
                                    aria-label="delete"
                                    color="error"
                                    title="ลบข้อมูล"
                                    onClick={(e) =>
                                      this._onDelete(
                                        row.leave_table_uuid,
                                        assignmentRow.assignment_table_uuid
                                      )
                                    }
                                  >
                                    <DeleteIcon />
                                  </IconButton>
                                </>
                              )}
                            </TableCell>
                            {/* <TableCell align="center">
                              {row.status_name}
                            </TableCell> */}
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
            count={this.state.leave.length}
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
