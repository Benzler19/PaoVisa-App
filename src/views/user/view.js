import React from "react";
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
} from "@mui/material";
import DeleteIcon from "@mui/icons-material/Delete";
import EditIcon from "@mui/icons-material/Edit";
import AddIcon from "@mui/icons-material/Add";
import SearchIcon from "@mui/icons-material/Search";
import Swal from "sweetalert2";
import { Link } from "react-router-dom";
import { UserModel, LeaveModel } from "../../models";
const user_model = new UserModel();
const leave_model = new LeaveModel();

function createData(name, code, population, size) {
  const density = population / size;
  return { name, code, population, size, density };
}

class StickyHeadTable extends React.Component {
  constructor(props) {
    super(props);
    this.state = {
      user: [],
      //   leave: [],
      page: 0,
      rowsPerPage: 10,
    };
  }

  handleChangePage = (event, newPage) => {
    this.setState({ page: newPage });
  };

  handleChangeRowsPerPage = (event) => {
    this.setState({
      rowsPerPage: +event.target.value,
      page: 0,
    });
  };

  async componentDidMount() {
    this._fetchData();
  }
  _fetchData = (params = { pagination: this.state.pagination }) =>
    this.setState({ loading: true }, async () => {
      let user = await user_model.getUserTableList();
      this.setState({
        user,
      });
    });

  _onDelete = (code) => {
    Swal.fire({
      title: "คุณแน่ใจหรือไม่ ?",
      text: "ยืนยันลบรายการนี้",
      icon: "warning",
      showCancelButton: true,
    }).then(
      ({ value }) =>
        value &&
        this.setState({ loading: true }, async () => {
          const res = await user_model.deleteUserTable({
            primaryKey: code,
          });
          if (res) {
            Swal.fire({
              title: "ลบรายการแล้ว !",
              text: "",
              icon: "success",
              showConfirmButton: false,
              timer: 1500,
            });
            this._fetchData();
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
        <Grid sx={{ textAlign: "right" }}>
          <Button
            variant="outlined"
            color="success"
            startIcon={<AddIcon />}
            component={Link}
            to="/user/insert"
          >
            เพิ่มผู้ใช้
          </Button>
        </Grid>
        <Paper sx={{ width: "100%", overflow: "hidden" }}>
          <TableContainer sx={{ maxHeight: "100%" }}>
            <Table stickyHeader aria-label="sticky table">
              <TableHead>
                <TableRow>
                  <TableCell align="center">Username</TableCell>
                  <TableCell align="center">ชื่อ-สกุล</TableCell>
                  <TableCell align="center">ระดับผู้ใช้</TableCell>
                  <TableCell align="center">จัดการ</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {Array.isArray(this.state.user)
                  ? this.state.user
                      .slice(
                        page * rowsPerPage,
                        page * rowsPerPage + rowsPerPage
                      )
                      .map((row, index) => {
                        return (
                          <TableRow
                            hover
                            role="checkbox"
                            tabIndex={0}
                            key={index}
                          >
                            <TableCell align="center">
                              {row.user_name}
                            </TableCell>
                            <TableCell align="center">
                              {`${row.first_name} ${row.last_name}`}
                            </TableCell>
                            <TableCell align="center">
                              {row.role_name}
                            </TableCell>
                            <TableCell align="center">
                              <IconButton
                                aria-label="edit"
                                color="warning"
                                title="แก้ไขผู้ใช้"
                                component={Link}
                                to={`/user/update/${row.user_table_uuid}`}
                              >
                                <EditIcon />
                              </IconButton>
                              <IconButton
                                aria-label="edit"
                                color="disable"
                                title="ข้อมูลผู้ใช้"
                                component={Link}
                                to={`/user/detail/${row.user_table_uuid}`}
                              >
                                <SearchIcon />
                              </IconButton>
                              <IconButton
                                aria-label="edit"
                                color="error"
                                title="ลบผู้ใช้"
                                onClick={(e) =>
                                    this._onDelete(row.user_table_uuid)
                                  }
                              >
                                <DeleteIcon />
                              </IconButton>
                            </TableCell>
                          </TableRow>
                        );
                      })
                  : ""}
              </TableBody>
            </Table>
          </TableContainer>
          <TablePagination
            rowsPerPageOptions={[10, 25, 100]}
            component="div"
            count={this.state.user.length}
            rowsPerPage={rowsPerPage}
            page={page}
            onPageChange={this.handleChangePage}
            onRowsPerPageChange={this.handleChangeRowsPerPage}
          />
        </Paper>
      </div>
    );
  }
}

export default StickyHeadTable;
