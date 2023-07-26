import { BaseFetch } from "../main-model";
export default class BureausModel extends BaseFetch {

    getBureausDropdown = (data) =>
    this.authFetch({
      url: "api/bureausTable/getBureausDropdown",
      method: "POST",
      body: JSON.stringify(data),
    });

}
