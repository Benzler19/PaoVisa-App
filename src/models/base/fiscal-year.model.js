import { BaseFetch } from "../main-model";
export default class FiscalYearModel extends BaseFetch {
  getFiscalYearDropdown = (data) =>
    this.authFetch({
      url: "api/fiscalYearTable/getFiscalYearDropdown",
      method: "POST",
      body: JSON.stringify(data),
    });
}
