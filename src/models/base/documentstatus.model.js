import { BaseFetch } from "../main-model";
export default class DocumentStatusModel extends BaseFetch {
  InitialDataStatusDraft = (data) =>
    this.authFetch({
      url: "api/documentStatusTable/InitialDataStatusDraft",
      method: "POST",
      body: JSON.stringify(data),
    });
  InitialDataStatusWaitFromLead = (data) =>
    this.authFetch({
      url: "api/documentStatusTable/InitialDataStatusWaitFromLead",
      method: "POST",
      body: JSON.stringify(data),
    });
}
