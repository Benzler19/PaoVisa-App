import React from "react";
import Resizer from "react-image-file-resizer";
import { triggerBase64Download } from "react-base64-downloader";
import {
  Paper,
  Button,
  Grid,
  Box,
  Card,
  TextField,
  Select,
  MenuItem,
  Radio,
  RadioGroup,
  FormControlLabel,
  Autocomplete,
  CardContent,
  Typography,
} from "@mui/material";
import { Calendar } from "primereact/calendar";
import CloudUploadOutlinedIcon from "@mui/icons-material/CloudUploadOutlined";
import PhotoIcon from "@mui/icons-material/Photo";
import Swal from "sweetalert2";
import { Link } from "react-router-dom";
import dateFormat from "../../utils/date-format";
import { LeaveModel, DocumentStatusModel, EmployeeModel, AssignmentModel, AddressModel, ContactModel, AttachmentModel } from "../../models";
import { ContactEmergency } from "@mui/icons-material";
import { ContactDialog, ConfirmPasswordDialog } from "../../component/customComponent";
const leave_model = new LeaveModel();
const status_draft_model = new DocumentStatusModel();
const employee_model = new EmployeeModel();
const assignment_model = new AssignmentModel();
const address_model = new AddressModel();
const contact_model = new ContactModel();
const attachment_model = new AttachmentModel();

function createData(name, code, population, size) {
  const density = population / size;
  return { name, code, population, size, density };
}

class Update extends React.Component {
  constructor(props) {
    super(props);
    this.state = {
      leave: [],
      LeaveTypeDropDown: [],
      page: 0,
      rowsPerPage: 10,
      EmployeeDropDown: [],
      sub_district: [],
      district: [],
      province: [],
      zip_code: [],
      selectedValue: "",
      isDialogOpen: false,
      isSecondDialogOpen: false,
      isConfirmDialogOpen: false,
    };
  }

  async componentDidMount() {
    this._fetchData();
  }
  _fetchData = (params = { pagination: this.state.pagination }) =>
    this.setState({ loading: true }, async () => {
      let leavetypeDropDown = await leave_model.getLeaveTypeDropDown();
      let employeeDropDown = await employee_model.getEmployeeDropDown();
      let statusdraft = await status_draft_model.InitialDataStatusDraft();
      const { status_name, status_code, document_status_table_uuid } = statusdraft[0];
      let { code } = this.props.match.params;
      let leave = await leave_model.getLeaveTableById({
        primaryKey: code,
      });
      const {
        leave_table_uuid,
        leave_type_table_uuid,
        leave_type,
        startdate,
        enddate,
        starttime,
        endtime,
        employee_table_uuid,
        department_table_uuid,
        first_name,
        last_name,
        description,
        day_diff: leaveDay,
        contact_table_uuid,
      } = leave;
      const year = new Date(leave.startdate).getFullYear();
      const { sumDayLeave } = await leave_model.initialDataDayOfLeave({
        primaryKey: employee_table_uuid,
        year: year,
        startdate: startdate,
      });
      const totalDayLeave = sumDayLeave + leaveDay;
      let assignment = await assignment_model.getAssignmentTableByLeave({
        primaryKey: code,
      });
      const {
        assignment_table_uuid,
        employee_table_uuid: employee_assignment_uuid,
        assignment_name,
        assignment_date,
        description: assignment_description,
      } = assignment;
      let contactData = await contact_model.getContactTableByLeave({
        primaryKey: contact_table_uuid,
      });
      let attachment = await attachment_model.getAttachmentTableByLeave({
        ref_uuid: code,
      });
      const { attachment_table_uuid, ref_uuid, file_content, ref_type } = attachment;
      this.setState({
        EmployeeDropDown: employeeDropDown,
        LeaveTypeDropDown: leavetypeDropDown,
        leave,
        assignment,
        statusdraft,
        status_name,
        status_code,
        leave_table_uuid,
        leave_type_table_uuid,
        leave_type,
        startdate,
        enddate,
        starttime,
        endtime,
        leaveDay,
        totalDayLeave,
        employee_table_uuid,
        department_table_uuid,
        first_name,
        last_name,
        document_status_table_uuid,
        description,
        assignment_table_uuid,
        employee_assignment_uuid,
        assignment_name,
        assignment_date,
        assignment_description,
        attachment_table_uuid,
        file_content,
        ref_uuid,
        ref_type,
        base64StringFirst: attachment.file_content,
        sumDayLeave,
        contact_table_uuid: contactData.contact ? contactData.contact.contact_table_uuid : "",
        address_table_uuid: contactData.address ? contactData.address.address_table_uuid : "",
        address_detail: contactData.address ? contactData.address.address_detail : "",
        sub_district: contactData.address ? contactData.address.name_th : "",
        district: contactData.address ? contactData.address.district_name_th : "",
        province: contactData.address ? contactData.address.name : "",
        zip_code: contactData.address ? contactData.address.zip_code : "",
        telephone: contactData.contact ? contactData.contact.contact_telephone : "",
        email: contactData.contact ? contactData.contact.contact_telephone : "",
      });
    });

  _handleSubmit = async (submit) => {
    const { history } = this.props;
    const actionText = submit ? "ยืนยันส่งเอกสาร" : "ยืนยันแก้ไขรายการนี้";
    const confirmText = submit ? "ยืนยันส่งเอกสารหรือไม่ ?" : "คุณแน่ใจหรือไม่ ?";
    const LeaveObject = {
      leave_table_uuid: this.state.leave_table_uuid,
      leave_type_table_uuid: this.state.leave_type_table_uuid,
      startdate: dateFormat.dateFormat.toFormat(this.state.startdate, "YYYY-MM-DD"),
      enddate: dateFormat.dateFormat.toFormat(this.state.enddate, "YYYY-MM-DD"),
      starttime: this.state.starttime,
      endtime: this.state.endtime,
      employee_table_uuid: this.state.employee_table_uuid,
      document_status_table_uuid: this.state.document_status_table_uuid,
      description: this.state.description,
      day_diff: this.state.leaveDay,
      contact_table_uuid: this.state.contact_table_uuid,
    };
    const AssignmentObject = {
      assignment_table_uuid: this.state.assignment_table_uuid,
      employee_table_uuid: this.state.employee_assignment_uuid,
      assignment_name: this.state.assignment_name,
      assignment_date: dateFormat.dateFormat.toFormat(this.state.assignment_date, "YYYY-MM-DD"),
      description: this.state.assignment_description,
      leave_table_uuid: this.state.leave_table_uuid,
    };
    const AttachmentObject = {
      attachment_table_uuid: this.state.attachment_table_uuid,
      file_content: this.state.base64StringFirst,
      ref_uuid: this.state.ref_uuid,
      ref_type: this.state.ref_type,
    };
    // เอกสารไปหัวหน้า
    // if (submit) {
    //   const statuswaitfromlead = await status_draft_model.InitialDataStatusWaitFromLead();
    //   LeaveObject.document_status_table_uuid = statuswaitfromlead[0].document_status_table_uuid;
    // } else {
    //   LeaveObject.document_status_table_uuid = this.state.document_status_table_uuid;
    // }
    if (submit) {
      const statusWaitFromAdminofficer = await status_draft_model.InitialDataStatusWaitFromAdminofficer();
      LeaveObject.document_status_table_uuid = statusWaitFromAdminofficer[0].document_status_table_uuid;
    } else {
      LeaveObject.document_status_table_uuid = this.state.document_status_table_uuid;
    }
    let res2 = "";
    let res3 = "";
    const res1 = await leave_model.editLeaveTable(LeaveObject);
    if (this.state.leave_type_table_uuid == "be6e6ef4-8894-44a8-b95c-68531b63c9ac" && this.state.assignment_table_uuid) {
      res2 = await assignment_model.editAssignmentTable(AssignmentObject);
    } else if (this.state.leave_type_table_uuid == "be6e6ef4-8894-44a8-b95c-68531b63c9ac" && !this.state.assignment_table_uuid) {
      res2 = assignment_model.createAssignmentTable(AssignmentObject);
    }
    if (this.state.leave_type_table_uuid == "d3b02d8f-4452-4c5d-b383-030965c7bb9e" && this.state.attachment_table_uuid) {
      res3 = await attachment_model.editAttachmentTable(AttachmentObject);
    } else if (this.state.leave_type_table_uuid == "d3b02d8f-4452-4c5d-b383-030965c7bb9e" && !this.state.attachment_table_uuid) {
      res3 = await attachment_model.createAttachmentTable(AttachmentObject);
    }
    if ((!res1.error && !res2.error) || (!res1.error && !res3.error) || !res1.error) {
      Swal.fire({
        title: `${actionText}แล้ว !`,
        text: "",
        icon: "success",
        showConfirmButton: false,
        timer: 1500,
      }).then(() => {
        history.push("/leave");
      });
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
  };

  _onSubmit = async (e, submit) => {
    e.preventDefault();
    this.setState({ loading: true });
    const { history } = this.props;
    const actionText = submit ? "ยืนยันส่งเอกสาร" : "ยืนยันแก้ไขรายการนี้";
    const confirmText = submit ? "ยืนยันส่งเอกสารหรือไม่ ?" : "คุณแน่ใจหรือไม่ ?";
    Swal.fire({
      title: confirmText,
      text: actionText,
      icon: "warning",
      showCancelButton: true,
    }).then(async ({ value }) => {
      if (value) {
        if (submit) {
          this.setState({ isConfirmDialogOpen: true });
        } else {
          await this._handleSubmit(submit);
        }
      } else {
        this.setState({ loading: false });
      }
    });
  };

  _onSubmitSuccess = async (e, submit) => {
    await this._handleSubmit(submit);
  };

  calculateLeaveDays = () => {
    const checkStartDate = new Date(this.state.startdate).setHours(0, 0, 0, 0);
    const checkEndDate = new Date(this.state.enddate).setHours(0, 0, 0, 0);
    const sumDayLeave = this.state.sumDayLeave;
    const oneDay = 24 * 60 * 60 * 1000;
    var day_diff = Math.round(Math.abs((checkEndDate - checkStartDate) / oneDay));
    // day_diff += 1;
    let weekdayCount = 0;
    for (let i = 0; i <= day_diff; i++) {
      const currentDate = new Date(this.state.startdate);
      currentDate.setDate(currentDate.getDate() + i);
      const dayOfWeek = currentDate.getDay();
      if (dayOfWeek !== 0 && dayOfWeek !== 6) {
        weekdayCount++;
      }
    }
    var totalDayLeave = sumDayLeave + weekdayCount;
    this.setState({
      leaveDay: weekdayCount,
      totalDayLeave,
    });
  };

  handleRadioChange = (event) => {
    const selectedValue = event.target.value;
    const options = {
      halfmorning: { startTime: "08:30", endTime: "13:00", leaveDay: 0.5 },
      halfafternoon: { startTime: "13:00", endTime: "16:30", leaveDay: 0.5 },
      fullday: { startTime: "08:30", endTime: "16:30", leaveDay: 1 },
    };
    const { startTime, endTime, leaveDay } = options[selectedValue] || { startTime: "", endTime: "", leaveDay: 0 };
    const defaultStartDate = selectedValue === "halfmorning" || "halfafternoon" ? new Date() : "";
    const defaultEndDate = selectedValue === "halfmorning" || "halfafternoon" ? new Date() : "";
    const day_diff = selectedValue === "halfmorning" || "halfafternoon" ? "ลาครึ่งวัน" : "";
    var totalDayLeave = this.state.sumDayLeave + leaveDay;
    this.setState({
      selectedValue,
      starttime: startTime,
      endtime: endTime,
      startdate: defaultStartDate,
      enddate: defaultEndDate,
      day_diff,
      leaveDay,
      totalDayLeave,
    });
  };

  handleClearButtonClick = () => {
    this.setState({
      selectedValue: "", 
      starttime: "",
      endtime: "",
      startdate: "",
      enddate: "",
      day_diff: "",
      leaveDay: "",
      totalDayLeave: 0,
    });
  };

  resizeFile = (event) =>
    new Promise((resolve) => {
      const file = event.target.files[0];
      Resizer.imageFileResizer(
        file,
        300,
        300,
        "JPEG",
        100,
        0,
        (uri) => {
          this.setState({
            base64StringFirst: uri,
          });
          resolve(uri);
        },
        "base64"
      );
    });

  handleOpenDialog = () => {
    this.setState({ isDialogOpen: true });
  };

  handleCloseDialog = () => {
    this.setState({ isDialogOpen: false });
  };

  handleAddressItemClick = (clickedData) => {
    this.setState({
      contact_table_uuid: clickedData.contact_table_uuid,
      address_table_uuid: clickedData.address_table_uuid,
      address_detail: clickedData.address_detail,
      sub_district: clickedData.sub_district,
      district: clickedData.district,
      province: clickedData.province,
      zip_code: clickedData.zip_code,
      telephone: clickedData.contact_telephone,
      email: clickedData.contact_email,
    });
  };

  handleAddButtonClick = () => {
    this.setState({
      isSecondDialogOpen: true,
    });
  };

  handleCloseSecondDialog = () => {
    this.setState({
      isSecondDialogOpen: false,
    });
  };

  handleCloseConfirmDialog = () => {
    this.setState({
      isConfirmDialogOpen: false,
    });
  };

  render() {
    const { selectedValue, leaveDay, isDialogOpen, isConfirmDialogOpen } = this.state;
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
              {/* <Typography>แก้ไขข้อมูลการลา</Typography> */}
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
              <Grid sx={{ paddingTop: "1rem" }}>
                <Grid item md={5}>
                  <label
                    style={{
                      marginTop: "1rem",
                      marginLeft: "1rem",
                    }}
                  >
                    ลามาแล้ว
                  </label>
                  <TextField
                    style={{
                      marginTop: ".001rem",
                      marginLeft: "1rem",
                      width: "8ch",
                    }}
                    sx={{ input: { textAlign: "center" } }}
                    margin="normal"
                    variant="standard"
                    size="small"
                    required
                    id=""
                    name=""
                    value={this.state.sumDayLeave || "0"}
                    disabled
                  />
                  <label
                    style={{
                      marginTop: "1rem",
                      marginLeft: "1rem",
                    }}
                  >
                    วัน
                  </label>
                </Grid>
                <Grid item xs={6}>
                  <label
                    style={{
                      marginTop: "1rem",
                      marginLeft: "1rem",
                    }}
                  >
                    ลาครั้งนี้
                  </label>
                  <TextField
                    style={{
                      marginTop: ".001rem",
                      marginLeft: "1rem",
                      width: "8ch",
                    }}
                    sx={{ input: { textAlign: "center" } }}
                    margin="normal"
                    variant="standard"
                    size="small"
                    required
                    id=""
                    name=""
                    value={this.state.leaveDay || ""}
                    onChange={(e) => {
                      this.setState({ day_diff: e.target.value });
                    }}
                    // onChange={(e) => {
                    //   this.setState({ leaveDay: e.target.value }, () => {
                    //     this.calculateLeaveDays();
                    //   });
                    // }}
                    disabled
                  />
                  <label
                    style={{
                      marginTop: "1rem",
                      marginLeft: "1rem",
                    }}
                  >
                    วัน
                  </label>
                </Grid>
                <Grid item xs={12}>
                  <label
                    style={{
                      marginTop: "1rem",
                      marginLeft: "1rem",
                    }}
                  >
                    รวมเป็น
                  </label>
                  <TextField
                    style={{
                      marginTop: ".001rem",
                      marginLeft: "1rem",
                      width: "8ch",
                    }}
                    sx={{ input: { textAlign: "center" } }}
                    margin="normal"
                    variant="standard"
                    size="small"
                    required
                    id=""
                    name=""
                    value={this.state.totalDayLeave || "0"}
                    disabled
                  />
                  <label
                    style={{
                      marginTop: "1rem",
                      marginLeft: "1rem",
                    }}
                  >
                    วัน
                  </label>
                </Grid>
              </Grid>

              <Grid container sx={{ padding: "1rem" }} spacing={1}>
                <Grid item md={3} sm={6} xs={12}>
                  <label style={{ textAlign: "left" }}>ชื่อ-สกุล</label>
                  <Select style={{ marginTop: ".5rem" }} fullWidth required id="" name="" value={this.state.employee_table_uuid || ""} disabled>
                    {this.state.EmployeeDropDown.map((option) => (
                      <MenuItem key={option.value} value={option.value}>
                        {option.label}
                      </MenuItem>
                    ))}
                  </Select>
                </Grid>
                <Grid item md={3} sm={6} xs={12}>
                  <label style={{ textAlign: "left" }}>สถานะเอกสาร</label>
                  <TextField
                    style={{ marginTop: ".5rem" }}
                    margin="normal"
                    fullWidth
                    required
                    id=""
                    name=""
                    value={`${this.state.status_name} || ${this.state.status_code}` || ""}
                    onChange={(e) => this.setState({ status_name: e.target.value })}
                    disabled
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
                      this.setState({
                        leave_type_table_uuid: e.target.value,
                        leave_type: e.target.value,
                      })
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
                  <label style={{ textAlign: "left" }}>เวลาการลา </label>
                  <Button variant="text" size="small" onClick={this.handleClearButtonClick}>ล้าง</Button>
                  <RadioGroup name="use-radio-group" defaultValue="" value={selectedValue} onChange={this.handleRadioChange}>
                    <FormControlLabel value="halfmorning" label="ลาครึ่งวันเช้า" control={<Radio />} />
                    <FormControlLabel value="halfafternoon" label="ลาครึ่งวันบ่าย" control={<Radio />} />
                    <FormControlLabel value="fullday" label="ลาทั้งวัน" control={<Radio />} />
                  </RadioGroup>
                </Grid>
                <Grid item md={3} sm={6} xs={12}>
                  <label style={{ textAlign: "left" }}>วันที่ลาเริ่มต้น</label>
                  <Calendar
                    locale="th"
                    style={{
                      marginTop: ".5rem",
                      width: "100%",
                      height: "3.4rem",
                    }}
                    margin="normal"
                    required
                    value={new Date(this.state.startdate) || ""}
                    onChange={(e) => {
                      this.setState({ startdate: e.target.value }, () => {
                        this.calculateLeaveDays();
                      });
                    }}
                    // showButtonBar
                    showIcon
                    dateFormat="dd/mm/yy"
                  />

                  {/* <TextField
                    type="date"
                    style={{ marginTop: ".5rem" }}
                    margin="normal"
                    fullWidth
                    required
                    id=""
                    name=""
                    value={this.state.startdate}
                    onChange={(e) => {
                      this.setState({ startdate: e.target.value }, () => {
                        this.calculateLeaveDays();
                      });
                    }}
                  /> */}
                </Grid>
                <Grid item md={3} sm={6} xs={12}>
                  <label style={{ textAlign: "left" }}>วันที่ลาสิ้นสุด</label>
                  <Calendar
                    locale="th"
                    style={{
                      marginTop: ".5rem",
                      width: "100%",
                      height: "3.4rem",
                    }}
                    margin="normal"
                    required
                    value={new Date(this.state.enddate) || ""}
                    onChange={(e) => {
                      this.setState({ enddate: e.target.value }, () => {
                        this.calculateLeaveDays();
                      });
                    }}
                    // showButtonBar
                    showIcon
                    dateFormat="dd/mm/yy"
                    minDate={new Date(this.state.startdate)}
                  />
                </Grid>
                <Grid item md={3} sm={6} xs={12}>
                  <label style={{ textAlign: "left" }}>เวลาลาเริ่มต้น</label>
                  {/* <Calendar
                    style={{ marginTop: ".5rem" }}
                    margin="normal"
                    inputStyle={{ width: "600px", height: "55px" }}
                    required
                    id=""
                    value={new Date(this.state.starttime)}
                    onChange={(e) => {
                      this.setState({ starttime: e.target.value });
                    }}
                    timeOnly
                  /> */}
                  <TextField
                    type="time"
                    style={{ marginTop: ".5rem" }}
                    margin="normal"
                    fullWidth
                    required
                    id=""
                    name=""
                    value={this.state.starttime || ""}
                    onChange={(e) => {
                      this.setState({ starttime: e.target.value });
                    }}
                  />
                </Grid>
                <Grid item md={3} sm={6} xs={12}>
                  <label style={{ textAlign: "left" }}>เวลาลาสิ้นสุด</label>
                  {/* <Calendar
                    style={{ marginTop: ".5rem" }}
                    margin="normal"
                    inputStyle={{ width: "600px", height: "55px" }}
                    required
                    id=""
                    value={this.state.endtime}
                    onChange={(e) => {
                      this.setState({ endtime: e.target.value });
                    }}
                    timeOnly
                  /> */}
                  <TextField
                    type="time"
                    style={{ marginTop: ".5rem" }}
                    margin="normal"
                    fullWidth
                    required
                    id=""
                    name=""
                    value={this.state.endtime || ""}
                    onChange={(e) => {
                      this.setState({ endtime: e.target.value });
                    }}
                  />
                </Grid>
                {(this.state.leave_type_table_uuid === "d3b02d8f-4452-4c5d-b383-030965c7bb9e" ||
                  this.state.leave_type_table_uuid === "cb9d9ad4-9098-4c19-a38e-51603c7ba9ef") && (
                  <Grid item md={3} sm={6} xs={12}>
                    <label style={{ textAlign: "left" }}>รายละเอียด</label>
                    <TextField
                      style={{ marginTop: ".5rem" }}
                      margin="normal"
                      fullWidth
                      required
                      value={this.state.description || ""}
                      onChange={(e) => this.setState({ description: e.target.value })}
                      multiline
                      rows={4}
                    />
                  </Grid>
                )}

                {this.state.leave_type_table_uuid === "d3b02d8f-4452-4c5d-b383-030965c7bb9e" && (
                  <>
                    <Grid item md={3} sm={6} xs={12}>
                      <label style={{ textAlign: "left" }}>แนบใบรับรองแพทย์</label>
                      <Button
                        fullWidth
                        style={{ marginTop: ".5rem" }}
                        // component="label"
                        // type="file"
                        color="secondary"
                        variant="outlined"
                        startIcon={<CloudUploadOutlinedIcon />}
                        // sx={{ margin: 2 }}
                        onChange={this.resizeFile}
                      >
                        <input
                          type="file"
                          accept=".png,.jpg,.jpeg"
                          multiple
                          // upload
                          style={{
                            position: "absolute",
                            top: 0,
                            right: 0,
                            bottom: 0,
                            left: 0,
                            opacity: 0,
                          }}
                        />
                        อัปโหลดใบรับรองแพทย์
                      </Button>
                    </Grid>
                    <Grid item md={3} sm={6} xs={12}>
                      {!this.state.base64StringFirst ? (
                        <PhotoIcon style={{ marginTop: "3rem", width: "100", height: "100" }} color="disabled" />
                      ) : (
                        <img style={{ marginTop: "2rem" }} src={this.state.base64StringFirst} width="150" height="150" />
                      )}
                    </Grid>
                  </>
                )}
              </Grid>
              {this.state.leave_type_table_uuid === "be6e6ef4-8894-44a8-b95c-68531b63c9ac" && (
                <>
                  <Grid sx={{ paddingTop: "1rem" }} container spacing={1}>
                    <Grid item xs={12}>
                      <label
                        style={{
                          marginTop: "1rem",
                          marginLeft: "1rem",
                          fontSize: "20px",
                        }}
                      >
                        การมอบหมายงาน
                      </label>
                    </Grid>
                  </Grid>
                  <Grid container sx={{ padding: "1rem" }} spacing={1}>
                    <Grid item md={3} sm={6} xs={12}>
                      <label style={{ textAlign: "left" }}>ผู้ได้รับมอบหมายงาน</label>
                      {/* <Autocomplete
                    style={{ marginTop: ".5rem" }}
                    disablePortal
                    margin="normal"
                    fullWidth
                    required
                    id=""
                    value={this.state.employee_assignment_uuid || ""}
                    // options={this.state.EmployeeDropDown.map((option) => ({
                    //   value: option.value,
                    //   label: option.label,
                    // }))}
                    options={this.state.EmployeeDropDown}
                    // getOptionLabel={(option) => option.label}
                    isOptionEqualToValue={(option, value) => option.label === value}
                    renderInput={(params) => <TextField {...params} />}
                    onChange={(e, newValue) =>
                      this.setState({
                        employee_assignment_uuid: newValue?.value || "",
                      })
                    }
                  /> */}
                      {/* <Select
                        style={{ marginTop: ".5rem" }}
                        fullWidth
                        required
                        id=""
                        name=""
                        value={this.state.employee_assignment_uuid || ""}
                        onChange={(e) =>
                          this.setState({
                            employee_assignment_uuid: e.target.value,
                          })
                        }
                      >
                        {this.state.EmployeeDropDown.map((option) => (
                          <MenuItem key={option.value} value={option.value}>
                            {option.label}
                          </MenuItem>
                        ))}
                      </Select> */}

                      <Autocomplete
                        options={this.state.EmployeeDropDown.filter((option) => {
                          return option.department === this.state.department_table_uuid && option.value !== this.state.employee_table_uuid;
                        })}
                        getOptionLabel={(option) => option.label}
                        renderInput={(params) => (
                          <TextField
                            {...params}
                            // label="Search Employee"
                            style={{ marginTop: ".5rem" }}
                            variant="outlined"
                            fullWidth
                          />
                        )}
                        value={this.state.EmployeeDropDown.find((option) => option.value === this.state.employee_assignment_uuid) || null}
                        onChange={(e, newValue) =>
                          this.setState({
                            employee_assignment_uuid: newValue?.value || "",
                          })
                        }
                        noOptionsText="ไม่พบบุคลากร"
                      />
                    </Grid>
                    <Grid item md={3} sm={6} xs={12}>
                      <label style={{ textAlign: "left" }}>วันที่มอบหมาย</label>
                      <Calendar
                        locale="th"
                        style={{
                          marginTop: ".5rem",
                          width: "100%",
                          height: "3.4rem",
                        }}
                        margin="normal"
                        required
                        value={this.state.assignment_date ? new Date(this.state.assignment_date) : ""}
                        onChange={(e) => {
                          this.setState({ assignment_date: e.target.value });
                        }}
                        // showButtonBar
                        showIcon
                        dateFormat="dd/mm/yy"
                      />
                    </Grid>
                    <Grid item md={3} sm={6} xs={12}>
                      <label style={{ textAlign: "left" }}>งานที่มอบหมาย</label>
                      <TextField
                        style={{ marginTop: ".5rem" }}
                        margin="normal"
                        fullWidth
                        required
                        id=""
                        name=""
                        value={this.state.assignment_name || ""}
                        onChange={(e) => {
                          this.setState({ assignment_name: e.target.value });
                        }}
                      />
                    </Grid>
                    <Grid item md={3} sm={6} xs={12}>
                      <label style={{ textAlign: "left" }}>รายละเอียด</label>
                      <TextField
                        style={{ marginTop: ".5rem" }}
                        margin="normal"
                        fullWidth
                        required
                        id=""
                        name=""
                        value={this.state.assignment_description || ""}
                        onChange={(e) =>
                          this.setState({
                            assignment_description: e.target.value,
                          })
                        }
                        multiline
                        rows={4}
                      />
                    </Grid>
                  </Grid>
                </>
              )}

              <Grid sx={{ paddingTop: "1rem" }} container spacing={1}>
                <Grid item xs={12}>
                  <label
                    style={{
                      marginTop: "1rem",
                      marginLeft: "1rem",
                      fontSize: "20px",
                    }}
                  >
                    การติดต่อ
                  </label>
                </Grid>
              </Grid>
              <Grid container sx={{ padding: "1rem" }} spacing={1}>
                <Grid item md={5} sm={6} xs={12}>
                  <Card>
                    <CardContent>
                      <Typography>
                        {this.state.address_detail ? this.state.address_detail : ""} ตำบล{this.state.sub_district ? this.state.sub_district : "-"}{" "}
                        อำเภอ{this.state.district ? this.state.district : "-"} จังหวัด{this.state.province ? this.state.province : "-"}{" "}
                        {this.state.zip_code ? this.state.zip_code : "-"}
                      </Typography>
                      <Typography>โทรศัพท์: {this.state.telephone ? this.state.telephone : "-"} </Typography>
                      <Typography>อีเมล: {this.state.email ? this.state.email : "-"}</Typography>
                    </CardContent>
                  </Card>
                </Grid>
                <Grid item md={7} sm={6}></Grid>
                <Grid item md={2} sm={6} xs={12}>
                  <Button
                    fullWidth
                    color="secondary"
                    type="submit"
                    variant="contained"
                    // endIcon={<SendIcon />}
                    // sx={{ margin: 2 }}
                    onClick={this.handleOpenDialog}
                  >
                    เลือกที่อยู่
                  </Button>
                </Grid>
              </Grid>
              <Grid container spacing={1} justifyContent="center" alignItems="center">
                {/* <Grid item md={5} sm={3} xs={3}></Grid> */}
                <Grid item md={1} sm={2} xs={6}>
                  <Button
                    fullWidth
                    color="success"
                    type="submit"
                    variant="contained"
                    // endIcon={<SendIcon />}
                    sx={{ margin: 2 }}
                    // onClick={this._onSubmit}
                    onClick={(e) => this._onSubmit(e, false)}
                  >
                    บันทึก
                  </Button>
                </Grid>
                <Grid item md={1} sm={2} xs={6}>
                  <Button fullWidth color="error" variant="contained" component={Link} to="/leave" sx={{ margin: 2 }}>
                    ยกเลิก
                  </Button>
                </Grid>
                <Grid item md={1} sm={2} xs={8}>
                  <Button
                    fullWidth
                    // color="error"
                    variant="contained"
                    sx={{ margin: 2 }}
                    // endIcon={<SendIcon />}
                    // onClick={this._onSend}
                    onClick={(e) => this._onSubmit(e, true)}
                  >
                    ส่งเอกสาร
                  </Button>
                </Grid>
                {/* <Grid item md={5} sm={3} xs={3}></Grid> */}
              </Grid>
            </Card>
          </Box>
        </Paper>
        {isDialogOpen && (
          <ContactDialog
            onClose={this.handleCloseDialog}
            onItemClick={this.handleAddressItemClick}
            onAddButtonClick={this.handleAddButtonClick}
            employeeTableUuid={this.state.employee_table_uuid}
          />
        )}
        {isConfirmDialogOpen && (
          <ConfirmPasswordDialog open={true} onClose={this.handleCloseConfirmDialog} onSubmitSuccess={(e) => this._onSubmitSuccess(e, true)} />
        )}
      </div>
    );
  }
}

export default Update;
