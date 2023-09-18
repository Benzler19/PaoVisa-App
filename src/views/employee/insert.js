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
import {
  EmployeeModel,
  PrefixModel,
  PositionModel,
  BureausModel,
  ContactModel,
  SubDistrictModel,
  DistrictModel,
  ProvinceModel,
  AddressModel,
  DepartmentModel,
} from "../../models";
import Swal from "sweetalert2";
import dateFormat from "../../utils/date-format";
import { Link } from "react-router-dom";
import { prefixed } from "quill";
const employee_model = new EmployeeModel();
const prefix_model = new PrefixModel();
const position_model = new PositionModel();
const bureaus_model = new BureausModel();
const district_model = new DistrictModel();
const sub_district_model = new SubDistrictModel();
const province_model = new ProvinceModel();
const department_model = new DepartmentModel();

function createData(name, code, population, size) {
  const density = population / size;
  return { name, code, population, size, density };
}

class Insert extends React.Component {
  constructor(props) {
    super(props);
    this.state = {
      employee: [],
      departmentDropdown: [],
      PrefixDropdown: [],
      positionDropdown: [],
      BureausDropdown: [],
      sub_district: [],
      district: [],
      province: [],
      zip_code: [],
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
      let prefixDropdown = await prefix_model.getPrefixDropdown();
      let bureausDropdown = await bureaus_model.getBureausDropdown();
      let employee = await employee_model.getEmployeeList();
      // let contact = await contact_model.getContactWithUser({
      //   primaryKey: user_table_uuid,
      // })
      // this.setState({
      //   contact,
      // })
      let province = await province_model.getProvinceDropDown();
      this.setState({
        PrefixDropdown: prefixDropdown,
        BureausDropdown: bureausDropdown,
        employee,
        employee_code: "",
        first_name: "",
        last_name: "",
        birthday: "",
        citizen_id: "",
        // department_table_uuid: "",
        contact_telephone: "",
        contact_email: "",
        startdate: "",
        province,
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
    console.log("district_id", district_id);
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
    console.log("id", id);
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

  handDepartment = (e) => {
    const bureaus_table_uuid = e;
    console.log("bueraus_table_uuid", bureaus_table_uuid);
    this.setState(
      { department_table_uuid: "", position_model: "" },
      async () => {
        let departmentDropdown =
          await department_model.getDepartmentDropdownByBureaus({
            primaryKey: bureaus_table_uuid,
          });
        this.setState({
          departmentDropdown,
        });
      }
    );
  };

  handPosition = (e) => {
    const department_table_uuid = e;
    console.log("department_table_uuid", department_table_uuid);
    this.setState({ position_model: "" }, async () => {
      let positionDropdown =
        await position_model.getPositionDropdownByDepartment({
          primaryKey: department_table_uuid,
        });
      this.setState({
        positionDropdown,
      });
    });
  };

  _onSubmit = (e) => {
    e.preventDefault();
    const { history } = this.props;
    const EmployeeObject = {
      employee_code: this.state.employee_code,
      first_name: this.state.first_name,
      last_name: this.state.last_name,
      birthday: dateFormat.toFormat(this.state.birthday, "YYYY-MM-DD"),
      citizen_id: this.state.citizen_id,
      department_table_uuid: this.state.department_table_uuid,
      startdate: dateFormat.toFormat(this.state.startdate, "YYYY-MM-DD"),
      employee_type: this.state.employee_type,
      prefix_table_uuid: this.state.prefix_table_uuid,
      position_table_uuid: this.state.position_table_uuid,
      bureaus_table_uuid: this.state.bureaus_table_uuid,
      contact_telephone: this.state.contact_telephone,
      contact_email: this.state.contact_email,
      address_detail: this.state.address_detail,
      province_table_id: this.state.province_table_id,
      district_table_id: this.state.district_table_id,
      sub_district_table_id: this.state.sub_district_table_id,
      zip_code: this.state.zip_code.id,
      file_content: this.state.base64StringFirst,
      ref_type: this.state.ref_type,
      // attachment: [
      //   {
      //     ref_type: 1,
      //     base64StringFirst: this.state.base64StringFirst,
      //   },
      //   {
      //     ref_type: 2,
      //     signatureImage: this.state.signatureImage,
      //   },
      // ],
    };

    console.log("EmployeeObject", EmployeeObject);

    Swal.fire({
      title: "คุณแน่ใจหรือไม่ ?",
      text: "ยืนยันเพิ่มรายการนี้",
      icon: "warning",
      showCancelButton: true,
    }).then(
      ({ value }) =>
        value &&
        this.setState({ loading: true }, async () => {
          const res =
            employee_model.createEmployeeTableWithContact(EmployeeObject);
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

  resizeFile = (event) =>
    new Promise((resolve) => {
      const file = event.target.files[0];
      Resizer.imageFileResizer(
        file,
        300,
        300,
        "JPEG",
        100,
        0,
        (uri) => {
          this.setState({
            base64StringFirst: uri,
          });
          resolve(uri);
        },
        "base64"
      );
    });

  handleSignatureEnd = () => {
    const signatureImage = this.sigCanvas.current
      .getTrimmedCanvas()
      .toDataURL("image/png");
    console.log("Signature image:", signatureImage);
    this.setState({
      signatureImage,
    });
  };

  clearSignature = () => {
    // this.setState({sigCanvas: this.state.sigCanvas.current.clear()});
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
                    เพิ่มข้อมูลพนักงาน
                  </label>
                </Grid>
              </Grid>

              <Grid container sx={{ padding: "1rem" }} spacing={1}>
                <Grid item md={3} sm={6} xs={12}>
                  <label style={{ textAlign: "left" }}>รหัสพนักงาน</label>
                  <TextField
                    style={{ marginTop: ".5rem" }}
                    margin="normal"
                    fullWidth
                    required
                    id=""
                    name=""
                    value={this.state.employee_code}
                    onChange={(e) =>
                      this.setState({ employee_code: e.target.value })
                    }
                  />
                </Grid>
                <Grid item md={3} sm={6} xs={12}>
                  <label style={{ textAlign: "left" }}>คำนำหน้า</label>
                  <Select
                    style={{ marginTop: ".5rem" }}
                    fullWidth
                    required
                    id=""
                    name=""
                    value={this.state.prefix_table_uuid || ""}
                    onChange={(e) =>
                      this.setState({ prefix_table_uuid: e.target.value })
                    }
                  >
                    {this.state.PrefixDropdown.map((option) => (
                      <MenuItem key={option.value} value={option.value}>
                        {option.label}
                      </MenuItem>
                    ))}
                  </Select>
                </Grid>
                <Grid item md={3} sm={6} xs={12}>
                  <label style={{ textAlign: "left" }}>ชื่อ</label>
                  <TextField
                    style={{ marginTop: ".5rem" }}
                    margin="normal"
                    fullWidth
                    required
                    id=""
                    name=""
                    value={this.state.first_name}
                    onChange={(e) =>
                      this.setState({ first_name: e.target.value })
                    }
                  />
                </Grid>
                <Grid item md={3} sm={6} xs={12}>
                  <label style={{ textAlign: "left" }}>นามสกุล</label>
                  <TextField
                    style={{ marginTop: ".5rem" }}
                    margin="normal"
                    fullWidth
                    required
                    id=""
                    name=""
                    value={this.state.last_name}
                    onChange={(e) =>
                      this.setState({ last_name: e.target.value })
                    }
                  />
                </Grid>
                <Grid item md={3} sm={6} xs={12}>
                  <label style={{ textAlign: "left" }}>วันเกิด</label>
                  <Calendar
                    style={{ marginTop: ".5rem" }}
                    margin="normal"
                    inputStyle={{ width: "60rem", height: "3.45rem" }}
                    required
                    value={this.state.birthday}
                    onChange={(e) => {
                      this.setState({ birthday: e.target.value });
                    }}
                    // showButtonBar
                    showIcon
                    dateFormat="dd/mm/yy"
                  />
                </Grid>
                <Grid item md={3} sm={6} xs={12}>
                  <label style={{ textAlign: "left" }}>รหัสบัตรประชาชน</label>
                  <TextField
                    // type="number"
                    style={{ marginTop: ".5rem" }}
                    margin="normal"
                    fullWidth
                    required
                    id=""
                    name=""
                    value={this.state.citizen_id}
                    onChange={(e) =>
                      this.setState({ citizen_id: e.target.value })
                    }
                    inputProps={{ maxLength: 13 }}
                  />
                </Grid>
                <Grid item md={3} sm={6} xs={12}>
                  <label style={{ textAlign: "left" }}>สังกัดสำนัก/กอง</label>
                  <Select
                    style={{ marginTop: ".5rem" }}
                    fullWidth
                    required
                    id=""
                    name=""
                    value={this.state.bureaus_table_uuid}
                    onChange={(e) => {
                      this.setState(
                        { bureaus_table_uuid: e.target.value },
                        () => {
                          this.handDepartment(e.target.value);
                        }
                      );
                    }}
                  >
                    {this.state.BureausDropdown.map((option) => (
                      <MenuItem key={option.value} value={option.value}>
                        {option.label}
                      </MenuItem>
                    ))}
                  </Select>
                </Grid>
                <Grid item md={3} sm={6} xs={12}>
                  <label style={{ textAlign: "left" }}>แผนก</label>
                  <Select
                    style={{ marginTop: ".5rem" }}
                    fullWidth
                    required
                    id=""
                    name=""
                    value={this.state.department_table_uuid}
                    onChange={(e) => {
                      this.setState(
                        { department_table_uuid: e.target.value },
                        () => {
                          this.handPosition(e.target.value);
                        }
                      );
                    }}
                    disabled={!this.state.bureaus_table_uuid}
                  >
                    {this.state.departmentDropdown.map((option) => (
                      <MenuItem key={option.value} value={option.value}>
                        {option.label}
                      </MenuItem>
                    ))}
                  </Select>
                </Grid>
                <Grid item md={3} sm={6} xs={12}>
                  <label style={{ textAlign: "left" }}>ตำแหน่ง</label>
                  <Select
                    style={{ marginTop: ".5rem" }}
                    fullWidth
                    required
                    id=""
                    name=""
                    value={this.state.position_table_uuid || ""}
                    onChange={(e) => {
                      this.setState({ position_table_uuid: e.target.value });
                    }}
                    disabled={!this.state.department_table_uuid}
                  >
                    {this.state.positionDropdown.map((option) => (
                      <MenuItem key={option.value} value={option.value}>
                        {option.label}
                      </MenuItem>
                    ))}
                  </Select>
                </Grid>
                <Grid item md={3} sm={6} xs={12}>
                  <label style={{ textAlign: "left" }}>ประเภทบุคลากร</label>
                  <Select
                    fullWidth
                    style={{ marginTop: ".5rem" }}
                    value={this.state.employee_type}
                    onChange={(e) =>
                      this.setState({ employee_type: e.target.value })
                    }
                  >
                    <MenuItem value={1}>ข้าราชการ</MenuItem>
                    <MenuItem value={2}>พนักงานจ้างทั่วไป</MenuItem>
                    <MenuItem value={3}>พนักงานจ้างตามภารกิจ</MenuItem>
                  </Select>
                </Grid>
                {this.state.employee_type === 1 ? (
                  <>
                    <Grid item md={3} sm={6} xs={12}>
                      <label style={{ textAlign: "left" }}>
                        วันที่เริ่มบรรจุ
                      </label>
                      <Calendar
                        style={{ marginTop: ".5rem" }}
                        margin="normal"
                        inputStyle={{ width: "60rem", height: "3.45rem" }}
                        required
                        value={this.state.startdate}
                        onChange={(e) => {
                          this.setState({ startdate: e.target.value });
                        }}
                        // showButtonBar
                        showIcon
                        dateFormat="dd/mm/yy"
                      />
                    </Grid>
                  </>
                ) : (
                  <Grid item md={3} sm={6} xs={12}>
                    <label style={{ textAlign: "left" }}>
                      วันที่เริ่มทำงาน
                    </label>
                    <Calendar
                      style={{ marginTop: ".5rem" }}
                      margin="normal"
                      inputStyle={{ width: "60rem", height: "3.45rem" }}
                      required
                      value={this.state.startdate}
                      onChange={(e) => {
                        this.setState({ startdate: e.target.value });
                      }}
                      // showButtonBar
                      showIcon
                      dateFormat="dd/mm/yy"
                    />
                  </Grid>
                )}

                <Grid item md={3} sm={6} xs={12}>
                  <label style={{ textAlign: "left" }}>
                    เพิ่มรูปภาพประจำตัว
                  </label>
                  <Button
                    fullWidth
                    style={{ marginTop: ".5rem" }}
                    // component="label"
                    // type="file"
                    color="secondary"
                    variant="outlined"
                    startIcon={<CloudUploadOutlinedIcon />}
                    // sx={{ margin: 2 }}
                    onChange={this.resizeFile}
                    // onClick={() => triggerBase64Download(this.state.base64StringFirst, 'ใบรับรองแพทย์')}
                  >
                    <input
                      type="file"
                      accept=".png,.jpg,.jpeg"
                      multiple
                      // upload
                      style={{
                        position: "absolute",
                        top: 0,
                        right: 0,
                        bottom: 0,
                        left: 0,
                        opacity: 0,
                      }}
                    />
                    อัปโหลดรูปภาพประจำตัว
                  </Button>
                </Grid>
                <Grid item md={3} sm={6} xs={12}>
                  <img
                    style={{ marginTop: "2rem" }}
                    src={this.state.base64StringFirst}
                    width="150rem"
                    height="150rem"
                  />
                </Grid>
                <Grid sx={{ paddingTop: "1rem" }} container spacing={1}>
                  <Grid item xs={12}>
                    <label
                      style={{
                        marginTop: "1rem",
                        marginLeft: "1rem",
                        fontSize: "20px",
                      }}
                    >
                      เพิ่มการติดต่อ
                    </label>
                  </Grid>
                </Grid>
                <Grid container sx={{ padding: "1rem" }} spacing={1}>
                  <Grid item md={3} sm={6} xs={12}>
                    <label style={{ textAlign: "left" }}>ที่อยู่</label>
                    <TextField
                      style={{ marginTop: ".5rem" }}
                      margin="normal"
                      fullWidth
                      required
                      id=""
                      name=""
                      value={this.state.address_detail}
                      onChange={(e) => {
                        this.setState({ address_detail: e.target.value });
                      }}
                      multiline
                      rows={4}
                    />
                  </Grid>
                  <Grid item md={3} sm={6} xs={12}>
                    <label style={{ textAlign: "left" }}>จังหวัด</label>
                    <Select
                      style={{ marginTop: ".5rem" }}
                      fullWidth
                      required
                      id=""
                      name=""
                      value={this.state.province_table_id || ""}
                      onChange={(e) => {
                        this.setState(
                          { province_table_id: e.target.value },
                          () => {
                            this.handDistrict(e.target.value);
                          }
                        );
                      }}
                    >
                      {this.state.province.map((option) => (
                        <MenuItem key={option.value} value={option.value}>
                          {option.label}
                        </MenuItem>
                      ))}
                    </Select>
                  </Grid>
                  <Grid item md={3} sm={6} xs={12}>
                    <label style={{ textAlign: "left" }}>อำเภอ</label>
                    <Select
                      style={{ marginTop: ".5rem" }}
                      fullWidth
                      required
                      id=""
                      name=""
                      value={this.state.district_table_id || ""}
                      onChange={(e) => {
                        this.setState(
                          { district_table_id: e.target.value },
                          () => {
                            this.handSubDistrict(e.target.value);
                          }
                        );
                      }}
                      disabled={!this.state.province_table_id}
                    >
                      {this.state.district.map((option) => (
                        <MenuItem key={option.value} value={option.value}>
                          {option.label}
                        </MenuItem>
                      ))}
                    </Select>
                  </Grid>
                  <Grid item md={3} sm={6} xs={12}>
                    <label style={{ textAlign: "left" }}>ตำบล</label>
                    <Select
                      style={{ marginTop: ".5rem" }}
                      fullWidth
                      required
                      id=""
                      name=""
                      value={this.state.sub_district_table_id || ""}
                      onChange={(e) => {
                        this.setState(
                          { sub_district_table_id: e.target.value },
                          () => {
                            this.handZipCode(e.target.value);
                          }
                        );
                      }}
                      disabled={!this.state.district_table_id}
                    >
                      {this.state.sub_district.map((option) => (
                        <MenuItem key={option.value} value={option.value}>
                          {option.label}
                        </MenuItem>
                      ))}
                    </Select>
                  </Grid>
                  <Grid item md={3} sm={6} xs={12}>
                    <label style={{ textAlign: "left" }}>รหัสไปรษณีย์</label>
                    <TextField
                      style={{ marginTop: ".5rem" }}
                      margin="normal"
                      fullWidth
                      required
                      id=""
                      name=""
                      value={this.state.zip_code.zip_code || ""}
                      onChange={(e) => {
                        this.setState({ zip_code: e.target.value });
                      }}
                      disabled
                    />
                  </Grid>
                  <Grid item md={3} sm={6} xs={12}>
                    <label style={{ textAlign: "left" }}>โทรศัพท์</label>
                    <TextField
                      style={{ marginTop: ".5rem" }}
                      margin="normal"
                      fullWidth
                      required
                      id=""
                      name=""
                      value={this.state.contact_telephone}
                      onChange={(e) =>
                        this.setState({ contact_telephone: e.target.value })
                      }
                      inputProps={{ maxLength: 10 }}
                    />
                  </Grid>
                  <Grid item md={3} sm={6} xs={12}>
                    <label style={{ textAlign: "left" }}>อีเมล</label>
                    <TextField
                      type="email"
                      style={{ marginTop: ".5rem" }}
                      margin="normal"
                      fullWidth
                      required
                      id=""
                      name=""
                      value={this.state.contact_email}
                      onChange={(e) =>
                        this.setState({ contact_email: e.target.value })
                      }
                    />
                  </Grid>
                </Grid>
                <Grid sx={{ paddingTop: "1rem" }} container spacing={1}>
                  <Grid item xs={12}>
                    <label
                      style={{
                        marginTop: "1rem",
                        marginLeft: "1rem",
                        fontSize: "20px",
                      }}
                    >
                      ลายเซ็น
                    </label>
                  </Grid>
                </Grid>
                <Grid container sx={{ padding: "1rem" }} spacing={1}>
                  <Grid item md={3} sm={6} xs={12}>
                    <label style={{ textAlign: "left" }}>เพิ่มลายเซ็น</label>
                    {/* <Button
                      fullWidth
                      style={{ marginTop: ".5rem" }}
                      // component="label"
                      // type="file"
                      color="secondary"
                      variant="outlined"
                      startIcon={<CloudUploadOutlinedIcon />}
                      // sx={{ margin: 2 }}
                      //    onChange={this.resizeFile}
                      // onClick={() => triggerBase64Download(this.state.base64StringFirst, 'ใบรับรองแพทย์')}
                    >
                      <input
                        type="file"
                        accept=".png"
                        multiple
                        // upload
                        style={{
                          position: "absolute",
                          top: 0,
                          right: 0,
                          bottom: 0,
                          left: 0,
                          opacity: 0,
                        }}
                      />
                      อัปโหลดลายเซ็น
                    </Button> */}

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
                    <Button
                      fullWidth
                      color="error"
                      variant="contained"
                      component={Link}
                      to="/employee/signature/{employee_table_uuid}"
                      sx={{ margin: 2 }}
                    >
                      เพิ่มลายเซ็น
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
              </Grid>
            </Card>
          </Box>
        </Paper>
      </div>
    );
  }
}

export default Insert;
