import { BaseFetch } from "../main-model";
export default class OfficialDutyModel extends BaseFetch {
  getOfficialDutyTableList = (data) =>
    this.authFetch({
      url: "api/officialDutyTable/getOfficialDutyTableList",
      method: "POST",
      body: JSON.stringify(data),
    });

  getOfficialDutyTableById = (data) =>
    this.authFetch({
      url: "api/officialDutyTable/getOfficialDutyTableById",
      method: "POST",
      body: JSON.stringify(data),
    });

  deleteOfficialDutyTable = (data) =>
    this.authFetch({
      url: "api/officialDutyTable/deleteOfficialDutyTable",
      method: "POST",
      body: JSON.stringify(data),
    });

  editOfficialDutyTable = (data) =>
    this.authFetch({
      url: "api/officialDutyTable/editOfficialDutyTable",
      method: "POST",
      body: JSON.stringify(data),
    });
  createOfficialDutyTable = (data) =>
    this.authFetch({
      url: "api/officialDutyTable/createOfficialDutyTable",
      method: "POST",
      body: JSON.stringify(data),
    });
}
