import React from "react"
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
import { EmployeeModel } from "../models"

const employee_model = new EmployeeModel()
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
      let employee = await employee_model.getEmployeeList()
      this.setState({
        employee: employee
      })
      console.log(employee);
    })
  render() {
    return (
      <>
        <dev>dsadasdasd dsadasdasdsadas sadsadsad sadsadsa</dev>
      </>
    )
  }
}

export default ViewComponent
