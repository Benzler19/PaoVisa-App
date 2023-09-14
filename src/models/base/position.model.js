import { BaseFetch } from "../main-model";
export default class PositionModel extends BaseFetch {

    getPositionDropdown = (data) =>
    this.authFetch({
      url: "api/positionTable/getPositionDropdown",
      method: "POST",
      body: JSON.stringify(data),
    });

    getPositionDropdownByDepartment = (data) =>
    this.authFetch({
      url: "api/positionTable/getPositionDropdownByDepartment",
      method: "POST",
      body: JSON.stringify(data),
    });

}
