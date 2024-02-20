import { BaseFetch } from "../main-model";
export default class DocumentStatusModel extends BaseFetch {
  InitialDataStatusDraft = (data) =>
    this.authFetch({
      url: "api/documentStatusTable/InitialDataStatusDraft",
      method: "POST",
      body: JSON.stringify(data),
    });
  InitialDataStatusWaitFromAdminofficer = (data) =>
    this.authFetch({
      url: "api/documentStatusTable/InitialDataStatusWaitFromAdminofficer",
      method: "POST",
      body: JSON.stringify(data),
    });
  InitialDataStatusWaitFromLead = (data) =>
    this.authFetch({
      url: "api/documentStatusTable/InitialDataStatusWaitFromLead",
      method: "POST",
      body: JSON.stringify(data),
    });
  InitialDataStatusLeadApprove = (data) =>
    this.authFetch({
      url: "api/documentStatusTable/InitialDataStatusLeadApprove",
      method: "POST",
      body: JSON.stringify(data),
    });
  InitialDataStatusLeadDisapproval = (data) =>
    this.authFetch({
      url: "api/documentStatusTable/InitialDataStatusLeadDisapproval",
      method: "POST",
      body: JSON.stringify(data),
    });
  InitialDataStatusWaitFromDirector = (data) =>
    this.authFetch({
      url: "api/documentStatusTable/InitialDataStatusWaitFromDirector",
      method: "POST",
      body: JSON.stringify(data),
    });
  InitialDataStatusDirectorApprove = (data) =>
    this.authFetch({
      url: "api/documentStatusTable/InitialDataStatusDirectorApprove",
      method: "POST",
      body: JSON.stringify(data),
    });
  InitialDataStatusDirectorDisapproval = (data) =>
    this.authFetch({
      url: "api/documentStatusTable/InitialDataStatusDirectorDisapproval",
      method: "POST",
      body: JSON.stringify(data),
    });
  InitialDataStatusPresidentApprove = (data) =>
    this.authFetch({
      url: "api/documentStatusTable/InitialDataStatusPresidentApprove",
      method: "POST",
      body: JSON.stringify(data),
    });
  InitialDataStatusPresidentDisapproval = (data) =>
    this.authFetch({
      url: "api/documentStatusTable/InitialDataStatusPresidentDisapproval",
      method: "POST",
      body: JSON.stringify(data),
    });
  InitialDataStatusComplete = (data) =>
    this.authFetch({
      url: "api/documentStatusTable/InitialDataStatusComplete",
      method: "POST",
      body: JSON.stringify(data),
    });
  InitialDataStatusCancel = (data) =>
    this.authFetch({
      url: "api/documentStatusTable/InitialDataStatusCancel",
      method: "POST",
      body: JSON.stringify(data),
    });
}
