import React from "react";
import { Card, Button, Select, Typography, Grid, Divider, MenuItem, CardContent, Accordion, AccordionSummary, AccordionDetails } from "@mui/material";
import { Chart } from "primereact/chart";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
import { EmployeeModel, LeaveModel, FiscalYearModel } from "../../../models";
const employee_model = new EmployeeModel();
const leave_model = new LeaveModel();
const fiscal_year_model = new FiscalYearModel();

let user_local = localStorage.getItem("session-user");
const { employee_table_uuid } = JSON.parse(user_local);
class ViewComponent extends React.Component {
  constructor(props) {
    super(props);
    this.state = {
      chart_fiscal_year: [],
      chart_leave_month: [],
      options: {
        responsive: true,
        cutout: "60%",
      },
      fiscalYearDropdown: [],

      fiscalYear: "",
      options_bar: {
        plugins: {
          title: {
            display: false,
            text: "Chart.js Bar Chart - Stacked",
          },
        },
        responsive: true,
        scales: {
          x: {
            stacked: true,
          },
          y: {
            stacked: true,
            title: {
              display: true,
              text: "จำนวนวันลา",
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
      let leave_of_fiscal_year = await leave_model.getTotalLeaveOfFiscalYear({
        primaryKey: employee_table_uuid,
        date: `${fiscalYear}`,
      });
      let leave_of_month = await leave_model.getLeaveOfMonthByFiscalYear({
        primaryKey: employee_table_uuid,
        date: `${fiscalYear}`,
      });
      console.log("leave_of_month", leave_of_month);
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
        fiscalYearDropdown,
        fiscalYear,
        monthlyData,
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
                  leave_of_fiscal_year.totalVationLeave[0].total_vation_leave ? leave_of_fiscal_year.totalVationLeave[0].total_vation_leave : 0,
                  leave_of_fiscal_year.totalPersonalLeave[0].total_personal_leave
                    ? leave_of_fiscal_year.totalPersonalLeave[0].total_personal_leave
                    : 0,
                  leave_of_fiscal_year.totalSickLeave[0].total_sick_leave ? leave_of_fiscal_year.totalSickLeave[0].total_sick_leave : 0,
                ],
                backgroundColor: ["rgb(255, 99, 132)", "rgb(54, 162, 235)", "rgb(255, 205, 86)"],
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
                backgroundColor: "rgb(255, 99, 132)",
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

  updateChartData = async (selectedFiscalYear) => {
    let leave_of_fiscal_year = await leave_model.getTotalLeaveOfFiscalYear({
      primaryKey: employee_table_uuid,
      date: `${selectedFiscalYear}`,
    });
    let leave_of_month = await leave_model.getLeaveOfMonthByFiscalYear({
      primaryKey: employee_table_uuid,
      date: `${selectedFiscalYear}`,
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
      monthlyData,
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
                leave_of_fiscal_year.totalVationLeave[0].total_vation_leave,
                leave_of_fiscal_year.totalPersonalLeave[0].total_personal_leave,
                leave_of_fiscal_year.totalSickLeave[0].total_sick_leave ? leave_of_fiscal_year.totalSickLeave[0].total_sick_leave : 0,
              ],
              backgroundColor: ["rgb(255, 99, 132)", "rgb(54, 162, 235)", "rgb(255, 205, 86)"],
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
              backgroundColor: "rgb(255, 99, 132)",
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

  render() {
    return (
      <>
        <div className="site-layout" style={{ margin: "1rem", padding: "0 30px" }}>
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
              <Grid item xs={10}></Grid>
              <Grid item xs={2}>
                <Select
                  style={{ marginTop: ".5rem" }}
                  fullWidth
                  required
                  id=""
                  name=""
                  value={this.state.fiscalYear || ""}
                  onChange={(e) => {
                    const selectedFiscalYear = e.target.value;
                    this.setState({ fiscalYear: selectedFiscalYear });
                    this.updateChartData(selectedFiscalYear);
                  }}
                >
                  {this.state.fiscalYearDropdown.map((option) => (
                    <MenuItem key={option.label} value={option.label}>
                      {option.label}
                    </MenuItem>
                  ))}
                </Select>
              </Grid>
            </Grid>

            <Grid container spacing={1}>
              <Grid item xs={2}>
                <Typography style={{ marginTop: "0.5rem", marginBottom: "1rem", fontSize: "16px", textAlign: "center" }}>สรุปการลารายปี</Typography>
                <Chart type="doughnut" data={this.state.chart_fiscal_year[0]} options={this.state.options} />
              </Grid>
              <Grid item xs={1}>
                <Divider orientation="vertical" />
              </Grid>
              <Grid item xs={9}>
                <Typography style={{ marginTop: "0.5rem", marginBottom: "1rem", fontSize: "16px", textAlign: "center" }}>
                  สรุปการลารายเดือน
                </Typography>
                <Chart type="bar" data={this.state.chart_leave_month[0]} options={this.state.options_bar} height="70" />
              </Grid>
            </Grid>
          </Card>
        </div>
        <div className="site-layout" style={{ margin: "1rem", padding: "0 30px" }}>
          <Card
            style={{
              padding: "30px",
              backgroundColor: "#FFF4F8",
              height: "100%",
            }}
          >
            <Grid container spacing={1}>
              <Grid item xs={4}>
                <Card
                  style={{
                    backgroundColor: "#C9CEFF",
                  }}
                >
                  <CardContent>
                    <Typography style={{ marginTop: "0.5rem", marginBottom: "1rem", fontSize: "16px", textAlign: "center" }}>
                      สรุปการลารายปี
                    </Typography>

                    <Typography>ลาทั้งหมด {this.state.totalLeave ? this.state.totalLeave : 0} วัน</Typography>
                    <Typography>ลาพักผ่อน {this.state.totalVationLeave ? this.state.totalVationLeave : 0} วัน</Typography>
                    <Typography>ลากิจส่วนตัว {this.state.totalPersonalLeave ? this.state.totalPersonalLeave : 0} วัน</Typography>
                    <Typography>ลาป่วย {this.state.totalSickLeave ? this.state.totalSickLeave : 0} วัน</Typography>
                  </CardContent>
                </Card>
              </Grid>
              <Grid item xs={4}>
                <Card
                  style={{
                    backgroundColor: "#E4C9FF",
                  }}
                >
                  <CardContent>
                    <Typography style={{ marginTop: "0.5rem", marginBottom: "1rem", fontSize: "16px", textAlign: "center" }}>
                      สรุปการลารายเดือน
                    </Typography>

                    {this.state.monthlyData.map((data, index) => {
                      const reversedIndex = (this.state.thaiMonthNames.length + index) % this.state.thaiMonthNames.length;
                      const isPreviousFiscalYear = index <= 2; // Check if it's October, November, or December

                      return (
                        <Accordion key={index}>
                          <AccordionSummary
                            expandIcon={<ExpandMoreIcon />}
                            aria-controls={`panel${index + 1}-content`}
                            id={`panel${index + 1}-header`}
                          >
                            <Typography>
                              {this.state.thaiMonthNames[reversedIndex]} {isPreviousFiscalYear ? this.state.fiscalYear - 1 : this.state.fiscalYear}
                            </Typography>
                          </AccordionSummary>
                          <AccordionDetails>
                            <Typography>
                              ลาพักผ่อน: {data[0]} วัน
                              <br />
                              ลากิจส่วนตัว: {data[1]} วัน
                              <br />
                              ลาป่วย: {data[2]} วัน
                            </Typography>
                          </AccordionDetails>
                        </Accordion>
                      );
                    })}
                  </CardContent>
                </Card>
              </Grid>

              <Grid item xs={4}>
                <Card
                  style={{
                    backgroundColor: "#FFDFC9",
                  }}
                >
                  <CardContent>
                    <Typography style={{ marginTop: "0.5rem", marginBottom: "1rem", fontSize: "16px", textAlign: "center" }}>
                      จำนวนวันลาที่เหลือ
                    </Typography>
                    <Typography>ลาพักผ่อน 0 วัน</Typography>
                    <Typography>ลากิจส่วนตัว 0 วัน</Typography>
                    <Typography>ลาป่วย 0 วัน</Typography>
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
