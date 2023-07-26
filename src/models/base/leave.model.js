import { BaseFetch } from "../main-model";
export default class LeaveModel extends BaseFetch {
  getLeaveTableList = (data) =>
    this.authFetch({
      url: "api/leaveTable/getLeaveTableList",
      method: "POST",
      body: JSON.stringify(data),
    });

  getLeaveTableById = (data) =>
    this.authFetch({
      url: "api/leaveTable/getLeaveTableById",
      method: "POST",
      body: JSON.stringify(data),
    });

  createLeaveTable = (data) =>
    this.authFetch({
      url: "api/leaveTable/createLeaveTable",
      method: "POST",
      body: JSON.stringify(data),
    });

  editLeaveTable = (data) =>
    this.authFetch({
      url: "api/leaveTable/editLeaveTable",
      method: "POST",
      body: JSON.stringify(data),
    });

  deleteLeaveTable = (data) =>
    this.authFetch({
      url: "api/leaveTable/deleteLeaveTable",
      method: "POST",
      body: JSON.stringify(data),
    });

  getLeaveTypeDropDown = (data) =>
    this.authFetch({
      url: "api/leaveTable/getLeaveTypeDropDown",
      method: "POST",
      body: JSON.stringify(data),
    });

  getDocumentStatusDropDown = (data) =>
    this.authFetch({
      url: "api/leaveTable/getDocumentStatusDropDown",
      method: "POST",
      body: JSON.stringify(data),
    });

  createLeaveWithAssignmentAndContact = (data) =>
    this.authFetch({
      url: "api/leaveTable/createLeaveWithAssignmentAndContact",
      method: "POST",
      body: JSON.stringify(data),
    });

    getLeaveTableListWaitFromLead = (data) =>
    this.authFetch({
      url: "api/leaveTable/getLeaveTableListWaitFromLead",
      method: "POST",
      body: JSON.stringify(data),
    });
}
