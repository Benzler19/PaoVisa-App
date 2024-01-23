import React from "react";
import { Button } from "@mui/material";
import pdfMake from "pdfmake/build/pdfmake";
import pdfFonts from "pdfmake/build/vfs_fonts";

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
      let leaveType = "123";
      console.log("data", leaveType);
      this.setState({
        loading: false,
        leaveType,
      });
    });

  // _onData = () => {
  //     const { onData } = this.props;
  //     console.log('onData', onData)
  //     if (onData) {
  //         console.log('onData', onData)
  //       }
  //   };

  exportPDF = async () => {
    var docDefinition = {
      pageSize: "A4",
      // pageMargins: [60, 40, 40, 40],
      content: [
        { text: "แบบใบลาป่วย/ลากิจส่วนตัว/ลาพักผ่อน", fontSize: 18, bold: true, alignment: "center" },
        { text: `เขียนที่ องค์การบริหารส่วนจังหวัดนครราชสีมา`, margin: [320, 15, 0, 0] },
        { text: `วันที่ เดือน พ.ศ.`, margin: [320, 0, 0, 0] },
        { text: `เรื่อง .........................................................` },
        { text: `เรียน .........................................................` },
        { text: `ข้าพเจ้า .........................................................................`, margin: [70, 12, 0, 0] },
        { text: `ตำแหน่ง ...................................................................`, margin: [298, -20.9, 0, 0] },
        {
          text: `สังกัด ...........................................................................................................................................................................................`,
        },
        { text: `ขอลา ...............................................................................` },
        { text: `เนื่องจาก ...........................................................................................`, margin: [235, -20.9, 0, 0] },
        { text: `ตั้งแต่วันที่ ..........................................................` },
        { text: `ถึงวันที่ .....................................................`, margin: [200, -20.9, 0, 0] },
        { text: `มีกำหนด ............................... วัน`, margin: [375, -20.9, 0, 0] },
        {
          text: `ครั้งสุดท้ายข้าพเจ้าได้ ..................................................................................................................................................................`,
        },
        { text: `ตั้งแต่วันที่ ..........................................................` },
        { text: `ถึงวันที่ .....................................................`, margin: [200, -20.9, 0, 0] },
        { text: `มีกำหนด ............................... วัน`, margin: [375, -20.9, 0, 0] },
        {
          text: `ในระหว่างการลาครั้งนี้ติดต่อข้าพเจ้าได้ที่ ....................................................................................................................................`,
        },
        { text: `(ลงชื่อ) ........................................................`, margin: [270, 30, 0, 0] },
        { text: `(                                       )`, margin: [298, 0, 0, 0] },
        { text: `ตำแหน่ง .....................................................................`, margin: [245, 0, 0, 0] },
        { text: `ความเห็นของผู้บังคับบัญชา `, margin: [300, 30, 0, 0] },
        { text: ` อนุญาต          ไม่อนุญาต `, margin: [280, 0, 0, 0]},
        { text: `................................................................`, margin: [280, 0, 0, 0] },
        { text: `................................................................`, margin: [280, 0, 0, 0] },
        { text: `(ลงชื่อ) ...................................................`, margin: [280, 0, 0, 0] },
        { text: `ตำแหน่ง .................................................`, margin: [280, 0, 0, 0] },
        { text: `สถิตการลาในปีงบประมาณนี้`, margin: [60, -190, 0, 0] },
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
                  text: "",
                  alignment: "center",
                  fontSize: 14,
                },
                {
                  text: "",
                  alignment: "center",
                  fontSize: 14,
                },
                {
                  text: "",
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
                  text: "",
                  alignment: "center",
                  fontSize: 14,
                },
                {
                  text: "",
                  alignment: "center",
                  fontSize: 14,
                },
                {
                  text: "",
                  alignment: "center",
                  fontSize: 14,
                },
              ],
              [
                {
                  text: "ลาพักผ่อน",
                  alignment: "center",
                  fontSize: 14,
                },
                {
                  text: "",
                  alignment: "center",
                  fontSize: 14,
                },
                {
                  text: "",
                  alignment: "center",
                  fontSize: 14,
                },
                {
                  text: "",
                  alignment: "center",
                  fontSize: 14,
                },
              ],
            ],
          },
        },
        { text: `......................................................`, margin: [50, 30, 0, 0]},
        { text: `(ลงชื่อ)..........................................ผู้ตรวจสอบ`, margin: [35, 0, 0, 0]},
        { text: `ตำแหน่ง............................................`, margin: [40, 0, 0, 0]},
        { text: `วันที่ ............ เดือน ......................... พ.ศ. ...........`, margin: [35, 0, 0, 0]},
        { text: `ความเห็นของผู้อำนวยการฯ`, margin: [70, 30, 0, 0]},
        { text: ` อนุญาต          ไม่อนุญาต `, margin: [50, 0, 0, 0]},
        { text: `.................................................`, margin: [50, 0, 0, 0]},
        { text: `.................................................`, margin: [50, 0, 0, 0]},
        { text: `(ลงชื่อ)..........................................`, margin: [40, 0, 0, 0]},
        { text: `(..................................................)`, margin: [50, 0, 0, 0]},
        { text: `ตำแหน่ง............................................`, margin: [40, 0, 0, 0]},

        { text: `ความเห็นของนายกฯ`, margin: [320, -146, 0, 0]},
        { text: ` อนุญาต          ไม่อนุญาต `, margin: [300, 0, 0, 0]},
        { text: `.................................................`, margin: [300, 0, 0, 0]},
        { text: `.................................................`, margin: [300, 0, 0, 0]},
        { text: `(ลงชื่อ)..........................................`, margin: [290, 0, 0, 0]},
        { text: `(..................................................)`, margin: [300, 0, 0, 0]},
        { text: `ตำแหน่ง............................................`, margin: [290, 0, 0, 0]},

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
  };

  render() {
    const { loading, data } = this.state;
    return <></>;
  }
}
export default ExportReport;
