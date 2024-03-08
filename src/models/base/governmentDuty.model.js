import { BaseFetch } from "../main-model";
export default class GovernmentDutyModel extends BaseFetch {
  getGovernmentDutyTableList = (data) =>
    this.authFetch({
      url: "api/GovernmentDutyTable/getGovernmentDutyTableList",
      method: "POST",
      body: JSON.stringify(data),
    });

  getGovernmentDutyTableById = (data) =>
    this.authFetch({
      url: "api/GovernmentDutyTable/getGovernmentDutyTableById",
      method: "POST",
      body: JSON.stringify(data),
    });

  deleteGovernmentDutyTable = (data) =>
    this.authFetch({
      url: "api/GovernmentDutyTable/deleteGovernmentDutyTable",
      method: "POST",
      body: JSON.stringify(data),
    });

  editGovernmentDutyTable = (data) =>
    this.authFetch({
      url: "api/GovernmentDutyTable/editGovernmentDutyTable",
      method: "POST",
      body: JSON.stringify(data),
    });
  createGovernmentDutyTable = (data) =>
    this.authFetch({
      url: "api/GovernmentDutyTable/createGovernmentDutyTable",
      method: "POST",
      body: JSON.stringify(data),
    });
}
