import { BaseFetch } from "../main-model";
export default class PrefixModel extends BaseFetch {

    getPrefixDropdown = (data) =>
    this.authFetch({
      url: "api/prefixTable/getPrefixDropdown",
      method: "POST",
      body: JSON.stringify(data),
    });

}
