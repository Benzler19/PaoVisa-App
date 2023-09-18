import React from "react";
import Resizer from "react-image-file-resizer";
import SignatureCanvas from "react-signature-canvas";
import {
  Paper,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TablePagination,
  TableRow,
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
} from "@mui/material";
import { Calendar } from "primereact/calendar";
import DeleteIcon from "@mui/icons-material/Delete";
import EditIcon from "@mui/icons-material/Edit";
import AddIcon from "@mui/icons-material/Add";
import CloudUploadOutlinedIcon from "@mui/icons-material/CloudUploadOutlined";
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
      const {
        employee_table_uuid,
      } = employee;
      let attachment = await attachment_model.getAttachmentTableBySignature({
        ref_uuid: code,
      })
      const {
        attachment_table_uuid,
        file_contect,
        ref_uuid,
        ref_type,
      } = attachment;
      console.log("attachment",attachment);
      this.setState({
        employee_table_uuid,
        attachment_table_uuid,
        file_contect,
        ref_uuid,
        ref_type,
      });
    });

  _onSubmit = (e) => {
    e.preventDefault();
    const { history } = this.props;
    const attachmentObject = {
      file_contect: this.state.file_contect,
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
          const res = attachment_model.createAttachmentTable(attachmentObject);
          const { code, error_message, message } = res;
          if (code !== 400) {
            Swal.fire({
              title: "เพิ่มรายการแล้ว !",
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

  handleSignatureEnd = () => {
    const canvas = this.sigCanvas.current;
    canvas.willReadFrequently = true;
    const file_contect = canvas.getTrimmedCanvas().toDataURL("image/png");
    this.setState({
      file_contect,
    });
  };

  clearSignature = () => {
    this.sigCanvas.current.clear();
  };

  render() {
    const { page, rowsPerPage } = this.state;

    return (
      <div
        className="site-layout"
        style={{
          margin: "3rem",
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
                      fontSize: "20px",
                    }}
                  >
                    เพิ่มลายเซ็น
                  </label>
                </Grid>
              </Grid>

              <Grid container sx={{ padding: "1rem" }} spacing={1}>
                <Grid item md={3} sm={6} xs={12}>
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
