import React from "react";
import Resizer from "react-image-file-resizer";
import { triggerBase64Download } from "react-base64-downloader";
import {
  Paper,
  Button,
  IconButton,
  Grid,
  Box,
  Card,
  Dialog,
  DialogActions,
  DialogContent,
  DialogContentText,
  DialogTitle,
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
import { AttachFile, ContactEmergency } from "@mui/icons-material";
import dateFormat from "../../utils/date-format";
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
const attachment_model = new AttachmentModel();
const position_model = new PositionModel();
const bureaus_model = new BureausModel();
const prefix_model = new PrefixModel();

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
      let leavetypeDropDown = await leave_model.getLeaveTypeDropDown();
      let employeeDropDown = await employee_model.getEmployeeDropDown();
      let positionDropDown = await position_model.getPositionDropdown();
      let bureausDropDown = await bureaus_model.getBureausDropdown();
      let prefixDropDown = await prefix_model.getPrefixDropdown();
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
      } = leave;
      console.log("created_date", leave.created_date);
      const year = new Date(leave.startdate).getFullYear();
      const { sumVationLeave, sumPersonalLeave, sumSickLeave } =
        await leave_model.initialDataDayOfLeave({
          primaryKey: employee_table_uuid,
          year: year,
          startdate: startdate,
        });
      console.log("sumSickLeave", sumSickLeave);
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
        startdate: startdate,
      });
      const {
        startdate: latest_startdate,
        enddate: latest_enddate,
        leave_type: latest_leavetype,
        day_diff: latest_daydiff,
      } = latestLeave;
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
        primaryKey: leave_table_uuid,
      });
      const {
        contact_table_uuid,
        address_table_uuid,
        contact_telephone,
        contact_email,
      } = contact;
      let address = await address_model.getAddressTableById({
        primaryKey: address_table_uuid,
      });
      const {
        address_detail,
        province_table_id,
        district_table_id,
        sub_district_table_id,
      } = address;
      let cancel = await cancel_model.getCancelTableByLeave({
        primaryKey: leave_table_uuid,
      });
      const {
        cancel_table_uuid,
        new_startdate,
        new_enddate,
        new_starttime,
        new_endtime,
        new_daydiff,
        cancel_description,
      } = cancel;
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
      let attachment = await attachment_model.getAttachmentTableByLeave({
        ref_uuid: code,
      });
      let signature = await attachment_model.getAttachmentTableBySignature({
        ref_uuid: employee_table_uuid,
      });
      let signatureLead = await attachment_model.getAttachmentTableBySignature({
        ref_uuid: lead_name,
      });
      let employeeLead = await employee_model.getEmployeeTableById({
        primaryKey: lead_name,
      });
      let signatureAdmin = await attachment_model.getAttachmentTableBySignature(
        {
          ref_uuid: adminofficer_name,
        }
      );
      let employeeAdmin = await employee_model.getEmployeeTableById({
        primaryKey: adminofficer_name,
      });
      let signatureDirector =
        await attachment_model.getAttachmentTableBySignature({
          ref_uuid: director_name,
        });
      let employeeDirector = await employee_model.getEmployeeTableById({
        primaryKey: director_name,
      });
      let signaturePresident =
        await attachment_model.getAttachmentTableBySignature({
          ref_uuid: president_name,
        });
      let employeePresident = await employee_model.getEmployeeTableById({
        primaryKey: president_name,
      });
      this.setState({
        EmployeeDropDown: employeeDropDown,
        LeaveTypeDropDown: leavetypeDropDown,
        prefixDropDown,
        positionDropDown,
        bureausDropDown,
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
        created_date,
        assignment_table_uuid,
        employee_assignment_uuid,
        assignment_name,
        assignment_date,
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
        signatureImage: signature.file_content,
        signatureLead: signatureLead.file_content,
        signatureAdmin: signatureAdmin.file_content,
        signatureDirector: signatureDirector.file_content,
        signaturePresident: signaturePresident.file_content,
        leadPrefix: employeeLead.prefix_table_uuid,
        leadFirstName: employeeLead.first_name,
        leadLastName: employeeLead.last_name,
        leadPosition: employeeLead.position_table_uuid,
        adminPrefix: employeeAdmin.prefix_table_uuid,
        adminFirstName: employeeAdmin.first_name,
        adminLastName: employeeAdmin.last_name,
        adminPosition: employeeAdmin.position_table_uuid,
        directorPrefix: employeeDirector.prefix_table_uuid,
        directorFirstName: employeeDirector.first_name,
        directorLastName: employeeDirector.last_name,
        directorPosition: employeeDirector.position_table_uuid,
        presidentPrefix: employeePresident.prefix_table_uuid,
        presidentFirstName: employeePresident.first_name,
        presidentLastName: employeePresident.last_name,
        presidentPosition: employeePresident.position_table_uuid,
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

  getProvinceLabel = () => {
    const selectedOption = this.state.province.find(
      (option) => option.value === this.state.province_table_id
    );
    return selectedOption ? selectedOption.label : "";
  };

  getDistrictLabel = () => {
    const selectedOption = this.state.district.find(
      (option) => option.value === this.state.district_table_id
    );
    return selectedOption ? selectedOption.label : "";
  };

  getSubDistrictLabel = () => {
    const selectedOption = this.state.sub_district.find(
      (option) => option.value === this.state.sub_district_table_id
    );
    return selectedOption ? selectedOption.label : "";
  };

  getPositionLabel = (position) => {
    const selectedOption = this.state.positionDropDown.find(
      (option) => option.value === position
    );
    return selectedOption ? selectedOption.label : "";
  };

  getBureausLabel = () => {
    const selectedOption = this.state.bureausDropDown.find(
      (option) => option.value === this.state.bureaus_table_uuid
    );
    return selectedOption ? selectedOption.label : "";
  };

  getPrefixLabel = (prefix) => {
    const selectedOption = this.state.prefixDropDown.find(
      (option) => option.value === prefix
    );
    return selectedOption ? selectedOption.label : "";
  };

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

  handleOpen = () => {
    this.setState({ open: true });
  };

  handleClose = () => {
    this.setState({ open: false });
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
                    <label style={{ textAlign: "left" }}>
                      เขียนที่ องค์การบริหารส่วนจังหวัดนครราชสีมา
                    </label>
                  </Grid>
                  <Grid item md={7} sm={6} xs={12}></Grid>
                  <Grid item md={5} sm={6} xs={12}>
                    <label
                      style={{
                        marginBottom: "0.5rem",
                      }}
                    >
                      {
                        this.formattedDate(this.state.created_date)
                          .formattedDate
                      }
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
                    <label style={{ textAlign: "left" }}>
                      {" "}
                      {this.state.leave_type}
                    </label>
                  </Grid>
                  <Grid item md={6} sm={6} xs={12}></Grid>
                  <Grid item md={6} sm={6} xs={12}>
                    <label style={{ textAlign: "left" }}>เรียน </label>
                    <label style={{ textAlign: "left" }}>
                      ........................................................................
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
                  <Grid item md={4.5} sm={6} xs={12}>
                    <label style={{ textAlign: "left", marginLeft: "5rem" }}>
                      ข้าพเจ้า{" "}
                    </label>
                    <label
                      style={{
                        textAlign: "left",
                        marginLeft: "0.5rem",
                        borderBottom: "1px dashed",
                      }}
                    >
                      {`${
                        this.state.prefix_table_uuid
                          ? this.getPrefixLabel(this.state.prefix_table_uuid)
                          : ""
                      }${this.state.first_name} ${this.state.last_name}`}
                    </label>
                  </Grid>
                  <Grid
                    item
                    md={7}
                    sm={6}
                    xs={12}
                    sx={{ marginRight: "0.5rem" }}
                  >
                    <label style={{ textAlign: "left" }}>ตำแหน่ง</label>
                    <label
                      style={{
                        textAlign: "left",
                        marginLeft: "0.5rem",
                        marginRight: "0.5rem",
                        borderBottom: "1px dashed",
                      }}
                    >
                      {`${
                        this.state.position_table_uuid
                          ? this.getPositionLabel(
                              this.state.position_table_uuid
                            )
                          : ""
                      } `}
                    </label>
                  </Grid>
                  <Grid
                    item
                    md={12}
                    sm={6}
                    xs={12}
                    sx={{ marginRight: "0.5rem" }}
                  >
                    <label style={{ textAlign: "left" }}>สังกัด</label>
                    <label
                      style={{
                        textAlign: "left",
                        marginLeft: "0.5rem",
                        marginRight: "0.5rem",
                        borderBottom: "1px dashed",
                      }}
                    >
                      {`${
                        this.state.bureaus_table_uuid
                          ? this.getBureausLabel()
                          : ""
                      } `}
                    </label>
                  </Grid>
                  <Grid item xs={12} sx={{ marginRight: "0.5rem" }}>
                    <label style={{ textAlign: "left" }}>
                      ขอลา{" "}
                      {this.state.leave_type === "ลาพักผ่อน" ? (
                        <>
                          <CheckBoxOutlinedIcon
                            style={{ verticalAlign: "top" }}
                          />{" "}
                          ลาพักผ่อน{" "}
                        </>
                      ) : (
                        <>
                          <CheckBoxOutlineBlankOutlinedIcon
                            style={{ verticalAlign: "top" }}
                          />{" "}
                          ลาพักผ่อน{" "}
                        </>
                      )}
                      {this.state.leave_type === "ลากิจส่วนตัว" ? (
                        <>
                          <CheckBoxOutlinedIcon
                            style={{ verticalAlign: "top" }}
                          />{" "}
                          ลากิจส่วนตัว{" "}
                        </>
                      ) : (
                        <>
                          <CheckBoxOutlineBlankOutlinedIcon
                            style={{ verticalAlign: "top" }}
                          />{" "}
                          ลากิจส่วนตัว{" "}
                        </>
                      )}
                      {this.state.leave_type === "ลาป่วย" ? (
                        <>
                          <CheckBoxOutlinedIcon
                            style={{ verticalAlign: "top" }}
                          />{" "}
                          ลาป่วย{" "}
                        </>
                      ) : (
                        <>
                          <CheckBoxOutlineBlankOutlinedIcon
                            style={{ verticalAlign: "top" }}
                          />{" "}
                          ลาป่วย{" "}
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
                          <DialogTitle id="alert-dialog-title">
                            {"ใบรับรองแพทย์"}
                          </DialogTitle>
                          <DialogContent>
                            <img src={this.state.base64StringFirst} />
                          </DialogContent>
                          <DialogActions>
                            <Button
                              onClick={() =>
                                triggerBase64Download(
                                  this.state.base64StringFirst,
                                  "ใบรับรองแพทย์"
                                )
                              }
                              color="primary"
                            >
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
                      {
                        this.formattedDate(this.state.startdate)
                          .formattedDateLeave
                      }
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
                      {
                        this.formattedDate(this.state.enddate)
                          .formattedDateLeave
                      }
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
                          <CheckBoxOutlinedIcon
                            style={{ verticalAlign: "top" }}
                          />{" "}
                          ลาพักผ่อน{" "}
                        </>
                      ) : (
                        <>
                          <CheckBoxOutlineBlankOutlinedIcon
                            style={{ verticalAlign: "top" }}
                          />{" "}
                          ลาพักผ่อน{" "}
                        </>
                      )}
                      {this.state.latest_leavetype === "ลากิจส่วนตัว" ? (
                        <>
                          <CheckBoxOutlinedIcon
                            style={{ verticalAlign: "top" }}
                          />{" "}
                          ลากิจส่วนตัว{" "}
                        </>
                      ) : (
                        <>
                          <CheckBoxOutlineBlankOutlinedIcon
                            style={{ verticalAlign: "top" }}
                          />{" "}
                          ลากิจส่วนตัว{" "}
                        </>
                      )}
                      {this.state.latest_leavetype === "ลาป่วย" ? (
                        <>
                          <CheckBoxOutlinedIcon
                            style={{ verticalAlign: "top" }}
                          />{" "}
                          ลาป่วย{" "}
                        </>
                      ) : (
                        <>
                          <CheckBoxOutlineBlankOutlinedIcon
                            style={{ verticalAlign: "top" }}
                          />{" "}
                          ลาป่วย{" "}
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
                      {
                        this.formattedDate(this.state.latest_startdate)
                          .formattedDateLeave
                      }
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
                      {
                        this.formattedDate(this.state.latest_enddate)
                          .formattedDateLeave
                      }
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
                      {this.state.latest_daydiff
                        ? this.state.latest_daydiff
                        : "-"}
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
                      {`${
                        this.state.address_detail
                          ? this.state.address_detail
                          : ""
                      }  ${
                        this.state.sub_district_table_id
                          ? `ตำบล ${this.getSubDistrictLabel()}`
                          : ""
                      } ${
                        this.state.district_table_id
                          ? `อำเภอ ${this.getDistrictLabel()}`
                          : ""
                      } ${
                        this.state.province_table_id
                          ? `จังหวัด ${this.getProvinceLabel()}`
                          : ""
                      } ${
                        this.state.zip_code.zip_code
                          ? this.state.zip_code.zip_code
                          : ""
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
                      {this.state.contact_telephone}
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
                      {this.state.contact_email}
                    </label>
                  </Grid>
                </Grid>
                <Grid
                  container
                  sx={{ padding: "0.5rem", justifyContent: "center" }}
                  spacing={1}
                >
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
                        src={this.state.signatureImage}
                        width="100rem"
                        height="40rem"
                      />
                    </label>
                    <label style={{ marginBottom: "0.5rem" }}>
                      ({" "}
                      {`${
                        this.state.prefix_table_uuid
                          ? this.getPrefixLabel(this.state.prefix_table_uuid)
                          : ""
                      }${this.state.first_name} ${this.state.last_name}`}{" "}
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
                        {`${
                          this.state.position_table_uuid
                            ? this.getPositionLabel(
                                this.state.position_table_uuid
                              )
                            : ""
                        } `}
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
                        <label style={{ width: "20%", textAlign: "center" }}>
                          ประเภทลา
                        </label>
                        <label style={{ width: "20%", textAlign: "center" }}>
                          ลามาแล้ว
                        </label>
                        <label style={{ width: "20%", textAlign: "center" }}>
                          ลาครั้งนี้
                        </label>
                        <label style={{ width: "20%", textAlign: "center" }}>
                          รวมเป็น
                        </label>
                      </div>
                      <div
                        style={{
                          display: "flex",
                          justifyContent: "space-between",
                        }}
                      >
                        <label style={{ width: "20%", textAlign: "center" }}>
                          ป่วย
                        </label>
                        <label style={{ width: "20%", textAlign: "center" }}>
                          {this.state.sumSickLeave} วัน
                        </label>
                        <label style={{ width: "20%", textAlign: "center" }}>
                          {this.state.leave_type === "ลาป่วย" ? (
                            <span>{this.state.leaveDay} วัน</span>
                          ) : (
                            <span>0 วัน</span>
                          )}
                        </label>
                        <label style={{ width: "20%", textAlign: "center" }}>
                          {this.state.totalSickLeave} วัน
                        </label>
                      </div>
                    </div>
                    <div
                      style={{
                        display: "flex",
                        justifyContent: "space-between",
                      }}
                    >
                      <label style={{ width: "20%", textAlign: "center" }}>
                        กิจส่วนตัว
                      </label>
                      <label style={{ width: "20%", textAlign: "center" }}>
                        {this.state.sumPersonalLeave} วัน
                      </label>
                      <label style={{ width: "20%", textAlign: "center" }}>
                        {this.state.leave_type === "ลากิจส่วนตัว" ? (
                          <span>{this.state.leaveDay} วัน</span>
                        ) : (
                          <span>0 วัน</span>
                        )}
                      </label>
                      <label style={{ width: "20%", textAlign: "center" }}>
                        {this.state.totalPersonalLeave} วัน
                      </label>
                    </div>
                    <div
                      style={{
                        display: "flex",
                        justifyContent: "space-between",
                      }}
                    >
                      <label style={{ width: "20%", textAlign: "center" }}>
                        พักผ่อน
                      </label>
                      <label style={{ width: "20%", textAlign: "center" }}>
                        {this.state.sumVationLeave} วัน
                      </label>
                      <label style={{ width: "20%", textAlign: "center" }}>
                        {this.state.leave_type === "ลาพักผ่อน" ? (
                          <span>{this.state.leaveDay} วัน</span>
                        ) : (
                          <span>0 วัน</span>
                        )}
                      </label>
                      <label style={{ width: "20%", textAlign: "center" }}>
                        {this.state.totalVationLeave} วัน
                      </label>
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
                          <CheckBoxOutlinedIcon
                            style={{ verticalAlign: "top" }}
                          />{" "}
                          อนุญาต{" "}
                        </>
                      ) : (
                        <>
                          <CheckBoxOutlineBlankOutlinedIcon
                            style={{ verticalAlign: "top" }}
                          />{" "}
                          อนุญาต{" "}
                        </>
                      )}
                      {this.state.lead_approve === false ? (
                        <>
                          <CheckBoxOutlinedIcon
                            style={{ verticalAlign: "top" }}
                          />{" "}
                          ไม่อนุญาต{" "}
                        </>
                      ) : (
                        <>
                          <CheckBoxOutlineBlankOutlinedIcon
                            style={{ verticalAlign: "top" }}
                          />{" "}
                          ไม่อนุญาต{" "}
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
                      {this.state.signatureLead ? (
                        <img
                          style={{
                            marginLeft: "0.5rem",
                            borderBottom: "1px dotted",
                          }}
                          src={this.state.signatureLead}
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
                        this.state.leadPrefix
                          ? this.getPrefixLabel(this.state.leadPrefix)
                          : "........................................................................"
                      }${
                        this.state.leadFirstName ? this.state.leadFirstName : ""
                      } ${
                        this.state.leadLastName ? this.state.leadLastName : ""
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
                          this.state.leadPosition
                            ? this.getPositionLabel(this.state.leadPosition)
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
                      {this.state.signatureAdmin ? (
                        <img
                          style={{
                            marginLeft: "0.5rem",
                            borderBottom: "1px dotted",
                          }}
                          src={this.state.signatureAdmin}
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
                      {`${
                        this.state.adminPrefix
                          ? this.getPrefixLabel(this.state.adminPrefix)
                          : ""
                      }${
                        this.state.adminFirstName
                          ? this.state.adminFirstName
                          : ""
                      } ${
                        this.state.adminLastName ? this.state.adminLastName : ""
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
                          this.state.adminPosition
                            ? this.getPositionLabel(this.state.adminPosition)
                            : "......................................................................"
                        } `}
                      </label>
                    </label>
                    <label
                      style={{
                        marginBottom: "0.5rem",
                      }}
                    >
                      {
                        this.formattedDate(this.state.adminofficer_examine_date)
                          .formattedDate
                      }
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
                          <CheckBoxOutlinedIcon
                            style={{ verticalAlign: "top" }}
                          />{" "}
                          อนุญาต{" "}
                        </>
                      ) : (
                        <>
                          <CheckBoxOutlineBlankOutlinedIcon
                            style={{ verticalAlign: "top" }}
                          />{" "}
                          อนุญาต{" "}
                        </>
                      )}
                      {this.state.director_approve === false ? (
                        <>
                          <CheckBoxOutlinedIcon
                            style={{ verticalAlign: "top" }}
                          />{" "}
                          ไม่อนุญาต{" "}
                        </>
                      ) : (
                        <>
                          <CheckBoxOutlineBlankOutlinedIcon
                            style={{ verticalAlign: "top" }}
                          />{" "}
                          ไม่อนุญาต{" "}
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
                      {this.state.signatureDirector ? (
                        <img
                          style={{
                            marginLeft: "0.5rem",
                            borderBottom: "1px dotted",
                          }}
                          src={this.state.signatureDirector}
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
                        this.state.directorPrefix
                          ? this.getPrefixLabel(this.state.directorPrefix)
                          : "........................................................................"
                      }${
                        this.state.directorFirstName
                          ? this.state.directorFirstName
                          : ""
                      } ${
                        this.state.directorLastName
                          ? this.state.directorLastName
                          : ""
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
                          this.state.directorPosition
                            ? this.getPositionLabel(this.state.directorPosition)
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
                          <CheckBoxOutlinedIcon
                            style={{ verticalAlign: "top" }}
                          />{" "}
                          อนุญาต{" "}
                        </>
                      ) : (
                        <>
                          <CheckBoxOutlineBlankOutlinedIcon
                            style={{ verticalAlign: "top" }}
                          />{" "}
                          อนุญาต{" "}
                        </>
                      )}
                      {this.state.president_approve === false ? (
                        <>
                          <CheckBoxOutlinedIcon
                            style={{ verticalAlign: "top" }}
                          />{" "}
                          ไม่อนุญาต{" "}
                        </>
                      ) : (
                        <>
                          <CheckBoxOutlineBlankOutlinedIcon
                            style={{ verticalAlign: "top" }}
                          />{" "}
                          ไม่อนุญาต{" "}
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
                      {this.state.signaturePresident ? (
                        <img
                          style={{
                            marginLeft: "0.5rem",
                            borderBottom: "1px dotted",
                          }}
                          src={this.state.signaturePresident}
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
                        this.state.presidentPrefix
                          ? this.getPrefixLabel(this.state.presidentPrefix)
                          : "........................................................................"
                      }${
                        this.state.presidentFirstName
                          ? this.state.presidentFirstName
                          : ""
                      } ${
                        this.state.presidentLastName
                          ? this.state.presidentLastName
                          : ""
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
                          this.state.presidentPosition
                            ? this.getPositionLabel(
                                this.state.presidentPosition
                              )
                            : "........................................................................."
                        } `}
                      </label>
                    </label>
                  </Grid>
                </Grid>
                <Grid
                  container
                  spacing={1}
                  justifyContent="center"
                  alignItems="center"
                >
                  {/* <Grid item md={5} sm={3} xs={3}></Grid> */}
                  <Grid item>
                    <Button
                      fullWidth
                      color="error"
                      variant="contained"
                      component={Link}
                      to="/leave"
                      sx={{ margin: 2 }}
                    >
                      ปิด
                    </Button>
                  </Grid>
                  {/* <Grid item md={5} sm={3} xs={3}></Grid> */}
                </Grid>
              </Card>
            </Box>
          </Paper>
        </div>
      </div>
    );
  }
}

export default Detail;
