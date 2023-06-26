import React from "react"
import { Link, NavLink } from "react-router-dom"
import Swal from "sweetalert2"
import {
  Card,
  Dropdown,
  Button,
  InputText,
  DataTable,
  InputTextarea,
  Column,
  MultiSelect,
  Dialog,
  Menu,
  Toast,
  BreadCrumb,
} from "primereact"
import Breadcrumbs from '@mui/material/Breadcrumbs';
import Typography from '@mui/material/Typography';
import NavigateNextIcon from '@mui/icons-material/NavigateNext';
// import { Loading, DatePicker, DataTable } from "../../component/customComponent"
import dateFormat from "../../utils/date-format"

import { Col, FormGroup, Input, Row } from "reactstrap"
// import { log } from "console"

import { classNames } from 'primereact/utils';
class ViewComponent extends React.Component {

  constructor(props) {
    super(props)
    this.state = {
      school: [],
      loading: true,
      pagination: {
        current: 1,
        pageSize: 15,
      },
      file_type: "",
    }
  }

  async componentDidMount() {
    this._fetchData()
  }
  _fetchData = (params = { pagination: this.state.pagination }) =>
    this.setState({ loading: true }, async () => {
      let building = await building_model.getBuildingBy()
      this.setState({
        building: building.data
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
          const res = await building_model.deleteBuildingById({ building_table_uuid: code })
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
  _changeSelected(val, name) {
    var state = this.state
    state[name] = val.value
    this.setState({
      ...state,
    })
  }
  render() {
    return (
      <>
        {this.state.building ?
          <>
            <Breadcrumbs
              separator={<NavigateNextIcon fontSize="small" />}
              aria-label="breadcrumb"
            >
              {breadcrumbs}
            </Breadcrumbs>

              <Row>
                <Card title="ข้อมูลปีการศึกษา" className={"mt-1"} >
                  <div style={{fontSize:"1.3rem",marginBottom:"2rem"}}>
                    ทั่วไป
                  </div>
                  <Row>
                    <Col md={12}>
                       <Row>
                          <Col md={3}>
                             <FormGroup>
                                <label htmlFor="locale-user" className="font-bold block mb-2">ชื่อปีการศึกษา</label>
                                <InputText type="text" className={"p-inputtext-sm col-12 h-3rem"} value={this.state.asset_code} onChange={(e) => this.setState({ asset_code: e.target.value })} required />
                              </FormGroup>
                            </Col>
                          <Col md={3}>
                              <FormGroup>
                                <label htmlFor="locale-user" className="font-bold block mb-2">วันเริ่มการศึกษา</label>
                                <InputText type="text" className={"p-inputtext-sm col-12 h-3rem"} value={this.state.asset_name} onChange={(e) => this.setState({ asset_name: e.target.value })} required />
                              </FormGroup>
                          </Col>
                          <Col md={3}>
                              <FormGroup>
                                <label htmlFor="locale-user" className="font-bold block mb-2">วันสิ้นสุดการศึกษา</label>
                                <InputText type="number" className={"p-inputtext-sm col-12 h-3rem"} value={this.state.amount} onChange={(e) => this.setState({ amount: e.target.value })} required />
                              </FormGroup>
                          </Col>
                          <Col md={3}>
                              <FormGroup>
                                <label htmlFor="locale-user" className="font-bold block mb-2">สถานะ</label>
                                <InputText type="number" className={"p-inputtext-sm col-12 h-3rem"} value={this.state.asset_type} onChange={(e) => this.setState({ asset_type: e.target.value })} required />
                              </FormGroup>
                          </Col>
                      </Row>
                   </Col>
                  </Row>
                    <div className="card flex justify-content-center">
                      <InputTextarea 
                        value={this.state.asset_type} 
                        onChange={(e) => this.setState({ asset_type: e.target.value })} 
                        rows={5} 
                        cols={30} />
                    </div>
                    <div style={{display:"flex",marginTop:"2rem",justifyContent:"end"}}>
                      <Link style={{ textDecoration: 'none'}} to='/building/insert'>
                          <Button
                            type="submit"
                            style={{ display: "flex", marginRight: "2rem" }}
                            className={""}
                            label="บันทึก"
                            severity="success"
                            rounded
                            size="medium"
                          />
                      </Link>
                      <Link style={{ textDecoration: 'none' }} to='/building/insert'>
                        <Button
                          type="submit"
                          style={{ display: "flex", marginLeft: "auto" }}
                          className={""}
                          label="ยกเลิก"
                          severity="danger"
                          rounded
                          size="medium"
                        />
                      </Link>
                    </div>
                </Card>
              </Row>
              
              <Row>
                <div style={{marginTop:"5rem"}}></div>
            <Card title="ข้อมูลภาคเรียน" className={"mt-1"}>
              
                <DataTable
                  value={this.state?.building}
                  tableStyle={{ minWidth: "50rem" }}
                  paginator
                  rows={10}
                  rowsPerPageOptions={[10, 20, 30, 50]}
                  header={header}
                  globalFilter={this.state.global_filter}
                  size="small"
                  className={"text-center"}
                >
                  <Column field="building_name" header="ชื่อภาคเรียน"></Column>
                  <Column field="school_table_id" header="วันเริ่มการศึกษา"></Column>
                  <Column field="complete_date" header="วันสิ้นสุดการศึกษา"></Column>
                  <Column field="building_type" header="สถานะ"></Column>
                  <Column field="" header="จัดการ" style={{ minWidth: '6rem' }} body={editBodyTemplate} />
                </DataTable>
            </Card>
            </Row>
          </>
          : null}
      </>
    )
  }
}

export default ViewComponent
