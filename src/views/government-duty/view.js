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
import { LeaveModel, DocumentStatusModel, OfficialDutyModel, GovernmentDutyModel } from "../../models";
import icon_content from "../../assets/image/icon-content.png";
import icon_detail from "../../assets/image/icon-magnifying-glass.png";
import icon_download from "../../assets/image/download-pdf.png";
import dateFormat from "../../utils/date-format";
import ExportReport from "../../component/report-pdf/official-duty-report";
const leave_model = new LeaveModel();
const status_model = new DocumentStatusModel();
const official_duty_model = new OfficialDutyModel();
const government_duty_model = new GovernmentDutyModel();
let user_local = localStorage.getItem("session-user");
const { employee_table_uuid, role_code } = JSON.parse(user_local);

function createData(name, code, population, size) {
  const density = population / size;
  return { name, code, population, size, density };
}
class View extends React.Component {
  constructor(props) {
    super(props);
    this.state = {
      governmentDuty: [],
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
    console.log("row.offcial_duty_table_uuid", row.government_duty_table_uuid);
    this.setState({
      anchorEl: event.currentTarget,
      idGovernmentDutySet: row.government_duty_table_uuid,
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
    } catch (error) {}
  }
  _fetchData = (params = { pagination: this.state.pagination }) =>
    this.setState({ loading: true }, async () => {
      //   let offcialDuty = "";
      //   if (role_code === "R01") {
      //     offcialDuty = await offcial_duty_model.getOfficialDutyTableList();
      //   } else {
      //     offcialDuty = await offcial_duty_model.getOfficialDutyTableListById({
      //       primaryKey: employee_table_uuid,
      //     });
      //   }
      let governmentDuty = await government_duty_model.getGovernmentDutyTableList();
      console.log('governmentDuty', governmentDuty)
      this.setState({
        governmentDuty,
        // assignment,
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
          const res = await government_duty_model.deleteGovernmentDutyTable({
            primaryKey: code,
          });
          // const promise2 = await assignment_model.deleteAssignmentTable({
          //   primaryKey: assignment,
          // });
          //   const [res] = await Promise.all([promise]);
          if (!res.error) {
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
        <MenuItem key="edit" onClick={this.handleClose} component={Link} to={`/official-duty/update/${this.state.idGovernmentDutySet}`} disableRipple>
          <EditIcon color="warning" />
          แก้ไขข้อมูล
        </MenuItem>,
        <Divider key="divider" />,
        <MenuItem
          key="delete"
          onClick={(e) => {
            this._onDelete(this.state.idGovernmentDutySet);
          }}
          disableRipple
        >
          <DeleteIcon color="error" />
          ลบข้อมูล
        </MenuItem>
      );
    }

    // if (this.state.idDocStatusSet === this.state.status_complete) {
    //   items.push(
    //     <MenuItem key="cancel" component={Link} to={`/leave/cancel/${this.state.idLeaveSet}`} disableRipple onClick={this.handleClose}>
    //       <EventBusyIcon color="error" />
    //       ยกเลิกการลา
    //     </MenuItem>
    //   );
    // }

    return items;
  }

  handleDownloadPDF = (event, row) => {
    this.setState(
      {
        exportData: row,
        openPDF: true,
      },
      () => {
        this.exportReportRef.dataPDF(this.state.exportData);
      }
    );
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
            <Button variant="outlined" color="success" startIcon={<AddIcon />} component={Link} to="/government-duty/insert">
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
                    <TableCell align="center">ตั้งแต่วันที่</TableCell>
                    <TableCell align="center">ถึงวันที่</TableCell>
                    <TableCell align="center">ตั้งแต่เวลา</TableCell>
                    <TableCell align="center">ถึงเวลา</TableCell>
                    <TableCell align="center">ไปราชการเพื่อ</TableCell>
                    <TableCell align="center">สถานที่</TableCell>
                    <TableCell align="center">สถานะเอกสาร</TableCell>
                    <TableCell align="center">จัดการ</TableCell>
                  </TableRow>
                </TableHead>
                <TableBody>
                  {Array.isArray(this.state.governmentDuty)
                    ? this.state.governmentDuty.slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage).map((row, index) => {
                        const actualIndex = page * rowsPerPage + index + 1;
                        return (
                          <TableRow hover role="checkbox" tabIndex={0} key={index}>
                            <TableCell align="center">{`${actualIndex}`}</TableCell>
                            {/* <TableCell align="center">{`${row.first_name} ${row.last_name}`}</TableCell>
                            <TableCell align="center">{dateFormat.formattedDate(row.start_date).formattedDateShort}</TableCell>
                            <TableCell align="center">{dateFormat.formattedDate(row.end_date).formattedDateShort}</TableCell>
                            <TableCell align="center">{row.start_time}</TableCell>
                            <TableCell align="center">{row.end_time}</TableCell>
                            <TableCell align="center">{row.reason_official_duty}</TableCell>
                            <TableCell align="center">{row.location_name}</TableCell>
                            <TableCell align="center">{row.status_name}</TableCell> */}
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

                                {/* <Avatar alt="detail" src={icon_detail} component={Link} to={`/leave/detail/${row.leave_table_uuid}`} /> */}
                                <Avatar alt="download" src={icon_download} onClick={(event) => this.handleDownloadPDF(event, row)} />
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
              count={this.state.governmentDuty.length}
              rowsPerPage={rowsPerPage}
              page={page}
              onPageChange={this.handleChangePage}
              onRowsPerPageChange={this.handleChangeRowsPerPage}
            />
          </Paper>
          {openPDF && <ExportReport ref={(ref) => (this.exportReportRef = ref)} onClosePDF={() => this.setState({ openPDF: false })} />}
        </div>
      </>
    );
  }
}

export default View;
