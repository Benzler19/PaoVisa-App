import { BaseFetch } from "../main-model";
export default class EmployeeModel extends BaseFetch {
  getEmployeeList = (data) =>
    this.authFetch({
      url: "api/employeeTable/getEmployeeTableList",
      method: "POST",
      body: JSON.stringify(data),
    });

  deleteEmployeeTable = (data) =>
    this.authFetch({
      url: "api/employeeTable/deleteEmployeeTable",
      method: "POST",
      body: JSON.stringify(data),
    });

  getEmployeeTableById = (data) =>
    this.authFetch({
      url: "api/employeeTable/getEmployeeTableById",
      method: "POST",
      body: JSON.stringify(data),
    });

  createEmployeeTable = (data) =>
    this.authFetch({
      url: "api/employeeTable/createEmployeeTable",
      method: "POST",
      body: JSON.stringify(data),
    });

  getDepartmentDropDown = (data) =>
    this.authFetch({
      url: "api/employeeTable/getDepartmentDropDown",
      method: "POST",
      body: JSON.stringify(data),
    });

  createEmployeeTableWithContact = (data) =>
    this.authFetch({
      url: "api/employeeTable/createEmployeeTableWithContact",
      method: "POST",
      body: JSON.stringify(data),
    });
  editEmployeeTable = (data) =>
    this.authFetch({
      url: "api/employeeTable/editEmployeeTable",
      method: "POST",
      body: JSON.stringify(data),
    });
  getEmployeeDropDown = (data) =>
    this.authFetch({
      url: "api/employeeTable/getEmployeeDropDown",
      method: "POST",
      body: JSON.stringify(data),
    });

  getEmployeeDropdownByDepartment = (data) =>
    this.authFetch({
      url: "api/employeeTable/getEmployeeDropdownByDepartment",
      method: "POST",
      body: JSON.stringify(data),
    });
}
