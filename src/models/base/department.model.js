import { BaseFetch } from "../main-model";
export default class DepartmentModel extends BaseFetch {
  getDepartmentDropdownByBureaus = (data) =>
    this.authFetch({
      url: "api/departmentTable/getDepartmentDropdownByBureaus",
      method: "POST",
      body: JSON.stringify(data),
    });

  getDepartmentDropdown = (data) =>
    this.authFetch({
      url: "api/departmentTable/getDepartmentDropdown",
      method: "POST",
      body: JSON.stringify(data),
    });
}
