import React from "react";
import { Button } from "@mui/material";
import pdfMake from "pdfmake/build/pdfmake";
import pdfFonts from "pdfmake/build/vfs_fonts";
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
        formattedDate: `วันที่ .............. เดือน ............................ พ.ศ. .................`,
        formattedDateLeave: `-`,
      };
    } else {
      const date = new Date(formatdate);
      const day = date.getDate();
      const month = date.toLocaleString("default", { month: "long" });
      const monthShort = date.toLocaleString("default", { month: "short" });
      const year = date.getFullYear();
      const formattedDate = `วันที่ ${day} เดือน ${month} พ.ศ. ${year + 543}`;
      const formattedDateLeave = `${day} ${month} พ.ศ. ${year + 543}`;
      const formattedDateShort = `${day} ${monthShort} ${year + 543}`;
      return { formattedDate, formattedDateLeave, formattedDateShort };
    }
  };

  dataPDF = async (dataToExportPDF) => {
    // console.log("dataToExportPDF", dataToExportPDF);
    let employee = await employee_model.getEmployeeTableById({
      primaryKey: dataToExportPDF.employee_table_uuid,
    });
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
    const uuidSignature = [leave.employee_table_uuid, leave.lead_name, leave.adminofficer_name, leave.director_name, leave.president_name];
    attachment_model.getAttachmentBySignature = async (refUuidArray) => {
      const attachments = [];
      for (const refUuid of refUuidArray) {
        const attachment = await attachment_model.getAttachmentTableBySignature({ ref_uuid: refUuid });
        attachments.push({ ref_uuid: refUuid, attachment });
      }
      return attachments;
    };
    
    let attachment = await attachment_model.getAttachmentBySignature(uuidSignature);
    // let attachmentLead = await attachment_model.getAttachmentTableBySignature({
    //   ref_uuid: leave.lead_name,
    // });
    // console.log("contactData", contactData);
    // console.log("attachments", attachments);
    const contactData = contact.error ? "" : contact;
    const latestLeaveData = latestLeave.error ? "" : latestLeave;
    console.log('attachment', attachment[0].attachment.file_content)
    this.setState(
      {
        loading: false,
        employeeData: employee,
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
      },
      () => {
        this.exportPDF();
      }
    );
  };

  exportPDF = async () => {
    console.log('this.state.employeeSignature', this.state.employeeSignature)
    if (this.state.employeeData && this.state.leaveData) {
      console.log("this.state.latestLeave", this.state.latestLeaveData);
      var docDefinition = {
        pageSize: "A4",
        // pageMargins: [60, 40, 40, 40],
        content: [
          { text: "แบบใบลาป่วย/ลากิจส่วนตัว/ลาพักผ่อน", fontSize: 18, bold: true, alignment: "center" },
          { text: `เขียนที่ องค์การบริหารส่วนจังหวัดนครราชสีมา`, margin: [320, 15, 0, 0] },
          { text: `วันที่ ...... เดือน.................. พ.ศ. ...........`, margin: [320, 0, 0, 0] },
          { text: `เรื่อง .........................................................` },
          { text: `${this.state.leaveData.leave_type}`, margin: [35, -23, 0, 0] },
          { text: `เรียน ........................................................` },
          { text: `ข้าพเจ้า .........................................................................`, margin: [70, 12, 0, 0] },
          {
            text: `${this.state.employeeData.prefix_name}${this.state.employeeData.first_name}    ${this.state.employeeData.last_name}`,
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
          { text: `${this.state.leaveData.description ? this.state.leaveData.description : "-"}`, margin: [300, -23, 0, 0] },
          { text: `ตั้งแต่วันที่ ..........................................................` },
          { text: `${this.formattedDate(this.state.leaveData.startdate).formattedDateLeave}`, margin: [70, -23, 0, 0] },
          { text: `ถึงวันที่ .....................................................`, margin: [200, -18.8, 0, 0] },
          { text: `${this.formattedDate(this.state.leaveData.enddate).formattedDateLeave}`, margin: [250, -23, 0, 0] },
          { text: `มีกำหนด ............................... วัน`, margin: [375, -18.7, 0, 0] },
          { text: `${this.state.leaveData.day_diff}`, margin: [455, -23, 0, 0] },
          {
            text: `ครั้งสุดท้ายข้าพเจ้าได้ ..................................................................................................................................................................`,
          },
          { text: `${this.state.latestLeaveData ? this.state.latestLeaveData.leave_type : "-"}`, margin: [115, -23, 0, 0] },
          { text: `ตั้งแต่วันที่ ..........................................................` },
          { text: `${this.formattedDate(this.state.latestLeaveData.startdate).formattedDateLeave}`, margin: [70, -23, 0, 0] },
          { text: `ถึงวันที่ .....................................................`, margin: [200, -18.8, 0, 0] },
          { text: `${this.formattedDate(this.state.latestLeaveData.enddate).formattedDateLeave}`, margin: [250, -23, 0, 0] },
          { text: `มีกำหนด ............................... วัน`, margin: [375, -18.7, 0, 0] },
          { text: `${this.state.latestLeaveData.day_diff ? this.state.latestLeaveData.day_diff : "-"}`, margin: [455, -23, 0, 0] },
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

          { text: `(ลงชื่อ) ........................................................`, margin: [270, 30, 0, 0] },
          { image: `${this.state.employeeSignature}`, width: 80, height: 30, margin: [320, -33, 0, 0] },
          {
            text: `( ${this.state.employeeData.prefix_name}${this.state.employeeData.first_name}  ${this.state.employeeData.last_name} )`,
            margin: [299, 0, 0, 0],
          },
          { text: `ตำแหน่ง .....................................................................`, margin: [250, 0, 0, 0] },
          { text: `${this.state.employeeData.position_name}`, margin: [300, -23, 0, 0] },
          { text: `ความเห็นของผู้บังคับบัญชา `, margin: [300, 30, 0, 0] },
          { text: ` อนุญาต          ไม่อนุญาต `, margin: [280, 0, 0, 0] },
          { text: `................................................................`, margin: [280, 0, 0, 0] },
          { text: `${this.state.lead_reason ? this.state.lead_reason : "-"}`, margin: [360, -23, 0, 0] },
          { text: `................................................................`, margin: [280, 0, 0, 0] },
          { text: `(ลงชื่อ) ...................................................`, margin: [280, 15, 0, 0] },
          { image: `${this.state.leadSignature}`, width: 80, height: 30, margin: [330, -39, 0, 0] },
          // { text: `(..................................................)`, margin: [305, 8, 0, 0] },
          {
            text: `( ${this.state.employeeData.prefix_name}${this.state.employeeData.first_name}  ${this.state.employeeData.last_name} )`,
            margin: [305, 8, 0, 0] ,
          },
          { text: `ตำแหน่ง ........................................................................`, margin: [240, 0, 0, 0] },
          { text: `${this.state.employeeData.position_name}`, margin: [290, -23, 0, 0] },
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
                    text: `${this.state.sumSickLeave}`,
                    alignment: "center",
                    fontSize: 14,
                  },
                  {
                    text: `${this.state.leaveData.leave_type == "ลาป่วย" ? this.state.leaveData.day_diff : "0"}`,
                    alignment: "center",
                    fontSize: 14,
                  },
                  {
                    text: `${this.state.totalSickLeave}`,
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
                    text: `${this.state.sumPersonalLeave}`,
                    alignment: "center",
                    fontSize: 14,
                  },
                  {
                    text: `${this.state.leaveData.leave_type == "ลากิจส่วนตัว" ? this.state.leaveData.day_diff : "0"}`,
                    alignment: "center",
                    fontSize: 14,
                  },
                  {
                    text: `${this.state.sumPersonalLeave}`,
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
                    text: `${this.state.sumVationLeave}`,
                    alignment: "center",
                    fontSize: 14,
                  },
                  {
                    text: `${this.state.leaveData.leave_type == "ลาพักผ่อน" ? this.state.leaveData.day_diff : "0"}`,
                    alignment: "center",
                    fontSize: 14,
                  },
                  {
                    text: `${this.state.totalVationLeave}`,
                    alignment: "center",
                    fontSize: 14,
                  },
                ],
              ],
            },
          },
          { text: `(ลงชื่อ).................................................ผู้ตรวจสอบ`, margin: [25, 25, 0, 0] },
          { image: `${this.state.adminofficerSignature}`, width: 80, height: 30, margin: [75, -40, 0, 0] },
          // { text: `(..................................................)`, margin: [50, 10, 0, 0] },
          {
            text: `( ${this.state.employeeData.prefix_name}${this.state.employeeData.first_name}  ${this.state.employeeData.last_name} )`,
            margin: [50, 8, 0, 0] ,
          },
          { text: `ตำแหน่ง..........................................................`, margin: [15, 0, 0, 0] },
          { text: `${this.state.employeeData.position_name}`, margin: [60, -23, 0, 0] },
          // { text: `วันที่ ............ เดือน ......................... พ.ศ. ...........`, margin: [35, 0, 0, 0] },
          { text: `วันที่ ${this.formattedDate(this.state.leaveData.adminofficer_examine_date).formattedDateLeave}`, margin: [50, 0, 0, 0] },
          { text: `ความเห็นของผู้อำนวยการฯ`, margin: [70, 25, 0, 0] },
          { text: ` อนุญาต          ไม่อนุญาต `, margin: [50, 0, 0, 0] },
          { text: `.................................................`, margin: [50, 0, 0, 0] },
          { text: `${this.state.director_reason ? this.state.director_reason : "-"}`, margin: [70, -23, 0, 0] },
          { text: `.................................................`, margin: [50, 0, 0, 0] },
          { text: `(ลงชื่อ)..................................................`, margin: [40, 15, 0, 0] },
          { image: `${this.state.directorSignature}`, width: 100, height: 40, margin: [80, -47, 0, 0] },
          // { text: `(..................................................)`, margin: [50, 0, 0, 0] },
          {
            text: `( ${this.state.employeeData.prefix_name}${this.state.employeeData.first_name}  ${this.state.employeeData.last_name} )`,
            margin: [60, 8, 0, 0] ,
          },
          { text: `ตำแหน่ง..........................................................`, margin: [15, 0, 0, 0] },
          { text: `${this.state.employeeData.position_name}`, margin: [60, -23, 0, 0] },

          { text: `ความเห็นของนายกฯ`, margin: [320, -160, 0, 0] },
          { text: ` อนุญาต          ไม่อนุญาต `, margin: [300, 0, 0, 0] },
          { text: `.................................................`, margin: [300, 0, 0, 0] },
          { text: `${this.state.president_reason ? this.state.president_reason : "-"}`, margin: [360, -23, 0, 0] },
          { text: `.................................................`, margin: [300, 0, 0, 0] },
          { text: `(ลงชื่อ)..................................................`, margin: [290, 15, 0, 0] },
          { image: `${this.state.presidentSignature}`, width: 100, height: 40, margin: [330, -47, 0, 0] },
          // { text: `(..................................................)`, margin: [300, 0, 0, 0] },
          {
            text: `( ${this.state.employeeData.prefix_name}${this.state.employeeData.first_name}  ${this.state.employeeData.last_name} )`,
            margin: [315, 8, 0, 0] ,
          },
          { text: `ตำแหน่ง..........................................................`, margin: [270, 0, 0, 0] },
          { text: `${this.state.employeeData.position_name}`, margin: [320, -23, 0, 0] },
        ],
        styles: {
          // icon: {
          //     font: 'Fontello'
          // }
        },
        defaultStyle: {
          font: "THSarabunNew",
          fontSize: 16,
        },
      };
      var pdfDoc = pdfMake.createPdf(docDefinition);
      pdfDoc.open();
    }
  };

  render() {
    const { loading, data } = this.state;
    return <></>;
  }
}
export default ExportReport;
