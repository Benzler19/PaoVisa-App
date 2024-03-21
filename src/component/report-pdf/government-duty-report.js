import React from "react";
import pdfMake from "pdfmake/build/pdfmake";
import pdfFonts from "pdfmake/build/vfs_fonts";
import kuth from "../../assets/image/kuth.png";

import { EmployeeModel, LeaveModel, AttachmentModel, ContactModel, OfficialDutyModel } from "../../models";
const employee_model = new EmployeeModel();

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
        formattedMonth: ` `,
      };
    } else {
      const date = new Date(formatdate);
      const day = date.getDate();
      const month = date.toLocaleString("th-TH", { month: "long" });
      const monthShort = date.toLocaleString("th-TH", { month: "short" });
      const year = date.getFullYear();
      const formattedMonth = this.thaiNumber(`${month} ${year + 543}`);
      return { formattedMonth };
    }
  };

  dataPDF = async (dataToExportPDF) => {
    const jsonString = JSON.stringify(dataToExportPDF.employee_table_uuid);
    const employeeItemString = jsonString.replace(/"\{/g, "{").replace(/\}"/g, "}").replace(/\\/g, "");

    const employeeItem = JSON.parse(employeeItemString);
    let employeeUuids = employeeItem.map((item) => item.employee_table_uuid);
    let employeeData = await employee_model.getEmployeeTableById({ primaryKey: employeeUuids });

    this.setState(
      {
        loading: false,
        dataToExportPDF,
        employeeData,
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

  exportPDF = async () => {
    if (this.state.dataToExportPDF) {
      var docDefinition = {
        pageSize: "A4",
        pageMargins: [85.05, 42.525, 56.7, 56.7],
        content: [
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
            text: `\t\t\t\t\t${this.thaiNumber(this.state.dataToExportPDF.original)}`,
            alignment: "left",
            lineHeight: 0.85,
            preserveLeadingSpaces: true,
            margin: [0, 0, 0, 0],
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
            text: `\t\t\t\t\t${this.thaiNumber(this.state.dataToExportPDF.fact)}`,
            alignment: "left",
            lineHeight: 0.85,
            preserveLeadingSpaces: true,
            margin: [0, 0, 0, 0],
          },
          {
            columns: [
              {
                text: this.thaiNumber(
                  this.state.employeeData?.map((employee, index) => `${index + 1}. ${employee.first_name} ${employee.last_name}`).join("\n") || ""
                ),
                width: 215,
                margin: [71, 0, 0, 0],
              },
              {
                text: this.thaiNumber(this.state.employeeData?.map((employee) => `ตำแหน่ง  ${employee.position_name}`).join("\n") || ""),
                width: "*", 
              },
            ],
          },
          { text: `งบประมาณ`, margin: [71, 3, 0, 0], bold: true },
          {
            text: this.underlineText2(11),
            margin: [71, -19.2, 0, 0],
            style: {
              fontSize: 13,
            },
          },
          {
            text: `\t\t\t\t\t${this.thaiNumber(this.state.dataToExportPDF.budget)}`,
            alignment: "left",
            lineHeight: 0.85,
            preserveLeadingSpaces: true,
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
            text: `\t\t\t\t\t${this.thaiNumber(this.state.dataToExportPDF.pertinent_rule)}`,
            alignment: "justify",
            lineHeight: 0.85,
            preserveLeadingSpaces: true,
          },
          { text: `/ข้อพิจารณา...`, bold: true, alignment: "right", absolutePosition: { x: 473, y: 720 } },
          { text: `- ๒ -`, alignment: "center", pageBreak: "before" },
          // { text: `- ๒ -`, margin: [0, 1, 0, 0], alignment: "center" },
          { text: `ข้อพิจารณา`, margin: [71, 21, 0, 0], bold: true },
          {
            text: this.underlineText2(11),
            margin: [71, -19.2, 0, 0],
            style: {
              fontSize: 13,
            },
          },
          {
            text: `\t\t\t\t\t${this.thaiNumber(this.state.dataToExportPDF.consideration)}`,
            alignment: "left",
            lineHeight: 0.85,
            preserveLeadingSpaces: true,
          },
          { text: `จึงเรียนมาเพื่อโปรดพิจารณา  หากเห็นชอบโปรดลงนามในเอกสารที่เสนอมาพร้อมนี้`, margin: [71, 2.5, 0, 0] },
          { text: `(นายชัยเกียร  เกษรบัวทอง)`, margin: [71, 45, 0, 0], alignment: "center" },
          { text: `ผู้อำนวยการกองยุทธศาสตร์และงบประมาณ`, margin: [71, -3, 0, 0], alignment: "center" },
        ],
        defaultStyle: {
          font: "THSarabunNew",
          fontSize: 16,
        },
      };

      var pdfDoc = pdfMake.createPdf(docDefinition);
      pdfDoc.open();
      // pdfDoc.download("แบบขออนุมัติเดินทางไปราชการ");
    }
  };

  render() {
    const { loading, data } = this.state;
    return <></>;
  }
}
export default ExportReport;
