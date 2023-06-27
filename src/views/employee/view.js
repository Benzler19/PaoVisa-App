import React, { Component } from "react"
import { Link, NavLink } from "react-router-dom"
import Swal from "sweetalert2"

import { EmployeeModel } from "../../models"
import dateFormat from "../../utils/date-format"
import { Breadcrumb, Layout, Menu, theme } from "antd"
import { Space, Table, Tag } from "antd"
const employee_model = new EmployeeModel()
const { Column, ColumnGroup } = Table
const data = [
  {
    key: "1",
    firstName: "John",
    lastName: "Brown",
    age: 32,
    address: "New York No. 1 Lake Park",
    tags: ["nice", "developer"],
  },
  {
    key: "2",
    firstName: "Jim",
    lastName: "Green",
    age: 42,
    address: "London No. 1 Lake Park",
    tags: ["loser"],
  },
  {
    key: "3",
    firstName: "Joe",
    lastName: "Black",
    age: 32,
    address: "Sydney No. 1 Lake Park",
    tags: ["cool", "teacher"],
  },
]
const { Header, Content, Footer } = Layout

class ViewComponent extends Component {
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
        employee: employee.data
      })
      console.log(employee);
    })


  render() {
    return (
      <>
      
        <Content
          className="site-layout"
          style={{
            padding: "0 50px",
          }}
        >
          <Breadcrumb
            style={{
              margin: "16px 0",
            }}
          >
            <Breadcrumb.Item>Home</Breadcrumb.Item>
            <Breadcrumb.Item>Employee</Breadcrumb.Item>
          </Breadcrumb>
          <div
            style={{
              padding: 24,
              minHeight: 380,
            }}
          >
            <Table dataSource={data}>
              <ColumnGroup title="ชื่อ">
                <Column
                  title="ชื่อ"
                  dataIndex="firstName"
                  key="firstName"
                />
                <Column title="นามสกุล" dataIndex="lastName" key="lastName" />
              </ColumnGroup>
              <Column title="วันเกิด" dataIndex="age" key="age" />
              <Column title="รหัสบัตรประชาชน" dataIndex="address" key="address" />
              <Column
                title="จัดการ"
                key="action"
                render={(_, record) => (
                  <Space size="middle">
                    <a>Invite {record.lastName}</a>
                    <a>Delete</a>
                  </Space>
                )}
              />
            </Table>
          </div>
        </Content>
      </>
    )
  }
}

export default ViewComponent
