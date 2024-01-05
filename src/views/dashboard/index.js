import React, { useState, useEffect } from "react";
import { Card, CardContent, Grid, Paper, Typography, Avatar } from "@mui/material";
import { Calendar } from "primereact/calendar";
import { EmployeeModel, AttachmentModel } from "../../models";
import banner from "../../assets/image/abcd.png";
import dateFormat from "../../utils/date-format";
const employee_model = new EmployeeModel();
const attachment_model = new AttachmentModel();

const Dashboard = () => {
  let user_local = localStorage.getItem("session-user");
  const { first_name, last_name, employee_table_uuid } = JSON.parse(user_local);

  const [employee, setEmployee] = useState("");
  const [profile, setProfile] = useState("");

  useEffect(() => {
    fetchData();
  }, []);

  let fetchData = async () => {
    try {
      let employee = await employee_model.getEmployeeTableById({
        primaryKey: employee_table_uuid,
      });
      let attachment = await attachment_model.getAttachmentTableByProfile({
        ref_uuid: employee_table_uuid,
      });
      setEmployee(employee);
      setProfile(attachment.file_content);
      console.log("employee", employee);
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
        />

        <Card
          style={{
            padding: "30px",
            backgroundColor: "#FFF4F8",
            minHeight: "100vh",
          }}
        >
          {/* <CardContent> */}
            <Grid sx={{ paddingTop: "1rem" }} container spacing={1}>
              <Grid item xs={4}>
                <Card style={{ backgroundColor: "#FFFFFF" }}>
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
                    <Typography>
                      {employee.prefix_name}{employee.first_name} {employee.last_name}
                    </Typography>
                    <Typography>สังกัด: {employee.bureaus_name}</Typography>
                    <Typography>ฝ่าย: {employee.department_name}</Typography>
                    <Typography>ตำแหน่ง: {employee.position_name}</Typography>
                    <Typography>โทรศัพท์: {employee.telephone}</Typography>
                    <Typography>อีเมล: {employee.email}</Typography>
                  </CardContent>
                </Card>
              </Grid>
              <Grid item xs={2}>
                <Card>
                  <CardContent>
                    <Typography>1</Typography>
                  </CardContent>
                </Card>
              </Grid>
              <Grid item xs={2}>
                <Card>
                  <CardContent>
                    <Typography>2</Typography>
                  </CardContent>
                </Card>
              </Grid>
              <Grid item xs={2}>
                <Card>
                  <CardContent>
                    <Typography>3</Typography>
                  </CardContent>
                </Card>
              </Grid>
              <Grid item xs={2}>
                <Card>
                  <CardContent>
                    <Typography>4</Typography>
                  </CardContent>
                </Card>
              </Grid>
            </Grid>
            <Grid sx={{ paddingTop: "1rem" }} container spacing={1}>
              <Grid item xs={4}>
                <Card>
                  <CardContent>
                    <Typography>ที่ตั้งและข้อมูลติดต่อ</Typography>
                  </CardContent>
                </Card>
              </Grid>
              <Grid item xs={5}>
                <Card>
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
              <Grid item xs={3}>
                <Card>
                  <CardContent>
                    <Typography>สรุป</Typography>
                  </CardContent>
                </Card>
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
