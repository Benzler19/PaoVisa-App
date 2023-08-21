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
  Autocomplete
} from "@mui/material";
import DeleteIcon from "@mui/icons-material/Delete";
import EditIcon from "@mui/icons-material/Edit";
import AddIcon from "@mui/icons-material/Add";
import SendIcon from "@mui/icons-material/Send";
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
  CancelModel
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

function createData(name, code, population, size) {
  const density = population / size;
  return { name, code, population, size, density };
}

class Cancel extends React.Component {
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
        document_status_table_uuid,
        status_name,
        status_code,
        startdate,
        enddate,
        starttime,
        endtime,
        employee_table_uuid,
        first_name,
        last_name,
        description,
        lead_reason,
        director_reason,
        president_reason,
        day_diff: old_daydiff,
      } = leave;
      console.log("leave", leave);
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

      this.setState({
        EmployeeDropDown: employeeDropDown,
        LeaveTypeDropDown: leavetypeDropDown,
        leave,
        assignment,
        status_name,
        status_code,
        leave_table_uuid,
        leave_type_table_uuid,
        document_status_table_uuid,
        startdate,
        enddate,
        starttime,
        endtime,
        old_daydiff,
        lead_reason,
        director_reason,
        president_reason,
        employee_table_uuid,
        first_name,
        last_name,
        document_status_table_uuid,
        description,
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
    // if (this.state.new_enddate < this.state.new_startdate || this.state.new_endtime <= this.state.starttime) {
    //   Swal.fire({
    //     title: "เกิดข้อผิดพลาด!",
    //     text: "กรุณาใส่วัน หรือเวลาให้ถูกต้อง",
    //     icon: "warning",
    //   });
    //   return;
    // }
    const CancelObject = {
      startdate: this.state.new_startdate,
      enddate: this.state.new_enddate,
      starttime: this.state.new_starttime,
      endtime: this.state.new_endtime,
      leave_table_uuid: this.state.leave_table_uuid,
      document_status_table_uuid: this.state.document_status_table_uuid,
      description: this.state.cancel_description,
      create_date: this.state.create_date,
      day_diff: this.day_diff,
    };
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
      day_diff: this.state.old_daydiff,
    };
    console.log("CancelObject",CancelObject);
    console.log("LeaveObject",LeaveObject);
    Swal.fire({
      title: "คุณแน่ใจหรือไม่ ?",
      text: "ยืนยันส่งรายการนี้",
      icon: "warning",
      showCancelButton: true,
    }).then(
      ({ value }) =>
        value &&
        this.setState({ loading: true }, async () => {
          try {
            const statuscancel = await status_model.InitialDataStatusCancel();           
            const document_status_table_uuid = statuscancel[0].document_status_table_uuid;
            LeaveObject.document_status_table_uuid = document_status_table_uuid;
            CancelObject.document_status_table_uuid = document_status_table_uuid;
            const promise1 = cancel_model.createCancelTable(CancelObject); 
            const promise2 = leave_model.editLeaveTable(LeaveObject);         
            // const { code, error_message, message } = res
            const [res1, res2] = await Promise.all([promise1, promise2])
            if (res1 && res2) {
              Swal.fire({
                title: "ส่งเอกสารแล้ว !",
                text: "",
                icon: "success",
              }).then(() => {
                history.push("/leave");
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
    const checkStartDate = new Date(this.state.new_startdate);
    const checkEndDate = new Date(this.state.new_enddate);
    var timeDiff = Math.abs(checkEndDate.getTime() - checkStartDate.getTime());
    var day_diff = Math.floor(timeDiff / (1000 * 3600 * 24));
    console.log("checkStartDate", checkStartDate);
    console.log("checkEndDate", checkEndDate);
    day_diff = day_diff + 1
    this.setState({
      day_diff,
    });
    console.log("day_diff", day_diff);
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
    const halfDay =
      selectedValue === "halfmorning" || "halfafternoon" ? "ลาครึ่งวัน" : "";
    this.setState({
      selectedValue,
      starttime: defaultStartTime,
      endtime: defaultEndTime,
      startdate: defaultStartDate,
      enddate: defaultEndDate,
      day_diff: halfDay,
    });
  };

  handleTimeChange = (event) => {
    this.setState({
      starttime: event.target.value,
      endtime: event.target.value,
      startdate: event.target.value,
      enddate: event.target.value,
      day_diff: event.target.value,
    });
  };
  render() {
    const { page, rowsPerPage } = this.state;
    const { selectedValue, day_diff } = this.state;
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
                    ยกเลิกการลา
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
                    // disabled={!selectedValue}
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
                    value={this.state.old_daydiff}
                    onChange={(e) => {
                      this.setState({ old_daydiff: e.target.value });
                    }}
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
                    การมอบหมายงาน
                  </label>
                </Grid>
              </Grid>
              <Grid container sx={{ padding: "1rem" }} spacing={1}>
                <Grid item md={3} sm={6} xs={12}>
                  <label style={{ textAlign: "left" }}>
                    ผู้ได้รับมอบหมายงาน
                  </label>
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
                    multiline
                    rows={4}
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
                  {/* <Autocomplete
                    style={{ marginTop: ".5rem" }}
                    disablePortal
                    margin="normal"
                    fullWidth
                    required
                    id=""
                    value={this.state.province_table_id || ""}
                    // options={this.state.province.map((option) => ({
                    //   value: option.value,
                    //   label: option.label,
                    // }))}
                    option={this.state.province}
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
                  <label style={{ textAlign: "left" }}>วันที่ลาเริ่มต้น</label>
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
                      this.setState({ new_startdate: e.target.value }, () => {
                        this.calculateLeaveDays();
                      });
                    }}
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
                    value={this.state.new_enddate}
                    onChange={(e) => {
                      this.setState({ new_enddate: e.target.value }, () => {
                        this.calculateLeaveDays();
                      });
                    }}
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
                    value={this.state.new_starttime}
                    onChange={(e) => {
                      this.setState({ new_starttime: e.target.value }, () => {
                        this.calculateLeaveDays();
                      });
                    }}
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
                    value={day_diff}
                    onChange={(e) => {
                      this.setState({ day_diff: e.target.value });
                    }}
                    disabled
                  />
                </Grid>
              </Grid>        
              <Grid
                container
                spacing={1}
                justifyContent="center"
                alignItems="center"
              >
                {/* <Grid item md={5} sm={3} xs={3}></Grid> */}
                <Grid item md={1} sm={2} xs={6}>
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
                {/* <Grid item md={1} sm={2} xs={8}>
                  <Button
                    fullWidth
                    // color="error"
                    variant="contained"
                    sx={{ margin: 2 }}
                    // endIcon={<SendIcon />}
                    onClick={this._onSend}
                  >
                    ส่งเอกสาร
                  </Button>
                </Grid> */}
                {/* <Grid item md={5} sm={3} xs={3}></Grid> */}
              </Grid>
            </Card>
          </Box>
        </Paper>
      </div>
    );
  }
}

export default Cancel;
