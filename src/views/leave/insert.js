import React from "react";
import Resizer from "react-image-file-resizer";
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
} from "@mui/material";
import { Calendar } from "primereact/calendar";
import { FileUpload } from "primereact/fileupload";
import DeleteIcon from "@mui/icons-material/Delete";
import EditIcon from "@mui/icons-material/Edit";
import AddIcon from "@mui/icons-material/Add";
import SendIcon from "@mui/icons-material/Send";
import FileDownloadIcon from "@mui/icons-material/FileDownload";
import CloudUploadOutlinedIcon from "@mui/icons-material/CloudUploadOutlined";
import Swal from "sweetalert2";
import { Link } from "react-router-dom";
import dateFormat from "../../utils/date-format";
import {
  LeaveModel,
  DocumentStatusModel,
  EmployeeModel,
  ContactModel,
  SubDistrictModel,
  DistrictModel,
  ProvinceModel,
  AddressModel,
  AttachmentModel,
} from "../../models";
import { async } from "q";
const employee_model = new EmployeeModel();
const leave_model = new LeaveModel();
const status_draft_model = new DocumentStatusModel();
const contact_model = new ContactModel();
const address_model = new AddressModel();
const district_model = new DistrictModel();
const sub_district_model = new SubDistrictModel();
const province_model = new ProvinceModel();
const attachment_model = new AttachmentModel();
let user_local = localStorage.getItem("session-user");
const { employee_table_uuid } = JSON.parse(user_local);

function createData(name, code, population, size) {
  const density = population / size;
  return { name, code, population, size, density };
}

class Insert extends React.Component {
  constructor(props) {
    super(props);
    this.state = {
      leave: [],
      LeaveTypeDropDown: [],
      page: 0,
      rowsPerPage: 10,
      statusdraft: [],
      EmployeeDropDown: [],
      day_diff: "",
      sub_district: [],
      district: [],
      province: [],
      zip_code: [],
      base64StringFirst: "",
      selectedValue: "",
    };
  }

  async componentDidMount() {
    this._fetchData();
  }
  _fetchData = (params = { pagination: this.state.pagination }) =>
    this.setState({ loading: true }, async () => {
      let leavetypeDropDown = await leave_model.getLeaveTypeDropDown();
      let employeeDropDown = await employee_model.getEmployeeDropDown();
      let leave = await leave_model.getLeaveTableList();
      let statusdraft = await status_draft_model.InitialDataStatusDraft();
      const startdate = new Date();
      const year = startdate.getFullYear();
      const { status_name, status_code, document_status_table_uuid } =
        statusdraft[0];
      const { sumDayLeave } = await leave_model.initialDataDayOfLeave({
        primaryKey: employee_table_uuid,
        year: year,
      });
      let employee = await employee_model.getEmployeeTableById({
        primaryKey: employee_table_uuid,
      });
      let contact = await contact_model.getContactfromCreateLeave({
        primaryKey: employee_table_uuid,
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
      this.setState({
        employee,
        contact,
        statusdraft,
        status_name,
        status_code,
        EmployeeDropDown: employeeDropDown,
        LeaveTypeDropDown: leavetypeDropDown,
        leave,
        employee_table_uuid,
        department_table_uuid: employee.department_table_uuid,
        leave_type_table_uuid: "",
        startdate: "",
        enddate: "",
        starttime: "",
        endtime: "",
        description: "",
        document_status_table_uuid,
        employee_assignment_uuid: "",
        assignment_name: "",
        assignment_description: "",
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
        startdate,
        sumDayLeave,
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

  _onSubmit = async (e, submit) => {
    e.preventDefault();
    const { history } = this.props;
    const actionText = submit ? "ยืนยันส่งเอกสาร" : "ยืนยันเพิ่มรายการนี้";
    const confirmText = submit
      ? "ยืนยันส่งเอกสารหรือไม่ ?"
      : "คุณแน่ใจหรือไม่ ?";
    const LeaveObject = {
      leave_type_table_uuid: this.state.leave_type_table_uuid,
      startdate: dateFormat.dateFormat.toFormat(
        this.state.startdate,
        "YYYY-MM-DD"
      ),
      enddate: dateFormat.dateFormat.toFormat(this.state.enddate, "YYYY-MM-DD"),
      starttime: this.state.starttime,
      endtime: this.state.endtime,
      employee_table_uuid: this.state.employee_table_uuid,
      description: this.state.description,
      document_status_table_uuid: this.state.document_status_table_uuid,
      day_diff: this.state.leaveDay,
      employee_assignment_uuid: this.state.employee_assignment_uuid,
      assignment_name: this.state.assignment_name,
      assignment_date: dateFormat.dateFormat.toFormat(
        this.state.assignment_date,
        "YYYY-MM-DD"
      ),
      assignment_description: this.state.assignment_description,
      contact_telephone: this.state.contact_telephone,
      contact_email: this.state.contact_email,
      address_detail: this.state.address_detail,
      province_table_id: this.state.province_table_id,
      district_table_id: this.state.district_table_id,
      sub_district_table_id: this.state.sub_district_table_id,
      zip_code: this.state.zip_code.id,
      file_content: this.state.base64StringFirst,
      ref_type: 3,
    };
    if (submit) {
      const statuswaitfromlead =
        await status_draft_model.InitialDataStatusWaitFromLead();
      LeaveObject.document_status_table_uuid =
        statuswaitfromlead[0].document_status_table_uuid;
    } else {
      LeaveObject.document_status_table_uuid =
        this.state.document_status_table_uuid;
    }
    console.log("LeaveObject", LeaveObject);
    Swal.fire({
      title: confirmText,
      text: actionText,
      icon: "warning",
      showCancelButton: true,
    }).then(
      ({ value }) =>
        value &&
        this.setState({ loading: true }, async () => {
          const res =
            leave_model.createLeaveWithAssignmentAndContact(LeaveObject);
          const { code, error_message, message } = res;
          if (code !== 400) {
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
        })
    );
  };

  calculateLeaveDays = () => {
    const checkStartDate = new Date(this.state.startdate).setHours(0, 0, 0, 0);
    const checkEndDate = new Date(this.state.enddate).setHours(0, 0, 0, 0);
    const sumDayLeave = this.state.sumDayLeave;
    const oneDay = 24 * 60 * 60 * 1000;
    var day_diff = Math.round(
      Math.abs((checkEndDate - checkStartDate) / oneDay)
    );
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
    console.log("selectedValue", selectedValue);
    const defaultStartTime =
      selectedValue === "halfmorning" ? "08:30" : "13:00";
    const defaultEndTime =
      selectedValue === "halfafternoon" ? "16:30" : "12:00";
    const defaultStartDate =
      selectedValue === "halfmorning" || "halfafternoon" ? new Date() : "";
    const defaultEndDate =
      selectedValue === "halfmorning" || "halfafternoon" ? new Date() : "";
    const leaveDay =
      selectedValue === "halfmorning" || "halfafternoon" ? "ลาครึ่งวัน" : "";
    const day_diff =
      selectedValue === "halfmorning" || "halfafternoon" ? "0.5" : "";
    const sumDayLeave = this.state.sumDayLeave;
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
    const { selectedValue, leaveDay } = this.state;
    console.log(
      "Filtered options:",
      this.state.EmployeeDropDown.filter(
        (option) =>
          option.department === "1da85a8f-ea59-4a06-9916-c1dfa5481223"
      )
    );
    console.log("Department Table UUID:", this.state.department_table_uuid);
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
              {/* <Typography>เพิ่มข้อมูลการลา</Typography> */}
              <Grid sx={{ paddingTop: "1rem" }} container spacing={1}>
                <Grid item xs={12}>
                  <label
                    style={{
                      marginTop: "1rem",
                      marginLeft: "1rem",
                      fontSize: "20px",
                    }}
                  >
                    เพิ่มข้อมูลการลา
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
                    value={this.state.sumDayLeave}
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
                    //   this.setState({ day_diff: e.target.value }, () => {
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
                      this.setState({ status_name: e.target.value })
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
                  >
                    {this.state.LeaveTypeDropDown.map((option) => (
                      <MenuItem key={option.value} value={option.value}>
                        {option.label}
                      </MenuItem>
                    ))}
                  </Select>
                </Grid>
                <Grid item md={3} sm={6} xs={12}>
                  <label style={{ textAlign: "left" }}>
                    เวลาการลา (กรณีลาครึ่งวัน)
                  </label>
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
                    />
                    <FormControlLabel
                      value="halfafternoon"
                      label="ลาครึ่งวันบ่าย"
                      control={<Radio />}
                    />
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
                    value={this.state.startdate}
                    onChange={(e) => {
                      this.setState({ startdate: e.target.value }, () => {
                        this.calculateLeaveDays();
                      });
                    }}
                    // showButtonBar
                    showIcon
                    // dateFormat="dd/mm/yy"
                  />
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
                    value={this.state.enddate ?? ""}
                    onChange={(e) => {
                      this.setState({ enddate: e.target.value }, () => {
                        this.calculateLeaveDays();
                      });
                    }}
                    // showButtonBar
                    showIcon
                    // dateFormat="dd/mm/yy"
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
                    value={this.state.starttime}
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
                    value={this.state.starttime}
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
                    value={this.state.endtime}
                    onChange={(e) => {
                      this.setState({ endtime: e.target.value });
                    }}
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
                          return (
                            option.department === this.state.department_table_uuid &&
                            option.value !== this.state.employee_table_uuid
                          );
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
                        value={
                          this.state.EmployeeDropDown.find(
                            (option) =>
                              option.value ===
                              this.state.employee_assignment_uuid
                          ) || null
                        }
                        onChange={(e, newValue) =>
                          this.setState({
                            employee_assignment_uuid: newValue?.value || "",
                          })
                        }
                        noOptionsText="ไม่พบบุคลากร"
                      />
                      {/* <Autocomplete
                        style={{ marginTop: ".5rem" }}
                        disablePortal
                        margin="normal"
                        fullWidth
                        required
                        id=""
                        value={this.state.employee_assignment_uuid}
                        options={this.state.EmployeeDropDown.map((option) => ({
                          value: option.value,
                          label: option.label,
                        }))}
                        getOptionLabel={(option) => option.label}
                        renderInput={(params) => <TextField {...params} />}
                        onChange={(e, newValue) =>
                          this.setState({
                            employee_assignment_uuid: newValue?.value || "",
                          })
                        }
                      /> */}
                    </Grid>
                    <Grid item md={3} sm={6} xs={12}>
                      <label style={{ textAlign: "left" }}>วันที่มอบหมาย</label>
                      <Calendar
                        locale="th"
                        style={{ marginTop: ".5rem" }}
                        margin="normal"
                        inputStyle={{ width: "600px", height: "55px" }}
                        required
                        value={this.state.assignment_date}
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
                        value={this.state.assignment_name}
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
                        value={this.state.assignment_description}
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
                  />
                </Grid>
                <Grid item md={3} sm={6} xs={12}>
                  <label style={{ textAlign: "left" }}>จังหวัด</label>
                  {/* <Autocomplete
                    style={{ marginTop: ".5rem" }}
                    disablePortal
                    margin="normal"
                    fullWidth
                    required
                    id=""
                    value={this.state.province_table_id}
                    options={this.state.province.map((option) => ({
                      value: option.value,
                      label: option.label,
                    }))}
                    getOptionLabel={(option) => option.label}
                    renderInput={(params) => <TextField {...params} />}
                    onChange={(e, newValue) =>
                      this.setState(
                        {
                          province_table_id: newValue?.value || "",
                        },
                        () => {
                          this.handDistrict(newValue?.value || "");
                        }
                      )
                    }
                  /> */}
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
                  {/* <Autocomplete
                    style={{ marginTop: ".5rem" }}
                    disablePortal
                    margin="normal"
                    fullWidth
                    required
                    id=""
                    value={this.state.district_table_id}
                    options={this.state.district.map((option) => ({
                      value: option.value,
                      label: option.label,
                    }))}
                    getOptionLabel={(option) => option.label}
                    renderInput={(params) => <TextField {...params} />}
                    onChange={(e, newValue) =>
                      this.setState(
                        {
                          district_table_id: newValue?.value || "" }, () => { this.handSubDistrict(newValue?.value || "");
                        },
                      )
                    }
                    disabled={!this.state.province_table_id}
                  /> */}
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
                    disabled={!this.state.province_table_id}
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
                  {/* <Autocomplete
                    style={{ marginTop: ".5rem" }}
                    disablePortal
                    margin="normal"
                    fullWidth
                    required
                    id=""
                    value={this.state.sub_district_table_id}
                    options={this.state.sub_district.map((option) => ({
                      value: option.value,
                      label: option.label,
                    }))}
                    getOptionLabel={(option) => option.label}
                    renderInput={(params) => <TextField {...params} />}
                    onChange={(e, newValue) =>
                      this.setState(
                        {
                          sub_district_table_id: newValue?.value || "" }, () => { this.handZipCode(newValue?.value || "");
                        },                     
                      )
                    }
                    disabled={!this.state.district_table_id}
                  /> */}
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
                    disabled={!this.state.district_table_id}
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
                  />
                </Grid>
              </Grid>
              <Grid
                container
                spacing={1}
                justifyContent="center"
                alignItems="center"
                direction={"row"}
              >
                {/* <Grid item md={4} sm={3} xs={12}></Grid> */}
                <Grid item md={1} sm={2} xs={6}>
                  <Button
                    fullWidth
                    color="success"
                    type="submit"
                    variant="contained"
                    // endIcon={<SendIcon />}
                    sx={{ margin: 2 }}
                    onClick={(e) => this._onSubmit(e, false)}
                    //onClick={this._onSubmit}
                  >
                    บันทึก
                  </Button>
                </Grid>
                <Grid item md={1} sm={2} xs={6}>
                  <Button
                    fullWidth
                    color="error"
                    variant="contained"
                    component={Link}
                    to="/leave"
                    sx={{ margin: 2 }}
                  >
                    ยกเลิก
                  </Button>
                </Grid>
                <Grid item md={1} sm={2} xs={8}>
                  <Button
                    fullWidth
                    variant="contained"
                    sx={{ margin: 2 }}
                    // endIcon={<SendIcon />}s
                    onClick={(e) => this._onSubmit(e, true)}
                    //onClick={this._onSend}
                  >
                    ส่งเอกสาร
                  </Button>
                </Grid>
                {/* <Grid item md={4} sm={3} xs={12}></Grid> */}
              </Grid>
            </Card>
          </Box>
        </Paper>
      </div>
    );
  }
}

export default Insert;
