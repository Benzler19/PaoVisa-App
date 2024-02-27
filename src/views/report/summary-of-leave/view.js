import React from "react";
import {
  Card,
  Button,
  Select,
  Typography,
  Grid,
  MenuItem,
  CardContent,
  Autocomplete,
  TextField,
  OutlinedInput,
  InputLabel,
  FormControl,
  Box,
} from "@mui/material";
import { Divider } from "primereact";
import { Chart } from "primereact/chart";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
import { EmployeeModel, LeaveModel, FiscalYearModel, BureausModel, DepartmentModel } from "../../../models";
const employee_model = new EmployeeModel();
const leave_model = new LeaveModel();
const fiscal_year_model = new FiscalYearModel();
const bureaus_model = new BureausModel();
const department_model = new DepartmentModel();

let user_local = localStorage.getItem("session-user");
const { employee_table_uuid, role_code } = JSON.parse(user_local);
class ViewComponent extends React.Component {
  constructor(props) {
    super(props);
    this.state = {
      chart_fiscal_year: [],
      chart_leave_month: [],
      fiscalYearDropdown: [],
      bureausDropdown: [],
      departmentDropdown: [],
      employeeDropdown: [],
      fiscalYear: "",
      employee_table_uuid: null,
      bureaus_table_uuid: "",
      department_table_uuid: "",
      selectedValue: "",
      // employee_table_uuid: null,
      options: {
        responsive: true,
        cutout: "60%",
        plugins: {
          legend: {
            display: true,
            labels: {
              color: "black",
              font: {
                family: "Kanit",
                size: 12,
              },
            },
          },
        },
      },
      options_bar: {
        plugins: {
          legend: {
            display: true,
            labels: {
              color: "black",
              font: {
                family: "Kanit",
                size: 12,
              },
            },
          },
        },
        responsive: true,
        scales: {
          x: {
            stacked: true,
            ticks: {
              color: "black",
              font: {
                family: "Kanit",
                size: 12,
              },
            },
            grid: {
              display: false,
            },
          },
          y: {
            stacked: true,
            ticks: {
              color: "black",
              font: {
                family: "Kanit",
                size: 12,
              },
            },
            title: {
              display: true,
              text: "จำนวนวันลา",
              color: "black",
              font: {
                family: "Kanit",
                size: 14,
              },
            },
          },
        },
      },
      thaiMonthNames: [
        "ตุลาคม",
        "พฤศจิกายน",
        "ธันวาคม",
        "มกราคม",
        "กุมภาพันธ์",
        "มีนาคม",
        "เมษายน",
        "พฤษภาคม",
        "มิถุนายน",
        "กรกฎาคม",
        "สิงหาคม",
        "กันยายน",
      ],
      monthlyData: [],
    };
  }

  async componentDidMount() {
    this._fetchData();
  }
  _fetchData = (params = { pagination: this.state.pagination }) =>
    this.setState({ loading: true }, async () => {
      let fiscalYearDropdown = await fiscal_year_model.getFiscalYearDropdown();
      let bureausDropdown = await bureaus_model.getBureausDropdown();
      let today = new Date();
      let year = today.getFullYear() + 543;
      let fiscalYear = "";
      let startDate = new Date(`${year - 1}/10/01`);
      let endDate = new Date(`${year}/09/30`);
      if (today >= startDate && today < endDate) {
        if (today <= startDate && today >= endDate) {
          fiscalYear = year + 1;
        } else {
          fiscalYear = year;
        }
      } else {
        fiscalYear = year;
      }
      let employee = await employee_model.getEmployeeTableById({
        primaryKey: employee_table_uuid,
      });
      let departmentDropdown = await department_model.getDepartmentDropdownByBureaus({ primaryKey: employee.bureaus_table_uuid });
      let employeeDropdown = await employee_model.getEmployeeDropdownByDepartment({ primaryKey: employee.department_table_uuid });
      let leave_of_fiscal_year = await leave_model.getTotalLeaveOfFiscalYear({
        primaryKey: employee_table_uuid,
        date: `${fiscalYear}`,
      });
      let leave_of_month = await leave_model.getLeaveOfMonthByFiscalYear({
        primaryKey: employee_table_uuid,
        date: `${fiscalYear}`,
      });
      let remainingLeave = await leave_model.getRemainingLeave({
        primaryKey: employee_table_uuid,
        date: `${fiscalYear}`,
      });
      const monthlyData = Array.from({ length: 12 }, (_, index) => {
        const monthIndex = (index + 9) % 12;
        const monthVationData = leave_of_month.totalVationLeave.find((item) => parseInt(item.month) === monthIndex + 1);
        const monthPersonalData = leave_of_month.totalPersonalLeave.find((item) => parseInt(item.month) === monthIndex + 1);
        const monthSickData = leave_of_month.totalSickLeave && leave_of_month.totalSickLeave.find((item) => parseInt(item.month) === monthIndex + 1);
        return [
          monthVationData ? monthVationData.total_vation_leave : 0,
          monthPersonalData ? monthPersonalData.total_personal_leave : 0,
          monthSickData ? monthSickData.total_sick_leave : 0,
        ];
      });
      this.setState({
        employee_table_uuid: employee.employee_table_uuid,
        bureaus_table_uuid: employee.bureaus_table_uuid,
        department_table_uuid: employee.department_table_uuid,
        fiscalYearDropdown,
        bureausDropdown,
        departmentDropdown,
        employeeDropdown,
        fiscalYear,
        monthlyData,
        totalLeave: leave_of_fiscal_year.totalLeaveOfFiscalYear[0].total_leave,
        totalVationLeave: leave_of_fiscal_year.totalVationLeave[0].total_vation_leave,
        totalPersonalLeave: leave_of_fiscal_year.totalPersonalLeave[0].total_personal_leave,
        totalSickLeave: leave_of_fiscal_year.totalSickLeave[0].total_sick_leave,
        remainingVation: remainingLeave.remaining_vation ? remainingLeave.remaining_vation : "0",
        remainingPersonal: remainingLeave.remaining_personal ? remainingLeave.remaining_personal : "0",
        remainingSick: remainingLeave.remaining_sick ? remainingLeave.remaining_sick : "0",
        chart_fiscal_year: [
          {
            labels: ["ลาพักผ่อน", "ลากิจส่วนตัว", "ลาป่วย"],
            datasets: [
              {
                label: "จำนวนวันลา",
                data: [
                  leave_of_fiscal_year.totalVationLeave[0]?.total_vation_leave,
                  leave_of_fiscal_year.totalPersonalLeave[0]?.total_personal_leave,
                  leave_of_fiscal_year.totalSickLeave[0]?.total_sick_leave,
                ],
                backgroundColor: ["rgb(238, 44, 44)", "rgb(54, 162, 235)", "rgb(255, 205, 86)"],
                hoverOffset: 4,
              },
            ],
          },
        ],
        chart_leave_month: [
          {
            labels: [
              `ต.ค. ${fiscalYear - 1}`,
              `พ.ย. ${fiscalYear - 1}`,
              `ธ.ค. ${fiscalYear - 1}`,
              `ม.ค. ${fiscalYear}`,
              `ก.พ. ${fiscalYear}`,
              `มี.ค. ${fiscalYear}`,
              `เม.ย. ${fiscalYear}`,
              `พ.ค. ${fiscalYear}`,
              `มิ.ย. ${fiscalYear}`,
              `ก.ค. ${fiscalYear}`,
              `ส.ค. ${fiscalYear}`,
              `ก.ย. ${fiscalYear}`,
            ],
            datasets: [
              {
                label: "ลาพักผ่อน",
                data: monthlyData.map((data) => data[0]),
                backgroundColor: "rgb(238, 44, 44)",
              },
              {
                label: "ลากิจส่วนตัว",
                data: monthlyData.map((data) => data[1]),
                backgroundColor: "rgb(54, 162, 235)",
              },
              {
                label: "ลาป่วย",
                data: monthlyData.map((data) => data[2]),
                backgroundColor: "rgb(255, 205, 86)",
              },
            ],
          },
        ],
      });
    });

  updateChartData = async (selectedFiscalYear, selectedValue, selectedAll) => {
    let remainingLeave = "";
    let fiscalYear = selectedFiscalYear ?? this.state.fiscalYear;
    let leave_of_fiscal_year = await leave_model.getTotalLeaveOfFiscalYear({
      primaryKey: selectedAll ? null : selectedValue || this.state.employee_table_uuid,
      department_uuid: selectedAll,
      date: `${fiscalYear}`,
    });
    let leave_of_month = await leave_model.getLeaveOfMonthByFiscalYear({
      primaryKey: selectedAll ? null : selectedValue || this.state.employee_table_uuid,
      department_uuid: selectedAll,
      date: `${fiscalYear}`,
    });
    if (selectedValue) {
      remainingLeave = await leave_model.getRemainingLeave({
        primaryKey: selectedValue || this.state.employee_table_uuid,
        date: `${fiscalYear}`,
      });
    }
    const monthlyData = Array.from({ length: 12 }, (_, index) => {
      const monthIndex = (index + 9) % 12;
      const monthVationData = leave_of_month.totalVationLeave.find((item) => parseInt(item.month) === monthIndex + 1);
      const monthPersonalData = leave_of_month.totalPersonalLeave.find((item) => parseInt(item.month) === monthIndex + 1);
      const monthSickData = leave_of_month.totalSickLeave && leave_of_month.totalSickLeave.find((item) => parseInt(item.month) === monthIndex + 1);
      return [
        monthVationData ? monthVationData.total_vation_leave : 0,
        monthPersonalData ? monthPersonalData.total_personal_leave : 0,
        monthSickData ? monthSickData.total_sick_leave : 0,
      ];
    });
    this.setState({
      selectedAll,
      monthlyData,
      remainingVation: remainingLeave.remaining_vation ? remainingLeave.remaining_vation : "0",
      remainingPersonal: remainingLeave.remaining_personal ? remainingLeave.remaining_personal : "0",
      remainingSick: remainingLeave.remaining_sick ? remainingLeave.remaining_sick : "0",
      totalLeave: leave_of_fiscal_year.totalLeaveOfFiscalYear[0].total_leave,
      totalVationLeave: leave_of_fiscal_year.totalVationLeave[0].total_vation_leave,
      totalPersonalLeave: leave_of_fiscal_year.totalPersonalLeave[0].total_personal_leave,
      totalSickLeave: leave_of_fiscal_year.totalSickLeave[0].total_sick_leave,
      chart_fiscal_year: [
        {
          labels: ["ลาพักผ่อน", "ลากิจส่วนตัว", "ลาป่วย"],
          datasets: [
            {
              label: "จำนวนวันลา",
              data: [
                leave_of_fiscal_year.totalVationLeave[0]?.total_vation_leave,
                leave_of_fiscal_year.totalPersonalLeave[0]?.total_personal_leave,
                leave_of_fiscal_year.totalSickLeave[0]?.total_sick_leave,
              ],
              backgroundColor: ["rgb(238, 44, 44)", "rgb(54, 162, 235)", "rgb(255, 205, 86)"],
              hoverOffset: 4,
            },
          ],
        },
      ],
      chart_leave_month: [
        {
          labels: [
            `ต.ค. ${this.state.fiscalYear - 1}`,
            `พ.ย. ${this.state.fiscalYear - 1}`,
            `ธ.ค. ${this.state.fiscalYear - 1}`,
            `ม.ค. ${this.state.fiscalYear}`,
            `ก.พ. ${this.state.fiscalYear}`,
            `มี.ค. ${this.state.fiscalYear}`,
            `เม.ย. ${this.state.fiscalYear}`,
            `พ.ค. ${this.state.fiscalYear}`,
            `มิ.ย. ${this.state.fiscalYear}`,
            `ก.ค. ${this.state.fiscalYear}`,
            `ส.ค. ${this.state.fiscalYear}`,
            `ก.ย. ${this.state.fiscalYear}`,
          ],
          datasets: [
            {
              label: "ลาพักผ่อน",
              data: monthlyData.map((data) => data[0]),
              backgroundColor: "rgb(238, 44, 44)",
            },
            {
              label: "ลากิจส่วนตัว",
              data: monthlyData.map((data) => data[1]),
              backgroundColor: "rgb(54, 162, 235)",
            },
            {
              label: "ลาป่วย",
              data: monthlyData.map((data) => data[2]),
              backgroundColor: "rgb(255, 205, 86)",
            },
          ],
        },
      ],
    });
  };

  handleDepartment = (e) => {
    const bureaus_table_uuid = e;
    this.setState({ department_table_uuid: "", employee_table_uuid: "" }, async () => {
      let departmentDropdown = await department_model.getDepartmentDropdownByBureaus({
        primaryKey: bureaus_table_uuid,
      });
      this.setState({
        departmentDropdown,
      });
    });
  };

  handleEmployee = (e) => {
    const department_table_uuid = e;
    this.setState({ employee_table_uuid: "" }, async () => {
      let employeeDropdown = await employee_model.getEmployeeDropdownByDepartment({
        primaryKey: department_table_uuid,
      });
      this.setState({
        employeeDropdown,
      });
    });
  };

  render() {
    return (
      <>
        <div className="site-layout" style={{ margin: "1rem", padding: "0 10px" }}>
          <Card
            style={{
              padding: "30px",
              backgroundColor: "#FFF4F8",
              height: "100%",
            }}
          >
            <Grid container>
              <Grid item xs={12}>
                <Typography style={{ marginTop: "0.5rem", fontSize: "20px", fontWeight: "bold", textAlign: "center" }}>
                  สรุปการลาตามปีงบประมาณ
                </Typography>
              </Grid>
              <Grid item xs={12}>
                <Typography style={{ marginTop: "0.5rem", fontSize: "16px", textAlign: "center" }}>
                  วันที่ 1 ตุลาคม พ.ศ. {this.state.fiscalYear - 1} ถึง วันที่ 30 กันยายน พ.ศ. {this.state.fiscalYear}
                </Typography>
              </Grid>
              <Grid item xs={8} md={10} sm={9}></Grid>
              <Grid item xs={4} md={2} sm={3}>
                <FormControl fullWidth>
                  <InputLabel id="select-label" sx={{ marginTop: '.5rem' }}>ปีงบประมาณ</InputLabel>
                  <Select
                    style={{ marginTop: ".5rem" }}
                    fullWidth
                    required
                    labelId="select-label"
                    id="select"
                    label="ปีงบประมาณ"
                    value={this.state.fiscalYear || ""}
                    onChange={(e) => {
                      const selectedFiscalYear = e.target.value;
                      const selectedValue = this.state.employee_table_uuid;
                      if (selectedValue === this.state.department_table_uuid) {
                        this.setState({ employee_table_uuid: selectedValue, fiscalYear: selectedFiscalYear }, () => {
                          this.updateChartData(selectedFiscalYear, null, selectedValue);
                        });
                      } else {
                        this.setState({ employee_table_uuid: selectedValue, fiscalYear: selectedFiscalYear }, () => {
                          this.updateChartData(selectedFiscalYear, selectedValue, null);
                        });
                      }
                    }}
                  >
                    {this.state.fiscalYearDropdown.map((option) => (
                      <MenuItem key={option.label} value={option.label}>
                        {option.label}
                      </MenuItem>
                    ))}
                  </Select>
                </FormControl>
              </Grid>
              <Grid item md={4.1} sm={6}></Grid>
              <Grid item xs={12} md={2.5} sm={6}>
                <FormControl fullWidth>
                  <InputLabel id="select-label" sx={{ marginTop: '.5rem' }}>สังกัด/กอง</InputLabel>
                  <Select
                    style={{ marginTop: ".5rem" }}
                    fullWidth
                    required
                    labelId="select-label"
                    id="select"
                    label="สังกัด/กอง"
                    value={this.state.bureaus_table_uuid || ""}
                    onChange={(e) => {
                      const selectedFiscalYear = this.state.selectedFiscalYear;
                      this.setState({ bureaus_table_uuid: e.target.value }, () => {
                        this.handleDepartment(e.target.value);
                        this.updateChartData(selectedFiscalYear, null, null);
                      });
                    }}
                    disabled={role_code != "R01"}
                  >
                    {this.state.bureausDropdown.map((option) => (
                      <MenuItem key={option.value} value={option.value}>
                        {option.label}
                      </MenuItem>
                    ))}
                  </Select>
                </FormControl>
              </Grid>
              <Grid item md={0.2} sm={6}></Grid>
              <Grid item xs={12} md={2.5} sm={6}>
                <Autocomplete
                  style={{ marginTop: ".5rem" }}
                  fullWidth
                  required
                  id=""
                  name=""
                  value={
                    this.state.department_table_uuid
                      ? this.state.departmentDropdown.find((option) => option.value === this.state.department_table_uuid)
                      : null
                  }
                  onChange={(e, newValue) => {
                    const selectedFiscalYear = this.state.selectedFiscalYear;
                    this.setState({ department_table_uuid: newValue?.value || null }, () => {
                      this.handleEmployee(newValue?.value);
                      // this.updateChartData(selectedFiscalYear, null, null);
                    });
                  }}
                  options={this.state.departmentDropdown}
                  getOptionLabel={(option) => option.label || ""}
                  isOptionEqualToValue={(option, value) => option.value === value.value}
                  renderInput={(params) => <TextField {...params} label="ฝ่าย" />}
                  disabled={!this.state.bureaus_table_uuid || role_code !== "R01"}
                />
              </Grid>
              <Grid item md={0.2} sm={6}></Grid>
              <Grid item xs={12} md={2.5} sm={6}>
                <Autocomplete
                  style={{ marginTop: ".5rem" }}
                  fullWidth
                  required
                  id=""
                  name=""
                  value={
                    this.state.employee_table_uuid !== this.state.department_table_uuid
                      ? this.state.employeeDropdown.find((option) => option.value === this.state.employee_table_uuid) || null
                      : this.state.department_table_uuid
                        ? { label: "ทั้งหมด", value: this.state.department_table_uuid }
                        : null
                  }
                  onChange={(e, newValue) => {
                    const selectedValue = newValue ? newValue.value : null;
                    const selectedFiscalYear = this.state.selectedFiscalYear;

                    if (selectedValue === this.state.department_table_uuid) {
                      this.setState({ employee_table_uuid: selectedValue }, () => this.updateChartData(selectedFiscalYear, null, selectedValue));
                    } else {
                      this.setState({ employee_table_uuid: selectedValue }, () => this.updateChartData(selectedFiscalYear, selectedValue, null));
                    }
                  }}
                  options={[{ label: "ทั้งหมด", value: this.state.department_table_uuid }, ...this.state.employeeDropdown]}
                  getOptionLabel={(option) => option.label || ""}
                  isOptionEqualToValue={(option, value) => option.value === value.value}
                  renderInput={(params) => <TextField {...params} label="พนักงาน" />}
                  disabled={!this.state.department_table_uuid && (role_code != "R01" || role_code != "R06")}
                />
                {/* <Select
                  style={{ marginTop: ".5rem" }}
                  fullWidth
                  required
                  id=""
                  name=""
                  value={this.state.employee_table_uuid || ""}
                  onChange={(e) => {
                    const selectedValue = e.target.value;
                    const selectedFiscalYear = this.state.selectedFiscalYear;

                    if (selectedValue === this.state.department_table_uuid) {
                      this.setState({ employee_table_uuid: selectedValue }, () => {
                        this.updateChartData(selectedFiscalYear, null, selectedValue);
                      });
                    } else {
                      this.setState({ employee_table_uuid: selectedValue }, () => {
                        this.updateChartData(selectedFiscalYear, selectedValue, null);
                      });
                    }
                  }}
                  disabled={!this.state.department_table_uuid && (role_code != "R01" || role_code != "R06")}
                >
                  {this.state.department_table_uuid !== null && <MenuItem value={this.state.department_table_uuid}>ทั้งหมด</MenuItem>}
                  {this.state.employeeDropdown.map((option) => (
                    <MenuItem key={option.value} value={option.value}>
                      {option.label}
                    </MenuItem>
                  ))}
                </Select> */}
              </Grid>
            </Grid>
            <br />
            <Grid container spacing={1} style={{ display: "flex", alignItems: "center", justifyContent: "center" }}>
              {this.state.chart_fiscal_year[0]?.datasets[0]?.data.every((value) => value === null) ? (
                <div style={{ margin: "6rem" }}>ไม่มีข้อมูลการลา</div>
              ) : (
                <>
                  <Grid item xs={7} md={2} sm={5} style={{ textAlign: "center", height: "100%" }}>
                    <Typography style={{ marginTop: "0.5rem", marginBottom: "1rem", fontSize: "16px", textAlign: "center" }}>
                      สรุปการลารายปี
                    </Typography>
                    <Chart type="doughnut" data={this.state.chart_fiscal_year[0]} options={this.state.options} />
                  </Grid>
                  <Grid item xs={12} md={1} sm={12}>
                    {/* <Divider layout="vertical" className="hidden md:flex sm:hidden" /> */}
                    <Divider layout="horizontal" className="block sm:flex lg:hidden md:hidden" align="center" />
                  </Grid>
                  <Grid item xs={12} md={9} sm={10} style={{ height: "100%", textAlign: "center" }}>
                    <Typography style={{ marginTop: "0.5rem", marginBottom: "1rem", fontSize: "16px", textAlign: "center" }}>
                      สรุปการลารายเดือน
                    </Typography>
                    {window.innerWidth <= 600 || window.innerWidth <= 960 ? (
                      <Chart type="bar" data={this.state.chart_leave_month[0]} options={this.state.options_bar} height="150%" />
                    ) : (
                      <Chart type="bar" data={this.state.chart_leave_month[0]} options={this.state.options_bar} height="80%" />
                    )}
                  </Grid>
                </>
              )}
            </Grid>
          </Card>
        </div>
        <div className="site-layout" style={{ margin: "1rem", padding: "0 10px" }}>
          <Card
            style={{
              padding: "30px",
              backgroundColor: "#FFF4F8",
              height: "100%",
            }}
          >
            <Grid sx={{ paddingTop: "1rem", paddingBottom: "1rem" }} container spacing={1} direction="row">
              <Grid item xs={12} md={3} sm={12}>
                <Grid container spacing={1}>
                  <Grid item xs={12} md={12} sm={6}>
                    <Card
                      style={{
                        backgroundColor: "#C9CEFF",
                        height: "100%",
                      }}
                    >
                      <CardContent
                        style={{
                          height: "100%",
                        }}
                      >
                        <Typography style={{ marginTop: "0.5rem", marginBottom: "1rem", fontSize: "16px", fontWeight: "bold", textAlign: "center" }}>
                          สรุปการลารายปี
                        </Typography>

                        <Typography>ลาทั้งหมด {this.state.totalLeave ? this.state.totalLeave : 0} วัน</Typography>
                        <Typography>ลาพักผ่อน {this.state.totalVationLeave ? this.state.totalVationLeave : 0} วัน</Typography>
                        <Typography>ลากิจส่วนตัว {this.state.totalPersonalLeave ? this.state.totalPersonalLeave : 0} วัน</Typography>
                        <Typography>ลาป่วย {this.state.totalSickLeave ? this.state.totalSickLeave : 0} วัน</Typography>
                      </CardContent>
                    </Card>
                  </Grid>
                  <Grid item xs={12} md={12} sm={6}>
                    <Card
                      style={{
                        backgroundColor: "#FFDFC9",
                        height: "100%",
                      }}
                    >
                      <CardContent
                        style={{
                          height: "100%",
                        }}
                      >
                        {this.state.selectedAll ? (
                          <Typography style={{ margin: "4rem 0", fontSize: "16px", textAlign: "center" }}>
                            เลือกพนักงานเพื่อดูจำนวนวันลาที่เหลือ
                          </Typography>
                        ) : (
                          <>
                            <Typography
                              style={{ marginTop: "0.5rem", marginBottom: "1rem", fontSize: "16px", fontWeight: "bold", textAlign: "center" }}
                            >
                              จำนวนวันลาที่เหลือ
                            </Typography>

                            <Typography>
                              ลาพักผ่อน{" "}
                              {this.state.remainingVation >= 0
                                ? this.state.remainingVation + " วัน"
                                : "0 วัน ลาเกินมา " + Math.abs(this.state.remainingVation)
                                ? Math.abs(this.state.remainingVation)
                                : "0" + " วัน"}
                            </Typography>
                            <Typography>
                              ลากิจส่วนตัว{" "}
                              {this.state.remainingPersonal >= 0
                                ? this.state.remainingPersonal + " วัน"
                                : "0 วัน ลาเกินมา " + Math.abs(this.state.remainingPersonal)
                                ? Math.abs(this.state.remainingPersonal)
                                : "0" + " วัน"}
                            </Typography>
                            <Typography>
                              ลาป่วย{" "}
                              {this.state.remainingSick >= 0
                                ? this.state.remainingSick + " วัน"
                                : "0 วัน ลาเกินมา " + Math.abs(this.state.remainingSick)
                                ? Math.abs(this.state.remainingSick)
                                : "0" + " วัน"}
                            </Typography>
                            <br />
                          </>
                        )}
                      </CardContent>
                    </Card>
                  </Grid>
                </Grid>
              </Grid>
              <Grid item xs={12} md={9} sm={12}>
                <Card
                  style={{
                    backgroundColor: "#E4C9FF",
                    height: "100%",
                  }}
                >
                  <CardContent>
                    <Typography style={{ marginTop: "0.5rem", marginBottom: "1rem", fontSize: "16px", fontWeight: "bold", textAlign: "center" }}>
                      สรุปการลารายเดือน
                    </Typography>
                    <Grid container spacing={1}>
                      {this.state.monthlyData.map((data, index) => {
                        const reversedIndex = (this.state.thaiMonthNames.length + index) % this.state.thaiMonthNames.length;
                        const isPreviousFiscalYear = index <= 2;

                        return (
                          <Grid key={index} item xs={12} md={2} sm={6}>
                            <Card style={{ backgroundColor: "#FFF0F5", height: "100%", padding: "2px" }}>
                              <CardContent>
                                <Typography style={{ marginBottom: "8px", textAlign: "center", fontSize: "14px", fontWeight: "bold" }}>
                                  {this.state.thaiMonthNames[reversedIndex]}{" "}
                                  {isPreviousFiscalYear ? this.state.fiscalYear - 1 : this.state.fiscalYear}
                                </Typography>
                                <Typography style={{ fontSize: "14px" }}>
                                  ลาพักผ่อน: {data[0]} วัน
                                  <br />
                                  ลากิจส่วนตัว: {data[1]} วัน
                                  <br />
                                  ลาป่วย: {data[2]} วัน
                                </Typography>
                              </CardContent>
                            </Card>
                          </Grid>
                        );
                      })}
                    </Grid>
                  </CardContent>
                </Card>
              </Grid>
            </Grid>
          </Card>
        </div>
      </>
    );
  }
}
export default ViewComponent;
