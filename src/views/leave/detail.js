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
  CancelModel,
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
const cancel_model = new CancelModel();
const attachment_model = new AttachmentModel();

function createData(name, code, population, size) {
  const density = population / size;
  return { name, code, population, size, density };
}

class Detail extends React.Component {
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
    };
  }

  async componentDidMount() {
    this._fetchData();
    try {
      const cancelData = await status_model.InitialDataStatusCancel();
      const status_cancel = cancelData[0].document_status_table_uuid;
      this.setState({
        status_cancel,
      });
    } catch (error) {}
  }
  _fetchData = (params = { pagination: this.state.pagination }) =>
    this.setState({ loading: true }, async () => {
      let leavetypeDropDown = await leave_model.getLeaveTypeDropDown();
      let employeeDropDown = await employee_model.getEmployeeDropDown();
      let { code } = this.props.match.params;
      console.log("code", code);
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
        description,
        document_status_table_uuid,
        status_name,
        status_code,
        lead_reason,
        director_reason,
        president_reason,
        day_diff: leaveDay,
      } = leave;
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
        assignment_date,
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
      let address = await address_model.getAddressTableById({
        primaryKey: address_table_uuid,
      });
      const {
        address_detail,
        province_table_id,
        district_table_id,
        sub_district_table_id,
      } = address;
      let cancel = await cancel_model.getCancelTableByLeave({
        primaryKey: leave_table_uuid,
      });
      const {
        cancel_table_uuid,
        new_startdate,
        new_enddate,
        new_starttime,
        new_endtime,
        new_daydiff,
        cancel_description,
      } = cancel;
      console.log("cancel", cancel);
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
      this.setState({
        EmployeeDropDown: employeeDropDown,
        LeaveTypeDropDown: leavetypeDropDown,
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
        document_status_table_uuid,
        description,
        // day_diff,
        leaveDay,
        assignment_table_uuid,
        employee_assignment_uuid,
        assignment_name,
        assignment_date,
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
        cancel_table_uuid,
        new_startdate,
        new_enddate,
        new_starttime,
        new_endtime,
        cancel_description,
        new_daydiff,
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

  calculateLeaveDays = () => {
    const checkStartDate = new Date(this.state.startdate);
    const checkEndDate = new Date(this.state.enddate);
    const sumDayLeave = this.state.sumdaydiff;
    var day_diff = Math.abs(checkEndDate.getDate() - checkStartDate.getDate());
    day_diff = day_diff + 1;
    console.log("day_diff", day_diff);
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
    const leaveDay =
      selectedValue === "halfmorning" || "halfafternoon" ? "ลาครึ่งวัน" : "";
    const day_diff =
      selectedValue === "halfmorning" || "halfafternoon" ? "0.5" : "";
    const sumDayLeave = this.state.sumdaydiff;
    var totalDayLeave = sumDayLeave + 0.5;
    this.setState({
      selectedValue,
      starttime: defaultStartTime,
      endtime: defaultEndTime,
      startdate: defaultStartDate,
      enddate: defaultEndDate,
      day_diff,
      leaveDay,
      totalDayLeave,
    });
  };

  render() {
    const { page, rowsPerPage } = this.state;
    const { selectedValue, leaveDay } = this.state;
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
                    ข้อมูลการลา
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
                    value={this.state.totalDayLeave}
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
                {(this.state.leave_type_table_uuid ===
                  "d3b02d8f-4452-4c5d-b383-030965c7bb9e" ||
                  this.state.leave_type_table_uuid ===
                    "cb9d9ad4-9098-4c19-a38e-51603c7ba9ef") && (
                  <>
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
                        multiline
                        rows={4}
                        disabled
                      />
                    </Grid>
                  </>
                )}

                {this.state.leave_type_table_uuid ===
                  "d3b02d8f-4452-4c5d-b383-030965c7bb9e" && (
                  <>
                    <Grid item md={3} sm={6} xs={12}>
                      <label style={{ textAlign: "left" }}>
                        แนบใบรับรองแพทย์
                      </label>
                      <TextField
                        type="file"
                        style={{ marginTop: ".5rem" }}
                        margin="normal"
                        fullWidth
                        required
                        id=""
                        name=""
                        value={this.state.file_content}
                        onChange={this.resizeFile}
                        disabled
                      />
                      <Button
                        // fullWidth
                        color="secondary"
                        variant="outlined"
                        startIcon={<FileDownloadIcon />}
                        sx={{ margin: 2 }}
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
                  </>
                )}
              </Grid>
              {this.state.leave_type_table_uuid ===
                "be6e6ef4-8894-44a8-b95c-68531b63c9ac" && (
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
                      <label style={{ textAlign: "left" }}>
                        วันที่ที่มอบหมาย
                      </label>
                      <TextField
                        type="date"
                        style={{ marginTop: ".5rem" }}
                        margin="normal"
                        fullWidth
                        required
                        id=""
                        name=""
                        value={this.state.assignment_date}
                        onChange={(e) => {
                          this.setState({ assignment_date: e.target.value });
                        }}
                        disabled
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
                        multiline
                        rows={4}
                        disabled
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
                    disabled
                  />
                </Grid>
                <Grid item md={3} sm={6} xs={12}>
                  <label style={{ textAlign: "left" }}>ความเห็นนายกฯ</label>
                  <TextField
                    style={{ marginTop: ".5rem" }}
                    margin="normal"
                    fullWidth
                    required
                    id=""
                    name=""
                    value={this.state.president_reason}
                    onChange={(e) =>
                      this.setState({
                        president_reason: e.target.value,
                      })
                    }
                    multiline
                    rows={4}
                    disabled
                  />
                </Grid>
              </Grid>
              {this.state.document_status_table_uuid ===
                this.state.status_cancel && (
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
                        ยกเลิกการลา
                      </label>
                    </Grid>
                  </Grid>
                  <Grid container sx={{ padding: "1rem" }} spacing={1}>
                    <Grid item md={3} sm={6} xs={12}>
                      <label style={{ textAlign: "left" }}>
                        วันที่ลาเริ่มต้น
                      </label>
                      <TextField
                        type="date"
                        style={{ marginTop: ".5rem" }}
                        margin="normal"
                        fullWidth
                        required
                        id=""
                        name=""
                        value={this.state.new_startdate}
                        onChange={(e) => {
                          this.setState(
                            { new_startdate: e.target.value },
                            () => {
                              this.calculateLeaveDays();
                            }
                          );
                        }}
                        disabled
                      />
                    </Grid>
                    <Grid item md={3} sm={6} xs={12}>
                      <label style={{ textAlign: "left" }}>
                        วันที่ลาสิ้นสุด
                      </label>
                      <TextField
                        type="date"
                        style={{ marginTop: ".5rem" }}
                        margin="normal"
                        fullWidth
                        required
                        id=""
                        name=""
                        value={this.state.new_enddate}
                        onChange={(e) => {
                          this.setState({ new_enddate: e.target.value }, () => {
                            this.calculateLeaveDays();
                          });
                        }}
                        disabled
                      />
                    </Grid>
                    <Grid item md={3} sm={6} xs={12}>
                      <label style={{ textAlign: "left" }}>
                        เวลาลาเริ่มต้น
                      </label>
                      <TextField
                        type="time"
                        style={{ marginTop: ".5rem" }}
                        margin="normal"
                        fullWidth
                        required
                        id=""
                        name=""
                        value={this.state.new_starttime}
                        onChange={(e) => {
                          this.setState(
                            { new_starttime: e.target.value },
                            () => {
                              this.calculateLeaveDays();
                            }
                          );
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
                        value={this.state.new_endtime}
                        onChange={(e) => {
                          this.setState({ new_endtime: e.target.value }, () => {
                            this.calculateLeaveDays();
                          });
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
                        value={this.state.cancel_description}
                        onChange={(e) =>
                          this.setState({
                            cancel_description: e.target.value,
                          })
                        }
                        multiline
                        rows={4}
                        disabled
                      />
                    </Grid>
                    <Grid item md={3} sm={6} xs={12}>
                      <label style={{ textAlign: "left" }}>จำนวนวันลา</label>
                      <TextField
                        style={{ marginTop: ".5rem" }}
                        margin="normal"
                        fullWidth
                        required
                        id=""
                        name=""
                        value={this.state.new_daydiff}
                        onChange={(e) => {
                          this.setState({ new_daydiff: e.target.value });
                        }}
                        disabled
                      />
                    </Grid>
                  </Grid>
                </>
              )}
              <Grid
                container
                spacing={1}
                justifyContent="center"
                alignItems="center"
              >
                {/* <Grid item md={5} sm={3} xs={3}></Grid> */}
                <Grid item>
                  <Button
                    fullWidth
                    color="error"
                    variant="contained"
                    component={Link}
                    to="/leave"
                    sx={{ margin: 2 }}
                  >
                    ปิด
                  </Button>
                </Grid>
                {/* <Grid item md={5} sm={3} xs={3}></Grid> */}
              </Grid>
            </Card>
          </Box>
        </Paper>
      </div>
    );
  }
}

export default Detail;
