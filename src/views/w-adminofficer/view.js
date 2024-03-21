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
  TextField,
  InputAdornment,
  TableSortLabel,
  Autocomplete,
  List,
  ListItem,
  ListItemText,
} from "@mui/material";
import DeleteIcon from "@mui/icons-material/Delete";
import EditIcon from "@mui/icons-material/Edit";
import AddIcon from "@mui/icons-material/Add";
import SearchIcon from "@mui/icons-material/Search";
import ClearIcon from "@mui/icons-material/Clear";
import DownloadIcon from "@mui/icons-material/Download";
import Swal from "sweetalert2";
import dateFormat from "../../utils/date-format";
import { Link } from "react-router-dom";
import { LeaveModel, DocumentStatusModel, EmployeeModel } from "../../models";
import { Icon } from "@iconify/react";
import { logDOM } from "@testing-library/react";
import ExportReport from "../../component/customComponent/report-pdf";
const leave_model = new LeaveModel();
const status_model = new DocumentStatusModel();
const employee_model = new EmployeeModel();
let user_local = localStorage.getItem("session-user");
const { employee_table_uuid, role_code } = JSON.parse(user_local);

function createData(name, code, population, size) {
  const density = population / size;
  return { name, code, population, size, density };
}

class StickyHeadTable extends React.Component {
  constructor(props) {
    super(props);
    this.state = {
      statusforadminofficer: [],
      page: 0,
      rowsPerPage: 10,
      sortBy: null,
      sortOrder: "asc",
      searchQuery: "",
      filteredResults: [],
      openPDF: false,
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
      let employee = await employee_model.getEmployeeTableById({
        primaryKey: employee_table_uuid,
      });
      let statusforadminofficer = await leave_model.getLeaveTableListWaitFromAdminofficer({
        primaryKey: employee.department_table_uuid,
      });
      this.setState({
        statusforadminofficer,
      });
    });

  handleSort = (column) => {
    const { statusforadminofficer, sortBy, sortOrder } = this.state;

    const newSortOrder = sortBy === column && sortOrder === "asc" ? "desc" : "asc";

    const sortedData = [...statusforadminofficer].sort((a, b) => {
      if (newSortOrder === "asc") {
        return a[column] < b[column] ? -1 : 1;
      } else {
        return a[column] > b[column] ? -1 : 1;
      }
    });
    this.setState({
      statusforadminofficer: sortedData,
      sortBy: column,
      sortOrder: newSortOrder,
    });
  };

  handleClear = () => {
    this.setState({ searchQuery: "" });
  };

  handleSearchQueryChange = (event) => {
    const query = event.target.value;
    this.setState({ searchQuery: query }, () => {
      this.filterData();
    });
  };

  filterData = () => {
    const { searchQuery } = this.state;
    const { statusforadminofficer } = this.state;

    const filteredResults = statusforadminofficer.filter((row) => {
      const fullName = `${row.first_name} ${row.last_name}`;
      return fullName.toLowerCase().includes(searchQuery.toLowerCase());
    });

    this.setState({ filteredResults });
  };

  handleDownloadPDF = (event, row) => {
    this.setState(
      {
        exportData: row,
        openPDF: true,
      },
      () => {
        this.exportReportRef.dataPDF(this.state.exportData);
      }
    );
  };

  render() {
    const { page, rowsPerPage, sortBy, sortOrder, searchQuery, filteredResults } = this.state;
    const adminofficer = searchQuery === "" ? this.state.statusforadminofficer : filteredResults;
    const adminofficerArray = Array.isArray(adminofficer) ? adminofficer : [];

    return (
      <div
        className="site-layout"
        style={{
          marginTop: "3rem",
          marginBottom: "3rem",
          padding: "0 30px",
        }}
      >
        <TextField
          sx={{ width: "20%" }}
          placeholder="ค้นหา ชื่อ-สกุล"
          value={searchQuery}
          onChange={this.handleSearchQueryChange}
          InputProps={{
            endAdornment: (
              <InputAdornment position="end">
                {searchQuery.length > 0 ? (
                  <IconButton onClick={this.handleClear}>
                    {" "}
                    <ClearIcon />{" "}
                  </IconButton>
                ) : (
                  <SearchIcon />
                )}
              </InputAdornment>
            ),
          }}
        />
        <Paper sx={{ width: "100%", overflow: "hidden" }}>
          <TableContainer sx={{ maxHeight: "100%" }}>
            <Table stickyHeader aria-label="sticky table">
              <TableHead>
                <TableRow>
                  <TableCell align="center">ที่</TableCell>
                  <TableCell align="center">
                    <TableSortLabel active={sortBy === "frist_name"} direction={sortOrder} onClick={() => this.handleSort("frist_name")}>
                      ชื่อ-สกุล
                    </TableSortLabel>
                  </TableCell>
                  <TableCell align="center">
                    <TableSortLabel active={sortBy === "startdate"} direction={sortOrder} onClick={() => this.handleSort("startdate")}>
                      วันที่ลาเริ่มต้น
                    </TableSortLabel>
                  </TableCell>
                  <TableCell align="center">เวลาลาเริ่มต้น</TableCell>
                  <TableCell align="center">วันที่ลาสิ้นสุด</TableCell>
                  <TableCell align="center">เวลาลาสิ้นสุด</TableCell>
                  <TableCell align="center">ประเภทการลา</TableCell>
                  <TableCell align="center">สถานะเอกสาร</TableCell>
                  <TableCell align="center">จัดการ</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {adminofficer.slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage).map((row, index) => {
                  const actualIndex = page * rowsPerPage + index + 1;
                  return (
                    <TableRow hover role="checkbox" tabIndex={0} key={index}>
                      <TableCell align="center">{`${actualIndex}`}</TableCell>
                      <TableCell align="center">{`${row.first_name} ${row.last_name}`}</TableCell>
                      <TableCell align="center">{dateFormat.formattedDate(row.startdate).formattedDateShort}</TableCell>
                      <TableCell align="center">{row.starttime}</TableCell>
                      <TableCell align="center">{dateFormat.formattedDate(row.enddate).formattedDateShort}</TableCell>
                      <TableCell align="center">{row.endtime}</TableCell>
                      <TableCell align="center">{row.leave_type}</TableCell>
                      <TableCell align="center">{row.status_name}</TableCell>
                      <TableCell align="center">
                        {row.status_name === "รอเจ้าหน้าธุรการที่ตรวจสอบ" ? (
                          <>
                            <IconButton
                              aria-label="edit"
                              color="warning"
                              title="ข้อมูลการลา"
                              component={Link}
                              to={`/w-adminofficer/examine/${row.leave_table_uuid}`}
                            >
                              <EditIcon />
                            </IconButton>
                          </>
                        ) : (
                          <IconButton
                            aria-label="edit"
                            color="disable"
                            title="ข้อมูลการลา"
                            component={Link}
                            to={`/w-adminofficer/detail/${row.leave_table_uuid}`}
                          >
                            <SearchIcon />
                          </IconButton>
                        )}
                        <IconButton aria-label="download" color="disable" title="ดาวน์โหลด" onClick={(event) => this.handleDownloadPDF(event, row)}>
                          <DownloadIcon />
                        </IconButton>
                      </TableCell>
                    </TableRow>
                  );
                })}
                {searchQuery !== "" && filteredResults.length === 0 && (
                  <TableRow>
                    <TableCell colSpan={8} align="center">
                      ไม่พบบุคลากร
                    </TableCell>
                  </TableRow>
                )}
              </TableBody>
            </Table>
          </TableContainer>
          <TablePagination
            rowsPerPageOptions={[10, 25, 100]}
            component="div"
            count={searchQuery === "" ? this.state.statusforadminofficer.length : this.state.filteredResults.length}
            rowsPerPage={rowsPerPage}
            page={page}
            onPageChange={this.handleChangePage}
            onRowsPerPageChange={this.handleChangeRowsPerPage}
          />
        </Paper>
        <ExportReport ref={(ref) => (this.exportReportRef = ref)} onClosePDF={() => this.setState({ openPDF: false })} />
      </div>
    );
  }
}

export default StickyHeadTable;
