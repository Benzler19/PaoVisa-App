import React from "react";
import Resizer from "react-image-file-resizer";
import { triggerBase64Download } from "react-base64-downloader";
import {
  Paper,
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
  RadioGroup,
  FormControlLabel,
  Radio,
} from "@mui/material";
import CheckBoxOutlineBlankOutlinedIcon from "@mui/icons-material/CheckBoxOutlineBlankOutlined";
import CheckBoxOutlinedIcon from "@mui/icons-material/CheckBoxOutlined";
import FileDownloadIcon from "@mui/icons-material/FileDownload";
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
  CancelModel,
  AttachmentModel,
  PositionModel,
  BureausModel,
  PrefixModel,
} from "../../models";
import { ContactEmergency } from "@mui/icons-material";
import dateFormat from "../../utils/date-format";
import { ConfirmPasswordDialog } from "../../component/customComponent";
const leave_model = new LeaveModel();
const status_model = new DocumentStatusModel();
const employee_model = new EmployeeModel();
const assignment_model = new AssignmentModel();
const contact_model = new ContactModel();
const cancel_model = new CancelModel();
const attachment_model = new AttachmentModel();
const position_model = new PositionModel();
const bureaus_model = new BureausModel();
const prefix_model = new PrefixModel();
let user_local = localStorage.getItem("session-user");
const { employee_table_uuid: director_table_uuid } = JSON.parse(user_local);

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
      isConfirmDialogOpen: false,
    };
  }

  async componentDidMount() {
    this._fetchData();
    try {
      const cancelData = await status_model.InitialDataStatusCancel();
      const status_cancel = cancelData[0].document_status_table_uuid;
      this.setState({
        status_cancel,
      });
    } catch (error) {}
  }
  _fetchData = (params = { pagination: this.state.pagination }) =>
    this.setState({ loading: true }, async () => {
      let { code } = this.props.match.params;
      let leave = await leave_model.getLeaveTableById({
        primaryKey: code,
      });
      const {
        leave_table_uuid,
        leave_type_table_uuid,
        leave_type,
        startdate,
        enddate,
        starttime,
        endtime,
        employee_table_uuid,
        employee_type,
        position_table_uuid,
        bureaus_table_uuid,
        prefix_table_uuid,
        first_name,
        last_name,
        description,
        document_status_table_uuid,
        status_name,
        status_code,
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
      let cancel = await cancel_model.getCancelTableByLeave({
        primaryKey: leave_table_uuid,
      });
      const { cancel_table_uuid, new_startdate, new_enddate, new_starttime, new_endtime, new_daydiff, cancel_description } = cancel;
    
      let contact = await contact_model.getContactTableByLeave({
        primaryKey: leave.contact_table_uuid,
      });
      const uuid = [leave.employee_table_uuid, leave.lead_name, leave.adminofficer_name, director_table_uuid, leave.president_name];
      attachment_model.getAttachmentBySignature = async (refUuidArray) => {
        const attachments = [];
        for (const refUuid of refUuidArray) {
          const attachment = await attachment_model.getAttachmentTableBySignature({ ref_uuid: refUuid });
          attachments.push({ ref_uuid: refUuid, attachment });
        }
        return attachments;
      };
      employee_model.getEmployeeById = async (uuidArray) => {
        const employees = [];
        for (const refUuid of uuidArray) {
          const employee = await employee_model.getEmployeeTableById({ primaryKey: refUuid });
          employees.push({ primaryKey: refUuid, employee });
        }
        return employees;
      };
      const contactData = contact.error ? "" : contact;
      let employee = await employee_model.getEmployeeById(uuid);
      let attachment = await attachment_model.getAttachmentBySignature(uuid);
      this.setState({
        status_name,
        status_code,
        leave_table_uuid,
        leave_type_table_uuid,
        leave_type,
        startdate,
        enddate,
        starttime,
        endtime,
        employee_table_uuid,
        employee_type,
        position_table_uuid,
        bureaus_table_uuid,
        prefix_table_uuid,
        first_name,
        last_name,
        document_status_table_uuid,
        description,
        leaveDay,
        lead_approve,
        adminofficer_examine_date,
        director_approve,
        president_approve,
        assignment_table_uuid,
        employee_assignment_uuid,
        assignment_name,
        assignment_date,
        assignment_description,
        contact_table_uuid,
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
        director_reason: "",
        president_name,
        president_reason,
        created_date,
        cancel_table_uuid,
        new_startdate,
        new_enddate,
        new_starttime,
        new_endtime,
        cancel_description,
        new_daydiff,
        // sumdaydiff,
        // totalDayLeave,
       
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
        employeeSignature: attachment[0].attachment.file_content,
        leadSignature: attachment[1].attachment.file_content,
        adminofficerSignature: attachment[2].attachment.file_content,
        directorSignature: attachment[3].attachment.file_content,
        employeeData: employee[0].error ? "" : employee[0].employee,
        leadData: employee[1].employee.error ? "" : employee[1].employee,
        adminofficerData: employee[2].employee.error ? "" : employee[2].employee,
        directorData: employee[3].employee.error ? "" : employee[3].employee,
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
      const month = date.toLocaleString("default", { month: "long" });
      const year = date.getFullYear();
      const formattedDate = `วันที่ ${day} เดือน ${month} พ.ศ. ${year + 543}`;
      const formattedDateLeave = `${day} ${month} พ.ศ. ${year + 543}`;
      return { formattedDate, formattedDateLeave };
    }
  };

  handleRadioDirector = async (event) => {
    const directorSelected = event.target.value;
    try {
      const statusdirectorapprove = await status_model.InitialDataStatusDirectorApprove();
      const statusdirectordisapproval = await status_model.InitialDataStatusDirectorDisapproval();
      const statuscomplete = await status_model.InitialDataStatusComplete();
      let directorApprove = "";
      let directorDisapproval = "";
      if (this.state.employee_type === 1) {
        directorApprove = directorSelected === "approve" ? statuscomplete[0].document_status_table_uuid : "";
        directorDisapproval = directorSelected === "disapproval" ? statuscomplete[0].document_status_table_uuid : "";
      } else {
        directorApprove = directorSelected === "approve" ? statusdirectorapprove[0].document_status_table_uuid : "";
        directorDisapproval = directorSelected === "disapproval" ? statusdirectordisapproval[0].document_status_table_uuid : "";
      }
      this.setState({
        directorSelected,
        document_status_table_uuid: directorApprove || directorDisapproval,
      });
    } catch (error) {}
  };

  _onSubmitSuccess = async (e) => {
    const { history } = this.props;
    let director_approve;

    if (this.state.directorSelected === "approve") {
      director_approve = true;
    } else if (this.state.directorSelected === "disapproval") {
      director_approve = false;
    }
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
      day_diff: this.state.leaveDay,
      adminofficer_examine_date: this.state.adminofficer_examine_date,
      lead_name: this.state.lead_name,
      adminofficer_name: this.state.adminofficer_name,
      director_name: director_table_uuid,
      lead_approve: this.state.lead_approve,
      director_approve: director_approve,
      contact_table_uuid: this.state.contact_table_uuid,
    };
console.log('LeaveObject', LeaveObject)
    try {
      const res = await leave_model.editLeaveTable(LeaveObject);
      console.log('res', res)
      if (!res.error) {
        Swal.fire({
          title: "ลงความเห็นเสร็จสิ้น !",
          text: "",
          icon: "success",
          showConfirmButton: false,
          timer: 1500,
        }).then(() => {
          history.push("/w-director");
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
  };

  _onSubmit = async (e) => {
    if (!this.state.director_reason || !this.state.directorSelected) {
      Swal.fire({
        title: "เกิดข้อผิดพลาด!",
        text: "กรุณาลงความเห็น",
        icon: "warning",
      });
      return;
    }
    Swal.fire({
      title: "คุณแน่ใจหรือไม่ ?",
      text: "ยืนยันลงความเห็น",
      icon: "warning",
      showCancelButton: true,
    }).then(({ value }) => {
      if (value) {
        this.setState({ isConfirmDialogOpen: true, loading: true });
      }
    });
  };

  handleCloseConfirmDialog = () => {
    this.setState({
      isConfirmDialogOpen: false,
    });
  };

  render() {
    const { directorSelected, isConfirmDialogOpen } = this.state;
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
                    <label style={{ textAlign: "left" }}>........................</label>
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
                      {`${this.state.employeeData ? this.state.employeeData.prefix_name : ""}${
                        this.state.employeeData ? this.state.employeeData.first_name : ""
                      } ${this.state.employeeData ? this.state.employeeData.last_name : ""}`}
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
                       {`${this.state.employeeData ? this.state.employeeData.position_name : ""} `}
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
                      {`${this.state.employeeData ? this.state.employeeData.bureaus_name : ""} `}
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
                  <Grid item md={4} sm={4} xs={12}>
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
                      {`${this.state.addressData ? this.state.addressData.address_detail : ""} ตำบล${
                        this.state.addressData ? this.state.addressData.name_th : ""
                      } อำเภอ${this.state.addressData ? this.state.addressData.district_name_th : ""} จังหวัด${this.state.addressData ? this.state.addressData.name : ""} ${this.state.addressData ? this.state.addressData.zip_code : ""}`}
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
                    {this.state.contactData ? this.state.contactData.contact_telephone : "-"}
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
                      {this.state.contactData ? this.state.contactData.contact_email : "-"}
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
                      {this.state.employeeSignature ? (
                        <img
                          style={{
                            marginLeft: "0.5rem",
                            borderBottom: "1px dotted",
                          }}
                          src={this.state.employeeSignature}
                          width="100rem"
                          height="40rem"
                        />
                      ) : (
                        "................................................................"
                      )}
                    </label>
                    <label style={{ marginBottom: "0.5rem" }}>
                      ({" "}
                      {`${this.state.employeeData ? this.state.employeeData.prefix_name : ""}${
                        this.state.employeeData ? this.state.employeeData.first_name : ""
                      } ${this.state.employeeData ? this.state.employeeData.last_name : ""}`}{" "}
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
                         {`${this.state.employeeData ? this.state.employeeData.position_name : ""} `}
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
                      {`${this.state.leadData ? this.state.leadData.prefix_name : ""}${this.state.leadData ? this.state.leadData.first_name : ""} ${
                        this.state.leadData ? this.state.leadData.last_name : ""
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
                          this.state.leadData
                            ? this.state.leadData.position_name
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
                      {`${this.state.adminofficerData ? this.state.adminofficerData.prefix_name : ""}${
                        this.state.adminofficerData ? this.state.adminofficerData.first_name : ""
                      } ${this.state.adminofficerData ? this.state.adminofficerData.last_name : ""}`}{" "}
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
                          this.state.adminofficerData
                            ? this.state.adminofficerData.position_name
                            : "........................................................................."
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
                    <RadioGroup
                      row
                      name="use-radio-group"
                      defaultValue=""
                      value={directorSelected || ""}
                      onChange={this.handleRadioDirector}
                      id="required"
                      size="small"
                    >
                      <FormControlLabel
                        value="approve"
                        label={<span style={{ fontSize: "12px" }}>เห็นควรอนุญาต</span>}
                        control={
                          <Radio
                            sx={{
                              "& .MuiSvgIcon-root": {
                                fontSize: 18,
                              },
                            }}
                          />
                        }
                      />
                      <FormControlLabel
                        value="disapproval"
                        label={<span style={{ fontSize: "12px" }}>ไม่เห็นควรอนุญาต</span>}
                        control={
                          <Radio
                            sx={{
                              "& .MuiSvgIcon-root": {
                                fontSize: 18,
                              },
                            }}
                          />
                        }
                      />
                    </RadioGroup>
                    <TextField
                      style={{ marginTop: ".5rem", fontSize: "12px", width: "70%" }}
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
                      inputProps={{ style: { fontSize: "12px" } }}
                      multiline
                      rows={3}
                    />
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
                      {`${this.state.directorData ? this.state.directorData.prefix_name : ""}${
                        this.state.directorData ? this.state.directorData.first_name : ""
                      } ${this.state.directorData ? this.state.directorData.last_name : ""}`}{" "}
                      )
                    </label>
                    <label
                      style={{
                        marginBottom: "0.5rem",
                      }}
                    >
                      ตำแหน่ง{" "}
                      <label
                        style={{
                          //   marginLeft: "0.3rem",
                          borderBottom: "1px dashed",
                        }}
                      >
                       {`${
                          this.state.directorData
                            ? this.state.directorData.position_name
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
                      }}
                    >
                      .....................................................
                    </label>
                    <label
                      style={{
                        marginBottom: "0.5rem",
                      }}
                    >
                      .....................................................
                    </label>
                    <label
                      style={{
                        marginBottom: "0.5rem",
                      }}
                    >
                      (ลงชื่อ) .....................................................
                    </label>

                    <label
                      style={{
                        marginBottom: "0.5rem",
                      }}
                    >
                      ตำแหน่ง ...............................................
                      {/* {`${
                        this.state.position_table_uuid
                          ? this.getPositionLabel()
                          : ""
                      } `} */}
                    </label>
                  </Grid>
                </Grid>
                <Grid container spacing={1} justifyContent="center" alignItems="center">
                  <Grid item>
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
                  <Grid item>
                    <Button fullWidth color="error" variant="contained" component={Link} to="/w-director" sx={{ margin: 2 }}>
                      ปิด
                    </Button>
                  </Grid>
                </Grid>
              </Card>
            </Box>
          </Paper>
          {isConfirmDialogOpen && (
            <ConfirmPasswordDialog open={true} onClose={this.handleCloseConfirmDialog} onSubmitSuccess={this._onSubmitSuccess} />
          )}
        </div>
      </div>
    );
  }
}

export default Detail;
