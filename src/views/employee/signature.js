import React from "react";
import SignatureCanvas from "react-signature-canvas";
import Resizer from "react-image-file-resizer";
import { triggerBase64Download } from "react-base64-downloader";
import { Paper, Button, Grid, Box, Card } from "@mui/material";
import FileDownloadIcon from "@mui/icons-material/FileDownload";
import { AttachmentModel, EmployeeModel } from "../../models";
import Swal from "sweetalert2";
import dateFormat from "../../utils/date-format";
import { Link } from "react-router-dom";
import { prefixed } from "quill";
const attachment_model = new AttachmentModel();
const employee_model = new EmployeeModel();

function createData(name, code, population, size) {
  const density = population / size;
  return { name, code, population, size, density };
}

class Insert extends React.Component {
  constructor(props) {
    super(props);
    this.state = {
      page: 0,
      rowsPerPage: 10,
    };
    this.sigCanvas = React.createRef();
  }

  async componentDidMount() {
    this._fetchData();
  }
  _fetchData = (params = { pagination: this.state.pagination }) =>
    this.setState({ loading: true }, async () => {
      let { code } = this.props.match.params;
      let employee = await employee_model.getEmployeeTableById({
        primaryKey: code,
      });
      const { employee_table_uuid } = employee;
      let attachment = await attachment_model.getAttachmentTableBySignature({
        ref_uuid: code,
      });
      const { attachment_table_uuid, ref_uuid, ref_type } = attachment;
      this.setState({
        employee_table_uuid,
        attachment_table_uuid,
        ref_uuid,
        ref_type,
        signatureBase64: attachment.file_content,
      });
    });

  _onSubmit = (e) => {
    e.preventDefault();
    const { history } = this.props;
    const attachmentObject = {
      attachment_table_uuid: this.state.attachment_table_uuid,
      file_content: this.state.signatureImage,
      ref_uuid: this.state.employee_table_uuid,
      ref_type: 2,
    };
    console.log("attachmentObject", attachmentObject);

    Swal.fire({
      title: "คุณแน่ใจหรือไม่ ?",
      text: "ยืนยันเพิ่มรายการนี้",
      icon: "warning",
      showCancelButton: true,
    }).then(
      ({ value }) =>
        value &&
        this.setState({ loading: true }, async () => {
          let res = "";
          if (!this.state.attachment_table_uuid) {
            res = attachment_model.createAttachmentTable(attachmentObject);
          } else {
            res = attachment_model.editAttachmentTable(attachmentObject);
          }
          const { code, error_message, message } = res;
          if (code !== 400) {
            Swal.fire({
              title: "จัดการลายเซ็นแล้ว !",
              text: "",
              icon: "success",
              showConfirmButton: false,
              timer: 1500,
            }).then(() => {
              history.push("/employee");
            });
          } else {
            this.setState(
              {
                loading: false,
              },
              () => {
                Swal.fire({
                  title: "เกิดข้อผิดพลาด !",
                  text: "ไม่สามารถดำเนินการได้ !",
                  icon: "error",
                });
              }
            );
          }
        })
    );
  };

  // handleSignatureEnd = () => {
  //   const sigCanvas = this.sigCanvas.current;
  //   sigCanvas.willReadFrequently = true;
  //   const signatureImage = sigCanvas.getTrimmedCanvas().toDataURL("image/png");
  //   this.resizeFile(signatureImage);
  //   // this.setState({
  //   //   signatureImage,
  //   // });
  // };

  handleSignatureEnd = () => {
    const canvas = this.sigCanvas.current.getCanvas();
    if (canvas) {
      canvas.willReadFrequently = true;
      const signatureImage = canvas.toDataURL('image/png');
      this.resizeFile(signatureImage);
    } else {
      console.error('Canvas element not found.');
    }
  };

  clearSignature = () => {
    this.sigCanvas.current.clear();
  };

  resizeFile = (signatureImage) =>
    new Promise((resolve) => {
      const blob = this.dataURLtoBlob(signatureImage);
      Resizer.imageFileResizer(
        blob,
        300,
        300,
        "PNG",
        100,
        0,
        (uri) => {
          this.setState({
            signatureImage: uri,
          });
          resolve(uri);
        },
        "base64"
      );

      // };
      // reader.onerror = (error) => {
      //   console.error("Error reading file:", error);
      //   resolve(null); // Resolve with null on error
      // };
      // reader.readAsDataURL(signatureImage);
      // console.log("reader",reader.readAsDataURL(signatureImage));
    });
  dataURLtoBlob = (dataURL) => {
    const arr = dataURL.split(",");
    const mime = arr[0].match(/:(.*?);/)[1];
    const bstr = atob(arr[1]);
    let n = bstr.length;
    const u8arr = new Uint8Array(n);
    while (n--) {
      u8arr[n] = bstr.charCodeAt(n);
    }
    return new Blob([u8arr], { type: mime });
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
        <Paper sx={{ width: "100%", overflow: "hidden" }}>
          <Box>
            <Card>
              {/* <Typography>เพิ่มข้อมูลพนักงาน</Typography> */}
              <Grid sx={{ paddingTop: "1rem" }} container spacing={1}>
                <Grid item xs={12}>
                  <label
                    style={{
                      marginTop: "1rem",
                      marginLeft: "1rem",
                      fontSize: "16px",
                    }}
                  >
                    เพิ่มลายเซ็น
                  </label>
                </Grid>
              </Grid>
              <Grid container sx={{ padding: "1rem" }} spacing={1}>
                <Grid item md={3} sm={6} xs={12}>
                  {this.state.signatureBase64 && (
                    <>
                      <img
                        style={{
                          marginTop: "1rem",
                          maxWidth: "100%",
                          height: "auto",
                        }}
                        src={this.state.signatureBase64}
                        // width="500rem"
                        // height="200rem"
                      />
                      <Grid item xs={12}>
                        <Button
                          // fullWidth
                          color="secondary"
                          variant="outlined"
                          startIcon={<FileDownloadIcon />}
                          sx={{ margin: 2 }}
                          onClick={() =>
                            triggerBase64Download(
                              this.state.signatureBase64,
                              "ลายเซ็น"
                            )
                          }
                        >
                          ดาวน์โหลด
                        </Button>
                      </Grid>
                    </>
                  )}
                  <SignatureCanvas
                    ref={this.sigCanvas}
                    penColor="black"
                    canvasProps={{
                      width: 500,
                      height: 200,
                      className: "signature",
                      style: { border: "1px solid pink" },
                    }}
                    onEnd={this.handleSignatureEnd}
                  />
                  <Button
                    color="primary"
                    variant="contained"
                    // sx={{ margin: 2 }}
                    onClick={this.clearSignature}
                  >
                    ล้าง
                  </Button>
                </Grid>
              </Grid>
              <Grid container spacing={1}>
                <Grid item md={5} sm={3} xs={3}></Grid>
                <Grid item md={1} sm={3} xs={3}>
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
                <Grid item md={1} sm={3} xs={3}>
                  <Button
                    fullWidth
                    color="error"
                    variant="contained"
                    component={Link}
                    to="/employee"
                    sx={{ margin: 2 }}
                  >
                    ยกเลิก
                  </Button>
                </Grid>
                <Grid item md={5} sm={3} xs={3}></Grid>
              </Grid>
            </Card>
          </Box>
        </Paper>
      </div>
    );
  }
}

export default Insert;
