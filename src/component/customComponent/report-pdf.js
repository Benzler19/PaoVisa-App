import React from "react";
import { Button } from "@mui/material";
import pdfMake from "pdfmake/build/pdfmake";
import pdfFonts from "pdfmake/build/vfs_fonts";
import bg from "../../assets/image/white-bg.png";
import unchecked from "../../assets/image/unchecked.png";
import checkbox from "../../assets/image/checkbox.png";
import { EmployeeModel, LeaveModel, AttachmentModel, ContactModel } from "../../models";
const employee_model = new EmployeeModel();
const leave_model = new LeaveModel();
const contact_model = new ContactModel();
const attachment_model = new AttachmentModel();

pdfMake.vfs = pdfFonts.pdfMake.vfs;
pdfMake.fonts = {
  Roboto: {
    normal: "Roboto-Regular.ttf",
    bold: "Roboto-Medium.ttf",
    italics: "Roboto-Italic.ttf",
    bolditalics: "Roboto-MediumItalic.ttf",
  },
  THSarabunNew: {
    normal: "THSarabunNew.ttf",
    bold: "THSarabunNew-Bold.ttf",
    italics: "THSarabunNew-Italic.ttf",
    bolditalics: "THSarabunNew-BoldItalic.ttf",
  },
  Fontello: {
    normal: "fontello.ttf",
    bold: "fontello.ttf",
    italics: "fontello.ttf",
    bolditalics: "fontello.ttf",
  },
};

class ExportReport extends React.Component {
  constructor(props) {
    super(props);
    this.state = {
      loading: false,
    };
  }
  async componentDidMount() {
    this._fetchData();
  }

  _fetchData = (params = { pagination: this.state.pagination }) =>
    this.setState({ loading: true }, async () => {
      this.setState({
        loading: false,
      });
    });

  formattedDate = (formatdate) => {
    if (!formatdate || isNaN(new Date(formatdate))) {
      return {
        formattedDate: `วันที่ ......... เดือน ....................... พ.ศ. .............`,
        formattedDateLeave: ` `,
        formattedDateExamine: `วันที่ ....... เดือน .................. พ.ศ. .........`,
      };
    } else {
      const date = new Date(formatdate);
      const day = date.getDate();
      const month = date.toLocaleString("default", { month: "long" });
      const monthShort = date.toLocaleString("default", { month: "short" });
      const year = date.getFullYear();
      const formattedDate = `วันที่ ${day} เดือน ${month} พ.ศ. ${year + 543}`;
      const formattedDateExamine = `วันที่ ${day} เดือน ${month} พ.ศ. ${year + 543}`;
      const formattedDateLeave = `${day} ${month} พ.ศ. ${year + 543}`;
      const formattedDateShort = `${day} ${monthShort} ${year + 543}`;
      return { formattedDate, formattedDateLeave, formattedDateShort, formattedDateExamine };
    }
  };

  dataPDF = async (dataToExportPDF) => {
    let leave = await leave_model.getLeaveTableById({
      primaryKey: dataToExportPDF.leave_table_uuid,
    });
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
      primaryKey: leave.employee_table_uuid,
      year: `${fiscalYear}`,
      startdate: leave.startdate,
    });
    let totalPersonalLeave = sumPersonalLeave;
    let totalSickLeave = sumSickLeave;
    let totalVationLeave = sumVationLeave;
    if (leave.leave_type === "ลากิจส่วนตัว") {
      totalPersonalLeave += leave.day_diff;
    } else if (leave.leave_type === "ลาป่วย") {
      totalSickLeave += leave.day_diff;
    } else if (leave.leave_type === "ลาพักผ่อน") {
      totalVationLeave += leave.day_diff;
    }
    let latestLeave = await leave_model.getLatestLeave({
      primaryKey: leave.employee_table_uuid,
      year: `${fiscalYear}`,
      startdate: leave.startdate,
    });
    let contact = await contact_model.getContactTableByLeave({
      primaryKey: leave.contact_table_uuid,
    });
    const uuid = [leave.employee_table_uuid, leave.lead_name, leave.adminofficer_name, leave.director_name, leave.president_name];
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

    let employee = await employee_model.getEmployeeById(uuid);
    let attachment = await attachment_model.getAttachmentBySignature(uuid);
    const contactData = contact.error ? "" : contact;
    const latestLeaveData = latestLeave.error ? "" : latestLeave;
    console.log("leave", leave);
    this.setState(
      {
        loading: false,
        leaveData: leave,
        latestLeaveData,
        contactData: contactData.contact,
        addressData: contactData.address,
        sumVationLeave,
        sumPersonalLeave,
        sumSickLeave,
        totalVationLeave,
        totalPersonalLeave,
        totalSickLeave,
        employeeSignature: attachment[0].attachment.file_content,
        leadSignature: attachment[1].attachment.file_content,
        adminofficerSignature: attachment[2].attachment.file_content,
        directorSignature: attachment[3].attachment.file_content,
        presidentSignature: attachment[4].attachment.file_content,
        employeeData: employee[0].error ? "" : employee[0].employee,
        leadData: employee[1].employee.error ? "" : employee[1].employee,
        adminofficerData: employee[2].employee.error ? "" : employee[2].employee,
        directorData: employee[3].employee.error ? "" : employee[3].employee,
        presidentData: employee[4].employee.error ? "" : employee[4].employee,
      },
      () => {
        this.exportPDF();
      }
    );
  };

  exportPDF = async () => {
    console.log("president_approve", this.state.leaveData.president_approve === false ? "checkbox" : "unchecked");
    if (this.state.employeeData && this.state.leaveData) {
      var docDefinition = {
        pageSize: "A4",
        // pageMargins: [60, 40, 40, 40],
        content: [
          { text: "แบบใบลาป่วย/ลากิจส่วนตัว/ลาพักผ่อน", fontSize: 18, bold: true, alignment: "center" },
          { text: `เขียนที่ องค์การบริหารส่วนจังหวัดนครราชสีมา`, margin: [320, 15, 0, 0] },
          // { text: `วันที่ ...... เดือน.................. พ.ศ. ...........`, margin: [320, 0, 0, 0] },
          { text: `${this.formattedDate(this.state.leaveData.create_at).formattedDate}`, margin: [320, 0, 0, 0] },
          { text: `เรื่อง .........................................................` },
          { text: `${this.state.leaveData.leave_type}`, margin: [35, -23, 0, 0] },
          { text: `เรียน ........................................................` },
          { text: `ข้าพเจ้า .........................................................................`, margin: [70, 12, 0, 0] },
          {
            text: `${this.state.employeeData.prefix_name ? this.state.employeeData.prefix_name : ""}${this.state.employeeData.first_name}    ${
              this.state.employeeData.last_name
            }`,
            margin: [130, -23, 0, 0],
          },
          { text: `ตำแหน่ง ...................................................................`, margin: [298, -18.8, 0, 0] },
          { text: `${this.state.employeeData.position_name}`, margin: [360, -23, 0, 0] },
          {
            text: `สังกัด ...........................................................................................................................................................................................`,
          },
          { text: `${this.state.employeeData.bureaus_name}`, margin: [50, -23, 0, 0] },
          { text: `ขอลา ...............................................................................` },
          { text: `${this.state.leaveData.leave_type}`, margin: [50, -23, 0, 0] },
          {
            text: `เนื่องจาก ...........................................................................................`,
            margin: [235, -18.8, 0, 0],
          },
          { text: `${this.state.leaveData.description ? this.state.leaveData.description : " "}`, margin: [300, -23, 0, 0] },
          { text: `ตั้งแต่วันที่ ..........................................................` },
          { text: `${this.formattedDate(this.state.leaveData.startdate).formattedDateLeave}`, margin: [70, -23, 0, 0] },
          { text: `ถึงวันที่ .....................................................`, margin: [200, -18.8, 0, 0] },
          { text: `${this.formattedDate(this.state.leaveData.enddate).formattedDateLeave}`, margin: [250, -23, 0, 0] },
          { text: `มีกำหนด ............................... วัน`, margin: [375, -18.7, 0, 0] },
          { text: `${this.state.leaveData.day_diff ? this.state.leaveData.day_diff : " "}`, margin: [455, -23, 0, 0] },
          {
            text: `ครั้งสุดท้ายข้าพเจ้าได้ ..................................................................................................................................................................`,
          },
          { text: `${this.state.latestLeaveData ? this.state.latestLeaveData.leave_type : " "}`, margin: [115, -23, 0, 0] },
          { text: `ตั้งแต่วันที่ ..........................................................` },
          { text: `${this.formattedDate(this.state.latestLeaveData.startdate).formattedDateLeave}`, margin: [70, -23, 0, 0] },
          { text: `ถึงวันที่ .....................................................`, margin: [200, -18.8, 0, 0] },
          { text: `${this.formattedDate(this.state.latestLeaveData.enddate).formattedDateLeave}`, margin: [250, -23, 0, 0] },
          { text: `มีกำหนด ............................... วัน`, margin: [375, -18.7, 0, 0] },
          { text: `${this.state.latestLeaveData.day_diff ? this.state.latestLeaveData.day_diff : " "}`, margin: [455, -23, 0, 0] },
          {
            text: `ในระหว่างการลาครั้งนี้ติดต่อข้าพเจ้าได้ที่ ....................................................................................................................................`,
          },
          {
            text: `......................................................................................................................................................................................................`,
          },
          {
            text: `${this.state.addressData.address_detail ? this.state.addressData.address_detail : ""} ตำบล${this.state.addressData.name_th} อำเภอ${
              this.state.addressData.district_name_th
            } จังหวัด${this.state.addressData.name} ${this.state.addressData.zip_code}`,
            margin: [190, -44, 0, 0],
          },

          { text: `(ลงชื่อ) ........................................................`, margin: [310, 30, 0, 0] },
          {
            image: `${this.state.employeeSignature ? this.state.employeeSignature : bg}`,
            width: 80,
            height: 30,
            margin: [360, -33, 0, 0],
          },
          {
            text: `( ${this.state.employeeData.prefix_name ? this.state.employeeData.prefix_name : ""}${this.state.employeeData.first_name}  ${
              this.state.employeeData.last_name
            } )`,
            margin: [335, 0, 0, 0],
          },
          { text: `ตำแหน่ง .................................................................................`, margin: [265, 0, 0, 0] },
          { text: `${this.state.employeeData.position_name}`, margin: [310, -21, 0, 0], fontSize: 13 },
          { text: `ความเห็นของผู้บังคับบัญชา `, margin: [345, 30, 0, 0] },
          {
            image: `${this.state.leaveData.lead_approve && this.state.leaveData.lead_approve === true ? checkbox : unchecked}`,
            width: 20,
            height: 20,
            margin: [300, 0, 0, 0],
          },
          { text: `เห็นควรอนุญาต`, margin: [325, -19.8, 0, 0] },
          {
            image: `${this.state.leaveData.lead_approve === false ? checkbox : unchecked}`,
            width: 20,
            height: 20,
            margin: [400, -19.8, 0, 0],
          },
          { text: `ไม่เห็นควรอนุญาต`, margin: [425, -19.8, 0, 0] },
          { text: `................................................................`, margin: [315, 0, 0, 0] },
          { text: `${this.state.leaveData.lead_reason ? this.state.leaveData.lead_reason : " "}`, margin: [345, -23, 0, 0] },
          { text: `................................................................`, margin: [315, 0, 0, 0] },
          { text: `(ลงชื่อ) ........................................................`, margin: [310, 15, 0, 0] },
          {
            image: `${this.state.leadSignature ? this.state.leadSignature : bg}`,
            width: 80,
            height: 30,
            margin: [360, -39, 0, 0],
          },

          {
            text: `( ${this.state.leadData.prefix_name ? this.state.leadData.prefix_name : ""}${
              this.state.leadData.first_name ? this.state.leadData.first_name : "              "
            }  ${this.state.leadData.last_name ? this.state.leadData.last_name : "                 "} )`,
            margin: [335, 8, 0, 0],
          },
          { text: `ตำแหน่ง .................................................................................`, margin: [265, -1, 0, 0] },
          { text: `${this.state.leadData.position_name ? this.state.leadData.position_name : ""}`, margin: [310, -21, 0, 0], fontSize: 13 },
          { text: `สถิตการลาในปีงบประมาณนี้`, margin: [60, -220, 0, 0] },
          {
            widths: "auto",
            margin: [20, 0, 0, 0],
            table: {
              widths: ["auto", "auto", "auto", "auto"],
              heights: ["auto", "auto", "auto", "auto"],
              body: [
                [
                  {
                    text: "ประเภทลา",
                    alignment: "center",
                    fontSize: 14,
                    margin: [0, 9, 0, 0],
                  },
                  {
                    text: "ลามาแล้ว\n(วันทำการ)",
                    alignment: "center",
                    fontSize: 14,
                  },
                  {
                    text: "ลาครั้งนี้\n(วันทำการ)",
                    alignment: "center",
                    fontSize: 14,
                  },
                  {
                    text: "รวมเป็น\n(วันทำการ)",
                    alignment: "center",
                    fontSize: 14,
                  },
                ],
                [
                  {
                    text: "ป่วย",
                    alignment: "center",
                    fontSize: 14,
                  },
                  {
                    text: `${this.state.sumSickLeave ? this.state.sumSickLeave : "0"}`,
                    alignment: "center",
                    fontSize: 14,
                  },
                  {
                    text: `${this.state.leaveData.leave_type == "ลาป่วย" && this.state.leaveData.day_diff ? this.state.leaveData.day_diff : "0"}`,
                    alignment: "center",
                    fontSize: 14,
                  },
                  {
                    text: `${this.state.totalSickLeave ? this.state.totalSickLeave : "0"}`,
                    alignment: "center",
                    fontSize: 14,
                  },
                ],
                [
                  {
                    text: "กิจส่วนตัว",
                    alignment: "center",
                    fontSize: 14,
                  },
                  {
                    text: `${this.state.sumPersonalLeave ? this.state.sumPersonalLeave : "0"}`,
                    alignment: "center",
                    fontSize: 14,
                  },
                  {
                    text: `${
                      this.state.leaveData.leave_type == "ลากิจส่วนตัว" && this.state.leaveData.day_diff ? this.state.leaveData.day_diff : "0"
                    }`,
                    alignment: "center",
                    fontSize: 14,
                  },
                  {
                    text: `${this.state.totalPersonalLeave ? this.state.totalPersonalLeave : "0"}`,
                    alignment: "center",
                    fontSize: 14,
                  },
                ],
                [
                  {
                    text: "พักผ่อน",
                    alignment: "center",
                    fontSize: 14,
                  },
                  {
                    text: `${this.state.sumVationLeave ? this.state.sumVationLeave : "0"}`,
                    alignment: "center",
                    fontSize: 14,
                  },
                  {
                    text: `${this.state.leaveData.leave_type == "ลาพักผ่อน" && this.state.leaveData.day_diff ? this.state.leaveData.day_diff : "0"}`,
                    alignment: "center",
                    fontSize: 14,
                  },
                  {
                    text: `${this.state.totalVationLeave ? this.state.totalVationLeave : "0"}`,
                    alignment: "center",
                    fontSize: 14,
                  },
                ],
              ],
            },
          },
          { text: `(ลงชื่อ).................................................ผู้ตรวจสอบ`, margin: [15, 25, 0, 0] },
          { image: `${this.state.adminofficerSignature ? this.state.adminofficerSignature : bg}`, width: 80, height: 30, margin: [65, -40, 0, 0] },
          {
            text: `( ${this.state.adminofficerData.prefix_name ? this.state.adminofficerData.prefix_name : ""}${
              this.state.adminofficerData.first_name ? this.state.adminofficerData.first_name : "               "
            }  ${this.state.adminofficerData.last_name ? this.state.adminofficerData.last_name : "               "} )`,
            margin: [40, 8, 0, 0],
          },

          { text: `ตำแหน่ง..........................................................`, margin: [5, 0, 0, 0] },
          {
            text: `${this.state.adminofficerData.position_name ? this.state.adminofficerData.position_name : " "}`,
            margin: [50, -21, 0, 0],
            fontSize: 13,
          },
          { text: `${this.formattedDate(this.state.leaveData.adminofficer_examine_date).formattedDateExamine}`, margin: [20, 4, 0, 0] },
          { text: `ความเห็นของผู้อำนวยการฯ`, margin: [48, 25, 0, 0] },
          // { text: ` อนุญาต          ไม่อนุญาต `, margin: [35, 0, 0, 0] },
          {
            image: `${this.state.leaveData.director_approve && this.state.leaveData.director_approve == true ? checkbox : unchecked}`,
            width: 20,
            height: 20,
            margin: [5, 0, 0, 0],
          },
          { text: `เห็นควรอนุญาต`, margin: [30, -19.8, 0, 0] },
          {
            image: `${this.state.leaveData.director_approve == false ? checkbox : unchecked}`,
            width: 20,
            height: 20,
            margin: [105, -19.8, 0, 0],
          },
          { text: `ไม่เห็นควรอนุญาต`, margin: [130, -19.8, 0, 0] },
          { text: `................................................................`, margin: [20, 0, 0, 0] },
          { text: `${this.state.leaveData.director_reason ? this.state.leaveData.director_reason : " "}`, margin: [50, -23, 0, 0] },
          { text: `................................................................`, margin: [20, 0, 0, 0] },
          { text: `(ลงชื่อ) ........................................................`, margin: [15, 15, 0, 0] },
          { image: `${this.state.directorSignature ? this.state.directorSignature : bg}`, width: 80, height: 30, margin: [65, -39, 0, 0] },
          {
            text: `( ${this.state.directorData.prefix_name ? this.state.directorData.prefix_name : ""}${
              this.state.directorData.first_name ? this.state.directorData.first_name : "              "
            }  ${this.state.directorData.last_name ? this.state.directorData.last_name : "                  "} )`,
            margin: [40, 8, 0, 0],
          },
          { text: `ตำแหน่ง ...................................................................................`, margin: [5, 0, 0, 0] },
          { text: `${this.state.directorData.position_name ? this.state.directorData.position_name : " "}`, margin: [50, -21, 0, 0], fontSize: 13 },

          { text: `ความเห็นของนายกฯ`, margin: [355, -155, 0, 0] },
          {
            image: `${this.state.leaveData.president_approve && this.state.leaveData.president_approve === true ? checkbox : unchecked}`,
            width: 20,
            height: 20,
            margin: [330, 0, 0, 0],
          },
          { text: `อนุญาต`, margin: [355, -19.8, 0, 0] },
          {
            image: `${this.state.leaveData.president_approve === false ? checkbox : unchecked}`,
            width: 20,
            height: 20,
            margin: [400, -19.8, 0, 0],
          },
          { text: `ไม่อนุญาต`, margin: [425, -19.8, 0, 0] },
          { text: `................................................................`, margin: [315, 0, 0, 0] },
          { text: `${this.state.leaveData.president_reason ? this.state.leaveData.president_reason : " "}`, margin: [345, -23, 0, 0] },
          { text: `................................................................`, margin: [315, 0, 0, 0] },
          { text: `(ลงชื่อ) ........................................................`, margin: [310, 15, 0, 0] },
          { image: `${this.state.presidentSignature ? this.state.presidentSignature : bg}`, width: 80, height: 30, margin: [360, -39, 0, 0] },
          {
            text: `( ${this.state.presidentData.prefix_name ? this.state.directorData.prefix_name : ""}${
              this.state.presidentData.first_name ? this.state.presidentData.first_name : "              "
            }  ${this.state.presidentData.last_name ? this.state.presidentData.last_name : "                  "} )`,
            margin: [335, 8, 0, 0],
          },
          { text: `ตำแหน่ง .................................................................................`, margin: [265, 0, 0, 0] },
          {
            text: `${this.state.presidentData.position_name ? this.state.presidentData.position_name : " "}`,
            margin: [310, -21, 0, 0],
            fontSize: 13,
          },
        ],
        defaultStyle: {
          font: "THSarabunNew",
          fontSize: 16,
        },
      };
      var pdfDoc = pdfMake.createPdf(docDefinition);
      pdfDoc.open();
      // pdfDoc.download("ใบลา");
    }
  };

  render() {
    const { loading, data } = this.state;
    return <></>;
  }
}
export default ExportReport;
