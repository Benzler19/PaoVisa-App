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
  Typography,
  IconButton,
} from "@mui/material";
import { Calendar } from "primereact/calendar";
import Swal from "sweetalert2";
import { Link } from "react-router-dom";
import dateFormat from "../../utils/date-format";
import { ConfirmPasswordDialog } from "../../component/customComponent";
import { LeaveModel, DocumentStatusModel, EmployeeModel, OfficialDutyModel, GovernmentDutyModel } from "../../models";
import AddIcon from "@mui/icons-material/Add";
import RemoveIcon from "@mui/icons-material/Remove";
import RemoveCircleOutlineIcon from "@mui/icons-material/RemoveCircleOutline";
const employee_model = new EmployeeModel();
const leave_model = new LeaveModel();
const status_draft_model = new DocumentStatusModel();
const official_duty_model = new OfficialDutyModel();
const government_duty_model = new GovernmentDutyModel();
let user_local = localStorage.getItem("session-user");
const { employee_table_uuid, first_name, last_name } = JSON.parse(user_local);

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
      statusdraft: [],
      employeeDropDown: [],
      day_diff: "",
      sub_district: [],
      district: [],
      province: [],
      zip_code: [],
      base64StringFirst: "",
      selectedValue: "",
      selectedCar: "",
      isConfirmDialogOpen: false,
      employees: [{ employee_table_uuid: "", position: "" }],
    };
  }

  async componentDidMount() {
    this._fetchData();
  }
  _fetchData = (params = { pagination: this.state.pagination }) =>
    this.setState({ loading: true }, async () => {
      let { code } = this.props.match.params;
      let employeeDropDown = await employee_model.getEmployeeDropDown();
      let statusdraft = await status_draft_model.InitialDataStatusDraft();
      const { status_name, status_code, document_status_table_uuid } = statusdraft[0];
      let governmentDuty = await government_duty_model.getGovernmentDutyTableById({
        primaryKey: code,
      });
      console.log("government", governmentDuty);
      const {
        government_duty_table_uuid,
        government_sector,
        government_no,
        date,
        original,
        fact,
        employee_table_uuid: employees,
        budget,
        pertinent_rule,
        consideration,
        leave_type_table_uuid,
      } = governmentDuty;
      this.setState({
        statusdraft,
        status_name,
        status_code,
        employeeDropDown,
        document_status_table_uuid,
        government_duty_table_uuid,
        government_sector,
        government_no,
        date,
        original,
        fact,
        employees,
        budget,
        pertinent_rule,
        consideration,
        leave_type_table_uuid,
      });
    });

  _handleSubmit = async (submit) => {
    const { history } = this.props;
    const actionText = submit ? "ยืนยันส่งเอกสาร" : "ยืนยันเพิ่มรายการนี้";
    const confirmText = submit ? "ยืนยันส่งเอกสารหรือไม่ ?" : "คุณแน่ใจหรือไม่ ?";
    const GovernmentDutyObject = {
      government_duty_table_uuid: this.state.government_duty_table_uuid,
      government_sector: this.state.government_sector,
      government_no: this.state.government_no,
      date: this.state.date,
      original: this.state.original,
      fact: this.state.fact,
      employee_table_uuid: this.state.employees,
      budget: this.state.budget,
      pertinent_rule: this.state.pertinent_rule,
      consideration: this.state.consideration,
      leave_type_table_uuid: this.state.leave_type_table_uuid,
      document_status_table_uuid: this.state.document_status_table_uuid,
      update_date: new Date(),
      update_by: `${first_name} ${last_name}`,
    };
    console.log('GovernmentDutyObject', GovernmentDutyObject)
    if (submit) {
      const statusWaitFromAdminofficer = await status_draft_model.InitialDataStatusWaitFromAdminofficer();
      GovernmentDutyObject.document_status_table_uuid = statusWaitFromAdminofficer[0].document_status_table_uuid;
    } else {
      GovernmentDutyObject.document_status_table_uuid = this.state.document_status_table_uuid;
    }
    const res = await government_duty_model.editGovernmentDutyTable(GovernmentDutyObject);
    console.log('res', res)
    if (!res.error) {
      Swal.fire({
        title: `${actionText}แล้ว !`,
        text: "",
        icon: "success",
        showConfirmButton: false,
        timer: 1500,
      }).then(() => {
        history.push("/government-duty");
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

  handleOpenConfirmDialog = () => {
    this.setState({ isConfirmDialogOpen: true });
  };

  handleCloseConfirmDialog = () => {
    this.setState({
      isConfirmDialogOpen: false,
    });
  };

  handleDateChange = (e) => {
    const selectedDate = e.value || null;

    if (selectedDate) {
      const month = `${(selectedDate.getMonth() + 1).toString().padStart(2, "0")}`;
      const year = selectedDate.getFullYear();

      const formattedDate = `${year}-${month}`;

      this.setState({
        date: formattedDate,
      });
    } else {
      this.setState({ date: null });
    }
  };

  handleAddClick = () => {
    this.setState((prevState) => ({
      employees: [...prevState.employees, { employee_table_uuid: "", position: "" }],
    }));
  };

  handleRemoveClick = (index) => {
    this.setState((prevState) => ({
      employees: prevState.employees.filter((_, i) => i !== index),
    }));
  };

  handleAutocompleteChange = (index, newValue) => {
    this.setState((prevState) => {
      const updatedEmployees = [...prevState.employees];
      updatedEmployees[index] = {
        employee_table_uuid: newValue ? newValue.value : "",
        position: newValue ? newValue.position : "",
      };
      return { employees: updatedEmployees };
    });
  };

  render() {
    const { isConfirmDialogOpen } = this.state;
    
    return (
      <div
        className="site-layout"
        style={{
          marginTop: "3rem",
          marginBottom: "3rem",
          padding: "0 30px",
        }}
      >
        <div
          style={{
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            // fontSize: "12px",
          }}
        >
          <Paper sx={{ width: "8.27in" }}>
            <Box>
              <Card>
                <Grid sx={{ paddingTop: "1rem" }} container spacing={1}>
                  <Grid item xs={12}>
                    <label
                      style={{
                        marginTop: "1rem",
                        marginLeft: "1rem",
                        marginRight: "1rem",
                        fontSize: "20px",
                        display: "flex",
                        justifyContent: "center",
                      }}
                    >
                      แบบขออนุญาตไปราชการ (แบบร่าง)
                    </label>
                  </Grid>
                </Grid>
                <Grid sx={{ paddingTop: "1rem" }}></Grid>

                <Grid container sx={{ padding: "1rem" }} spacing={1}>
                  <Grid item md={12} sm={12} xs={12}>
                    <div style={{ display: "flex", alignItems: "center" }}>
                      <label style={{ textAlign: "left", whiteSpace: "nowrap", marginRight: ".5rem" }}>ส่วนราชการ</label>
                      {/* <Typography>ส่วนราชการ</Typography> */}
                      <TextField
                        style={{ marginTop: ".5rem" }}
                        margin="normal"
                        size="small"
                        fullWidth
                        required
                        id=""
                        name=""
                        value={this.state.government_sector || ""}
                        onChange={(e) => this.setState({ government_sector: e.target.value })}
                        multiline
                      />
                    </div>
                  </Grid>
                  <Grid item md={6} sm={6} xs={12}>
                    <div style={{ display: "flex", alignItems: "center" }}>
                      <label style={{ textAlign: "left", whiteSpace: "nowrap", marginRight: ".5rem" }}>ที่</label>

                      <TextField
                        style={{ marginTop: ".5rem" }}
                        margin="normal"
                        size="small"
                        fullWidth
                        required
                        id=""
                        name=""
                        value={this.state.government_no || ""}
                        onChange={(e) => this.setState({ government_no: e.target.value })}
                      />
                    </div>
                  </Grid>
                  <Grid item md={6} sm={6} xs={12}>
                    <div style={{ display: "flex", alignItems: "center", height: "100%" }}>
                      <label style={{ textAlign: "left", whiteSpace: "nowrap", marginRight: ".5rem" }}>วันที่</label>
                      <Calendar
                        locale="th"
                        style={{
                          width: "100%",
                          height: "2.5rem",
                        }}
                        value={this.state.date ? new Date(this.state.date) : null}
                        onChange={this.handleDateChange}
                        view="month"
                        dateFormat="MM yy"
                      />
                    </div>
                  </Grid>
                  <Grid item md={12} sm={12} xs={12}>
                    <div style={{ display: "flex" }}>
                      <label style={{ textAlign: "left" }}>เรื่อง</label>
                      <label style={{ textAlign: "left", marginLeft: "20px" }}>ขออนุมัติไปราชการ</label>
                    </div>
                    <Grid item md={12} sm={12} xs={12}>
                      <div style={{ display: "flex", marginTop: ".5rem" }}>
                        <label style={{ textAlign: "left" }}>เรียน</label>

                        <label style={{ textAlign: "left", marginLeft: "20px" }}>นายกองค์การบริหารส่วนจังหวัดนครราชสีมา</label>
                      </div>
                    </Grid>
                    <Grid item md={12} sm={12} xs={12}>
                      <div style={{ marginTop: "1rem" }}>
                        <label style={{ textAlign: "left", marginLeft: "7rem", borderBottom: "1px solid", fontWeight: "bold" }}>เรื่องเดิม</label>
                        <TextField
                          style={{ marginTop: "1rem" }}
                          margin="normal"
                          size="small"
                          fullWidth
                          required
                          id=""
                          name=""
                          value={this.state.original || ""}
                          onChange={(e) => this.setState({ original: e.target.value })}
                          multiline
                          rows={6}
                        />
                      </div>
                    </Grid>
                    <Grid item md={12} sm={12} xs={12}>
                      <div style={{ marginTop: "1rem" }}>
                        <label style={{ textAlign: "left", marginLeft: "7rem", borderBottom: "1px solid", fontWeight: "bold" }}>ข้อเท็จจริง</label>
                        <TextField
                          style={{ marginTop: "1rem" }}
                          margin="normal"
                          size="small"
                          fullWidth
                          required
                          id=""
                          name=""
                          value={this.state.fact || ""}
                          onChange={(e) => this.setState({ fact: e.target.value })}
                          multiline
                          rows={6}
                        />
                        {this.state.employees.map((employeeItem, index) => {
                          console.log('employeeItem', employeeItem)
                          // const { employee_table_uuid, position} = JSON.parse(employeeItem);
                          // console.log('position', position)
                          console.log('Position:', employeeItem.position); 
                          return (
                            <Grid
                              container
                              spacing={2}
                              key={index}
                              sx={{ marginTop: { sm: ".5rem", md: ".5rem" }, alignItems: "center", justifyContent: "center" }}
                            >
                              <Grid item sm={1} md={1}></Grid>
                              <Grid item xs={12} sm={4} md={4}>
                                <Autocomplete
                                  options={this.state.employeeDropDown}
                                  getOptionLabel={(option) => option.label}
                                  // style={{ width: "35%" }}
                                  renderInput={(params) => (
                                    <TextField {...params} style={{ width: "100%", whiteSpace: "nowrap" }} size="small" variant="outlined" />
                                  )}
                                  value={
                                    this.state.employees[index].employee_table_uuid
                                      ? this.state.employeeDropDown.find((option) => option.value === this.state.employees[index].employee_table_uuid)
                                      : null
                                  }
                                  onChange={(e, newValue) => this.handleAutocompleteChange(index, newValue)}
                                  noOptionsText="ไม่พบบุคลากร"
                                />
                              </Grid>
                              <Grid item xs={3} sm={1.5} md={1.5}>
                                <label style={{ textAlign: "left" }}>ตำแหน่ง</label>
                              </Grid>
                              <Grid item xs={7.5} sm={4} md={4}>
                                <label style={{ textAlign: "left" }}>{this.state.employees[index].position}</label>
                              </Grid>
                              <Grid item xs={0.5} sm={0.5} md={0.5} style={{ alignItems: "center", justifyContent: "center" }}>
                                <IconButton onClick={() => this.handleRemoveClick(index)}>
                                  <RemoveCircleOutlineIcon fontSize="small" style={{ color: "#CC0000" }} />
                                </IconButton>
                              </Grid>
                              <Grid item sm={1} md={1}></Grid>
                            </Grid>
                          );
                        })}
                        <div style={{ display: "flex", alignItems: "center", justifyContent: "center", marginTop: "1.5rem" }}>
                          <Button variant="outlined" color="secondary" onClick={this.handleAddClick} style={{ color: "#FB7CA9" }}>
                            <AddIcon style={{ color: "#FB7CA9" }} />
                            เพิ่มพนักงาน
                          </Button>
                        </div>
                        {/* <Select
                          style={{ marginTop: ".5rem", width: "40%" }}
                          size="small"
                          //   fullWidth
                          required
                          id=""
                          name=""
                          value={this.state.employee_table_uuid || ""}
                          //   disabled
                        >
                          {this.state.employeeDropDown.map((option) => (
                            <MenuItem key={option.value} value={option.value}>
                              {option.label}
                            </MenuItem>
                          ))}
                        </Select>
                        <IconButton>
                          <RemoveCircleOutlineIcon fontSize="small" style={{ color: "#CC0000" }} />
                        </IconButton>
                        <br />
                        <Button>
                          <AddIcon style={{ color: "#FB7CA9" }} />
                          เพิ่มพนักงาน
                        </Button> */}
                      </div>
                    </Grid>
                    <Grid item md={12} sm={12} xs={12}>
                      <div style={{ marginTop: "1rem" }}>
                        <label style={{ textAlign: "left", marginLeft: "7rem", borderBottom: "1px solid", fontWeight: "bold" }}>งบประมาณ</label>
                        <TextField
                          style={{ marginTop: "1rem" }}
                          margin="normal"
                          size="small"
                          fullWidth
                          required
                          id=""
                          name=""
                          value={this.state.budget || ""}
                          onChange={(e) => this.setState({ budget: e.target.value })}
                          multiline
                          rows={6}
                        />
                      </div>
                    </Grid>
                    <Grid item md={12} sm={12} xs={12}>
                      <div style={{ marginTop: "1rem" }}>
                        <label style={{ textAlign: "left", marginLeft: "7rem", borderBottom: "1px solid", fontWeight: "bold" }}>
                          ระเบียบที่เกี่ยวข้อง
                        </label>
                        <TextField
                          style={{ marginTop: "1rem" }}
                          margin="normal"
                          size="small"
                          fullWidth
                          required
                          id=""
                          name=""
                          value={this.state.pertinent_rule || ""}
                          onChange={(e) => this.setState({ pertinent_rule: e.target.value })}
                          multiline
                          rows={6}
                        />
                      </div>
                    </Grid>
                    <Grid item md={12} sm={12} xs={12}>
                      <div style={{ marginTop: "1rem" }}>
                        <label style={{ textAlign: "left", marginLeft: "7rem", borderBottom: "1px solid", fontWeight: "bold" }}>ข้อพิจารณา</label>
                        <TextField
                          style={{ marginTop: "1rem" }}
                          margin="normal"
                          size="small"
                          fullWidth
                          required
                          id=""
                          name=""
                          value={this.state.consideration || ""}
                          onChange={(e) => this.setState({ consideration: e.target.value })}
                          multiline
                          rows={6}
                        />
                      </div>
                    </Grid>
                  </Grid>
                </Grid>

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
                    <Button fullWidth color="error" variant="contained" component={Link} to="/government-duty" sx={{ margin: 2 }}>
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
      </div>
    );
  }
}

export default Update;
