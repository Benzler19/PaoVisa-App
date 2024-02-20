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
  getLeaveTableListWaitFromAdminofficer = (data) =>
    this.authFetch({
      url: "api/leaveTable/getLeaveTableListWaitFromAdminofficer",
      method: "POST",
      body: JSON.stringify(data),
    });
  getLeaveTableListWaitFromDirector = (data) =>
    this.authFetch({
      url: "api/leaveTable/getLeaveTableListWaitFromDirector",
      method: "POST",
      body: JSON.stringify(data),
    });
  getLeaveTableListWaitFromPresident = (data) =>
    this.authFetch({
      url: "api/leaveTable/getLeaveTableListWaitFromPresident",
      method: "POST",
      body: JSON.stringify(data),
    });
  initialDataDayOfLeave = (data) =>
    this.authFetch({
      url: "api/leaveTable/initialDataDayOfLeave",
      method: "POST",
      body: JSON.stringify(data),
    });
  getLeaveTableListById = (data) =>
    this.authFetch({
      url: "api/leaveTable/getLeaveTableListById",
      method: "POST",
      body: JSON.stringify(data),
    });
  getLatestLeave = (data) =>
    this.authFetch({
      url: "api/leaveTable/getLatestLeave",
      method: "POST",
      body: JSON.stringify(data),
    });
  getTotalLeaveOfMonth = (data) =>
    this.authFetch({
      url: "api/leaveTable/getTotalLeaveOfMonth",
      method: "POST",
      body: JSON.stringify(data),
    });
  getTotalLeaveOfFiscalYear = (data) =>
    this.authFetch({
      url: "api/leaveTable/getTotalLeaveOfFiscalYear",
      method: "POST",
      body: JSON.stringify(data),
    });
  getLeaveOfMonthByFiscalYear = (data) =>
    this.authFetch({
      url: "api/leaveTable/getLeaveOfMonthByFiscalYear",
      method: "POST",
      body: JSON.stringify(data),
    });
  getRemainingLeave = (data) =>
    this.authFetch({
      url: "api/leaveTable/getRemainingLeave",
      method: "POST",
      body: JSON.stringify(data),
    });

  deleteLeaveAssignmetAttachment = (data) =>
    this.authFetch({
      url: "api/leaveTable/deleteLeaveAssignmetAttachment",
      method: "POST",
      body: JSON.stringify(data),
    });
}
