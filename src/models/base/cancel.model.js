import { BaseFetch } from "../main-model";
export default class CancelModel extends BaseFetch {
  createCancelTable = (data) =>
    this.authFetch({
      url: "api/cancelTable/createCancelTable",
      method: "POST",
      body: JSON.stringify(data),
    });
  getCancelTableByLeave = (data) =>
    this.authFetch({
      url: "api/cancelTable/getCancelTableByLeave",
      method: "POST",
      body: JSON.stringify(data),
    });
}
