import React from "react";
import Resizer from "react-image-file-resizer";
import { triggerBase64Download } from "react-base64-downloader";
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
  Radio,
  RadioGroup,
  FormControlLabel,
  FormLabel,
} from "@mui/material";
import DeleteIcon from "@mui/icons-material/Delete";
import EditIcon from "@mui/icons-material/Edit";
import AddIcon from "@mui/icons-material/Add";
import SendIcon from "@mui/icons-material/Send";
import FileDownloadIcon from "@mui/icons-material/FileDownload";
import Swal from "sweetalert2";
import { Link } from "react-router-dom";
import {
  LeaveModel,
  DocumentStatusModel,
  EmployeeModel,
  AssignmentModel,
  AddressModel,
  ContactModel,
  SubDistrictModel,
  DistrictModel,
  ProvinceModel,
  AttachmentModel,
} from "../../models";
import { ContactEmergency } from "@mui/icons-material";
const leave_model = new LeaveModel();
const status_model = new DocumentStatusModel();
const employee_model = new EmployeeModel();
const assignment_model = new AssignmentModel();
const address_model = new AddressModel();
const contact_model = new ContactModel();
const district_model = new DistrictModel();
const sub_district_model = new SubDistrictModel();
const province_model = new ProvinceModel();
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
      leave_table_uuid: "",
      director_reason: "",
      directorSelected: "",
    };
  }

  async componentDidMount() {
    this._fetchData();
  }
  _fetchData = (params = { pagination: this.state.pagination }) =>
    this.setState({ loading: true }, async () => {
      let leavetypeDropDown = await leave_model.getLeaveTypeDropDown();
      let employeeDropDown = await employee_model.getEmployeeDropDown();
      let { code } = this.props.match.params;
      let leave = await leave_model.getLeaveTableById({
        primaryKey: code,
      });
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
        employee_type,
        description,
        document_status_table_uuid,
        status_name,
        status_code,
        lead_reason,
        director_reason,
        president_reason,
        day_diff: leaveDay,
      } = leave;
      console.log("leave", leave);
      const year = new Date(leave.startdate).getFullYear();
      const sumdaydiff = await leave_model.initialDataDayOfLeave({
        primaryKey: employee_table_uuid,
        year: year,
      });
      const totalDayLeave = sumdaydiff + leaveDay;
      let assignment = await assignment_model.getAssignmentTableByLeave({
        primaryKey: leave_table_uuid,
      });
      const {
        assignment_table_uuid,
        employee_table_uuid: employee_assignment_uuid,
        assignment_name,
        description: assignment_description,
      } = assignment;
      console.log("assignment", assignment);
      let contact = await contact_model.getContactTableByLeave({
        primaryKey: leave_table_uuid,
      });
      const {
        contact_table_uuid,
        address_table_uuid,
        contact_telephone,
        contact_email,
      } = contact;
      console.log("contact", contact);
      let address = await address_model.getAddressTableById({
        primaryKey: address_table_uuid,
      });
      const {
        address_detail,
        province_table_id,
        district_table_id,
        sub_district_table_id,
      } = address;
      console.log("address", address);
      let province = await province_model.getProvinceDropDown();
      let district = await district_model.getDistrictDropdownByProvince({
        primaryKey: address.province_table_id,
      });
      let sub_district =
        await sub_district_model.getSubDistrictDropdownByDistrict({
          primaryKey: address.district_table_id,
        });
      let zip_code = await sub_district_model.getDropdownZipCode({
        primaryKey: sub_district_table_id,
      });
      let attachment = await attachment_model.getAttachmentTableByLeave({
        ref_uuid: code,
      });
      const { attachment_table_uuid, ref_uuid } = attachment;
      this.setState({
        EmployeeDropDown: employeeDropDown,
        LeaveTypeDropDown: leavetypeDropDown,
        leave,
        assignment,
        status_name,
        status_code,
        leave_table_uuid,
        leave_type_table_uuid,
        startdate,
        enddate,
        starttime,
        endtime,
        employee_table_uuid,
        first_name,
        last_name,
        employee_type,
        document_status_table_uuid,
        description,
        leaveDay,
        assignment_table_uuid,
        employee_assignment_uuid,
        assignment_name,
        assignment_description,
        contact_table_uuid,
        address_table_uuid,
        address_detail,
        contact_telephone,
        contact_email,
        province_table_id,
        district_table_id,
        sub_district_table_id,
        province,
        district,
        sub_district,
        zip_code,
        lead_reason,
        director_reason,
        president_reason,
        attachment_table_uuid,
        ref_uuid,
        base64StringFirst: attachment.file_content,
        sumdaydiff,
        totalDayLeave,
      });
    });

  handDistrict = (e) => {
    const province_id = e;
    this.setState(
      { district_table_id: "", sub_district_table_id: "", zip_code: "" },
      async () => {
        let district = await district_model.getDistrictDropdownByProvince({
          primaryKey: province_id,
        });
        console.log(district);
        this.setState({
          district,
        });
      }
    );
  };
  handSubDistrict = (e) => {
    const district_id = e;
    this.setState({ sub_district_table_id: "", zip_code: "" }, async () => {
      let sub_district =
        await sub_district_model.getSubDistrictDropdownByDistrict({
          primaryKey: district_id,
        });
      console.log(sub_district);
      this.setState({
        sub_district,
      });
    });
  };

  handZipCode = (e) => {
    const id = e;
    this.setState({ zip_code: "" }, async () => {
      let zip_code = await sub_district_model.getDropdownZipCode({
        primaryKey: id,
      });
      console.log(zip_code);
      this.setState({
        zip_code,
      });
    });
  };

  _onSubmit = (e) => {
    e.preventDefault();
    const { history } = this.props;

    if (this.state.director_reason == null || !this.state.directorSelected) {
      Swal.fire({
        title: "เกิดข้อผิดพลาด!",
        text: "กรุณาลงความเห็น",
        icon: "warning",
      });
      return;
    }
    const LeaveObject = {
      leave_table_uuid: this.state.leave_table_uuid,
      leave_type_table_uuid: this.state.leave_type_table_uuid,
      startdate: this.state.startdate,
      enddate: this.state.enddate,
      starttime: this.state.starttime,
      endtime: this.state.endtime,
      employee_table_uuid: this.state.employee_table_uuid,
      document_status_table_uuid: this.state.document_status_table_uuid,
      description: this.state.description,
      lead_reason: this.state.lead_reason,
      director_reason: this.state.director_reason,
      president_reason: this.state.president_reason,
      day_diff: this.state.day_diff,
    };
    console.log("LeaveObject", LeaveObject);
    Swal.fire({
      title: "คุณแน่ใจหรือไม่ ?",
      text: "ยืนยันลงความเห็น",
      icon: "warning",
      showCancelButton: true,
    }).then(
      ({ value }) =>
        value &&
        this.setState({ loading: true }, async () => {
          try {
            const promise1 = leave_model.editLeaveTable(LeaveObject);
            console.log("promise1", promise1);
            const [res1] = await Promise.all([promise1]);
            //   const { code, error_message, message } = res
            if (res1) {
              Swal.fire({
                title: "ลงความเห็นเสร็จสิ้น !",
                text: "",
                icon: "success",
                showConfirmButton: false,
                timer: 1500,
              }).then(() => {
                history.push("/w-director");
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

  calculateLeaveDays = () => {
    const checkStartDate = new Date(this.state.startdate);
    const checkEndDate = new Date(this.state.enddate);
    const sumDayLeave = this.state.sumdaydiff;
    var timeDiff = Math.abs(checkEndDate.getTime() - checkStartDate.getTime());
    var day_diff = Math.floor(timeDiff / (1000 * 3600 * 24));
    day_diff = day_diff + 1;
    var totalDayLeave = sumDayLeave + day_diff;
    this.setState({
      leaveDay: day_diff,
      totalDayLeave,
      day_diff,
    });
  };

  handleRadioChange = (event) => {
    const selectedValue = event.target.value;
    const defaultStartTime =
      selectedValue === "halfmorning" ? "08:30" : "13:00";
    const defaultEndTime =
      selectedValue === "halfafternoon" ? "16:30" : "12:00";
    const defaultStartDate =
      selectedValue === "halfmorning" || "halfafternoon"
        ? new Date().toISOString().substr(0, 10)
        : "";
    const defaultEndDate =
      selectedValue === "halfmorning" || "halfafternoon"
        ? new Date().toISOString().substr(0, 10)
        : "";

    this.setState({
      selectedValue,
      starttime: defaultStartTime,
      endtime: defaultEndTime,
      startdate: defaultStartDate,
      enddate: defaultEndDate,
    });
  };

  handleRadioDirector = async (event) => {
    const directorSelected = event.target.value;
    console.log("directorSelected", directorSelected);
    try {
      const statusdirectorapprove =
        await status_model.InitialDataStatusDirectorApprove();
      const statusdirectordisapproval =
        await status_model.InitialDataStatusDirectorDisapproval();
      const statuscomplete = await status_model.InitialDataStatusComplete();
      let directorApprove = "";
      let directorDisapproval = "";
      if (this.state.employee_type === 1) {
        directorApprove =
          directorSelected === "approve"
            ? statuscomplete[0].document_status_table_uuid
            : "";
        directorDisapproval =
          directorSelected === "disapproval"
            ? statuscomplete[0].document_status_table_uuid
            : "";
      } else {
        directorApprove =
          directorSelected === "approve"
            ? statusdirectorapprove[0].document_status_table_uuid
            : "";
        directorDisapproval =
          directorSelected === "disapproval"
            ? statusdirectordisapproval[0].document_status_table_uuid
            : "";
      } 
      this.setState({
        directorSelected,
        document_status_table_uuid: directorApprove || directorDisapproval,
      });
    } catch (error) {}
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

  render() {
    const { page, rowsPerPage } = this.state;
    const { selectedValue, leaveDay, directorSelected } = this.state;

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
                    ตรวจสอบอนุมัติการลา
                  </label>
                </Grid>
              </Grid>
              <Grid sx={{ paddingTop: "1rem" }} spacing={1}>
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
                    value={this.state.sumdaydiff}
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
                    value={leaveDay}
                    onChange={(e) => {
                      this.setState({ day_diff: e.target.value });
                    }}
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
                    value={this.state.totalDayLeave}
                    // onChange={(e) => {
                    //   this.setState({ day_diff: e.target.value });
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
              </Grid>
              <Grid container sx={{ padding: "1rem" }} spacing={1}>
                <Grid item md={3} sm={6} xs={12}>
                  <label style={{ textAlign: "left" }}>ชื่อ-สกุล</label>
                  <Select
                    style={{ marginTop: ".5rem" }}
                    fullWidth
                    required
                    id=""
                    name=""
                    value={this.state.employee_table_uuid || ""}
                    disabled
                  >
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
                    value={`${this.state.status_name} || ${this.state.status_code}`}
                    onChange={(e) =>
                      this.setState({
                        document_status_table_uuid: e.target.value,
                      })
                    }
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
                      this.setState({ leave_type_table_uuid: e.target.value })
                    }
                    disabled
                  >
                    {this.state.LeaveTypeDropDown.map((option) => (
                      <MenuItem key={option.value} value={option.value}>
                        {option.label}
                      </MenuItem>
                    ))}
                  </Select>
                </Grid>
                <Grid item md={3} sm={6} xs={12}>
                  <label style={{ textAlign: "left" }}>วันเวลาการลา</label>
                  <RadioGroup
                    name="use-radio-group"
                    defaultValue=""
                    value={selectedValue}
                    onChange={this.handleRadioChange}
                  >
                    <FormControlLabel
                      value="halfmorning"
                      label="ลาครึ่งวันเช้า"
                      control={<Radio />}
                      disabled
                    />
                    <FormControlLabel
                      value="halfafternoon"
                      label="ลาครึ่งวันบ่าย"
                      control={<Radio />}
                      disabled
                    />
                  </RadioGroup>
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
                    onChange={(e) => {
                      this.setState({ startdate: e.target.value }, () => {
                        this.calculateLeaveDays();
                      });
                    }}
                    disabled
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
                    onChange={(e) => {
                      this.setState({ enddate: e.target.value }, () => {
                        this.calculateLeaveDays();
                      });
                    }}
                    disabled
                  />
                </Grid>
                <Grid item md={3} sm={6} xs={12}>
                  <label style={{ textAlign: "left" }}>เวลาลาเริ่มต้น</label>
                  <TextField
                    type="time"
                    style={{ marginTop: ".5rem" }}
                    margin="normal"
                    fullWidth
                    required
                    id=""
                    name=""
                    value={this.state.starttime}
                    onChange={(e) => {
                      this.setState({ starttime: e.target.value });
                    }}
                    disabled
                  />
                </Grid>
                <Grid item md={3} sm={6} xs={12}>
                  <label style={{ textAlign: "left" }}>เวลาลาสิ้นสุด</label>
                  <TextField
                    type="time"
                    style={{ marginTop: ".5rem" }}
                    margin="normal"
                    fullWidth
                    required
                    id=""
                    name=""
                    value={this.state.endtime}
                    onChange={(e) => {
                      this.setState({ endtime: e.target.value });
                    }}
                    disabled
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
                    value={this.state.description}
                    onChange={(e) =>
                      this.setState({ description: e.target.value })
                    }
                    disabled
                    multiline
                    rows={4}
                  />
                </Grid>
                <Grid item md={3} sm={6} xs={12}>
                  <label style={{ textAlign: "left" }}>ใบรับรองแพทย์</label>
                  <Button
                    fullWidth
                    color="secondary"
                    variant="outlined"
                    startIcon={<FileDownloadIcon />}
                    style={{ marginTop: ".5rem" }}
                    // sx={{ margin: 2 }}
                    onClick={() =>
                      triggerBase64Download(
                        this.state.base64StringFirst,
                        "ใบรับรองแพทย์"
                      )
                    }
                  >
                    ดาวน์โหลด
                  </Button>
                </Grid>
                <Grid item md={3} sm={6} xs={12}>
                  <img
                    style={{ marginTop: "2rem" }}
                    src={this.state.base64StringFirst}
                    width="150rem"
                    height="150rem"
                  />
                </Grid>
              </Grid>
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
                  <label style={{ textAlign: "left" }}>
                    ผู้ได้รับมอบหมายงาน
                  </label>
                  <Select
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
                    disabled
                  >
                    {this.state.EmployeeDropDown.map((option) => (
                      <MenuItem key={option.value} value={option.value}>
                        {option.label}
                      </MenuItem>
                    ))}
                  </Select>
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
                    value={this.state.assignment_name}
                    onChange={(e) => {
                      this.setState({ assignment_name: e.target.value });
                    }}
                    disabled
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
                    value={this.state.assignment_description}
                    onChange={(e) =>
                      this.setState({
                        assignment_description: e.target.value,
                      })
                    }
                    disabled
                    multiline
                    rows={4}
                  />
                </Grid>
              </Grid>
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
                <Grid item md={3} sm={6} xs={12}>
                  <label style={{ textAlign: "left" }}>ที่อยู่</label>
                  <TextField
                    style={{ marginTop: ".5rem" }}
                    margin="normal"
                    fullWidth
                    required
                    id=""
                    name=""
                    value={this.state.address_detail}
                    onChange={(e) => {
                      this.setState({ address_detail: e.target.value });
                    }}
                    multiline
                    rows={4}
                    disabled
                  />
                </Grid>
                <Grid item md={3} sm={6} xs={12}>
                  <label style={{ textAlign: "left" }}>จังหวัด</label>
                  <Select
                    style={{ marginTop: ".5rem" }}
                    fullWidth
                    required
                    id=""
                    name=""
                    value={this.state.province_table_id || ""}
                    onChange={(e) => {
                      this.setState(
                        { province_table_id: e.target.value },
                        () => {
                          this.handDistrict(e.target.value);
                        }
                      );
                    }}
                    disabled
                  >
                    {this.state.province.map((option) => (
                      <MenuItem key={option.value} value={option.value}>
                        {option.label}
                      </MenuItem>
                    ))}
                  </Select>
                </Grid>
                <Grid item md={3} sm={6} xs={12}>
                  <label style={{ textAlign: "left" }}>อำเภอ</label>
                  <Select
                    style={{ marginTop: ".5rem" }}
                    fullWidth
                    required
                    id=""
                    name=""
                    value={this.state.district_table_id || ""}
                    onChange={(e) => {
                      this.setState(
                        { district_table_id: e.target.value },
                        () => {
                          this.handSubDistrict(e.target.value);
                        }
                      );
                    }}
                    disabled
                  >
                    {this.state.district.map((option) => (
                      <MenuItem key={option.value} value={option.value}>
                        {option.label}
                      </MenuItem>
                    ))}
                  </Select>
                </Grid>
                <Grid item md={3} sm={6} xs={12}>
                  <label style={{ textAlign: "left" }}>ตำบล</label>
                  <Select
                    style={{ marginTop: ".5rem" }}
                    fullWidth
                    required
                    id=""
                    name=""
                    value={this.state.sub_district_table_id || ""}
                    onChange={(e) => {
                      this.setState(
                        { sub_district_table_id: e.target.value },
                        () => {
                          this.handZipCode(e.target.value);
                        }
                      );
                    }}
                    disabled
                  >
                    {this.state.sub_district.map((option) => (
                      <MenuItem key={option.value} value={option.value}>
                        {option.label}
                      </MenuItem>
                    ))}
                  </Select>
                </Grid>
                <Grid item md={3} sm={6} xs={12}>
                  <label style={{ textAlign: "left" }}>รหัสไปรษณีย์</label>
                  <TextField
                    style={{ marginTop: ".5rem" }}
                    margin="normal"
                    fullWidth
                    required
                    id=""
                    name=""
                    value={this.state.zip_code.zip_code || ""}
                    // onChange={(e) => {
                    //   this.setState({ zip_code: e.target.value });
                    // }}
                    disabled
                  />
                </Grid>
                <Grid item md={3} sm={6} xs={12}>
                  <label style={{ textAlign: "left" }}>โทรศัพท์</label>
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
                    disabled
                  />
                </Grid>
                <Grid item md={3} sm={6} xs={12}>
                  <label style={{ textAlign: "left" }}>อีเมล</label>
                  <TextField
                    style={{ marginTop: ".5rem" }}
                    margin="normal"
                    fullWidth
                    required
                    id=""
                    name=""
                    value={this.state.contact_email}
                    onChange={(e) =>
                      this.setState({ contact_email: e.target.value })
                    }
                    disabled
                  />
                </Grid>
              </Grid>
              <Grid sx={{ paddingTop: "1rem" }} container spacing={1}>
                <Grid item xs={12}>
                  <label
                    style={{
                      marginTop: "1rem",
                      marginLeft: "1rem",
                      fontSize: "20px",
                    }}
                  >
                    ลงความเห็น
                  </label>
                </Grid>
              </Grid>
              <Grid container sx={{ padding: "1rem" }} spacing={1}>
                <Grid item md={3} sm={6} xs={12}>
                  <label style={{ textAlign: "left" }}>
                    ตรวจสอบอนุมัติการลา
                    <span style={{ color: "red" }}> *</span>
                  </label>
                  <RadioGroup
                    name="use-radio-group"
                    defaultValue=""
                    value={directorSelected}
                    onChange={this.handleRadioDirector}
                    id="required"
                  >
                    <FormControlLabel
                      value="approve"
                      label="อนุมัติ"
                      control={<Radio />}
                    />
                    <FormControlLabel
                      value="disapproval"
                      label="ไม่อนุมัติ"
                      control={<Radio />}
                    />
                  </RadioGroup>
                </Grid>
                <Grid item md={3} sm={6} xs={12}>
                  <label style={{ textAlign: "left" }}>
                    ความเห็นหัวหน้าฝ่าย
                  </label>
                  <TextField
                    style={{ marginTop: ".5rem" }}
                    margin="normal"
                    fullWidth
                    required
                    id=""
                    name=""
                    value={this.state.lead_reason}
                    onChange={(e) =>
                      this.setState({
                        lead_reason: e.target.value,
                      })
                    }
                    multiline
                    rows={4}
                    disabled
                  />
                </Grid>
                <Grid item md={3} sm={6} xs={12}>
                  <label style={{ textAlign: "left" }}>
                    ความเห็นผู้อำนวยการฯ
                    <span style={{ color: "red" }}> *</span>
                  </label>
                  <TextField
                    style={{ marginTop: ".5rem" }}
                    margin="normal"
                    fullWidth
                    required
                    id=""
                    name=""
                    value={this.state.director_reason}
                    onChange={(e) =>
                      this.setState({
                        director_reason: e.target.value,
                      })
                    }
                    multiline
                    rows={4}
                  />
                </Grid>
              </Grid>
              <Grid container spacing={1}>
                <Grid item md={5} sm={4} xs={false}></Grid>
                <Grid item md={1} sm={2} xs={5}>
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
                <Grid item md={1} sm={2} xs={5}>
                  <Button
                    fullWidth
                    color="error"
                    variant="contained"
                    component={Link}
                    to="/w-director"
                    sx={{ margin: 2 }}
                  >
                    ปิด
                  </Button>
                </Grid>
                <Grid item md={5} sm={4} xs={false}></Grid>
              </Grid>
            </Card>
          </Box>
        </Paper>
      </div>
    );
  }
}

export default Update;
