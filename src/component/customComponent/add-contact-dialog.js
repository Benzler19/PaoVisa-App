import React from "react";
import Swal from "sweetalert2";
import { Button, Dialog, DialogTitle, IconButton, DialogContent, DialogActions, Grid, TextField, Select, MenuItem } from "@mui/material";
import { EmployeeModel, ContactModel, SubDistrictModel, DistrictModel, ProvinceModel, AddressModel } from "../../models";
import CloseIcon from "@mui/icons-material/Close";
import StarIcon from "@mui/icons-material/Star";
import { Toast } from "primereact";
const employee_model = new EmployeeModel();
const contact_model = new ContactModel();
const address_model = new AddressModel();
const district_model = new DistrictModel();
const sub_district_model = new SubDistrictModel();
const province_model = new ProvinceModel();

let user_local = localStorage.getItem("session-user");
const { employee_table_uuid } = JSON.parse(user_local);

class AddContactDialog extends React.Component {
  constructor(props) {
    super(props);
    this.state = {
      loading: false,
      addressData: {},
      sub_district: [],
      district: [],
      province: [],
      zip_code: [],
    };
  }
  async componentDidMount() {
    this._fetchData();
  }

  _fetchData = (params = { pagination: this.state.pagination }) =>
    this.setState({ loading: true }, async () => {
      let province = await province_model.getProvinceDropDown();
      const { addressData } = this.props;
      console.log('addressData', addressData)
      let district = await district_model.getDistrictDropdownByProvince({
        primaryKey: addressData?.province_table_id
      });
      let sub_district = await sub_district_model.getSubDistrictDropdownByDistrict({
        primaryKey: addressData?.district_table_id
      })
      this.setState({
        province,
        addressData,
        loading: false,
        district,
        sub_district,
      });
    });

  // handDistrict = (e) => {
  //   const province_id = e;
  //   this.setState({ district_table_id: "", sub_district_table_id: "", zip_code: "" }, async () => {
  //     let district = await district_model.getDistrictDropdownByProvince({
  //       primaryKey: province_id,
  //     });
  //     this.setState({
  //       district,
  //     });
  //   });
  // };

  // handSubDistrict = (e) => {
  //   const district_id = e;
  //   this.setState({ sub_district_table_id: "", zip_code: "" }, async () => {
  //     let sub_district = await sub_district_model.getSubDistrictDropdownByDistrict({
  //       primaryKey: district_id,
  //     });
  //     this.setState({
  //       sub_district,
  //     });
  //   });
  // };

  // handZipCode = (e) => {
  //   const id = e;
  //   this.setState({ zip_code: "" }, async () => {
  //     let zip_code = await sub_district_model.getDropdownZipCode({
  //       primaryKey: id,
  //     });
  //     this.setState({
  //       zip_code,
  //     });
  //   });
  // };

  handDistrict = (e) => {
    const province_id = e;
    this.setState(
      (prevState) => ({
        addressData: {
          ...prevState.addressData,
          district_table_id: "",
          sub_district_table_id: "",
          zip_code: "",
        },
      }),
      async () => {
        let district = await district_model.getDistrictDropdownByProvince({
          primaryKey: province_id,
        });
        this.setState({
          district,
        });
      }
    );
  };

  handSubDistrict = (e) => {
    const district_id = e;
    this.setState(
      (prevState) => ({
        addressData: {
          ...prevState.addressData,
          sub_district_table_id: "",
          zip_code: "",
        },
      }),
      async () => {
        let sub_district = await sub_district_model.getSubDistrictDropdownByDistrict({
          primaryKey: district_id,
        });

        this.setState({
          sub_district,
        });
      }
    );
  };

  handZipCode = (e) => {
    const id = e;
    this.setState({ zip_code: "" }, async () => {
      let zip_code = await sub_district_model.getDropdownZipCode({
        primaryKey: id,
      });
      this.setState((prevState) => ({
        addressData: {
          ...prevState.addressData,
          zip_code: zip_code.zip_code,
        },
      }));
      this.setState({
        zip_code,
      });
    });
  };

  handleCloseDialog = () => {
    const { onClose } = this.props;
    if (onClose) {
      onClose();
    }
  };

  handleListItemClick = (data) => {
    if (this.props.onItemClick) {
      this.props.onItemClick(data);
    }
    this.props.onClose();
  };

  _onSubmit = (e) => {
    e.preventDefault();
    const ContactObject = {
      employee_table_uuid: employee_table_uuid,
      contact_telephone: this.state.addressData.contact_telephone,
      contact_email: this.state.addressData.contact_email,
      address_detail: this.state.addressData.address_detail,
      province_table_id: this.state.addressData.province_table_id,
      district_table_id: this.state.addressData.district_table_id,
      sub_district_table_id: this.state.addressData.sub_district_table_id,
      zip_code: this.state.addressData.zip_code,
      contact_table_uuid: this.state.addressData.contact_table_uuid,
      address_table_uuid: this.state.addressData.address_table_uuid,
    };
    this.setState({ loading: true }, async () => {
      if (!this.state.addressData.contact_table_uuid) {
        const res = await contact_model.createContactAndAddress(ContactObject);
        const { code, error_message, message } = res;
        if (res && res.address && res.contact) {
          this.setState({ loading: false }, () => {
            this.toast.show({
              severity: "success",
              summary: "บันทึกข้อมูลสำเร็จ",
              detail: "บันทึกข้อมูลสำเร็จ",
              life: 3000,
            });

            setTimeout(() => {
              this.props.onDataUpdated();
              this.handleCloseDialog();
            }, 300);
          });
        } else {
          this.setState({ loading: false }, () => {
            this.toast.show({ severity: "warn", summary: "เกิดข้อผิดพลาด", detail: "กรุณาตรวจสอบก่อนบันทึกข้อมูล", life: 3000 });
          });
        }
      } else {
        const res = await contact_model.editContactAndAddress(ContactObject);
        const { code, error_message, message } = res;
        if (res) {
          this.setState({ loading: false }, () => {
            this.toast.show({
              severity: "success",
              summary: "แก้ไขข้อมูลสำเร็จ",
              detail: "แก้ไขข้อมูลสำเร็จ",
              life: 3000,
            });

            setTimeout(() => {
              this.props.onDataUpdated();
              this.handleCloseDialog();
            }, 300);
          });
        } else {
          this.setState({ loading: false }, () => {
            this.toast.show({ severity: "warn", summary: "เกิดข้อผิดพลาด", detail: "กรุณาตรวจสอบก่อนบันทึกข้อมูล", life: 3000 });
          });
        }
      }
    });
  };

  _onDataUpdated = () => {
    const { onDataUpdated } = this.props;
    if (onDataUpdated) {
      onDataUpdated();
    }
  };

  render() {
    return (
      <>
        <Toast ref={(el) => (this.toast = el)} />
        <Dialog open={this.props.open} fullWidth maxWidth="xs">
          <DialogTitle>ข้อมูลการติดต่อ</DialogTitle>
          <IconButton
            aria-label="close"
            onClick={this.handleCloseDialog}
            sx={{
              position: "absolute",
              right: 8,
              top: 8,
              color: (theme) => theme.palette.grey[500],
            }}
          >
            <CloseIcon />
          </IconButton>
          <DialogContent dividers>
            <Grid container sx={{ padding: "1rem" }} spacing={1}>
              <Grid item md={12} sm={12} xs={12}>
                <label style={{ textAlign: "left", fontSize: 14 }}>ที่อยู่</label>
                <TextField
                  style={{ marginTop: ".5rem" }}
                  margin="normal"
                  fullWidth
                  required
                  id=""
                  name=""
                  value={this.state.addressData?.address_detail || ""}
                  onChange={(e) =>
                    this.setState({
                      addressData: {
                        ...this.state.addressData,
                        address_detail: e.target.value,
                      },
                    })
                  }
                  multiline
                  rows={3}
                  inputProps={{
                    style: { fontSize: 12 },
                  }}
                />
              </Grid>
              <Grid item md={6} sm={6} xs={12}>
                <label style={{ textAlign: "left", fontSize: 14 }}>จังหวัด</label>
                <Select
                  style={{
                    marginTop: ".5rem",
                    fontSize: 12,
                  }}
                  fullWidth
                  required
                  id=""
                  name=""
                  value={this.state.addressData?.province_table_id || ""}
                  // onChange={(e) => {
                  //   this.setState({ province_table_id: e.target.value }, () => {
                  //     this.handDistrict(e.target.value);
                  //   });
                  // }}
                  onChange={(e) => {
                    this.setState(
                      (prevState) => ({
                        addressData: {
                          ...prevState.addressData,
                          province_table_id: e.target.value,
                        },
                      }),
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
              <Grid item md={6} sm={6} xs={12}>
                <label style={{ textAlign: "left", fontSize: 14 }}>อำเภอ</label>
                <Select
                  style={{ marginTop: ".5rem", fontSize: 12 }}
                  fullWidth
                  required
                  id=""
                  name=""
                  value={this.state.addressData?.district_table_id || ""}
                  // onChange={(e) => {
                  //   this.setState({ district_table_id: e.target.value }, () => {
                  //     this.handSubDistrict(e.target.value);
                  //   });
                  // }}
                  onChange={(e) => {
                    this.setState(
                      (prevState) => ({
                        addressData: {
                          ...prevState.addressData,
                          district_table_id: e.target.value,
                        },
                      }),
                      () => {
                        this.handSubDistrict(e.target.value);
                      }
                    );
                  }}
                  disabled={!this.state.addressData?.province_table_id}
                >
                  {this.state.district.map((option) => (
                    
                    <MenuItem key={option.value} value={option.value}>
                      {option.label}
                    </MenuItem>
                  ))}
                </Select>
              </Grid>
              <Grid item md={6} sm={6} xs={12}>
                <label style={{ textAlign: "left", fontSize: 14 }}>ตำบล</label>
                <Select
                  style={{ marginTop: ".5rem", fontSize: 12 }}
                  fullWidth
                  required
                  id=""
                  name=""
                  value={this.state.addressData?.sub_district_table_id || ""}
                  // onChange={(e) => {
                  //   this.setState({ sub_district_table_id: e.target.value }, () => {
                  //     this.handZipCode(e.target.value);
                  //   });
                  // }}
                  onChange={(e) => {
                    this.setState(
                      (prevState) => ({
                        addressData: {
                          ...prevState.addressData,
                          sub_district_table_id: e.target.value,
                        },
                      }),
                      () => {
                        this.handZipCode(e.target.value);
                      }
                    );
                  }}
                  disabled={!this.state.addressData?.district_table_id}
                >
                  {this.state.sub_district.map((option) => (
                    <MenuItem key={option.value} value={option.value}>
                      {option.label}
                    </MenuItem>
                  ))}
                </Select>
              </Grid>
              <Grid item md={6} sm={6} xs={12}>
                <label style={{ textAlign: "left", fontSize: 14 }}>รหัสไปรษณีย์</label>
                <TextField
                  style={{ marginTop: ".5rem" }}
                  margin="normal"
                  fullWidth
                  required
                  id=""
                  name=""
                  value={this.state.addressData?.zip_code || ""}
                  // onChange={(e) =>
                  //   this.setState({
                  //     addressData: {
                  //       ...this.state.addressData,
                  //       zip_code: e.target.value,
                  //     },
                  //   })
                  // }
                  onChange={(e) => {
                    this.setState((prevState) => ({
                      addressData: {
                        ...prevState.addressData,
                        zip_code: e.target.value,
                      },
                    }));
                  }}
                  disabled
                  inputProps={{
                    style: { fontSize: 12 },
                  }}
                />
              </Grid>
              <Grid item md={6} sm={6} xs={12}>
                <label style={{ textAlign: "left", fontSize: 14 }}>โทรศัพท์</label>
                <TextField
                  style={{ marginTop: ".5rem" }}
                  margin="normal"
                  fullWidth
                  required
                  id=""
                  name=""
                  value={this.state.addressData?.contact_telephone || ""}
                  onChange={(e) => {
                    const onlyNumbers = e.target.value.replace(/[^0-9]/g, "");
                    this.setState({
                      addressData: {
                        ...this.state.addressData,
                        contact_telephone: onlyNumbers,
                      },
                    });
                  }}
                  inputProps={{
                    style: { fontSize: 12 },
                    maxLength: 10,
                  }}
                />
              </Grid>
              <Grid item md={6} sm={6} xs={12}>
                <label style={{ textAlign: "left", fontSize: 14 }}>อีเมล</label>
                <TextField
                  type="email"
                  style={{ marginTop: ".5rem" }}
                  margin="normal"
                  fullWidth
                  required
                  id=""
                  name=""
                  value={this.state.addressData?.contact_email || ""}
                  onChange={(e) =>
                    this.setState({
                      addressData: {
                        ...this.state.addressData,
                        contact_email: e.target.value,
                      },
                    })
                  }
                  inputProps={{
                    style: { fontSize: 12 },
                  }}
                />
              </Grid>
            </Grid>
          </DialogContent>
          <DialogActions>
            <Button
              // fullWidth
              color="success"
              type="submit"
              variant="contained"
              onClick={this._onSubmit}
            >
              บันทึก
            </Button>
            <Button
              // fullWidth
              color="error"
              variant="contained"
              onClick={this.handleCloseDialog}
            >
              ยกเลิก
            </Button>
          </DialogActions>
        </Dialog>
      </>
    );
  }
}
export default AddContactDialog;
