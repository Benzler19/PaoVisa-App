import React from "react";
import {
  Button,
} from "@mui/material";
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
  Sarabun: {
    normal: "Sarabun-Regular.ttf",
    bold: "Sarabun-Bold.ttf",
    italics: "Sarabun-Italic.ttf",
    bolditalics: "Sarabun-BoldItalic.ttf",
  },
  THSarabunNew: {
    normal: "THSarabunNew.ttf",
    bold: "THSarabunNew-Bold.ttf",
    italics: "THSarabunNew-Italic.ttf",
    bolditalics: "THSarabunNew-BoldItalic.ttf",
  },
  THSarabun: {
    normal: "THSarabun.ttf",
    bold: "THSarabun-Bold.ttf",
    italics: "THSarabun-Italic.ttf",
    bolditalics: "THSarabun-BoldItalic.ttf",
  },
};

class ViewComponent extends React.Component {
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

    exportPDF = async () => {
        var docDefinition = {
            content: [
              { text: 'สร้าง PDF ภาษาไทยด้วย pdfmake ', fontSize: 15 },
            ],
            defaultStyle:{
              font:'THSarabunNew'
            }
          };
          pdfMake.createPdf(docDefinition).open()
    }

  render() {
    const { loading, data } = this.state;
    return (
      <>
    <Button
              // fullWidth
              color="success"
              type="submit"
              variant="contained"
              onClick={this.exportPDF}
            >
              ออกไฟล์ pdf
            </Button>
      </>
    );
  }
}
export default ViewComponent;
