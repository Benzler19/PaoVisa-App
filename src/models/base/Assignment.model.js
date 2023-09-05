import { BaseFetch } from "../main-model";
export default class AssignmentModel extends BaseFetch {
  createAssignmentTable = (data) =>
    this.authFetch({
      url: "api/assignmentTable/createAssignmentTable",
      method: "POST",
      body: JSON.stringify(data),
    });
  getAssignmentTableList = (data) =>
    this.authFetch({
      url: "api/assignmentTable/getAssignmentTableList",
      method: "POST",
      body: JSON.stringify(data),
    });
  editAssignmentTable = (data) =>
    this.authFetch({
      url: "api/assignmentTable/editAssignmentTable",
      method: "POST",
      body: JSON.stringify(data),
    });
  deleteAssignmentTable = (data) =>
    this.authFetch({
      url: "api/assignmentTable/deleteAssignmentTable",
      method: "POST",
      body: JSON.stringify(data),
    });
  getAssignmentTableById = (data) =>
    this.authFetch({
      url: "api/assignmentTable/getAssignmentTableById",
      method: "POST",
      body: JSON.stringify(data),
    });
  getAssignmentTableByLeave = (data) =>
    this.authFetch({
      url: "api/assignmentTable/getAssignmentTableByLeave",
      method: "POST",
      body: JSON.stringify(data),
    });
  getAssignmentTableByEmployee = (data) =>
    this.authFetch({
      url: "api/assignmentTable/getAssignmentTableByEmployee",
      method: "POST",
      body: JSON.stringify(data),
    });
}
