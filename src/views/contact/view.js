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
  Hidden,
} from "@mui/material"
import DeleteIcon from "@mui/icons-material/Delete"
import EditIcon from "@mui/icons-material/Edit"
import AddIcon from "@mui/icons-material/Add"
import { ContactModel, AddressModel } from "../../models"
import Swal from "sweetalert2"
import { Link } from "react-router-dom"
import Authoring from "../../component/auth/Authoring"
import CircularProgress from "@mui/material/CircularProgress"
let user_local = localStorage.getItem("session-user")
const { user_table_uuid } = JSON.parse(user_local)
const contact_model = new ContactModel()
const address_model = new AddressModel()
function createData(name, code, population, size) {
  const density = population / size
  return { name, code, population, size, density }
}

class StickyHeadTable extends React.Component {
  constructor(props) {
    super(props)
    this.state = {
      contact: [],
      page: 0,
      rowsPerPage: 10,
      loading: true,
      contact: [],
      is_primary: false,
    }
  }

  handleChangePage = (event, newPage) => {
    this.setState({ page: newPage })
  }

  handleChangeRowsPerPage = (event) => {
    this.setState({
      rowsPerPage: +event.target.value,
      page: 0,
    })
  }

  async componentDidMount() {
    setTimeout(() => {
      this.setState({ loading: false })
    }, 2000)
    this._fetchData()
  }

  _fetchData = (params = { pagination: this.state.pagination }) =>
    this.setState({ loading: true }, async () => {
      // let contact = await contact_model.getContactTableList()
      let contact = await contact_model.getContactWithUser({
        primaryKey: user_table_uuid,
      })
      this.setState({
        contact,
      })
    
    })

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
          const res = await contact_model.deleteContactWithAddressTable({
            primaryKey: code,
          })
          if (res) {
            Swal.fire({ title: "ลบรายการแล้ว !", text: "", icon: "success" })
            this._fetchData()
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

  render() {
    const { page, rowsPerPage, loading, contact } = this.state

    return (
      <>
        {/* {loading && <Authoring />} */}
        <div
          className="site-layout"
          style={{ margin: "3rem", padding: "0 30px" }}
        >
          <Grid sx={{ textAlign: "right" }}>
            <Button
              variant="contained"
              startIcon={<AddIcon />}
              component={Link}
              to="/contact/insert"
            >
              เพิ่มข้อมูล
            </Button>
          </Grid>
          <Paper sx={{ width: "100%", overflow: "hidden" }}>
            {/* {loading && (
              <div
                style={{
                  position: 'absolute',
                  top: 0,
                  left: 0,
                  right: 0,
                  bottom: 0,
                  zIndex: 1,
                  backgroundColor: 'rgba(255, 255, 255, 0.5)',
                  display: 'flex',
                  justifyContent: 'center',
                  alignItems: 'center',
                }}
              >
                <CircularProgress />
              </div>
            )} */}
            <TableContainer sx={{ maxHeight: "100%" }}>
              <Table stickyHeader aria-label="sticky table">
                <TableHead>
                  <TableRow>
                    <TableCell align="center">ที่อยู่</TableCell>
                    <TableCell align="center">เบอร์โทร</TableCell>
                    <TableCell align="center">อีเมล</TableCell>
                    <Hidden xsDown>
                    <TableCell align="center">รายละเอียด</TableCell>
                    <TableCell align="center"></TableCell>
                    </Hidden>
                    <TableCell align="center">จัดการ</TableCell>
                  </TableRow>
                </TableHead>
                <TableBody>
                  {contact
                    ? contact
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
                                 {`จังหวัด ${row.name} อำเภอ ${row.name_th} ตำบล ${row.s_name}`} 
                              </TableCell>
                              <TableCell align="center">
                                {row.contact_telephone}
                              </TableCell>
                              <TableCell align="center">
                                {row.contact_email}
                              </TableCell>
                              <TableCell align="center">
                                {row.description}
                              </TableCell>
                              <TableCell align="center">
                                {row.is_primary ? "ข้อมูลเริ่มต้น" : ""}
                              </TableCell>
                              <TableCell align="center">
                                <IconButton
                                  aria-label="edit"
                                  color="warning"
                                  title="แก้ไขข้อมูล"
                                  component={Link}
                                  to={`/contact/update/${row.contact_table_uuid}`}
                                >
                                  <EditIcon />
                                </IconButton>
                                <IconButton
                                  aria-label="delete"
                                  color="error"
                                  title="ลบข้อมูล"
                                  onClick={(e) =>
                                    this._onDelete(row.contact_table_uuid)
                                  }
                                >
                                  <DeleteIcon />
                                </IconButton>
                              </TableCell>
                            </TableRow>
                          )
                        })
                    : ""}
                </TableBody>
              </Table>
            </TableContainer>
            <TablePagination
              rowsPerPageOptions={[10, 25, 100]}
              component="div"
              count={contact.length}
              rowsPerPage={rowsPerPage}
              page={page}
              onPageChange={this.handleChangePage}
              onRowsPerPageChange={this.handleChangeRowsPerPage}
            />
          </Paper>
        </div>
      </>
    )
  }
}

export default StickyHeadTable
