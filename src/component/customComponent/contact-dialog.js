import React from "react";
import {
  Button,
  Dialog,
  DialogTitle,
  Typography,
  List,
  ListItem,
  ListItemButton,
  ListItemText,
  IconButton,
  DialogContent,
  DialogActions,
  Divider,
  Avatar,
  ListItemIcon,
  Box,
} from "@mui/material";
import ListItemAvatar from "@mui/material/ListItemAvatar";
import { ContactModel, SubDistrictModel, DistrictModel, ProvinceModel, AddressModel } from "../../models";
import AddIcon from "@mui/icons-material/Add";
import CloseIcon from "@mui/icons-material/Close";
import EditIcon from "@mui/icons-material/Edit";
import DeleteIcon from "@mui/icons-material/Delete";
import StarIcon from "@mui/icons-material/Star";
import AddContactDialog from "./add-contact-dialog";
import { Edit } from "@mui/icons-material";
const contact_model = new ContactModel();
const address_model = new AddressModel();
const district_model = new DistrictModel();
const sub_district_model = new SubDistrictModel();
const province_model = new ProvinceModel();
let user_local = localStorage.getItem("session-user");
const { employee_table_uuid } = JSON.parse(user_local);

class ContactDialog extends React.Component {
  constructor(props) {
    super(props);
    this.state = {
      loading: false,
      addressData: [],
      sub_district: [],
      district: [],
      province: [],
      zip_code: [],
      isSecondDialogOpen: false,
    };
  }
  async componentDidMount() {
    this._fetchData();
  }

  _fetchData = (params = { pagination: this.state.pagination }) =>
    this.setState({ loading: true }, async () => {
      const { employeeTableUuid } = this.props;
      let address = [];
      let contact = await contact_model.getContactTableByEmployee({
        primaryKey: employeeTableUuid,
      });
      if (contact && contact.length > 0) {
        address = await Promise.all(
          contact.map(async (c) => {
            return await address_model.getAddressTableById({
              primaryKey: c.address_table_uuid,
            });
          })
        );
      }
      const addressData = address.map((address, index) => ({
        address_table_uuid: address.address_table_uuid,
        address_detail: address.address_detail,
        name_th: address.name_th,
        district_name_th: address.district_name_th,
        name: address.name,
        zip_code: address.zip_code,
        contact_table_uuid: contact[index].contact_table_uuid,
        contact_primary: contact[index].is_primary,
        contact_telephone: contact[index].contact_telephone,
        contact_email: contact[index].contact_email,
      }));
      let contactDefault = await contact_model.getContactTableDefault({
        primaryKey: employee_table_uuid,
      });
      this.setState({
        addressData,
        loading: false,
      });
    });

  _onAddContactDialogDataUpdated = () => {
    this._fetchData();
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

  handleAddButtonClick = () => {
    this.setState({
      isSecondDialogOpen: true,
    });
  };

 
  handleCloseAddDialog = () => {
    this.setState({
      isSecondDialogOpen: false,
    });
    this._fetchData();
  };

  render() {
    const { loading, data } = this.state;
    console.log("this.state.data", this.state.addressData);
    return (
      <>
        <Dialog open={true} fullWidth maxWidth="sm">
          <DialogTitle sx={{ m: 0, p: 2 }}>ที่อยู่และข้อมูลติดต่อ</DialogTitle>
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
            <List>
              {loading && <Typography>Loading...</Typography>}
              {this.state.addressData.map((address, index) => (
                <div key={index}>
                  <ListItem key={index}>
                    <ListItemButton
                      autoFocus
                      onClick={() => this.handleListItemClick(address)}
                      sx={{
                        "&:hover": {
                          backgroundColor: "#FFF4F8",
                        },
                      }}
                    >
                      <ListItemText
                        primary={
                          <>
                            <Typography
                              style={{ fontSize: 12 }}
                            >{`${address.address_detail}, ตำบล${address.name_th}, อำเภอ${address.district_name_th}, จังหวัด${address.name}, ${address.zip_code}`}</Typography>
                            <Typography style={{ fontSize: 12 }}>{`โทรศัพท์ ${address.contact_telephone} อีเมล ${address.contact_email}`}</Typography>
                            {/* {address.contact_primary == true ? "ค่าเริ่มต้น" : ""} */}
                          </>
                        }
                      />
                      <EditIcon />

                      <DeleteIcon />
                    </ListItemButton>
                  </ListItem>
                  {index < this.state.addressData.length - 1 && <Divider />}
                </div>
              ))}
              <Divider />
              <Box
                // noValidate
                // component="form"
                sx={{
                  display: "flex",
                  flexDirection: "column",
                  m: "auto",
                  width: "fit-content",
                }}
              >
                <ListItem>
                  <ListItemButton
                    autoFocus
                    onClick={() => this.handleAddButtonClick()}
                    sx={{
                      "&:hover": {
                        backgroundColor: "white",
                      },
                    }}
                  >
                    <ListItemAvatar>
                      <Avatar sx={{ width: 20, height: 20, backgroundColor: "#FFF4F8" }}>
                        <AddIcon style={{ color: "#FB7CA9" }} />
                      </Avatar>
                    </ListItemAvatar>
                    <ListItemText primary="เพิ่มที่อยู่" primaryTypographyProps={{ style: { fontSize: 14 } }} />
                  </ListItemButton>
                </ListItem>
              </Box>
            </List>
          </DialogContent>
          <DialogActions>
            <Button autoFocus onClick={this.handleCloseDialog}>
              ยกเลิก
            </Button>
          </DialogActions>
        </Dialog>
        {this.state.isSecondDialogOpen && (
          <AddContactDialog open={true} onClose={this.handleCloseAddDialog} onDataUpdated={this._onAddContactDialogDataUpdated} />
        )}
      </>
    );
  }
}
export default ContactDialog;
