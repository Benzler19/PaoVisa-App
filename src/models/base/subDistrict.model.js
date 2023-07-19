import { BaseFetch } from "../main-model";
export default class SubDistrictModel extends BaseFetch {

    getDistrictDropDown = (data) =>
    this.authFetch({
      url: "api/subDistrictTable/getSubDistrictDropDown",
      method: "POST",
      body: JSON.stringify(data),
    });

}
