import React from "react";
import { Button } from "@mui/material";
import pdfMake from "pdfmake/build/pdfmake";
import pdfFonts from "pdfmake/build/vfs_fonts";
import bg from "../../assets/image/white-bg.png";
import kuth from "../../assets/image/kuth.jpg";
import unchecked from "../../assets/image/unchecked.png";
import checkbox from "../../assets/image/checkbox.png";

import { EmployeeModel, LeaveModel, AttachmentModel, ContactModel, OfficialDutyModel } from "../../models";
const employee_model = new EmployeeModel();
const leave_model = new LeaveModel();
const contact_model = new ContactModel();
const attachment_model = new AttachmentModel();
const offcial_duty_model = new OfficialDutyModel();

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
      const month = date.toLocaleString("th-TH", { month: "long" });
      const monthShort = date.toLocaleString("th-TH", { month: "short" });
      const year = date.getFullYear();
      const formattedDate = `วันที่ ${day} เดือน ${month} พ.ศ. ${year + 543}`;
      const formattedDateExamine = `วันที่ ${day} เดือน ${month} พ.ศ. ${year + 543}`;
      const formattedDateLeave = `${day} ${month} พ.ศ. ${year + 543}`;
      const formattedDateShort = `${day} ${monthShort} ${year + 543}`;
      return { formattedDate, formattedDateLeave, formattedDateShort, formattedDateExamine };
    }
  };

  dataPDF = async (dataToExportPDF) => {
    console.log('dataToExportPDF', dataToExportPDF)
    let leave = await leave_model.getLeaveTableById({
      primaryKey: dataToExportPDF.leave_table_uuid,
    });
    let officialDuty = await offcial_duty_model.getOfficialDutyTableById({
      primaryKey: dataToExportPDF.offcial_duty_table_uuid,
    });
    const year = new Date(officialDuty.start_date).getFullYear() + 543;
    let fiscalYear = "";
    let startDate = new Date(`${year - 1}/10/01`);
    let endDate = new Date(`${year}/09/30`);
    if (officialDuty.startdate >= startDate && officialDuty.startdate < endDate) {
      if (officialDuty.startdate <= startDate && officialDuty.startdate >= endDate) {
        fiscalYear = year + 1;
      } else {
        fiscalYear = year;
      }
    } else {
      fiscalYear = year;
    }
    console.log('kuth', kuth)
    console.log('checkbox', checkbox)
    // const uuid = [leave.employee_table_uuid, leave.lead_name, leave.adminofficer_name, leave.director_name, leave.president_name];
    // attachment_model.getAttachmentBySignature = async (refUuidArray) => {
    //   const attachments = [];
    //   for (const refUuid of refUuidArray) {
    //     const attachment = await attachment_model.getAttachmentTableBySignature({ ref_uuid: refUuid });
    //     attachments.push({ ref_uuid: refUuid, attachment });
    //   }
    //   return attachments;
    // };
    // employee_model.getEmployeeById = async (uuidArray) => {
    //   const employees = [];
    //   for (const refUuid of uuidArray) {
    //     const employee = await employee_model.getEmployeeTableById({ primaryKey: refUuid });
    //     employees.push({ primaryKey: refUuid, employee });
    //   }
    //   return employees;
    // };

    // let employee = await employee_model.getEmployeeById(uuid);
    // let attachment = await attachment_model.getAttachmentBySignature(uuid);

    this.setState(
      {
        loading: false,
        officialDuty,
        // employeeSignature: attachment[0].attachment.file_content,
        // leadSignature: attachment[1].attachment.file_content,
        // adminofficerSignature: attachment[2].attachment.file_content,
        // directorSignature: attachment[3].attachment.file_content,
        // presidentSignature: attachment[4].attachment.file_content,
        // employeeData: employee[0].error ? "" : employee[0].employee,
        // leadData: employee[1].employee.error ? "" : employee[1].employee,
        // adminofficerData: employee[2].employee.error ? "" : employee[2].employee,
        // directorData: employee[3].employee.error ? "" : employee[3].employee,
        // presidentData: employee[4].employee.error ? "" : employee[4].employee,
      },
      () => {
        this.exportPDF();
      }
    );
  };

  exportPDF = async () => {
    if (this.state.officialDuty) {
      var docDefinition = {
        pageSize: "A4",
        pageMargins: [62, 30, 40, 40],
        content: [
          {
            image: unchecked,
            width: 50,
            height: 50,
            // margin: [0, -33, 0, 0],
          },
          { text: `บันทึกข้อความ`, margin: [25, -40, 0, 0], fontSize: 29, bold: true, alignment: "center" },
          { text: `ส่วนราชการ`, margin: [25, 5, 0, 0], fontSize: 20, bold: true,},
          { text: `..........................................................................................................................`, margin: [95, -25, 0, 0], fontSize: 20, width: 'auto', alignment: 'left' },
          { text: `ที่`, margin: [25, -5, 0, 0], fontSize: 20, bold: true,},
          { text: `..................................................................`, margin: [35, -25, 0, 0], fontSize: 20},
          { text: `วันที่`, margin: [250, -26, 0, 0], fontSize: 20, bold: true,},
          { text: `...................................................................`, margin: [275, -25, 0, 0], fontSize: 20},
          { text: `เรื่อง`, margin: [25, -5, 0, 0], fontSize: 20, bold: true,},
          { text: `.......................................................................................................................................`, margin: [55, -25, 0, 0], fontSize: 20},
          { text: `.......................................................................................................................................`, margin: [55, -5, 0, 0], fontSize: 20},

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
