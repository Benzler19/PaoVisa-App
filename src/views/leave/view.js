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
  Menu,
  MenuItem,
  Avatar,
  Stack,
  Divider,
} from "@mui/material";
import DeleteIcon from "@mui/icons-material/Delete";
import EditIcon from "@mui/icons-material/Edit";
import AddIcon from "@mui/icons-material/Add";
import EventBusyIcon from "@mui/icons-material/EventBusy";
import DownloadIcon from "@mui/icons-material/Download";
import Swal from "sweetalert2";
import { Link } from "react-router-dom";
import { LeaveModel, AssignmentModel, DocumentStatusModel } from "../../models";
import icon_content from "../../assets/image/icon-content.png";
import icon_detail from "../../assets/image/icon-magnifying-glass.png";
import icon_download from "../../assets/image/download-pdf.png";
import dateFormat from "../../utils/date-format";
import ExportReport from "../../component/customComponent/report-pdf";
const leave_model = new LeaveModel();
const assignment_model = new AssignmentModel();
const status_model = new DocumentStatusModel();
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
      assignment: [],
      page: 0,
      rowsPerPage: 10,
      anchorEl: null,
      openPDF: false,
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

  handleClick = (event, row) => {
    this.setState({
      anchorEl: event.currentTarget,
      idLeaveSet: row.leave_table_uuid,
      // idAssignmentSet: assignmentRow.assignment_table_uuid,
      idDocStatusSet: row.document_status_table_uuid,
    });
  };

  handleClose = () => {
    this.setState({ anchorEl: null });
  };

  async componentDidMount() {
    this._fetchData();
    try {
      const draftData = await status_model.InitialDataStatusDraft();
      const status_draft = draftData[0].document_status_table_uuid;
      const completeData = await status_model.InitialDataStatusComplete();
      const status_complete = completeData[0].document_status_table_uuid;
      this.setState({
        status_draft,
        status_complete,
      });
    } catch (error) { }
  }
  _fetchData = (params = { pagination: this.state.pagination }) =>
    this.setState({ loading: true }, async () => {
      let leave = "";
      if (role_code === "R01") {
        leave = await leave_model.getLeaveTableList();
      } else {
        leave = await leave_model.getLeaveTableListById({
          primaryKey: employee_table_uuid,
        });
      }
      let assignment = await assignment_model.getAssignmentTableList();
      this.setState({
        leave,
        assignment,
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
          const promise = await leave_model.deleteLeaveTable({
            primaryKey: code,
          });
          // const promise2 = await assignment_model.deleteAssignmentTable({
          //   primaryKey: assignment,
          // });
          const [res] = await Promise.all([promise]);
          if (res) {
            Swal.fire({ title: "ลบรายการแล้ว !", text: "", icon: "success", showConfirmButton: false, timer: 1500 });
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

  openMenuItems() {
    const items = [];
    if (this.state.idDocStatusSet === this.state.status_draft) {
      items.push(
        <MenuItem key="edit" onClick={this.handleClose} component={Link} to={`/leave/update/${this.state.idLeaveSet}`} disableRipple>
          <EditIcon color="warning" />
          แก้ไขข้อมูล
        </MenuItem>,
        <Divider key="divider" />,
        <MenuItem
          key="delete"
          onClick={(e) => {
            this._onDelete(this.state.idLeaveSet, this.state.idAssignmentSet);
          }}
          disableRipple
        >
          <DeleteIcon color="error" />
          ลบข้อมูล
        </MenuItem>
      );
    }

    if (this.state.idDocStatusSet === this.state.status_complete) {
      items.push(
        <MenuItem key="cancel" component={Link} to={`/leave/cancel/${this.state.idLeaveSet}`} disableRipple onClick={this.handleClose}>
          <EventBusyIcon color="error" />
          ยกเลิกการลา
        </MenuItem>
      );
    }

    return items;
  }

  handleDownloadPDF = (event, row) => {
    this.setState({
      exportData: row,
      openPDF: true,
    }, () => {
      this.exportReportRef.dataPDF(this.state.exportData)
    });
  };


  render() {
    const { page, rowsPerPage, anchorEl, openPDF } = this.state;
    const open = Boolean(anchorEl);
    return (
      <>
        <div
          className="site-layout"
          style={{
            marginTop: "3rem",
            marginBottom: "3rem",
            padding: "0 30px",
          }}
        >
          {/* <ExportReport ref={(ref) => (this.exportReportRef = ref)} /> */}
          <Grid sx={{ textAlign: "right" }}>
            <Button variant="outlined" color="success" startIcon={<AddIcon />} component={Link} to="/leave/insert">
              เพิ่มข้อมูล
            </Button>
          </Grid>
          <Paper sx={{ width: "100%", overflow: "hidden" }}>
            <TableContainer sx={{ maxHeight: "100%" }}>
              <Table stickyHeader aria-label="sticky table">
                <TableHead>
                  <TableRow>
                  <TableCell align="center">ที่</TableCell>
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
                  {Array.isArray(this.state.leave) && Array.isArray(this.state.assignment)
                    ? this.state.leave.slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage).map((row, index) => {
                        // const assignmentRow = this.state.assignment[index];
                        const actualIndex = page * rowsPerPage + index + 1;
                        return (
                          <TableRow hover role="checkbox" tabIndex={0} key={index}>
                            <TableCell align="center">{`${actualIndex}`}</TableCell>
                            <TableCell align="center">{`${row.first_name} ${row.last_name}`}</TableCell>
                            <TableCell align="center">{dateFormat.formattedDate(row.startdate).formattedDateShort}</TableCell>
                            <TableCell align="center">{row.starttime}</TableCell>
                            <TableCell align="center">{dateFormat.formattedDate(row.enddate).formattedDateShort}</TableCell>
                            <TableCell align="center">{row.endtime}</TableCell>
                            <TableCell align="center">{row.leave_type}</TableCell>
                            <TableCell align="center">{row.status_name}</TableCell>
                            <TableCell align="center">
                              <Stack direction="row" spacing={2} alignItems="center" justifyContent="center">
                                {(row.document_status_table_uuid === this.state.status_draft ||
                                  row.document_status_table_uuid === this.state.status_complete) && (
                                  <>
                                    <Avatar
                                      alt="manage1"
                                      src={icon_content}
                                      aria-controls={open ? "menumanage" : undefined}
                                      aria-expanded={open ? "true" : undefined}
                                      aria-haspopup="true"
                                      onClick={(event) => this.handleClick(event, row)}
                                    />
                                  </>
                                )}
                              {row.document_status_table_uuid != this.state.status_draft &&
                                row.document_status_table_uuid != this.state.status_complete && (
                                  <>
                                    <Avatar alt="manage1" src={icon_content} />
                                  </>
                                )}

                              <Avatar alt="detail" src={icon_detail} component={Link} to={`/leave/detail/${row.leave_table_uuid}`} />
                              <Button>
                                <Avatar alt="download" src={icon_download} onClick={(event) => this.handleDownloadPDF(event, row)} />
                              </Button>
                            </Stack>
                            <Menu
                              id="menumanage"
                              anchorEl={anchorEl}
                              open={open}
                              onClose={this.handleClose}
                              anchorOrigin={{
                                vertical: "bottom",
                                horizontal: "left",
                              }}
                              transformOrigin={{
                                vertical: "top",
                                horizontal: "left",
                              }}
                            >
                              {this.openMenuItems()}
                            </Menu>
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
              count={this.state.leave.length}
              rowsPerPage={rowsPerPage}
              page={page}
              onPageChange={this.handleChangePage}
              onRowsPerPageChange={this.handleChangeRowsPerPage}
            />
          </Paper>
          {openPDF && (
            <ExportReport
              ref={(ref) => (this.exportReportRef = ref)}
              onClosePDF={() => this.setState({ openPDF: false })}
            />
          )}
        </div>
      </>
    );
  }
}

export default StickyHeadTable;
