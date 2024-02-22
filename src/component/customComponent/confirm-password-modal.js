import React from "react";
import Swal from "sweetalert2";
import { Button, Dialog, DialogTitle, IconButton, DialogContent, DialogActions, Grid, TextField, Select, MenuItem } from "@mui/material";
import { EmployeeModel, AuthenModel } from "../../models";
import CloseIcon from "@mui/icons-material/Close";
import StarIcon from "@mui/icons-material/Star";
import { Toast, Password } from "primereact";
const employee_model = new EmployeeModel();
const auth_model = new AuthenModel();

let user_local = localStorage.getItem("session-user");
const { user_name } = JSON.parse(user_local);

class ConfirmPasswordDialog extends React.Component {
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
      this.setState({});
    });

  _onSubmit = () => {
    // e.preventDefault();
    this.setState({ loading: true }, async () => {
      try {
        const res = await auth_model.checkPassword({ user_name: user_name, user_password: this.state.user_password });
        if (res === true) {
          this.setState({ loading: false }, () => {
            this._onSubmitSuccess();
            this.toast.show({
              severity: "success",
              summary: "ยืนยันรหัสผ่าน",
              detail: "ยืนยันสำเร็จ",
              life: 3000,
            });
            this.handleCloseDialog();
            // setTimeout(() => {
            //   this.handleCloseDialog();
            // }, 500);
          });
        } else {
          this.setState({ loading: false }, () => {
            this.toast.show({ severity: "warn", summary: "เกิดข้อผิดพลาด", detail: "กรุณากรอกรหัสผ่านใหม่อีกครั้ง", life: 3000 });
          });
        }
      } catch (error) {
        console.error("Error checking password:", error);
      }
    });
  };

  handleCloseDialog = () => {
    const { onClose } = this.props;
    if (onClose) {
      onClose();
    }
  };

  
  _onSubmitSuccess = () => {
    const { onSubmitSuccess } = this.props;
    if (onSubmitSuccess) {
      onSubmitSuccess();
    }
  };

  render() {
    return (
      <>
        <Toast ref={(el) => (this.toast = el)} />
        <Dialog open={this.props.open} fullWidth maxWidth="xs">
          <DialogTitle>ยืนยันรหัสผ่าน</DialogTitle>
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
                <Password
                  className="w-full"
                  inputClassName="w-full p-3 md:w-30rem"
                  feedback={false}
                  value={this.state.user_password || ""}
                  onChange={(e) => this.setState({ user_password: e.target.value })}
                  toggleMask
                  required
                ></Password>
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
              ยืนยัน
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
export default ConfirmPasswordDialog;
