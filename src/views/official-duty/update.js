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
  FormControl,
} from "@mui/material";
import { Calendar } from "primereact/calendar";
import Swal from "sweetalert2";
import { Link } from "react-router-dom";
import dateFormat from "../../utils/date-format";
import { ConfirmPasswordDialog } from "../../component/customComponent";
import { LeaveModel, DocumentStatusModel, EmployeeModel, OfficialDutyModel } from "../../models";
import { now } from "moment";
const employee_model = new EmployeeModel();
const leave_model = new LeaveModel();
const status_draft_model = new DocumentStatusModel();
const official_duty_model = new OfficialDutyModel();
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
      selectedCar: "",
      isConfirmDialogOpen: false,
      official_car: "",
      personal_car: "",
      other_vehicles: "",
    };
  }

  async componentDidMount() {
    this._fetchData();
  }
  _fetchData = (params = { pagination: this.state.pagination }) =>
    this.setState({ loading: true }, async () => {
      let { code } = this.props.match.params;
      let leavetypeDropDown = await leave_model.getLeaveTypeDropDown();
      let employeeDropDown = await employee_model.getEmployeeDropDown();
      let statusdraft = await status_draft_model.InitialDataStatusDraft();
      const { status_name, status_code, document_status_table_uuid } = statusdraft[0];
      let officialDuty = await official_duty_model.getOfficialDutyTableById({
        primaryKey: code,
      });
      const {
        official_duty_table_uuid,
        employee_table_uuid,
        reason_official_duty,
        location_name,
        start_date,
        end_date,
        start_time,
        end_time,
        sum_day: leaveDay,
        budget_expenses,
        official_car,
        personal_car,
        other_vehicles,
        license_plate,
        employee_driver,
        employee_manager,
        leave_type_table_uuid,
      } = officialDuty;
      let employee = await employee_model.getEmployeeTableById({
        primaryKey: officialDuty.employee_table_uuid,
      });
      const filteredEmployeeDriver = employeeDropDown.filter(
        (option) => option.rowData.position_table_uuid === "1f99dd98-46d2-4b25-95cc-36e5c174bb9a"
      );

      console.log("officialDuty", officialDuty);
      this.setState({
        employee,
        statusdraft,
        status_name,
        status_code,
        filteredEmployeeDriver,
        EmployeeDropDown: employeeDropDown,
        LeaveTypeDropDown: leavetypeDropDown,
        official_duty_table_uuid,
        employee_table_uuid,
        document_status_table_uuid,
        reason_official_duty,
        location_name,
        start_date,
        end_date,
        start_time,
        end_time,
        leaveDay,
        budget_expenses,
        official_car,
        personal_car,
        other_vehicles,
        license_plate: official_car ? license_plate : '',
        license_plate_personal: personal_car ? license_plate : '',
        employee_driver,
        employee_manager,
        leave_type_table_uuid,
      });
    });

  _handleSubmit = async (submit) => {
    const { history } = this.props;
    const actionText = submit ? "ยืนยันส่งเอกสาร" : "ยืนยันแก้ไขรายการนี้";
    const confirmText = submit ? "ยืนยันส่งเอกสารหรือไม่ ?" : "คุณแน่ใจหรือไม่ ?";
    const OfficialDutyObject = {
      official_duty_table_uuid: this.state.official_duty_table_uuid,
      employee_table_uuid: this.state.employee_table_uuid,
      reason_official_duty: this.state.reason_official_duty,
      location_name: this.state.location_name,
      start_date: dateFormat.dateFormat.toFormat(this.state.start_date, "YYYY-MM-DD"),
      end_date: dateFormat.dateFormat.toFormat(this.state.end_date, "YYYY-MM-DD"),
      start_time: this.state.start_time,
      end_time: this.state.end_time,
      sum_day: this.state.leaveDay,
      budget_expenses: this.state.budget_expenses,
      official_car: this.state.official_car,
      personal_car: this.state.personal_car,
      other_vehicles: this.state.other_vehicles,
      license_plate: this.state.personal_car ? this.state.license_plate_personal : this.state.license_plate,
      employee_driver: this.state.official_car ? this.state.employee_driver : null,
      employee_manager: this.state.official_car  ? this.state.employee_manager : null,
      document_status_table_uuid: this.state.document_status_table_uuid,
      update_date: new Date(),
      update_by: `${this.state.employee.first_name} ${this.state.employee.last_name}`,
    };
    console.log("OfficialDutyObject", OfficialDutyObject);
    if (submit) {
      const statusWaitFromAdminofficer = await status_draft_model.InitialDataStatusWaitFromAdminofficer();
      OfficialDutyObject.document_status_table_uuid = statusWaitFromAdminofficer[0].document_status_table_uuid;
    } else {
      OfficialDutyObject.document_status_table_uuid = this.state.document_status_table_uuid;
    }
    const res = await official_duty_model.editOfficialDutyTable(OfficialDutyObject);
    // const { code, error_message, message } = res;
    if (!res.error) {
      Swal.fire({
        title: `${actionText}แล้ว !`,
        text: "",
        icon: "success",
        showConfirmButton: false,
        timer: 1500,
      }).then(() => {
        history.push("/official-duty");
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
    const actionText = submit ? "ยืนยันส่งเอกสาร" : "ยืนยันเพิ่มรายการนี้";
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
    const checkStartDate = new Date(this.state.start_date).setHours(0, 0, 0, 0);
    const checkEndDate = new Date(this.state.end_date).setHours(0, 0, 0, 0);
    const sumDayLeave = this.state.sumDayLeave;
    const oneDay = 24 * 60 * 60 * 1000;
    var day_diff = Math.round(Math.abs((checkEndDate - checkStartDate) / oneDay));
    let weekdayCount = 0;
    for (let i = 0; i <= day_diff; i++) {
      const currentDate = new Date(this.state.start_date);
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
      start_time: startTime,
      end_time: endTime,
      start_date: defaultStartDate,
      end_date: defaultEndDate,
      day_diff,
      leaveDay,
      totalDayLeave,
    });
  };

  handleRadioChangeCar = (event) => {
    const selectedCar = event.target.value;

    const options = {
      officialCar: { official_car: true, personal_car: false, other_vehicles: false },
      personalCar: { official_car: false, personal_car: true, other_vehicles: false },
      other: { official_car: false, personal_car: false, other_vehicles: true },
    };
    const { official_car, personal_car, other_vehicles } = options[selectedCar] || { official_car: "", personal_car: "", other_vehicles: "" };
    if (selectedCar === "officialCar") {
      this.setState({
        license_plate_personal: "",
      });
    } else if (selectedCar === "personalCar ") {
      this.setState({
        license_plate: "",
        employee_driver: "",
        employee_manager: "",
      });
    } else if (selectedCar === "other") {
      this.setState({
        license_plate: "",
        license_plate_personal: "",
        employee_driver: "",
        employee_manager: "",
      });
    }
    this.setState({
      selectedCar,
      official_car: official_car,
      personal_car: personal_car,
      other_vehicles: other_vehicles,
    });
  };

  handleClearButtonClick = () => {
    this.setState({
      selectedValue: "",
      start_time: "",
      end_time: "",
      start_date: "",
      end_date: "",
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

  handleOpenConfirmDialog = () => {
    this.setState({ isConfirmDialogOpen: true });
  };

  handleCloseConfirmDialog = () => {
    this.setState({
      isConfirmDialogOpen: false,
    });
  };

  render() {
    const { selectedValue, selectedCar, leaveDay, isConfirmDialogOpen } = this.state;
    console.log("selectedCar", selectedCar);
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
              <Grid sx={{ paddingTop: "1rem" }} container spacing={1}>
                <Grid item xs={12}>
                  <label
                    style={{
                      marginTop: "1rem",
                      marginLeft: "1rem",
                      fontSize: "20px",
                    }}
                  >
                    แบบขออนุญาตไปราชการ ({this.state.status_name})
                  </label>
                </Grid>
              </Grid>
              <Grid sx={{ paddingTop: "1rem" }}></Grid>

              <Grid container sx={{ padding: "1rem" }} spacing={1}>
                <Grid item md={3} sm={6} xs={12}>
                  <label style={{ textAlign: "left" }}>ข้าพเจ้า</label>
                  <Select
                    style={{ marginTop: ".5rem" }}
                    size="small"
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
                  <label style={{ textAlign: "left" }}>ตำแหน่ง</label>

                  <TextField
                    style={{ marginTop: ".5rem" }}
                    margin="normal"
                    size="small"
                    fullWidth
                    required
                    id=""
                    name=""
                    value={this.state.employee?.position_name || ""}
                    disabled
                  />
                </Grid>
                {/* <Grid item md={3} sm={6} xs={12}>
                  <label style={{ textAlign: "left" }}>ประเภทการลา</label>
                  <Select
                    style={{ marginTop: ".5rem" }}
                    fullWidth
                    required
                    id=""
                    name=""
                    value={"3a6e8f04-e6dd-42fe-bdbb-374e3e317020"}
                    onChange={(e) => this.setState({ leave_type_table_uuid: e.target.value })}
                    disabled
                  >
                    {this.state.LeaveTypeDropDown.map((option) => (
                      <MenuItem key={option.value} value={option.value}>
                        {option.label}
                      </MenuItem>
                    ))}
                  </Select>
                </Grid> */}
                <Grid item md={6} sm={6} xs={12}>
                  <label style={{ textAlign: "left" }}>ขออนุญาตไปราชการเพื่อ</label>

                  <TextField
                    style={{ marginTop: ".5rem" }}
                    margin="normal"
                    size="small"
                    fullWidth
                    required
                    id=""
                    name=""
                    value={this.state.reason_official_duty || ""}
                    onChange={(e) => this.setState({ reason_official_duty: e.target.value })}
                    multiline
                    // rows={3}
                  />
                </Grid>
                <Grid item md={7} sm={6} xs={12}>
                  <label style={{ textAlign: "left" }}>สถานที่</label>

                  <TextField
                    style={{ marginTop: ".5rem" }}
                    margin="normal"
                    size="small"
                    fullWidth
                    required
                    id=""
                    name=""
                    value={this.state.location_name || ""}
                    onChange={(e) => this.setState({ location_name: e.target.value })}
                    multiline
                    // rows={3}
                  />
                </Grid>
                <Grid item md={5} sm={12} xs={12}>
                  <label style={{ textAlign: "left" }}>ช่วงเวลา </label>
                  <Button variant="text" size="small" onClick={this.handleClearButtonClick}>
                    ล้าง
                  </Button>
                  <Grid item container justifyContent="center" alignItems="center">
                    <RadioGroup row name="use-radio-group" defaultValue="" value={selectedValue} onChange={this.handleRadioChange}>
                      <FormControlLabel value="halfmorning" label="ครึ่งวันเช้า" control={<Radio />} />
                      <FormControlLabel value="halfafternoon" label="ครึ่งวันบ่าย" control={<Radio />} />
                      <FormControlLabel value="fullday" label="ทั้งวัน" control={<Radio />} />
                    </RadioGroup>
                  </Grid>
                </Grid>
                <Grid item md={3} sm={6} xs={12}>
                  <label style={{ textAlign: "left" }}>ตั้งแต่วันที่</label>
                  <Calendar
                    locale="th"
                    style={{
                      marginTop: ".5rem",
                      width: "100%",
                      height: "2.49rem",
                    }}
                    margin="normal"
                    required
                    value={new Date(this.state.start_date) || ""}
                    onChange={(e) => {
                      this.setState({ start_date: e.target.value }, () => {
                        this.calculateLeaveDays();
                      });
                    }}
                    // showButtonBar
                    showIcon
                    // dateFormat="dd/mm/yy"
                  />
                </Grid>
                <Grid item md={3} sm={6} xs={12}>
                  <label style={{ textAlign: "left" }}>ถึงวันที่</label>
                  <Calendar
                    locale="th"
                    style={{
                      marginTop: ".5rem",
                      width: "100%",
                      height: "2.49rem",
                    }}
                    size="small"
                    margin="normal"
                    required
                    value={new Date(this.state.end_date) || ""}
                    onChange={(e) => {
                      this.setState({ end_date: e.target.value }, () => {
                        this.calculateLeaveDays();
                      });
                    }}
                    // showButtonBar
                    showIcon
                    // dateFormat="dd/mm/yy"
                    minDate={new Date(this.state.start_date)}
                  />
                </Grid>
                <Grid item md={3} sm={6} xs={12}>
                  <label style={{ textAlign: "left" }}>ตั้งแต่เวลา</label>
                  <TextField
                    type="time"
                    style={{ marginTop: ".5rem" }}
                    size="small"
                    margin="normal"
                    fullWidth
                    required
                    id=""
                    name=""
                    value={this.state.start_time || ""}
                    onChange={(e) => {
                      this.setState({ start_time: e.target.value });
                    }}
                  />
                </Grid>
                <Grid item md={3} sm={6} xs={12}>
                  <label style={{ textAlign: "left" }}>ถึงเวลา</label>
                  <TextField
                    type="time"
                    style={{ marginTop: ".5rem" }}
                    size="small"
                    margin="normal"
                    fullWidth
                    required
                    id=""
                    name=""
                    value={this.state.end_time || ""}
                    onChange={(e) => {
                      this.setState({ end_time: e.target.value });
                    }}
                  />
                </Grid>
                <Grid item md={3} sm={6} xs={12}>
                  <label style={{ textAlign: "left" }}>รวมไปราชการครั้งนี้ (วัน)</label>

                  <TextField
                    style={{ marginTop: ".5rem" }}
                    size="small"
                    margin="normal"
                    fullWidth
                    required
                    id=""
                    name=""
                    value={this.state.leaveDay || "0"}
                    onChange={(e) => {
                      this.setState({ sum_day: e.target.value });
                    }}
                    disabled
                  />
                </Grid>
              </Grid>
              <Grid container sx={{ padding: "1rem" }} spacing={1}>
                <Grid item md={12} sm={8} xs={12}>
                  <label style={{ textAlign: "left" }}>ขออนุมัติเบิกค่าใช้จ่ายในการเดินทางไปราชการจากเงินงบประมาณ</label>

                  <TextField
                    style={{ marginTop: ".5rem" }}
                    size="small"
                    margin="normal"
                    fullWidth
                    required
                    id=""
                    name=""
                    value={this.state.budget_expenses || ""}
                    onChange={(e) => this.setState({ budget_expenses: e.target.value })}
                    // multiline
                    // rows={4}
                  />
                </Grid>
              </Grid>
              <Grid container sx={{ padding: "1rem" }} spacing={1}>
                <Grid item md={12} sm={12} xs={12}>
                  <label style={{ textAlign: "left" }}>การเดินทางไปราชการครั้งนี้ ขออนุญาตเดินทางโดยพาหนะ</label>
                  <Button variant="text" size="small" onClick={this.handleClearButtonClick}>
                    ล้าง
                  </Button>
                </Grid>
                {/* </Grid> */}

                {/* <Grid container sx={{ padding: "1rem", }} spacing={1}
                  // sx={{ marginLeft: { xs: "2rem", sm: "4rem", md: "6rem" } }}
                  > */}
                <Grid item md={12} sm={12} xs={12}>
                  <FormControl fullWidth>
                    <RadioGroup
                      name="use-radio-group"
                      // defaultValue={
                      //   this.state.official_car ? "officialCar" : this.state.personal_car ? "personalCar" : this.state.other_vehicles ? "other" : ""
                      // }
                      value={
                        this.state.official_car ? "officialCar" : this.state.personal_car ? "personalCar" : this.state.other_vehicles ? "other" : ""
                      }
                      onChange={this.handleRadioChangeCar}
                    >
                      <FormControlLabel
                        value="officialCar"
                        label={
                          <Grid container sx={{ display: "flex", alignItems: "center" }} spacing={1}>
                            <Grid item md={3} sm={4.3} xs={12}>
                              <label>รถยนต์ราชการหมายเลขทะเบียน</label>
                            </Grid>
                            <Grid item md={4} sm={4.7} xs={8}>
                              <TextField
                                size="small"
                                fullWidth
                                value={this.state.license_plate}
                                onChange={(e) => this.setState({ license_plate: e.target.value })}
                                // sx={{ marginLeft: ".5rem", marginRight: ".5rem" }}
                                disabled={!this.state.official_car}
                              />
                            </Grid>
                            <Grid item md={1} sm={3} xs={4}>
                              <label>โดยมี</label>
                            </Grid>
                            <Grid item md={4} sm={6} xs={12}>
                              {/* <Select
                                // style={{ marginLeft: ".5rem", marginRight: ".5rem" }}
                                fullWidth
                                size="small"
                                required
                                value={this.state.employee_driver || ""}
                                onChange={(e) => this.setState({ employee_driver: e.target.value })}
                                disabled={!this.state.official_car}
                              >
                                {this.state.filteredEmployeeDriver?.map((option) => (
                                  <MenuItem key={option.rowData.position_table_uuid} value={option.rowData.position_table_uuid}>
                                    {option.label}
                                  </MenuItem>
                                ))}
                              </Select>  */}
                              <Autocomplete
                                options={this.state.filteredEmployeeDriver}
                                getOptionLabel={(option) => option.label}
                                renderInput={(params) => (
                                  <TextField
                                    {...params}
                                    // style={{ marginLeft: ".5rem", marginRight: ".5rem", width: "12rem" }}
                                    size="small"
                                    variant="outlined"
                                    fullWidth
                                  />
                                )}
                                value={this.state.EmployeeDropDown.find((option) => option.value === this.state.employee_driver) || null}
                                onChange={(e, newValue) =>
                                  this.setState({
                                    employee_driver: newValue?.value || "",
                                  })
                                }
                                noOptionsText="ไม่พบบุคลากร"
                                disabled={!this.state.official_car}
                              />
                            </Grid>
                            <Grid item md={3} sm={6} xs={12}>
                              <label>เป็นพนักงานขับรถยนต์ และมี</label>
                            </Grid>
                            <Grid item md={4} sm={6} xs={12}>
                              <Autocomplete
                                options={this.state.EmployeeDropDown}
                                getOptionLabel={(option) => option.label}
                                renderInput={(params) => (
                                  <TextField
                                    {...params}
                                    // style={{ marginLeft: ".5rem", marginRight: ".5rem", width: "12rem" }}
                                    size="small"
                                    variant="outlined"
                                    fullWidth
                                  />
                                )}
                                value={this.state.EmployeeDropDown.find((option) => option.value === this.state.employee_manager) || null}
                                onChange={(e, newValue) =>
                                  this.setState({
                                    employee_manager: newValue?.value || "",
                                  })
                                }
                                noOptionsText="ไม่พบบุคลากร"
                                disabled={!this.state.official_car}
                              />
                            </Grid>
                            <Grid item md={4} sm={6} xs={12}>
                              <label>เป็นผู้ควบคุม</label>
                            </Grid>
                          </Grid>
                        }
                        control={<Radio />}
                      />

                      <FormControlLabel
                        sx={{ marginTop: ".5rem" }}
                        value="personalCar"
                        label={
                          <Grid container sx={{ display: "flex", alignItems: "center" }} spacing={1}>
                            <Grid item md={6} sm={6} xs={12}>
                              <label>รถยนต์ส่วนตัว หมายเลขทะเบียน</label>
                            </Grid>
                            <Grid item md={6} sm={6} xs={12}>
                              <TextField
                                size="small"
                                fullWidth
                                value={this.state.license_plate_personal || ""}
                                onChange={(e) => this.setState({ license_plate_personal: e.target.value })}
                                disabled={!this.state.personal_car}
                              />
                            </Grid>
                          </Grid>
                        }
                        control={<Radio />}
                      />

                      <FormControlLabel
                        sx={{ marginTop: ".5rem" }}
                        value="other"
                        label="พาหนะอื่น ๆ รถโดยสารประจำทางและรับจ้าง"
                        control={<Radio />}
                      />
                    </RadioGroup>
                  </FormControl>
                </Grid>
              </Grid>
              {/* </Grid> */}
              {/* </Grid> */}

              <Grid container spacing={1} justifyContent="center" alignItems="center" direction={"row"}>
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
                  <Button fullWidth color="error" variant="contained" component={Link} to="/official-duty" sx={{ margin: 2 }}>
                    ยกเลิก
                  </Button>
                </Grid>
                <Grid item md={1} sm={2} xs={8}>
                  <Button
                    fullWidth
                    variant="contained"
                    sx={{ margin: 2 }}
                    // endIcon={<SendIcon />}
                    onClick={(e) => this._onSubmit(e, true)}
                    // onClick={this.handleOpenConfirmDialog}
                  >
                    ส่งเอกสาร
                  </Button>
                </Grid>
                {/* <Grid item md={4} sm={3} xs={12}></Grid> */}
              </Grid>
            </Card>
          </Box>
        </Paper>
        {isConfirmDialogOpen && (
          <ConfirmPasswordDialog open={true} onClose={this.handleCloseConfirmDialog} onSubmitSuccess={(e) => this._onSubmitSuccess(e, true)} />
        )}
      </div>
    );
  }
}

export default Insert;
