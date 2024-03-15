import React from "react";
import { Button } from "@mui/material";
import pdfMake from "pdfmake/build/pdfmake";
import pdfFonts from "pdfmake/build/vfs_fonts";
import bg from "../../assets/image/white-bg.png";
import kuth from "../../assets/image/kuth.png";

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
      const formattedMonth = this.thaiNumber(`${month} ${year + 543}`);
      return { formattedDate, formattedDateLeave, formattedDateShort, formattedDateExamine, formattedMonth };
    }
  };

  dataPDF = async (dataToExportPDF) => {
    console.log("dataToExportPDF", dataToExportPDF);

    const jsonString = JSON.stringify(dataToExportPDF.employee_table_uuid);
    const employeeItemString = jsonString.replace(/"\{/g, "{").replace(/\}"/g, "}").replace(/\\/g, "");

    const employeeItem = JSON.parse(employeeItemString);
    let employeeUuids = employeeItem.map((item) => item.employee_table_uuid);
    console.log("employeeUuids", employeeUuids);
    let employeeData = await employee_model.getEmployeeTableById({ primaryKey: employeeUuids });
    console.log("employeeData", employeeData);
    // const year = new Date(officialDuty.start_date).getFullYear() + 543;
    // let fiscalYear = "";
    // let startDate = new Date(`${year - 1}/10/01`);
    // let endDate = new Date(`${year}/09/30`);
    // if (officialDuty.startdate >= startDate && officialDuty.startdate < endDate) {
    //   if (officialDuty.startdate <= startDate && officialDuty.startdate >= endDate) {
    //     fiscalYear = year + 1;
    //   } else {
    //     fiscalYear = year;
    //   }
    // } else {
    //   fiscalYear = year;
    // }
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
        dataToExportPDF,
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

  underlineText = (length) => {
    const underlineLength = length;

    const underlineText = "_ ".repeat(underlineLength);
    return underlineText;
  };

  underlineText2 = (length) => {
    const underlineLength = length;

    const underlineText = "_".repeat(underlineLength);
    return underlineText;
  };

  thaiNumber = (number) => {
    const thaiNumbers = ["๐", "๑", "๒", "๓", "๔", "๕", "๖", "๗", "๘", "๙"];
    return number.toString().replace(/\d/g, (digit) => thaiNumbers[digit]);
  };

  breakLine = (text) => {
    const fontSize = 16; // Font size of the text
    const containerWidth = 400; // Width of the container

    // Function to estimate the width of the text
    const estimateTextWidth = (text, fontSize) => {
      const canvas = document.createElement("canvas");
      const context = canvas.getContext("2d");
      context.font = `${fontSize}px Arial`;
      return context.measureText(text).width;
    };

    const textWidth = estimateTextWidth(text, fontSize);

    // Check if the estimated width exceeds the container width
    return textWidth > containerWidth;
  };

  exportPDF = async () => {
    console.log("split", this.thaiNumber(this.state.dataToExportPDF.original).split(/\n/));
    if (this.state.dataToExportPDF) {
      var docDefinition = {
        pageSize: "A4",
        pageMargins: [85.05, 42.525, 56.7, 56.7],
        content: [
          // {
          //   image: kuth,
          //   width: 65.0515,
          //   height: 56.7,
          //   // fit: [57.87, 56.69],
          //   // margin: [0, -33, 0, 0],

          // },
          { text: `บันทึกข้อความ`, margin: [0, 1.5, 0, 0], fontSize: 29, bold: true, alignment: "center" },
          {
            image: kuth,
            width: 64.9,
            height: 56.7,
            margin: [0, -58, 0, 0],
          },
          { text: `ส่วนราชการ`, margin: [0, -4.5, 0, 0], fontSize: 20, bold: true },
          { text: this.thaiNumber(this.state.dataToExportPDF.government_sector), margin: [77, -22.3, 0, 0] },
          {
            text: this.underlineText(128),
            style: {
              fontSize: 5,
              bold: true,
            },
            margin: [67, -11.6, 0, 0],
          },

          { text: `ที่`, margin: [0, 4, 0, 0], fontSize: 20, bold: true },
          { text: this.thaiNumber(this.state.dataToExportPDF.government_no), margin: [19, -22.5, 0, 0] },
          {
            text: this.underlineText(67),
            style: {
              fontSize: 5,
              bold: true,
            },
            margin: [9, -11.7, 0, 0],
          },
          { text: `วันที่`, margin: [210, -19, 0, 0], fontSize: 20, bold: true },
          { text: this.formattedDate(this.state.dataToExportPDF.date).formattedMonth, margin: [263, -22.5, 0, 0] },
          {
            text: this.underlineText(72),
            style: {
              fontSize: 5,
              bold: true,
            },
            margin: [236, -11.7, 0, 0],
          },
          { text: `เรื่อง`, margin: [0, 3, 0, 0], fontSize: 20, bold: true },
          { text: `ขออนุมัติเดินทางไปราชการ`, margin: [35.5, -22.5, 0, 0] },
          {
            text: this.underlineText(142),
            style: {
              fontSize: 5,
              bold: true,
            },
            margin: [25, -11.7, 0, 0],
          },
          { text: `เรียน   นายกองค์การบริหารส่วนจังหวัดนครราชสีมา`, margin: [0, 10, 0, 0] },
          { text: `เรื่องเดิม`, margin: [71, 3, 0, 0], bold: true },
          {
            text: this.underlineText2(8),
            margin: [71, -19.2, 0, 0],
            style: {
              fontSize: 13,
            },
          },
          {
            text: this.thaiNumber(this.state.dataToExportPDF.original),
            margin: [71, 3, 0, 0],
            // margin: this.breakLine(this.thaiNumber(this.state.dataToExportPDF.original)) ? [0, 0, 0, 0] : [71, 3, 0, 0],
            alignment: "justify",
            lineHeight: 0.9,
            margin: (i, node) => [0, i === 0 ? 0 : 3, 0, 0],
          },
          { text: `ข้อเท็จจริง`, margin: [71, 3, 0, 0], bold: true },
          {
            text: this.underlineText2(10),
            margin: [71, -19.2, 0, 0],
            style: {
              fontSize: 13,
            },
          },
          {
            text: this.thaiNumber(this.state.dataToExportPDF.fact),
            margin: [71, 3, 0, 0],
            // margin: this.breakLine(this.thaiNumber(this.state.dataToExportPDF.original)) ? [0, 0, 0, 0] : [71, 3, 0, 0],
            alignment: "justify",
            lineHeight: 0.9,
            margin: (i, node) => [0, i === 0 ? 0 : 3, 0, 0],
          },
          // {
          //   text: this.thaiNumber(this.state.dataToExportPDF.fact),
          //   margin: [71, 3, 0, 0],
          //   // margin: this.breakLine(this.thaiNumber(this.state.dataToExportPDF.original)) ? [0, 0, 0, 0] : [71, 3, 0, 0],
          //   alignment: "justify",
          //   lineHeight: 0.9,
          //   margin: (i, node) => [0, i === 0 ? 0 : 3, 0, 0],
          // },
          { text: `งบประมาณ`, margin: [71, 3, 0, 0], bold: true },
          {
            text: this.underlineText2(11),
            margin: [71, -19.2, 0, 0],
            style: {
              fontSize: 13,
            },
          },
          {
            text: this.thaiNumber(this.state.dataToExportPDF.budget),
            margin: [71, 3, 0, 0],
            // margin: this.breakLine(this.thaiNumber(this.state.dataToExportPDF.original)) ? [0, 0, 0, 0] : [71, 3, 0, 0],
            alignment: "justify",
            lineHeight: 0.9,
            margin: (i, node) => [0, i === 0 ? 0 : 3, 0, 0],
          },
          { text: `ระเบียบที่เกี่ยวข้อง`, margin: [71, 3, 0, 0], bold: true },
          {
            text: this.underlineText2(18),
            margin: [71, -19.2, 0, 0],
            style: {
              fontSize: 13,
            },
          },
          {
            text: this.thaiNumber(this.state.dataToExportPDF.consideration),
            margin: [71, 3, 0, 0],
            // margin: this.breakLine(this.thaiNumber(this.state.dataToExportPDF.original)) ? [0, 0, 0, 0] : [71, 3, 0, 0],
            alignment: "justify",
            lineHeight: 0.9,
            margin: (i, node) => [0, i === 0 ? 0 : 3, 0, 0],
          },
          { text: `/ข้อพิจารณา...`, bold: true, alignment: "right", },
          { text: `ข้อพิจารณา`, margin: [71, 3, 0, 0], bold: true, pageBreak: "before" },
          {
            text: this.underlineText2(11),
            margin: [71, -19.2, 0, 0],
            style: {
              fontSize: 13,
            },
          },
          {
            text: this.thaiNumber(this.state.dataToExportPDF.pertinent_rule),
            margin: [71, 3, 0, 0],
            // margin: this.breakLine(this.thaiNumber(this.state.dataToExportPDF.original)) ? [0, 0, 0, 0] : [71, 3, 0, 0],
            alignment: "justify",
            lineHeight: 0.9,
            margin: (i, node) => [0, i === 0 ? 0 : 3, 0, 0],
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
