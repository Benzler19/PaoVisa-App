import React from "react"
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
  Autocomplete,
  Checkbox,
} from "@mui/material"
import DeleteIcon from "@mui/icons-material/Delete"
import EditIcon from "@mui/icons-material/Edit"
import AddIcon from "@mui/icons-material/Add"
import {
  EmployeeModel,
  ProvinceModel,
  DistrictModel,
  SubDistrictModel,
  ContactModel,
  AddressModel,
  UserModel,
} from "../../models"
import Swal from "sweetalert2"
import { Link } from "react-router-dom"
let user_local = localStorage.getItem("session-user")
const { user_table_uuid } = JSON.parse(user_local)

const employee_model = new EmployeeModel()
const province_model = new ProvinceModel()
const district_model = new DistrictModel()
const sub_district_model = new SubDistrictModel()
const contact_model = new ContactModel()
const address_model = new AddressModel()
const user_model = new UserModel()
function createData(name, code, population, size) {
  const density = population / size
  return { name, code, population, size, density }
}

class Insert extends React.Component {
  constructor(props) {
    super(props)
    this.state = {
      employee: [],
      province: [],
      district: [],
      sub_district: [],
      contact: [],
      zip_code: [],
      address: [],
      DepartmentDropDown: [],
      page: 0,
      rowsPerPage: 10,
      contactAll: [],
      is_primary: false,
    }
  }

  async componentDidMount() {
    this._fetchData()
  }
  _fetchData = (params = { pagination: this.state.pagination }) =>
    this.setState({ loading: true }, async () => {
      let contactAll = await contact_model.getContactWithUser({
        primaryKey: user_table_uuid,
      })
      this.setState({
        contactAll,
      })
      let { code } = this.props.match.params
      let contact = await contact_model.getContactTableById({
        primaryKey: code,
      })
      const {
        contact_table_uuid,
        address_table_uuid,
        contact_telephone,
        contact_email,
        employee_table_uuid,
        leave_table_uuid,
        description,
        is_primary,
      } = contact

      console.log("contact", contact)

      let address = await address_model.getAddressTableById({
        primaryKey: address_table_uuid,
      })
      const {
        address_detail,
        province_table_id,
        district_table_id,
        sub_district_table_id,
      } = address

      let province = await province_model.getProvinceDropDown()
      let district = await district_model.getDistrictDropdownByProvince({
        primaryKey: address.province_table_id,
      })
      let sub_district =
        await sub_district_model.getSubDistrictDropdownByDistrict({
          primaryKey: address.district_table_id,
        })
      let zip_code = await sub_district_model.getDropdownZipCode({
        primaryKey: sub_district_table_id,
      })

      this.setState({
        contact,
        contact_table_uuid,
        address_table_uuid,
        contact_telephone,
        contact_email,
        employee_table_uuid,
        leave_table_uuid,
        description,
        address_detail,
        province,
        district,
        sub_district,
        address_detail,
        province_table_id,
        district_table_id,
        sub_district_table_id,
        zip_code,
        is_primary,
      })
    })

  handDistrict = (e) => {
    const province_id = e
    this.setState(
      { district_table_id: "", sub_district_table_id: "", zip_code: "" },
      async () => {
        let district = await district_model.getDistrictDropdownByProvince({
          primaryKey: province_id,
        })
        console.log(district)
        this.setState({
          district,
        })
      }
    )
  }

  handSubDistrict = (e) => {
    const district_id = e
    this.setState({ sub_district_table_id: "", zip_code: "" }, async () => {
      let sub_district =
        await sub_district_model.getSubDistrictDropdownByDistrict({
          primaryKey: district_id,
        })
      console.log(sub_district)
      this.setState({
        sub_district,
      })
    })
  }

  handZipCode = (e) => {
    const id = e
    this.setState({ zip_code: "" }, async () => {
      let zip_code = await sub_district_model.getDropdownZipCode({
        primaryKey: id,
      })
      console.log(zip_code)
      this.setState({
        zip_code,
      })
    })
  }

  _onSubmit = (e) => {
    e.preventDefault()
    const { history } = this.props
    const addressObject = {
      address_table_uuid: this.state.address_table_uuid,
      address_detail: this.state.address_detail,
      province_table_id: this.state.province_table_id,
      district_table_id: this.state.district_table_id,
      sub_district_table_id: this.state.sub_district_table_id,
    }
    console.log("addressObject",addressObject);
    const contactObject = {
      contact_table_uuid: this.state.contact_table_uuid,
      contact_telephone: this.state.contact_telephone,
      contact_email: this.state.contact_email,
      description: this.state.description,
      employee_table_uuid: this.state.employee_table_uuid,
      address_table_uuid: this.state.address_table_uuid,
      is_primary: this.state.is_primary,
    }

    Swal.fire({
      title: "คุณแน่ใจหรือไม่ ?",
      text: "ยืนยันแก้ไขรายการนี้",
      icon: "warning",
      showCancelButton: true,
    }).then(
      ({ value }) =>
        value &&
        this.setState({ loading: true }, async () => {
          //   const res = contact_model.editContactTable(contactObject)
          const promise1 = contact_model.editContactTable(contactObject)
          const promise2 = address_model.editAddressTable(addressObject)
          const [res1, res2] = await Promise.all([promise1, promise2])

          if (res1 && res2) {
            Swal.fire({
              title: "บันทึกรายการแล้ว !",
              text: "",
              icon: "success",
              showConfirmButton: false,
              timer: 1500,
            }).then(() => {
              history.push("/contact")
            })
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
                })
              }
            )
          }
        })
    )
  }
  handleCheckboxChange = (event) => {
    this.setState({ isChecked: event.target.checked })
  }

  render() {
    const {
      page,
      rowsPerPage,
      province,
      employee,
      district,
      sub_district,
      zip_code,
      contact,
      address,
      is_primary,
      contactAll,
    } = this.state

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
                    เพิ่มข้อมูลการติดต่อ
                  </label>
                </Grid>
              </Grid>

              <Grid container sx={{ padding: "1rem" }} spacing={1}>
                <Grid item md={3} sm={6} xs={12}>
                  <label style={{ textAlign: "left" }}>ที่อยู่</label>
                  <TextField
                    type= "number"
                    style={{ marginTop: ".5rem" }}
                    margin="normal"
                    fullWidth
                    required
                    id=""
                    name=""
                    value={this.state.address_detail}
                    onChange={(e) =>
                      this.setState({ address_detail: e.target.value })
                    }
                    multiline
                    rows={3}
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
                          this.handDistrict(e.target.value)
                        }
                      )
                    }}
                  >
                    {province.map((option) => (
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
                          this.handSubDistrict(e.target.value)
                        }
                      )
                    }}
                    disabled={!this.state.province_table_id}
                  >
                    {district.map((option) => (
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
                          this.handZipCode(e.target.value)
                        }
                      )
                    }}
                    disabled={!this.state.district_table_id}
                  >
                    {sub_district.map((option) => (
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
                    // onChange={(e) => {
                    //   this.setState({ zip_code: e.target.value })
                    // }}
                    disabled
                  />
                </Grid>
                <Grid item md={3} sm={6} xs={12}>
                  <label style={{ textAlign: "left" }}>เบอร์โทร</label>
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
                  <label style={{ textAlign: "left" }}>อีเมลล์</label>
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
                <Grid item md={4} sm={6} xs={12}>
                  <label style={{ textAlign: "left" }}>รายละเอียด</label>
                  <TextField
                    style={{ marginTop: ".5rem" }}
                    margin="normal"
                    fullWidth
                    required
                    id=""
                    name=""
                    value={this.state.description}
                    onChange={(e) =>
                      this.setState({ description: e.target.value })
                    }
                    multiline
                    rows={4}
                  />
                </Grid>
                <Grid item md={2} sm={6} xs={12}>
                  <div style={{ display: "flex", alignItems: "center" }}>
                    <label style={{ textAlign: "left", marginRight: "10px" }}>
                      ให้เป็นที่อยู่เริ่มต้น
                    </label>
                    <Checkbox
                      checked={is_primary}
                      onChange={(e) =>
                        this.setState({ is_primary: e.target.checked })
                      }
                      // disabled={
                      //   !is_primary &&
                      //   contactAll.some((data) => data.is_primary === true)
                      // }
                    />
                  </div>
                  {/* {contactAll.some((data) => data.is_primary === true) &&
                    !is_primary && (
                      <span style={{ color: "red" }}>
                        มีข้อมูลเริ่มต้นอยู่แล้ว
                      </span>
                    )} */}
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
                      to="/contact"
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
    )
  }
}

export default Insert
