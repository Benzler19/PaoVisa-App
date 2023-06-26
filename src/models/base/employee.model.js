import { BaseFetch } from "../main-model"
export default class EmployeeModel extends BaseFetch {
  getEmployeeList = (data) =>
    this.authFetch({
      url: "api/employeeTable/getEmployeeTableList",
      method: "POST",
      body: JSON.stringify(data),
    })
}
