import { BaseFetch } from "../main-model";
export default class RoleModel extends BaseFetch {

    getRoleDropdown = (data) =>
    this.authFetch({
      url: "api/roleTable/getRoleDropdown",
      method: "POST",
      body: JSON.stringify(data),
    });

}
