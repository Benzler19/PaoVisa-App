import React from "react";
import Resizer from "react-image-file-resizer";
import {
  Paper,
  Button,
  Grid,
  Box,
  Card,
  TextField,
  Select,
  MenuItem,
  Avatar,
} from "@mui/material";
import liff from "@line/liff";
import { Calendar } from "primereact/calendar";
import DeleteIcon from "@mui/icons-material/Delete";
import EditIcon from "@mui/icons-material/Edit";
import AddIcon from "@mui/icons-material/Add";
import CloudUploadOutlinedIcon from "@mui/icons-material/CloudUploadOutlined";
import {
  ContactModel,
  EmployeeModel,
  PrefixModel,
  PositionModel,
  BureausModel,
  SubDistrictModel,
  DistrictModel,
  ProvinceModel,
  AddressModel,
  AttachmentModel,
  DepartmentModel,
  LineModel,
} from "../../models";
import Swal from "sweetalert2";
import dateFormat from "../../utils/date-format";
import { Link } from "react-router-dom";
const employee_model = new EmployeeModel();
const contact_model = new ContactModel();
const prefix_model = new PrefixModel();
const position_model = new PositionModel();
const bureaus_model = new BureausModel();
const address_model = new AddressModel();
const district_model = new DistrictModel();
const sub_district_model = new SubDistrictModel();
const province_model = new ProvinceModel();
const attachment_model = new AttachmentModel();
const department_model = new DepartmentModel();
const line_model = new LineModel();
let user_local = localStorage.getItem("session-user");
const { user_table_uuid } = JSON.parse(user_local);

function createData(name, code, population, size) {
  const density = population / size;
  return { name, code, population, size, density };
}

class Update extends React.Component {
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
  }

  async componentDidMount() {
    this._fetchData();
  }
  _fetchData = (params = { pagination: this.state.pagination }) =>
    this.setState({ loading: true }, async () => {
      let prefixDropdown = await prefix_model.getPrefixDropdown();
      let bureausDropdown = await bureaus_model.getBureausDropdown();
      let { code } = this.props.match.params;
      let employee = await employee_model.getEmployeeTableById({
        primaryKey: code,
      });
      const {
        employee_table_uuid,
        employee_code,
        first_name,
        last_name,
        birthday,
        citizen_id,
        department_table_uuid,
        startdate,
        employee_type,
        position_table_uuid,
        bureaus_table_uuid,
        prefix_table_uuid,
      } = employee;

      let departmentDropdown =
        await department_model.getDepartmentDropdownByBureaus({
          primaryKey: bureaus_table_uuid,
        });

      let positionDropdown =
        await position_model.getPositionDropdownByDepartment({
          primaryKey: department_table_uuid,
        });
      let contact = await contact_model.getContactfromCreateLeave({
        primaryKey: employee_table_uuid,
      });
      const {
        contact_table_uuid,
        address_table_uuid,
        contact_telephone,
        contact_email,
      } = contact;
      let address = await address_model.getAddressTableById({
        primaryKey: address_table_uuid,
      });
      const {
        address_detail,
        province_table_id,
        district_table_id,
        sub_district_table_id,
      } = address;
      let province = await province_model.getProvinceDropDown();
      let district = await district_model.getDistrictDropdownByProvince({
        primaryKey: address.province_table_id,
      });
      let sub_district =
        await sub_district_model.getSubDistrictDropdownByDistrict({
          primaryKey: address.district_table_id,
        });
      let zip_code = await sub_district_model.getDropdownZipCode({
        primaryKey: sub_district_table_id,
      });
      let attachment = await attachment_model.getAttachmentTableByProfile({
        ref_uuid: code,
      });
      const { attachment_table_uuid, ref_uuid, ref_type } = attachment;
      let line = await line_model.getLineTableById({
        primaryKey: user_table_uuid,
      });
      console.log("line", line);
      this.setState({
        employee,
        contact,
        employee_table_uuid,
        contact_table_uuid,
        // departmentDropDown,
        PrefixDropdown: prefixDropdown,
        // positionDropdown,
        BureausDropdown: bureausDropdown,
        employee_code,
        first_name,
        last_name,
        birthday,
        citizen_id,
        employee_type,
        department_table_uuid,
        contact_telephone,
        contact_email,
        startdate,
        position_table_uuid,
        bureaus_table_uuid,
        prefix_table_uuid,
        province_table_id,
        district_table_id,
        sub_district_table_id,
        province,
        district,
        sub_district,
        zip_code,
        address_table_uuid,
        address_detail,
        attachment_table_uuid,
        ref_uuid,
        base64StringFirst: attachment.file_content,
        ref_type,
        departmentDropdown,
        positionDropdown,
        line_table_uuid: line.line_table_uuid,
        user_id: line.user_id,
        email: line.email,
        access_token: line.access_token,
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
      employee_table_uuid: this.state.employee_table_uuid,
      employee_code: this.state.employee_code,
      first_name: this.state.first_name,
      last_name: this.state.last_name,
      birthday: dateFormat.dateFormat.toFormat(
        this.state.birthday,
        "YYYY-MM-DD"
      ),
      citizen_id: this.state.citizen_id,
      department_table_uuid: this.state.department_table_uuid,
      startdate: dateFormat.dateFormat.toFormat(
        this.state.startdate,
        "YYYY-MM-DD"
      ),
      prefix_table_uuid: this.state.prefix_table_uuid,
      position_table_uuid: this.state.position_table_uuid,
      bureaus_table_uuid: this.state.bureaus_table_uuid,
      employee_type: this.state.employee_type,
    };
    console.log("EmployeeObject", EmployeeObject);
    const ContactObject = {
      contact_table_uuid: this.state.contact_table_uuid,
      contact_telephone: this.state.contact_telephone,
      contact_email: this.state.contact_email,
      employee_table_uuid: this.state.employee_table_uuid,
      ref_uuid: this.state.employee_table_uuid,
      address_table_uuid: this.state.address_table_uuid,
      is_primary: true,
    };
    const AddressObject = {
      address_table_uuid: this.state.address_table_uuid,
      address_detail: this.state.address_detail,
      sub_district_table_id: this.state.sub_district_table_id,
      district_table_id: this.state.district_table_id,
      province_table_id: this.state.province_table_id,
    };
    const AttachmentObject = {
      attachment_table_uuid: this.state.attachment_table_uuid,
      file_content: this.state.base64StringFirst,
      ref_type: this.state.ref_type,
      ref_uuid: this.state.ref_uuid,
    };
    console.log("AttachmentObject", AttachmentObject);
    Swal.fire({
      title: "คุณแน่ใจหรือไม่ ?",
      text: "ยืนยันแก้ไขรายการนี้",
      icon: "warning",
      showCancelButton: true,
    }).then(
      ({ value }) =>
        value &&
        this.setState({ loading: true }, async () => {
          try {
            const promise1 = employee_model.editEmployeeTable(EmployeeObject);
            const promise2 = contact_model.editContactTable(ContactObject);
            const promise3 = address_model.editAddressTable(AddressObject);
            const promise4 =
              attachment_model.editAttachmentTable(AttachmentObject);
            const [res1, res2, res3, res4] = await Promise.all([
              promise1,
              promise2,
              promise3,
              promise4,
            ]);

            if (res1 && res2 && res3 && res4) {
              Swal.fire({
                title: "แก้ไขข้อมูลแล้ว !",
                text: "",
                icon: "success",
                showConfirmButton: false,
                timer: 1500,
              }).then(() => {
                history.push("/employee");
              });
            } else {
              this.setState({ loading: false }, () => {
                Swal.fire({
                  title: "เกิดข้อผิดพลาด !",
                  text: "ไม่สามารถดำเนินการได้ !",
                  icon: "error",
                });
              });
            }
          } catch (error) {
            this.setState({ loading: false }, () => {
              Swal.fire({
                title: "เกิดข้อผิดพลาด !",
                text: "ไม่สามารถดำเนินการได้ !",
                icon: "error",
              });
            });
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

  // signInWithLine = async () => {
  //   await liff.init({ liffId: "2000650758-3gOj5wMZ" }).catch((err) => {
  //     throw err;
  //   });
  //   try {
  //     if (liff.isLoggedIn()) {
  //       console.log("success");
  //       // const accessToken = liff.getAccessToken();
  //       // console.log("accessToken", accessToken);
  //       liff.getAccessToken()
  //         .then((accessToken) => {
  //           console.log("got accessToken", accessToken);
  //           if (accessToken) {
  //             console.log("accessToken send to backend");
  //             fetch(
  //               "https://pao-visa-api.vercel.app/api/lineTable/verifyAccessToken",
  //               {
  //                 headers: {
  //                   "Content-Type": "application/json",
  //                   Authorization: `Bearer ${accessToken}`,
  //                 },
  //               }
  //             );
  //           } else {
  //             console.error("Access token is not available");
  //           }
  //         })
  //         .catch((err) => {
  //           console.error(err);
  //         });
  //     } else {
  //       console.log("pls login");
  //       liff.login();
  //     }
  //   } catch (err) {
  //     console.log(err);
  //   }
  // };

  signInWithLine1 = async () => {
    await liff.init({ liffId: "2000650758-3gOj5wMZ" }).catch((err) => {
      throw err;
    });
    try {
      if (liff.isLoggedIn()) {
        liff
          .getAccessToken()
          .then((accessToken) => {
            liff
              .getProfile()
              .then((profile) => {
                const userProfile = profile.userId;
                const email = liff.getDecodedIDToken().email;

                const LineObject = {
                  line_table_uuid: this.state.line_table_uuid,
                  user_id: userProfile,
                  email,
                  user_table_uuid: user_table_uuid,
                  access_token: accessToken,
                };
                console.log('LineObject', LineObject)
                this.setState(
                  {
                    user_id: userProfile ,
                    email,
                    access_token: accessToken
                  },
                  () => {
                    console.log("id", this.state.user_id);
                    console.log("email", this.state.email);
                    console.log("access_token", this.state.access_token);
                    this.setState({ loading: true }, async () => {
                      try {
                        const promise1 = line_model.editLineTable(LineObject);
                      } catch (err) {
                        console.error(err);
                      }
                    });
                  }
                );
              })
              .catch((err) => {
                console.error(err);
              });
          })
          .catch((err) => {
            console.error(err);
          });
      } else {
        console.log("pls login");
        liff.login();
      }
    } catch (err) {
      console.log(err);
    }
  };

  signInWithLine2 = async () => {
    await liff.init({ liffId: "2000650758-3gOj5wMZ" }).catch((err) => {
      throw err;
    });
    try {
      
      if (liff.isLoggedIn()) {
        console.log("success");
        // let profile = await liff.getProfile();
        // this.setState({
        //   userLineID: profile.userId,
        //   email: liff.getDecodedIDToken().email;
        // });
        liff.getProfile().then(profile => {
          const userProfile = profile.userId;
          const email = liff.getDecodedIDToken().email; 
          this.setState({
            userProfile,
            email
          });
        }).catch(
            err => console.error(err)
          );     
        console.log('id', this.state.userProfile)
        console.log('email', this.state.email)
        const LineObject = {
          line_table_uuid: this.state.line_table_uuid,
          user_id: this.state.userProfile,
          email: this.state.email,
          user_table_uuid: user_table_uuid,
        };
        console.log("LineObject", LineObject)
            this.setState({ loading: true }, async () => {
              try {
                const promise1 = line_model.editLineTable(LineObject);
              } catch (err) {
                console.log(err);
              }
            })
      } else {
        console.log("pls login");
        liff.login();
      }
    } catch (err) {
      console.log(err);
    }
  };

  signInWithLine3 = async () => {
    await liff.init({ liffId: "2000650758-3gOj5wMZ" }).catch((err) => {
      throw err;
    });
    try {
      
      if (liff.isLoggedIn()) {
        console.log("success");
        liff.getProfile().then(profile => {
          const userProfile = profile.userId;
          const email = liff.getDecodedIDToken().email; 
          this.setState({
            userProfile,
            email
          });
        }).catch(
            err => console.error(err)
          );
          liff
          .getAccessToken()
          .then((accessToken) => {
            console.log("Access Token:", accessToken);
            this.setState({
              accessToken
            });
          }).catch(
            err => console.error(err)
          );
          
        console.log('id', this.state.userProfile)
        console.log('email', this.state.email)
        console.log("Access Token:", this.state.accessToken);
        const LineObject = {
          line_table_uuid: this.state.line_table_uuid,
          user_id: this.state.userProfile,
          email: this.state.email,
          user_table_uuid: user_table_uuid,
          access_token: this.state.accessToken
        };
        console.log("LineObject", LineObject)
            this.setState({ loading: true }, async () => {
              try {
                const promise1 = line_model.editLineTable(LineObject);
              } catch (err) {
                console.log(err);
              }
            })
      } else {
        console.log("pls login");
        liff.login();
      }
    } catch (err) {
      console.log(err);
    }
  };

  signInWithLine4 = async () => {
    await liff.init({ liffId: "2000650758-3gOj5wMZ" }).catch((err) => {
      throw err;
    });
    try {
      
      if (liff.isLoggedIn()) {
        console.log("success");
        liff.getProfile().then(profile => {
          const userProfile = profile.userId;
          const email = liff.getDecodedIDToken().email; 
          this.setState({
            userProfile,
            email
          });
        }).catch(
            err => console.error(err)
          );     
        console.log('id', this.state.userProfile)
        console.log('email', this.state.email)
        const LineObject = {
          line_table_uuid: this.state.line_table_uuid,
          user_id: this.state.userProfile,
          email: this.state.email,
         user_table_uuid: user_table_uuid,
        };
        console.log("LineObject", LineObject)
            this.setState({ loading: true }, async () => {
              try {
                const promise1 = line_model.editLineTable(LineObject);
              } catch (err) {
                console.log(err);
              }
            })
      } else {
        console.log("pls login");
        liff.login();
      }
    } catch (err) {
      console.log(err);
    }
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
                      fontSize: "20px",
                    }}
                  >
                    แก้ไขข้อมูลพนักงาน
                  </label>
                </Grid>
              </Grid>
              <Grid
                sx={{
                  padding: "1rem",
                  display: "flex",
                  justifyContent: "center",
                  alignItems: "center",
                }}
                container
                spacing={1}
              >
                <Grid item xs={12}>
                  <label
                    style={{
                      marginTop: "1rem",
                      marginLeft: "1rem",
                      display: "flex",
                      justifyContent: "center",
                    }}
                  >
                    รูปภาพประจำตัว
                  </label>
                </Grid>
                <Grid item md={12} sm={12} xs={12}>
                  <Avatar
                    style={{
                      marginTop: "0.5rem",
                      marginLeft: "auto",
                      marginRight: "auto",
                    }}
                    sx={{ width: 150, height: 150 }}
                    src={this.state.base64StringFirst}
                  />
                </Grid>
                <Grid item md={2} sm={6} xs={12}>
                  <Button
                    fullWidth
                    margin="normal"
                    style={{ marginTop: ".5rem" }}
                    color="secondary"
                    variant="outlined"
                    startIcon={<CloudUploadOutlinedIcon />}
                    onChange={this.resizeFile}
                  >
                    <input
                      type="file"
                      accept=".png,.jpg,.jpeg"
                      multiple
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
                  {/* <TextField
                    type="date"
                    style={{ marginTop: ".5rem" }}
                    margin="normal"
                    fullWidth
                    required
                    id=""
                    name=""
                    value={this.state.birthday}
                    onChange={(e) =>
                      this.setState({ birthday: e.target.value })
                    }
                  /> */}
                  <Calendar
                    locale="th"
                    style={{
                      marginTop: ".5rem",
                      width: "100%",
                      height: "3.4rem",
                    }}
                    margin="normal"
                    required
                    value={new Date(this.state.birthday)}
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
                    value={this.state.bureaus_table_uuid || ""}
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
                  <label style={{ textAlign: "left" }}>ฝ่าย</label>
                  <Select
                    style={{ marginTop: ".5rem" }}
                    fullWidth
                    required
                    id=""
                    name=""
                    value={this.state.department_table_uuid || ""}
                    onChange={(e) => {
                      this.setState(
                        { department_table_uuid: e.target.value },
                        () => {
                          this.handPosition(e.target.value);
                        }
                      );
                    }}
                    // disabled={!this.state.bureaus_table_uuid}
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
                    // disabled={!this.state.department_table_uuid}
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
                    value={this.state.employee_type || ""}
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
                        locale="th"
                        style={{
                          marginTop: ".5rem",
                          width: "100%",
                          height: "3.4rem",
                        }}
                        margin="normal"
                        required
                        value={new Date(this.state.startdate)}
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
                      locale="th"
                      style={{
                        marginTop: ".5rem",
                        width: "100%",
                        height: "3.4rem",
                      }}
                      margin="normal"
                      required
                      value={new Date(this.state.startdate)}
                      onChange={(e) => {
                        this.setState({ startdate: e.target.value });
                      }}
                      // showButtonBar
                      showIcon
                      dateFormat="dd/mm/yy"
                    />
                  </Grid>
                )}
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
                    แก้ไขการติดต่อ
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
                    value={this.state.address_detail || ""}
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
                  />
                </Grid>
                <Grid item md={3} sm={6} xs={12}>
                  <label style={{ textAlign: "left" }}>อีเมล</label>
                  <TextField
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
                    เพิ่ม LINE
                  </label>
                </Grid>
              </Grid>
              <Grid container sx={{ padding: "1rem" }} spacing={1}>
                <Grid item md={3} sm={6} xs={12}>
                  <Button
                    // fullWidth
                    color="success"
                    type="submit"
                    variant="contained"
                    // endIcon={<SendIcon />}
                    sx={{ margin: 2 }}
                    onClick={this.signInWithLine1}
                  >
                    Login1
                  </Button>
                </Grid>
                <Grid item md={3} sm={6} xs={12}>
                  <Button
                    // fullWidth
                    color="success"
                    type="submit"
                    variant="contained"
                    // endIcon={<SendIcon />}
                    sx={{ margin: 2 }}
                    onClick={this.signInWithLine2}
                  >
                    Login2
                  </Button>
                </Grid>
                <Grid item md={3} sm={6} xs={12}>
                  <Button
                    // fullWidth
                    color="success"
                    type="submit"
                    variant="contained"
                    // endIcon={<SendIcon />}
                    sx={{ margin: 2 }}
                    onClick={this.signInWithLine3}
                  >
                    Login3
                  </Button>
                </Grid>
                <Grid item md={3} sm={6} xs={12}>
                  <Button
                    // fullWidth
                    color="success"
                    type="submit"
                    variant="contained"
                    // endIcon={<SendIcon />}
                    sx={{ margin: 2 }}
                    onClick={this.signInWithLine4}
                  >
                    Login4
                  </Button>
                </Grid>
                </Grid>
                <Grid container sx={{ padding: "1rem" }} spacing={1}>
                <Grid item md={3} sm={6} xs={12}>
                  <label style={{ textAlign: "left" }}>email</label>
                  <TextField
                    style={{ marginTop: ".5rem" }}
                    margin="normal"
                    fullWidth
                    required
                    id=""
                    name=""
                    value={this.state.email}
                    // onChange={(e) =>
                    //   this.setState({ name: e.target.value })
                    // }
                    disabled
                  />
                </Grid>
                <Grid item md={3} sm={6} xs={12}>
                  <label style={{ textAlign: "left" }}>userid</label>
                  <TextField
                    style={{ marginTop: ".5rem" }}
                    margin="normal"
                    fullWidth
                    required
                    id=""
                    name=""
                    value={this.state.user_id}
                    // onChange={(e) =>
                    //   this.setState({ name: e.target.value })
                    // }
                    disabled
                  />
                </Grid>
                <Grid item md={3} sm={6} xs={12}>
                  <label style={{ textAlign: "left" }}>accesstoken</label>
                  <TextField
                    style={{ marginTop: ".5rem" }}
                    margin="normal"
                    fullWidth
                    required
                    id=""
                    name=""
                    value={this.state.access_token}
                    // onChange={(e) =>
                    //   this.setState({ name: e.target.value })
                    // }
                    disabled
                    multiline rows={4}
                  />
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

export default Update;
