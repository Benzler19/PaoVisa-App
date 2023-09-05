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
  Box,
  Tab,
  Tabs,
  // TabContext,
  // TabList,
  // TabPanel,
} from "@mui/material";
import DeleteIcon from "@mui/icons-material/Delete";
import EditIcon from "@mui/icons-material/Edit";
import AddIcon from "@mui/icons-material/Add";
import SearchIcon from "@mui/icons-material/Search";
import Swal from "sweetalert2";
import { Link } from "react-router-dom";
import { LeaveModel, DocumentStatusModel } from "../../models";
const leave_model = new LeaveModel();
const status_model = new DocumentStatusModel();

function createData(name, code, population, size) {
  const density = population / size;
  return { name, code, population, size, density };
}

class StickyHeadTable extends React.Component {
  constructor(props) {
    super(props);
    this.state = {
      leave: [],
      statusforadminofficer: [],
      page: 0,
      rowsPerPage: 10,
      value: "1",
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

  handleChangeTab = (event, newValue) => {
    this.setState({ value: newValue });
  };

  async componentDidMount() {
    this._fetchData();
    try {
      const draftData = await status_model.InitialDataStatusDraft();
      const status_draft = draftData[0].document_status_table_uuid;
      this.setState({
        status_draft,
      });
    } catch (error) {}
  }
  _fetchData = (params = { pagination: this.state.pagination }) =>
    this.setState({ loading: true }, async () => {
      let leave = await leave_model.getLeaveTableList();
      let statusforadminofficer =
        await leave_model.getLeaveTableListWaitFromAdminofficer();
      this.setState({
        leave,
        statusforadminofficer,
      });
    });

  render() {
    const { page, rowsPerPage, value } = this.state;
    return (
      <div
        className="site-layout"
        style={{
          margin: "3rem",
          padding: "0 30px",
        }}
      >
        {/* <Tabs
            value={value}
            onChange={this.handleChangeTab(null, "2")}
            aria-label="lab API tabs example"
          >
            <Tab label="Item One" value="1" />
            <Tab label="Item Two" value="2" />
            <Tab label="Item Three" value="3" />
          </Tabs> */}
        <Paper sx={{ width: "100%", overflow: "hidden" }}>
          <TableContainer sx={{ maxHeight: "100%" }}>
            <Table stickyHeader aria-label="sticky table">
              <TableHead>
                <TableRow>
                  <TableCell align="center">ชื่อ-สกุล</TableCell>
                  <TableCell align="center">วันที่ลาเริ่มต้น</TableCell>
                  <TableCell align="center">เวลาลาเริ่มต้น</TableCell>
                  <TableCell align="center">วันที่ลาสิ้นสุด</TableCell>
                  <TableCell align="center">เวลาลาสิ้นสุด</TableCell>
                  <TableCell align="center">ประเภทการลา</TableCell>
                  <TableCell align="center">สถานะเอกสาร</TableCell>
                  <TableCell align="center">จัดการ</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {Array.isArray(this.state.statusforadminofficer)
                  ? this.state.statusforadminofficer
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
                            {/* {row.document_status_table_uuid != this.state.status_draft && (
                              <> */}
                            <TableCell align="center">
                              {`${row.first_name} ${row.last_name}`}
                            </TableCell>
                            <TableCell align="center">
                              {row.startdate}
                            </TableCell>
                            <TableCell align="center">
                              {row.starttime}
                            </TableCell>
                            <TableCell align="center">{row.enddate}</TableCell>
                            <TableCell align="center">{row.endtime}</TableCell>
                            <TableCell align="center">
                              {row.leave_type}
                            </TableCell>
                            <TableCell align="center">
                              {row.status_name}
                            </TableCell>
                            <TableCell align="center">
                              <IconButton
                                aria-label="edit"
                                color="warning"
                                title="ข้อมูลการลา"
                                component={Link}
                                to={`/w-adminofficer/examine/${row.leave_table_uuid}`}
                              >
                                <EditIcon />
                              </IconButton>
                            </TableCell>

                            {/* </>
                            )} */}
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
            count={this.state.statusforadminofficer.length}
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
