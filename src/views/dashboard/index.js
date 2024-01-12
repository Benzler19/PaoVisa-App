import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { Card, CardContent, Grid, Typography, Avatar, CardMedia, Button } from "@mui/material";
import { Calendar } from "primereact/calendar";
import { EmployeeModel, LeaveModel, AttachmentModel, ContactModel } from "../../models";
import banner from "../../assets/image/abcd.png";
import dateFormat from "../../utils/date-format";
const employee_model = new EmployeeModel();
const leave_model = new LeaveModel();
const attachment_model = new AttachmentModel();
const contact_model = new ContactModel() ;

const Dashboard = () => {
  let user_local = localStorage.getItem("session-user");
  const { employee_table_uuid } = JSON.parse(user_local);

  const [employee, setEmployee] = useState("");
  const [profile, setProfile] = useState("");
  const [totalLeave, setTotalLeave] = useState({
    totalLeaveOfMonth: "",
    totalPersonalLeave: "",
    totalVationLeave: "",
    totalSickLeave: "",
  });

  useEffect(() => {
    fetchData();
  }, []);

  let fetchData = async () => {
    try {
      const today = new Date().toLocaleDateString();
      let employee = await employee_model.getEmployeeTableById({
        primaryKey: employee_table_uuid,
      });
      let attachment = await attachment_model.getAttachmentTableByProfile({
        ref_uuid: employee_table_uuid,
      });
      let total_leave = await leave_model.getTotalLeaveOfMonth({
        primaryKey: employee_table_uuid,
        date: today,
      });
      const totalLeaveOfMonth = total_leave.totalLeaveOfMonth[0].total_leave;
      const totalPersonalLeave = total_leave.totalPersonalLeave[0].total_personal_leave;
      const totalVationLeave = total_leave.totalVationLeave[0].total_vation_leave;
      const totalSickLeave = total_leave.totalSickLeave[0].total_sick_leave;
      setEmployee(employee);
      setProfile(attachment.file_content);
      setTotalLeave({ totalLeaveOfMonth, totalPersonalLeave, totalVationLeave, totalSickLeave });
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <>
      <div className="site-layout" style={{ margin: "1rem", padding: "0 30px" }}>
        {/* <Paper sx={{ width: "100%", overflow: "hidden" }}> */}
        <img
          style={{
            marginTop: "1rem",
            width: "100%",
            height: "15rem",
          }}
          src={banner}
          alt="PAO"
        />
        <Card
          style={{
            padding: "30px",
            backgroundColor: "#FFF4F8",
            height: "100%",
          }}
        >
          {/* <CardContent> */}
          <Grid sx={{ paddingTop: "1rem", paddingBottom: "1rem"}} container spacing={1} direction="row">
            <Grid item xs={12} md={4} sm={5}>
              <Grid container spacing={1}>
                <Grid item xs={12}>
                  <Card>
                    <CardContent>
                      <Avatar
                        style={{
                          // marginTop: "0.5rem",
                          marginLeft: "auto",
                          marginRight: "auto",
                        }}
                        sx={{ width: 130, height: 130 }}
                        src={profile}
                      />
                      <Typography
                        style={{ marginTop: "1rem", fontSize: "20px", color: "rgb(248, 124, 168)", fontWeight: "bold", textAlign: "center" }}
                      >
                        {employee.prefix_name}
                        {employee.first_name} {employee.last_name}
                      </Typography>
                      <Typography style={{ marginTop: "0.5rem", color: "rgb(248, 124, 168)" }}>สังกัด: {employee.bureaus_name}</Typography>
                      <Typography style={{ marginTop: "0.5rem", color: "rgb(248, 124, 168)" }}>ฝ่าย: {employee.department_name}</Typography>
                      <Typography style={{ marginTop: "0.5rem", color: "rgb(248, 124, 168)" }}>ตำแหน่ง: {employee.position_name}</Typography>
                      <Typography style={{ marginTop: "0.5rem", color: "rgb(248, 124, 168)" }}>โทรศัพท์: {employee.telephone}</Typography>
                      <Typography style={{ marginTop: "0.5rem", color: "rgb(248, 124, 168)" }}>อีเมล: {employee.email}</Typography>
                    </CardContent>
                  </Card>
                </Grid>
                <Grid item xs={12}>
                  <Card>
                    <CardContent>
                      <Typography
                        style={{ marginTop: "1rem", fontSize: "20px", color: "rgb(248, 124, 168)", fontWeight: "bold", textAlign: "center" }}
                      >
                        ที่ตั้งและข้อมูลติดต่อ
                      </Typography>
                      <Typography style={{ marginTop: "0.5rem", color: "rgb(248, 124, 168)" }}>สังกัด: {employee.bureaus_name}</Typography>
                      <Typography style={{ marginTop: "0.5rem", color: "rgb(248, 124, 168)" }}>ฝ่าย: {employee.department_name}</Typography>
                      <Typography style={{ marginTop: "0.5rem", color: "rgb(248, 124, 168)" }}>ตำแหน่ง: {employee.position_name}</Typography>
                      <Typography style={{ marginTop: "0.5rem", color: "rgb(248, 124, 168)" }}>โทรศัพท์: {employee.telephone}</Typography>
                      <Typography style={{ marginTop: "0.5rem", color: "rgb(248, 124, 168)" }}>อีเมล: {employee.email}</Typography>
                      
                    </CardContent>
                  </Card>
                </Grid>
              </Grid>
            </Grid>
            <Grid item xs={12} md={8} sm={7}>
              <Grid container spacing={1}>
                <Grid item xs={6} md={3} sm={6}>
                  <Card>
                    <CardMedia
                      style={{ backgroundColor: "#50CCC4", height: "13vh", display: "flex", alignItems: "center", justifyContent: "center" }}
                    >
                      <Typography style={{ fontSize: "20px", color: "white", textAlign: "center" }}>จำนวนวันที่ลาทั้งหมดของเดือนนี้</Typography>
                    </CardMedia>
                    <CardContent
                      style={{
                        height: "10vh",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                      }}
                    >
                      <Typography style={{ fontSize: "20px", fontWeight: "bold", marginTop: "0.5rem", color: "rgb(248, 124, 168)" }}>
                        {totalLeave.totalLeaveOfMonth ? totalLeave.totalLeaveOfMonth : 0} วัน
                      </Typography>
                    </CardContent>
                  </Card>
                </Grid>
                <Grid item xs={6} md={3} sm={6}>
                  <Card>
                    <CardMedia
                      style={{ backgroundColor: "#EDF114", height: "13vh", display: "flex", alignItems: "center", justifyContent: "center" }}
                    >
                      <Typography style={{ fontSize: "20px", color: "white", textAlign: "center" }}>จำนวนวันที่ลาพักผ่อนของเดือนนี้</Typography>
                    </CardMedia>
                    <CardContent
                      style={{
                        height: "10vh",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                      }}
                    >
                      <Typography style={{ fontSize: "20px", fontWeight: "bold", marginTop: "0.5rem", color: "rgb(248, 124, 168)" }}>
                      {totalLeave.totalVationLeave ? totalLeave.totalVationLeave : 0}  วัน
                      </Typography>
                    </CardContent>
                  </Card>
                </Grid>
                <Grid item xs={6} md={3} sm={6}>
                  <Card>
                    <CardMedia
                      style={{ backgroundColor: "#F8767D", height: "13vh", display: "flex", alignItems: "center", justifyContent: "center" }}
                    >
                      <Typography style={{ fontSize: "20px", color: "white", textAlign: "center" }}>จำนวนวันที่ลากิจส่วนตัวของเดือนนี้</Typography>
                    </CardMedia>
                    <CardContent
                      style={{
                        height: "10vh",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                      }}
                    >
                      <Typography style={{ fontSize: "20px", fontWeight: "bold", marginTop: "0.5rem", color: "rgb(248, 124, 168)" }}>
                      {totalLeave.totalPersonalLeave ? totalLeave.totalPersonalLeave : 0} วัน
                      </Typography>
                    </CardContent>
                  </Card>
                </Grid>
                <Grid item xs={6} md={3} sm={6}>
                  <Card>
                    <CardMedia
                      style={{ backgroundColor: "#26CD2C", height: "13vh", display: "flex", alignItems: "center", justifyContent: "center" }}
                    >
                      <Typography style={{ fontSize: "20px", color: "white", textAlign: "center" }}>จำนวนวันที่ลาป่วยของเดือนนี้</Typography>
                    </CardMedia>
                    <CardContent
                      style={{
                        height: "10vh",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                      }}
                    >
                      <Typography style={{ fontSize: "20px", fontWeight: "bold", marginTop: "0.5rem", color: "rgb(248, 124, 168)" }}>
                      {totalLeave.totalSickLeave ? totalLeave.totalSickLeave : 0} วัน
                      </Typography>
                    </CardContent>
                  </Card>
                </Grid>
                <Grid item xs={12} md={8} sm={12}>
                  <Grid style={{ height: "100%" }}>
                    <Card style={{ height: "100%", width: "100%" }}>
                      <CardContent>
                        <Calendar
                          locale="th"
                          style={{
                            marginTop: ".5rem",
                            width: "100%",
                          }}
                          inline
                        />
                      </CardContent>
                    </Card>
                  </Grid>
                </Grid>
                <Grid item xs={12} md={4} sm={12}>
                  <Grid container spacing={2}>
                    {[
                      { text: "สรุปผลการลา", to: "/report/summary-of-leave/view" },
                      { text: "อนุมัติแบบฟอร์ม", to: "/leave" },
                      { text: "เสนอเอกสารลา", to: "/leave/insert" },
                    ].map((button, index) => (
                      <Grid item xs={12} md={12} sm={12} key={index}>
                        <Link to={button.to} style={{ textDecoration: "none" }}>
                          <Button
                            variant="filled"
                            fullWidth
                            sx={{
                              marginTop: index === 0 ? "2rem" : 0,
                              borderRadius: "40px",
                              height: "80px",
                              fontSize: "20px",
                              color: "#8C0000",
                              fontWeight: "bold",
                              backgroundColor: index === 0 ? "#C9CEFF" : index === 1 ? "#E4C9FF" : "#FFDFC9",
                              "&:hover": {
                                backgroundColor: index === 0 ? "#8994FF" : index === 1 ? "#C78FFF" : "#FFAA71",
                              },
                            }}
                          >
                            {button.text}
                          </Button>
                        </Link>
                      </Grid>
                    ))}
                  </Grid>
                </Grid>
              </Grid>
            </Grid>
          </Grid>
          {/* </CardContent> */}
        </Card>
        {/* </Paper> */}
      </div>
    </>
  );
};

export default Dashboard;
