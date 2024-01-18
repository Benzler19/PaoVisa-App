import React from "react";
import Resizer from "react-image-file-resizer";
import { Paper, Grid, Box, Card, TextField, Select, MenuItem, Button, Avatar } from "@mui/material";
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
import ContactDialog from "../../component/customComponent/contact-dialog";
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
      isDialogOpen: false,
      isSecondDialogOpen: false,
    };
  }

  async componentDidMount() {
    this._fetchData();
  }
  _fetchData = (params = { pagination: this.state.pagination }) =>
    this.setState({ loading: true }, async () => {
      this.setState({});
    });

  handleOpenDialog = () => {
    this.setState({ isDialogOpen: true });
  };

  handleCloseDialog = () => {
    this.setState({ isDialogOpen: false });
  };

  handleAddressItemClick = (clickedData) => {
    // Handle the clicked data
    console.log("Address item clicked in parent:", clickedData);

    this.setState({
      address_detail: clickedData.address_detail,
      sub_district: clickedData.name_th,
      district: clickedData.district_name_th,
      province: clickedData.name,
      zip_code: clickedData.zip_code,
      telephone: clickedData.contact_telephone,
      email: clickedData.contact_email,
    });
  };

  handleAddButtonClick = () => {
    this.setState({
      isSecondDialogOpen: true,
    });
  };

  handleCloseSecondDialog = () => {
    this.setState({
      isSecondDialogOpen: false,
    });
  };

  render() {
    const { isDialogOpen } = this.state;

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
                    // onChange={(e) => this.setState({ contact_email: e.target.value })}
                  />
                </Grid>
                <Grid item md={3} sm={6} xs={12}>
                  <label style={{ textAlign: "left" }}>ตำบล</label>
                  <TextField
                    style={{ marginTop: ".5rem" }}
                    margin="normal"
                    fullWidth
                    required
                    id=""
                    name=""
                    value={this.state.sub_district}
                    // onChange={(e) => this.setState({ contact_email: e.target.value })}
                  />
                </Grid>
                <Grid item md={3} sm={6} xs={12}>
                  <label style={{ textAlign: "left" }}>อำเภอ</label>
                  <TextField
                    style={{ marginTop: ".5rem" }}
                    margin="normal"
                    fullWidth
                    required
                    id=""
                    name=""
                    value={this.state.district}
                    // onChange={(e) => this.setState({ contact_email: e.target.value })}
                  />
                </Grid>
                <Grid item md={3} sm={6} xs={12}>
                  <label style={{ textAlign: "left" }}>จังหวัด</label>
                  <TextField
                    style={{ marginTop: ".5rem" }}
                    margin="normal"
                    fullWidth
                    required
                    id=""
                    name=""
                    value={this.state.province}
                    // onChange={(e) => this.setState({ contact_email: e.target.value })}
                  />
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
                    value={this.state.zip_code}
                    // onChange={(e) => this.setState({ contact_email: e.target.value })}
                  />
                </Grid>
                <Grid item md={3} sm={6} xs={12}>
                  <label style={{ textAlign: "left" }}>เบอร์โทรศัพท์</label>
                  <TextField
                    style={{ marginTop: ".5rem" }}
                    margin="normal"
                    fullWidth
                    required
                    id=""
                    name=""
                    value={this.state.telephone}
                    // onChange={(e) => this.setState({ contact_email: e.target.value })}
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
                    value={this.state.email}
                    // onChange={(e) => this.setState({ contact_email: e.target.value })}
                  />
                </Grid>
                <Grid item md={3} sm={6} xs={12}>
                  <Button
                    fullWidth
                    color="secondary"
                    type="submit"
                    variant="contained"
                    // endIcon={<SendIcon />}
                    sx={{ margin: 2 }}
                    onClick={this.handleOpenDialog}
                  >
                    เลือกที่อยู่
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
                  >
                    บันทึก
                  </Button>
                </Grid>
                <Grid item md={1} sm={3} xs={3}>
                  <Button fullWidth color="error" variant="contained" component={Link} to="/employee" sx={{ margin: 2 }}>
                    ยกเลิก
                  </Button>
                </Grid>
                <Grid item md={5} sm={3} xs={3}></Grid>
              </Grid>
            </Card>
          </Box>
        </Paper>
        {isDialogOpen && (
          <ContactDialog onClose={this.handleCloseDialog} onItemClick={this.handleAddressItemClick} onAddButtonClick={this.handleAddButtonClick} />
        )}
      </div>
    );
  }
}

export default Insert;
