import React from "react";
import Resizer from "react-image-file-resizer";
import { triggerBase64Download } from "react-base64-downloader";
import { Paper, Button, IconButton, Grid, Box, Card, Dialog, DialogActions, DialogContent, DialogTitle } from "@mui/material";
import CheckBoxOutlineBlankOutlinedIcon from "@mui/icons-material/CheckBoxOutlineBlankOutlined";
import CheckBoxOutlinedIcon from "@mui/icons-material/CheckBoxOutlined";
import { Link } from "react-router-dom";
import {
  LeaveModel,
  EmployeeModel,
  AssignmentModel,
  ContactModel,
  CancelModel,
  AttachmentModel,
} from "../../models";
import { AttachFile, ContactEmergency } from "@mui/icons-material";
import dateFormat from "../../utils/date-format";
import ExportReport from "../../component/customComponent/report-pdf";
const leave_model = new LeaveModel();
const employee_model = new EmployeeModel();
const assignment_model = new AssignmentModel();
const contact_model = new ContactModel();
const cancel_model = new CancelModel();
const attachment_model = new AttachmentModel();


class Detail extends React.Component {
  constructor(props) {
    super(props);
    this.state = {
      leave: [],
      page: 0,
      rowsPerPage: 10,
      sub_district: [],
      district: [],
      province: [],
      zip_code: [],
      open: false,
    };
  }

  async componentDidMount() {
    this._fetchData();
  }
  _fetchData = (params = { pagination: this.state.pagination }) =>
    this.setState({ loading: true }, async () => {
      let { code } = this.props.match.params;
      let leave = await leave_model.getLeaveTableById({
        primaryKey: code,
      });
      const {
        leave_table_uuid,
        leave_type,
        startdate,
        enddate,
        starttime,
        endtime,
        employee_table_uuid,
        first_name,
        last_name,
        description,
        lead_name,
        lead_reason,
        adminofficer_name,
        director_name,
        director_reason,
        president_name,
        president_reason,
        day_diff: leaveDay,
        lead_approve,
        adminofficer_examine_date,
        director_approve,
        president_approve,
        created_date,
        contact_table_uuid,
      } = leave;
      const year = new Date(leave.startdate).getFullYear() + 543;
      let fiscalYear = "";
      let startDate = new Date(`${year - 1}/10/01`);
      let endDate = new Date(`${year}/09/30`);
      if (leave.startdate >= startDate && leave.startdate < endDate) {
        if (leave.startdate <= startDate && leave.startdate >= endDate) {
          fiscalYear = year + 1;
        } else {
          fiscalYear = year;
        }
      } else {
        fiscalYear = year;
      }
      const { sumVationLeave, sumPersonalLeave, sumSickLeave } = await leave_model.initialDataDayOfLeave({
        primaryKey: employee_table_uuid,
        year: `${fiscalYear}`,
        startdate: startdate,
        created_date: created_date,
      });
      let totalPersonalLeave = sumPersonalLeave;
      let totalSickLeave = sumSickLeave;
      let totalVationLeave = sumVationLeave;
      if (leave_type === "ลากิจส่วนตัว") {
        totalPersonalLeave += leaveDay;
      } else if (leave_type === "ลาป่วย") {
        totalSickLeave += leaveDay;
      } else if (leave_type === "ลาพักผ่อน") {
        totalVationLeave += leaveDay;
      }
      let latestLeave = await leave_model.getLatestLeave({
        primaryKey: employee_table_uuid,
        year: `${fiscalYear}`,
        startdate: startdate,
        created_date: created_date,
      });
      const { startdate: latest_startdate, enddate: latest_enddate, leave_type: latest_leavetype, day_diff: latest_daydiff } = latestLeave;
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
      let contact = await contact_model.getContactTableByLeave({
        primaryKey: contact_table_uuid,
      });
      const contactData = contact.error ? "" : contact;
      let cancel = await cancel_model.getCancelTableByLeave({
        primaryKey: leave_table_uuid,
      });
      const { cancel_table_uuid, new_startdate, new_enddate, new_starttime, new_endtime, new_daydiff, cancel_description } = cancel;
      let attachment = await attachment_model.getAttachmentTableByLeave({
        ref_uuid: code,
      });

      const uuid = [leave.employee_table_uuid, leave.lead_name, leave.adminofficer_name, leave.director_name, leave.president_name];
      let employee = await employee_model.getEmployeeTableById({ primaryKey: uuid });
      const employeeMap = employee.reduce((map, emp) => {
        map[emp.employee_table_uuid] = emp;
        return map;
      }, {});
      const employeeData = uuid.map((id) => (id !== null ? employeeMap[id] || null : null));
      let signature = await attachment_model.getAttachmentTableBySignature({ ref_uuid: uuid });
      const attachmentMap = signature.reduce((map, att) => {
        map[att.ref_uuid] = att;
        return map;
      }, {});
      const attachmentData = uuid.map((id) => (id !== null ? attachmentMap[id] || null : null));
      this.setState({
        leave_type,
        startdate,
        enddate,
        starttime,
        endtime,
        employee_table_uuid,
        first_name,
        last_name,
        description,
        leaveDay,
        lead_approve,
        adminofficer_examine_date,
        director_approve,
        president_approve,
        created_date,
        assignment_table_uuid,
        employee_assignment_uuid,
        assignment_name,
        assignment_date,
        assignment_description,
        address_detail: contactData ? contactData.address.address_detail : "",
        sub_district: contactData ? contactData.address.name_th : "",
        district: contactData ? contactData.address.district_name_th : "",
        province: contactData ? contactData.address.name : "",
        zip_code: contactData ? contactData.contact.zip_code : "",
        telephone: contactData ? contactData.contact.contact_telephone : "",
        email: contactData ? contactData.contact.contact_email : "",
        lead_name,
        lead_reason,
        adminofficer_name,
        director_name,
        director_reason,
        president_name,
        president_reason,
        cancel_table_uuid,
        new_startdate,
        new_enddate,
        new_starttime,
        new_endtime,
        cancel_description,
        new_daydiff,
        base64StringFirst: attachment.file_content,
        employeeSignature: attachmentData[0] ? attachmentData[0].file_content : "",
        leadSignature: attachmentData[1] ? attachmentData[1].file_content : "",
        adminofficerSignature: attachmentData[2] ? attachmentData[2].file_content : "",
        directorSignature: attachmentData[3] ? attachmentData[3].file_content : "",
        presidentSignature: attachmentData[4] ? attachmentData[4].file_content : "",
        employeeData: employeeData[0] ? employeeData[0] : "",
        leadData: employeeData[1] ? employeeData[1] : "",
        adminofficerData: employeeData[2] ? employeeData[2] : "",
        directorData: employeeData[3] ? employeeData[3] : "",
        presidentData: employeeData[4] ? employeeData[4] : "",
        sumVationLeave,
        sumPersonalLeave,
        sumSickLeave,
        totalVationLeave,
        totalPersonalLeave,
        totalSickLeave,
        latest_startdate,
        latest_enddate,
        latest_leavetype,
        latest_daydiff,
      });
    });

  formattedDate = (formatdate) => {
    if (!formatdate) {
      return {
        formattedDate: `วันที่ .............. เดือน ............................ พ.ศ. .................`,
        formattedDateLeave: `-`,
      };
    } else {
      const date = new Date(formatdate);
      const day = date.getDate();
      const month = date.toLocaleString("th-TH", { month: "long" });
      const year = date.getFullYear();
      const formattedDate = `วันที่ ${day} เดือน ${month} พ.ศ. ${year + 543}`;
      const formattedDateLeave = `${day} ${month} พ.ศ. ${year + 543}`;
      return { formattedDate, formattedDateLeave };
    }
  };

  handleOpen = () => {
    this.setState({ open: true });
  };

  handleClose = () => {
    this.setState({ open: false });
  };

  _onDataReport = () => {
    this._fetchData();
  };

  render() {
    const { page, rowsPerPage } = this.state;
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
            fontSize: "12px",
          }}
        >
          <Paper sx={{ width: "8.27in" }}>
            <Box>
              <Card>
                <Grid
                  sx={{
                    paddingTop: "1.5rem",
                    //   display: "flex",
                    //   justifyContent: "center",
                  }}
                  container
                  spacing={1}
                >
                  <Grid item xs={12}>
                    <label
                      style={{
                        marginTop: "1rem",
                        marginLeft: "1rem",
                        marginRight: "1rem",
                        fontSize: "16px",
                        display: "flex",
                        justifyContent: "center",
                      }}
                    >
                      แบบใบลาป่วย/ลากิจส่วนตัว/ลาพักผ่อน
                    </label>
                  </Grid>
                </Grid>
                <Grid
                  container
                  sx={{
                    padding: "0.5rem",
                    marginTop: "1.5rem",
                    marginLeft: "0.5rem",
                    marginRight: "0.5rem",
                  }}
                  spacing={1}
                >
                  <Grid item md={7} sm={6} xs={12}></Grid>
                  <Grid item md={5} sm={6} xs={12}>
                    <label style={{ textAlign: "left" }}>เขียนที่ องค์การบริหารส่วนจังหวัดนครราชสีมา</label>
                  </Grid>
                  <Grid item md={7} sm={6} xs={12}></Grid>
                  <Grid item md={5} sm={6} xs={12}>
                    <label
                      style={{
                        marginBottom: "0.5rem",
                      }}
                    >
                      {this.formattedDate(this.state.created_date).formattedDate}
                    </label>
                  </Grid>
                </Grid>

                <Grid
                  container
                  sx={{
                    padding: "0.5rem",
                    marginLeft: "0.5rem",
                    marginRight: "0.5rem",
                  }}
                  spacing={1}
                >
                  <Grid item md={6} sm={6} xs={12}>
                    <label style={{ textAlign: "left" }}>เรื่อง </label>
                    <label style={{ textAlign: "left" }}> {this.state.leave_type}</label>
                  </Grid>
                  <Grid item md={6} sm={6} xs={12}></Grid>
                  <Grid item md={6} sm={6} xs={12}>
                    <label style={{ textAlign: "left" }}>เรียน </label>
                    <label style={{ textAlign: "left" }}>........................................................................</label>
                  </Grid>
                </Grid>

                <Grid
                  container
                  sx={{
                    padding: "0.5rem",
                    marginLeft: "0.5rem",
                    marginRight: "0.5rem",
                  }}
                  spacing={1}
                >
                  <Grid item md={4.5} sm={6} xs={12}>
                    <label style={{ textAlign: "left", marginLeft: "5rem" }}>ข้าพเจ้า </label>
                    <label
                      style={{
                        textAlign: "left",
                        marginLeft: "0.5rem",
                        borderBottom: "1px dashed",
                      }}
                    >
                      {`${this.state.employeeData?.prefix_name ? this.state.employeeData?.prefix_name : ""}${this.state.first_name} ${
                        this.state.last_name
                      }`}
                    </label>
                  </Grid>
                  <Grid item md={7} sm={6} xs={12} sx={{ marginRight: "0.5rem" }}>
                    <label style={{ textAlign: "left" }}>ตำแหน่ง</label>
                    <label
                      style={{
                        textAlign: "left",
                        marginLeft: "0.5rem",
                        marginRight: "0.5rem",
                        borderBottom: "1px dashed",
                      }}
                    >
                      {`${this.state.employeeData?.position_name ? this.state.employeeData?.position_name : ""} `}
                    </label>
                  </Grid>
                  <Grid item md={12} sm={6} xs={12} sx={{ marginRight: "0.5rem" }}>
                    <label style={{ textAlign: "left" }}>สังกัด</label>
                    <label
                      style={{
                        textAlign: "left",
                        marginLeft: "0.5rem",
                        marginRight: "0.5rem",
                        borderBottom: "1px dashed",
                      }}
                    >
                      {`${this.state.employeeData?.bureaus_name ? this.state.employeeData?.bureaus_name : ""} `}
                    </label>
                  </Grid>
                  <Grid item xs={12} sx={{ marginRight: "0.5rem" }}>
                    <label style={{ textAlign: "left" }}>
                      ขอลา{" "}
                      {this.state.leave_type === "ลาพักผ่อน" ? (
                        <>
                          <CheckBoxOutlinedIcon style={{ verticalAlign: "top" }} /> ลาพักผ่อน{" "}
                        </>
                      ) : (
                        <>
                          <CheckBoxOutlineBlankOutlinedIcon style={{ verticalAlign: "top" }} /> ลาพักผ่อน{" "}
                        </>
                      )}
                      {this.state.leave_type === "ลากิจส่วนตัว" ? (
                        <>
                          <CheckBoxOutlinedIcon style={{ verticalAlign: "top" }} /> ลากิจส่วนตัว{" "}
                        </>
                      ) : (
                        <>
                          <CheckBoxOutlineBlankOutlinedIcon style={{ verticalAlign: "top" }} /> ลากิจส่วนตัว{" "}
                        </>
                      )}
                      {this.state.leave_type === "ลาป่วย" ? (
                        <>
                          <CheckBoxOutlinedIcon style={{ verticalAlign: "top" }} /> ลาป่วย{" "}
                        </>
                      ) : (
                        <>
                          <CheckBoxOutlineBlankOutlinedIcon style={{ verticalAlign: "top" }} /> ลาป่วย{" "}
                        </>
                      )}
                    </label>
                    <label style={{ textAlign: "left" }}>เนื่องจาก</label>
                    <label
                      style={{
                        textAlign: "left",
                        marginLeft: "0.5rem",
                        borderBottom: "1px dashed",
                      }}
                    >
                      {!this.state.description ? "-" : this.state.description}
                    </label>
                    {this.state.base64StringFirst ? (
                      <>
                        {/* {" "}<AttachFile fontSize="small" /> ดูใบรับรองแพทย์ */}
                        <Button
                          variant="text"
                          onClick={this.handleOpen}
                          sx={{
                            fontSize: "12px",
                            color: "gray",
                          }}
                          startIcon={<AttachFile fontSize="small" />}
                        >
                          ดูใบรับรองแพทย์
                        </Button>
                        <Dialog
                          open={this.state.open}
                          onClose={this.handleClose}
                          aria-labelledby="alert-dialog-title"
                          aria-describedby="alert-dialog-description"
                        >
                          <DialogTitle id="alert-dialog-title">{"ใบรับรองแพทย์"}</DialogTitle>
                          <DialogContent>
                            <img src={this.state.base64StringFirst} />
                          </DialogContent>
                          <DialogActions>
                            <Button onClick={() => triggerBase64Download(this.state.base64StringFirst, "ใบรับรองแพทย์")} color="primary">
                              ดาวน์โหลด
                            </Button>
                            <Button onClick={this.handleClose} color="primary">
                              ปิด
                            </Button>
                          </DialogActions>
                        </Dialog>
                      </>
                    ) : (
                      ""
                    )}
                  </Grid>
                  <Grid item md={4} sm={4} xs={12}>
                    <label style={{ textAlign: "left" }}>ตั้งแต่วันที่ </label>
                    <label
                      style={{
                        textAlign: "left",
                        marginLeft: "0.5rem",
                        borderBottom: "1px dashed",
                      }}
                    >
                      {this.formattedDate(this.state.startdate).formattedDateLeave}
                    </label>
                  </Grid>
                  <Grid item md={4} sm={4} xs={12}>
                    <label style={{ textAlign: "left" }}>ถึงวันที่ </label>
                    <label
                      style={{
                        textAlign: "left",
                        marginLeft: "0.5rem",
                        borderBottom: "1px dashed",
                      }}
                    >
                      {this.formattedDate(this.state.enddate).formattedDateLeave}
                    </label>
                  </Grid>
                  <Grid item md={4} sm={4} xs={8}>
                    <label style={{ textAlign: "left" }}>มีกำหนด</label>
                    <label
                      style={{
                        textAlign: "left",
                        marginLeft: "0.5rem",
                        marginRight: "0.5rem",
                        borderBottom: "1px dashed",
                      }}
                    >
                      {this.state.leaveDay}
                    </label>
                    <label style={{ textAlign: "left" }}>วัน</label>
                  </Grid>
                  <Grid item md={12} sm={6} xs={12}>
                    <label style={{ textAlign: "left" }}>
                      ครั้งสุดท้ายข้าพเจ้าได้{" "}
                      {this.state.latest_leavetype === "ลาพักผ่อน" ? (
                        <>
                          <CheckBoxOutlinedIcon style={{ verticalAlign: "top" }} /> ลาพักผ่อน{" "}
                        </>
                      ) : (
                        <>
                          <CheckBoxOutlineBlankOutlinedIcon style={{ verticalAlign: "top" }} /> ลาพักผ่อน{" "}
                        </>
                      )}
                      {this.state.latest_leavetype === "ลากิจส่วนตัว" ? (
                        <>
                          <CheckBoxOutlinedIcon style={{ verticalAlign: "top" }} /> ลากิจส่วนตัว{" "}
                        </>
                      ) : (
                        <>
                          <CheckBoxOutlineBlankOutlinedIcon style={{ verticalAlign: "top" }} /> ลากิจส่วนตัว{" "}
                        </>
                      )}
                      {this.state.latest_leavetype === "ลาป่วย" ? (
                        <>
                          <CheckBoxOutlinedIcon style={{ verticalAlign: "top" }} /> ลาป่วย{" "}
                        </>
                      ) : (
                        <>
                          <CheckBoxOutlineBlankOutlinedIcon style={{ verticalAlign: "top" }} /> ลาป่วย{" "}
                        </>
                      )}
                    </label>
                  </Grid>
                  <Grid item md={4} sm={4} xs={12}>
                    <label style={{ textAlign: "left" }}>ตั้งแต่วันที่ </label>
                    <label
                      style={{
                        textAlign: "left",
                        marginLeft: "0.5rem",
                        borderBottom: "1px dashed",
                      }}
                    >
                      {this.formattedDate(this.state.latest_startdate).formattedDateLeave}
                    </label>
                  </Grid>
                  <Grid item md={4} sm={4} xs={12}>
                    <label style={{ textAlign: "left" }}>ถึงวันที่ </label>
                    <label
                      style={{
                        textAlign: "left",
                        marginLeft: "0.5rem",
                        borderBottom: "1px dashed",
                      }}
                    >
                      {this.formattedDate(this.state.latest_enddate).formattedDateLeave}
                    </label>
                  </Grid>
                  <Grid item md={4} sm={4} xs={8}>
                    <label style={{ textAlign: "left" }}>มีกำหนด</label>
                    <label
                      style={{
                        textAlign: "left",
                        marginLeft: "0.5rem",
                        marginRight: "0.5rem",
                        borderBottom: "1px dashed",
                      }}
                    >
                      {this.state.latest_daydiff ? this.state.latest_daydiff : "-"}
                    </label>
                    <label style={{ textAlign: "left" }}>วัน</label>
                  </Grid>
                  <Grid item xs={12}>
                    <label
                      style={{
                        textAlign: "left",
                      }}
                    >
                      ในระหว่างลาครั้งนี้ติดต่อข้าพเจ้าได้ที่{" "}
                    </label>
                    <label
                      style={{
                        textAlign: "left",
                        borderBottom: "1px dashed",
                        width: "90%",
                      }}
                    >
                      {`${this.state.address_detail ? this.state.address_detail : ""}  ${
                        this.state.sub_district ? `ตำบล${this.state.sub_district}` : ""
                      } ${this.state.district ? `อำเภอ${this.state.district}` : ""} ${this.state.province ? `จังหวัด${this.state.province}` : ""} ${
                        this.state.zip_code ? this.state.zip_code : ""
                      }`}
                    </label>
                  </Grid>
                  <Grid item md={4} sm={6} xs={12}>
                    <label
                      style={{
                        textAlign: "left",
                      }}
                    >
                      โทรศัพท์{" "}
                    </label>
                    <label
                      style={{
                        textAlign: "left",
                        borderBottom: "1px dashed",
                      }}
                    >
                      {this.state.telephone ? this.state.telephone : "-"}
                    </label>
                  </Grid>
                  <Grid item md={8} sm={6} xs={12}>
                    <label
                      style={{
                        textAlign: "left",
                      }}
                    >
                      อีเมล{" "}
                    </label>
                    <label
                      style={{
                        textAlign: "left",
                        borderBottom: "1px dashed",
                      }}
                    >
                      {this.state.email ? this.state.email : "-"}
                    </label>
                  </Grid>
                </Grid>
                <Grid container sx={{ padding: "0.5rem", justifyContent: "center" }} spacing={1}>
                  <Grid item md={5} sm={6} xs={12}></Grid>
                  <Grid
                    item
                    md={7}
                    sm={6}
                    xs={12}
                    style={{
                      display: "flex",
                      flexDirection: "column",
                      alignItems: "center",
                    }}
                  >
                    <label style={{ marginBottom: "0.3rem" }}>
                      (ลงชื่อ)
                      <img
                        style={{
                          marginLeft: "0.5rem",
                          borderBottom: "1px dashed",
                        }}
                        src={this.state.employeeSignature}
                        width="100rem"
                        height="40rem"
                      />
                    </label>
                    <label style={{ marginBottom: "0.5rem" }}>
                      ({" "}
                      {`${this.state.employeeData?.prefix_name ? this.state.employeeData?.prefix_name : ""}${this.state.first_name} ${
                        this.state.last_name
                      }`}{" "}
                      )
                    </label>
                    <label>
                      ตำแหน่ง
                      <label
                        style={{
                          marginLeft: "0.3rem",
                          borderBottom: "1px dashed",
                        }}
                      >
                        {`${this.state.employeeData?.position_name ? this.state.employeeData?.position_name : ""} `}
                      </label>
                    </label>
                  </Grid>
                </Grid>
                <Grid container sx={{ padding: "1.5rem" }} spacing={1}>
                  <Grid item md={6} sm={6} xs={12}>
                    <label
                      style={{
                        fontSize: "14px",
                        display: "flex",
                        justifyContent: "center",
                      }}
                    >
                      สถิติการลาในปีงบประมาณนี้
                    </label>
                    <div style={{ display: "flex", flexDirection: "column" }}>
                      <div
                        style={{
                          display: "flex",
                          justifyContent: "space-between",
                        }}
                      >
                        <label style={{ width: "20%", textAlign: "center" }}>ประเภทลา</label>
                        <label style={{ width: "20%", textAlign: "center" }}>ลามาแล้ว</label>
                        <label style={{ width: "20%", textAlign: "center" }}>ลาครั้งนี้</label>
                        <label style={{ width: "20%", textAlign: "center" }}>รวมเป็น</label>
                      </div>
                      <div
                        style={{
                          display: "flex",
                          justifyContent: "space-between",
                        }}
                      >
                        <label style={{ width: "20%", textAlign: "center" }}>ป่วย</label>
                        <label style={{ width: "20%", textAlign: "center" }}>{this.state.sumSickLeave} วัน</label>
                        <label style={{ width: "20%", textAlign: "center" }}>
                          {this.state.leave_type === "ลาป่วย" ? <span>{this.state.leaveDay} วัน</span> : <span>0 วัน</span>}
                        </label>
                        <label style={{ width: "20%", textAlign: "center" }}>{this.state.totalSickLeave} วัน</label>
                      </div>
                    </div>
                    <div
                      style={{
                        display: "flex",
                        justifyContent: "space-between",
                      }}
                    >
                      <label style={{ width: "20%", textAlign: "center" }}>กิจส่วนตัว</label>
                      <label style={{ width: "20%", textAlign: "center" }}>{this.state.sumPersonalLeave} วัน</label>
                      <label style={{ width: "20%", textAlign: "center" }}>
                        {this.state.leave_type === "ลากิจส่วนตัว" ? <span>{this.state.leaveDay} วัน</span> : <span>0 วัน</span>}
                      </label>
                      <label style={{ width: "20%", textAlign: "center" }}>{this.state.totalPersonalLeave} วัน</label>
                    </div>
                    <div
                      style={{
                        display: "flex",
                        justifyContent: "space-between",
                      }}
                    >
                      <label style={{ width: "20%", textAlign: "center" }}>พักผ่อน</label>
                      <label style={{ width: "20%", textAlign: "center" }}>{this.state.sumVationLeave} วัน</label>
                      <label style={{ width: "20%", textAlign: "center" }}>
                        {this.state.leave_type === "ลาพักผ่อน" ? <span>{this.state.leaveDay} วัน</span> : <span>0 วัน</span>}
                      </label>
                      <label style={{ width: "20%", textAlign: "center" }}>{this.state.totalVationLeave} วัน</label>
                    </div>
                  </Grid>
                  <Grid
                    item
                    md={5}
                    sm={6}
                    xs={12}
                    style={{
                      display: "flex",
                      flexDirection: "column",
                      alignItems: "center",
                    }}
                  >
                    <label
                      style={{
                        fontSize: "14px",
                        marginBottom: "0.5rem",
                      }}
                    >
                      ความเห็นของผู้บังคับบัญชา
                    </label>
                    <label
                      style={{
                        marginBottom: "0.5rem",
                      }}
                    >
                      {this.state.lead_approve === true ? (
                        <>
                          <CheckBoxOutlinedIcon style={{ verticalAlign: "top" }} /> เห็นควรอนุญาต{" "}
                        </>
                      ) : (
                        <>
                          <CheckBoxOutlineBlankOutlinedIcon style={{ verticalAlign: "top" }} /> เห็นควรอนุญาต{" "}
                        </>
                      )}
                      {this.state.lead_approve === false ? (
                        <>
                          <CheckBoxOutlinedIcon style={{ verticalAlign: "top" }} /> ไม่เห็นควรอนุญาต{" "}
                        </>
                      ) : (
                        <>
                          <CheckBoxOutlineBlankOutlinedIcon style={{ verticalAlign: "top" }} /> ไม่เห็นควรอนุญาต{" "}
                        </>
                      )}
                    </label>
                    <label
                      style={{
                        marginBottom: "0.5rem",
                        borderBottom: "1px dotted",
                      }}
                    >
                      {this.state.lead_reason}
                    </label>
                    <label
                      style={{
                        marginBottom: "0.5rem",
                      }}
                    >
                      .........................................................
                    </label>
                    <label
                      style={{
                        marginBottom: "0.5rem",
                      }}
                    >
                      (ลงชื่อ)
                      {this.state.leadSignature ? (
                        <img
                          style={{
                            marginLeft: "0.5rem",
                            borderBottom: "1px dotted",
                          }}
                          src={this.state.leadSignature}
                          width="100rem"
                          height="40rem"
                        />
                      ) : (
                        "................................................................"
                      )}
                    </label>
                    <label
                      style={{
                        marginBottom: "0.5rem",
                      }}
                    >
                      ({" "}
                      {`${this.state.leadData?.prefix_name ? this.state.leadData?.prefix_name : ""}${
                        this.state.leadData?.first_name ? this.state.leadData?.first_name : "         "
                      } ${this.state.leadData?.last_name ? this.state.leadData?.last_name : "         "}`}{" "}
                      )
                    </label>
                    <label
                      style={{
                        marginBottom: "0.5rem",
                      }}
                    >
                      ตำแหน่ง{" "}
                      <label
                        style={
                          {
                            //   marginLeft: "0.3rem",
                            // borderBottom: "1px dotted",
                          }
                        }
                      >
                        {`${
                          this.state.leadData?.position_name
                            ? this.state.leadData?.position_name
                            : "........................................................................."
                        } `}
                      </label>
                    </label>
                  </Grid>
                  <Grid
                    item
                    md={6}
                    sm={6}
                    xs={12}
                    style={{
                      display: "flex",
                      flexDirection: "column",
                      alignItems: "center",
                    }}
                  >
                    <label
                      style={{
                        marginBottom: "0.5rem",
                      }}
                    >
                      (ลงชื่อ)
                      {this.state.adminofficerSignature ? (
                        <img
                          style={{
                            marginLeft: "0.5rem",
                            borderBottom: "1px dotted",
                          }}
                          src={this.state.adminofficerSignature}
                          width="100rem"
                          height="40rem"
                        />
                      ) : (
                        "................................................................"
                      )}
                      ผู้ตรวจสอบ
                    </label>
                    <label
                      style={{
                        marginBottom: "0.5rem",
                      }}
                    >
                      ({" "}
                      {`${this.state.adminofficerData?.prefix_name ? this.state.adminofficerData?.prefix_name : ""}${
                        this.state.adminofficerData?.first_name ? this.state.adminofficerData?.first_name : "        "
                      } ${this.state.adminofficerData?.last_name ? this.state.adminofficerData?.last_name : "        "}`}{" "}
                      )
                    </label>
                    <label
                      style={{
                        marginBottom: "0.5rem",
                      }}
                    >
                      ตำแหน่ง{" "}
                      <label
                        style={
                          {
                            //   marginLeft: "0.3rem",
                            // borderBottom: "1px dotted",
                          }
                        }
                      >
                        {`${
                          this.state.adminofficerData?.position_name
                            ? this.state.adminofficerData?.position_name
                            : "......................................................................"
                        } `}
                      </label>
                    </label>
                    <label
                      style={{
                        marginBottom: "0.5rem",
                      }}
                    >
                      {this.formattedDate(this.state.adminofficer_examine_date).formattedDate}
                    </label>
                  </Grid>
                </Grid>
                <Grid container sx={{ padding: "1rem" }} spacing={1}>
                  <Grid
                    item
                    md={6}
                    sm={6}
                    xs={12}
                    style={{
                      display: "flex",
                      flexDirection: "column",
                      alignItems: "center",
                    }}
                  >
                    <label
                      style={{
                        fontSize: "14px",
                        marginBottom: "0.5rem",
                      }}
                    >
                      ความเห็นของผู้อำนวยการฯ
                    </label>
                    <label
                      style={{
                        marginBottom: "0.5rem",
                      }}
                    >
                      {this.state.director_approve === true ? (
                        <>
                          <CheckBoxOutlinedIcon style={{ verticalAlign: "top" }} /> เห็นควรอนุญาต{" "}
                        </>
                      ) : (
                        <>
                          <CheckBoxOutlineBlankOutlinedIcon style={{ verticalAlign: "top" }} /> เห็นควรอนุญาต{" "}
                        </>
                      )}
                      {this.state.director_approve === false ? (
                        <>
                          <CheckBoxOutlinedIcon style={{ verticalAlign: "top" }} /> ไม่เห็นควรอนุญาต{" "}
                        </>
                      ) : (
                        <>
                          <CheckBoxOutlineBlankOutlinedIcon style={{ verticalAlign: "top" }} /> ไม่เห็นควรอนุญาต{" "}
                        </>
                      )}
                    </label>
                    <label
                      style={{
                        marginBottom: "0.5rem",
                        borderBottom: "1px dotted",
                      }}
                    >
                      {this.state.director_reason}
                    </label>
                    <label
                      style={{
                        marginBottom: "0.5rem",
                      }}
                    >
                      .........................................................
                    </label>
                    <label
                      style={{
                        marginBottom: "0.5rem",
                      }}
                    >
                      (ลงชื่อ)
                      {this.state.directorSignature ? (
                        <img
                          style={{
                            marginLeft: "0.5rem",
                            borderBottom: "1px dotted",
                          }}
                          src={this.state.directorSignature}
                          width="100rem"
                          height="40rem"
                        />
                      ) : (
                        "................................................................"
                      )}
                    </label>
                    <label
                      style={{
                        marginBottom: "0.5rem",
                      }}
                    >
                      ({" "}
                      {`${
                        this.state.directorData?.prefix_name
                          ? this.state.directorData?.prefix_name
                          : "........................................................................"
                      }${this.state.directorData?.first_name ? this.state.directorData?.first_name : "        "} ${
                        this.state.directorData?.last_name ? this.state.directorData?.last_name : "        "
                      }`}{" "}
                      )
                    </label>
                    <label
                      style={{
                        marginBottom: "0.5rem",
                      }}
                    >
                      ตำแหน่ง{" "}
                      <label
                        style={
                          {
                            //   marginLeft: "0.3rem",
                            // borderBottom: "1px dotted",
                          }
                        }
                      >
                        {`${
                          this.state.directorData?.position_name
                            ? this.state.directorData?.position_name
                            : "........................................................................."
                        } `}
                      </label>
                    </label>
                  </Grid>
                  <Grid
                    item
                    md={6}
                    sm={6}
                    xs={12}
                    style={{
                      display: "flex",
                      flexDirection: "column",
                      alignItems: "center",
                    }}
                  >
                    <label
                      style={{
                        fontSize: "14px",
                        marginBottom: "0.5rem",
                      }}
                    >
                      ความเห็นของนายกฯ
                    </label>
                    <label
                      style={{
                        marginBottom: "0.5rem",
                      }}
                    >
                      {this.state.president_approve === true ? (
                        <>
                          <CheckBoxOutlinedIcon style={{ verticalAlign: "top" }} /> อนุญาต{" "}
                        </>
                      ) : (
                        <>
                          <CheckBoxOutlineBlankOutlinedIcon style={{ verticalAlign: "top" }} /> อนุญาต{" "}
                        </>
                      )}
                      {this.state.president_approve === false ? (
                        <>
                          <CheckBoxOutlinedIcon style={{ verticalAlign: "top" }} /> ไม่อนุญาต{" "}
                        </>
                      ) : (
                        <>
                          <CheckBoxOutlineBlankOutlinedIcon style={{ verticalAlign: "top" }} /> ไม่อนุญาต{" "}
                        </>
                      )}
                    </label>
                    <label
                      style={{
                        marginBottom: "0.5rem",
                        borderBottom: "1px dotted",
                      }}
                    >
                      {this.state.president_reason}
                    </label>
                    <label
                      style={{
                        marginBottom: "0.5rem",
                      }}
                    >
                      .........................................................
                    </label>
                    <label
                      style={{
                        marginBottom: "0.5rem",
                      }}
                    >
                      (ลงชื่อ)
                      {this.state.presidentSignature ? (
                        <img
                          style={{
                            marginLeft: "0.5rem",
                            borderBottom: "1px dotted",
                          }}
                          src={this.state.presidentSignature}
                          width="100rem"
                          height="40rem"
                        />
                      ) : (
                        "................................................................"
                      )}
                    </label>
                    <label
                      style={{
                        marginBottom: "0.5rem",
                      }}
                    >
                      ({" "}
                      {`${
                        this.state.presidentData?.prefix_name
                          ? this.state.presidentData?.prefix_name
                          : "........................................................................"
                      }${this.state.presidentData?.first_name ? this.state.presidentData?.first_name : ""} ${
                        this.state.presidentData?.last_name ? this.state.presidentData?.last_name : ""
                      }`}
                      )
                    </label>
                    <label
                      style={{
                        marginBottom: "0.5rem",
                      }}
                    >
                      ตำแหน่ง{" "}
                      <label
                        style={
                          {
                            //   marginLeft: "0.3rem",
                            // borderBottom: "1px dotted",
                          }
                        }
                      >
                        {`${
                          this.state.presidentData?.position_name
                            ? this.state.presidentData?.position_name
                            : "........................................................................."
                        } `}
                      </label>
                    </label>
                  </Grid>
                </Grid>
                <Grid container spacing={1} justifyContent="center" alignItems="center">
                  {/* <Grid item md={5} sm={3} xs={3}></Grid> */}
                  <Grid item>
                    <Button fullWidth color="error" variant="contained" component={Link} to="/leave" sx={{ margin: 2 }}>
                      ปิด
                    </Button>
                  </Grid>
                  {/* <Grid item md={5} sm={3} xs={3}></Grid> */}
                </Grid>
              </Card>
            </Box>
          </Paper>
          <ExportReport onData={this._fetchData} />
        </div>
      </div>
    );
  }
}

export default Detail;
