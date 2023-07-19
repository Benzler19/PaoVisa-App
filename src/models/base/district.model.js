import { BaseFetch } from "../main-model";
export default class DistrictModel extends BaseFetch {

    getDistrictDropDown = (data) =>
    this.authFetch({
      url: "api/destrictTable/getDistrictDropDown",
      method: "POST",
      body: JSON.stringify(data),
    });
    getDistrictDropdownByProvince = (data) =>
    this.authFetch({
      url: "api/destrictTable/getDistrictDropdownByProvince",
      method: "POST",
      body: JSON.stringify(data),
    });
    
}
