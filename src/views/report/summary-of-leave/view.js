import React from "react";
import { Card, Button, Select, Typography, Grid, Divider, MenuItem } from "@mui/material";
import { Chart } from "primereact/chart";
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
      options: {
        responsive: true,
        cutout: "60%",
      },
      fiscalYearDropdown: [],
      fiscalYear: "",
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
      console.log('fiscalYear1', fiscalYear)
      this.setState({
        fiscalYearDropdown,
        fiscalYear,
        totalLeave: leave_of_fiscal_year.totalLeaveOfFiscalYear[0].total_leave,
        totalVationLeave: leave_of_fiscal_year.totalVationLeave[0].total_vation_leave,
        totalPersonalLeave: leave_of_fiscal_year.totalPersonalLeave[0].total_personal_leave,
        totalSickLeave: leave_of_fiscal_year.totalSickLeave[0].total_sick_leave,
        chart_fiscal_year: [
          {
            labels: ["Red", "Blue", "Yellow"],
            datasets: [
              {
                label: "My First Dataset",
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
      });
    });

    updateChartData = async (selectedFiscalYear) => {
      let leave_of_fiscal_year = await leave_model.getTotalLeaveOfFiscalYear({
        primaryKey: employee_table_uuid,
        date: `${selectedFiscalYear}`,
      });
    
      this.setState({
        totalLeave: leave_of_fiscal_year.totalLeaveOfFiscalYear[0].total_leave,
        totalVationLeave: leave_of_fiscal_year.totalVationLeave[0].total_vation_leave,
        totalPersonalLeave: leave_of_fiscal_year.totalPersonalLeave[0].total_personal_leave,
        totalSickLeave: leave_of_fiscal_year.totalSickLeave[0].total_sick_leave,
        chart_fiscal_year: [
          {
            labels: ["Red", "Blue", "Yellow"],
            datasets: [
              {
                label: "My First Dataset",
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
      });
    };


  render() {
    console.log('fiscalYear', this.state.fiscalYear)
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
            <Typography>สรุปการลาตามปีงบประมาณ</Typography>
            <Grid container spacing={1}>
              <Grid item xs={2}>
              <Select
                    defaultValue={this.state.fiscalYear}
                    style={{ marginTop: ".5rem" }}
                    fullWidth
                    required
                    id=""
                    name=""
                    value={this.state.fiscalYear || ""}
                    onChange={(e) => {
                      const selectedFiscalYear = e.target.value;
                      this.setState({ fiscalYear: selectedFiscalYear });
                      // Call the function to update chart data
                      this.updateChartData(selectedFiscalYear);
                    }}
                  >
                    {this.state.fiscalYearDropdown.map((option) => (
                      <MenuItem key={option.label} value={option.label}>
                        {option.label}
                      </MenuItem>
                    ))}
                  </Select>
                <Chart type="doughnut" data={this.state.chart_fiscal_year[0]} options={this.state.options} />
              </Grid>
              <Grid item xs={12}>
                <Typography>ลาทั้งหมด {this.state.totalLeave ? this.state.totalLeave : 0} วัน</Typography>
                <Typography>ลาพักผ่อน {this.state.totalVationLeave ? this.state.totalVationLeave : 0} วัน</Typography>
                <Typography>ลากิจส่วนตัว {this.state.totalPersonalLeave ? this.state.totalPersonalLeave : 0} วัน</Typography>
                <Typography>ลาป่วย {this.state.totalSickLeave ? this.state.totalSickLeave : 0} วัน</Typography>
              </Grid>
              <Grid item xs={12}>
                <Divider />

              </Grid>
            </Grid>
          </Card>
        </div>
      </>
    );
  }
}
export default ViewComponent;
