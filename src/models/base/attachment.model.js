import { BaseFetch } from "../main-model";
export default class AttachmentModel extends BaseFetch {
  getAttachmentTableList = (data) =>
    this.authFetch({
      url: "api/attachmentTable/getAttachmentTableList",
      method: "POST",
      body: JSON.stringify(data),
    });

  getAttachmentTableById = (data) =>
    this.authFetch({
      url: "api/attachmentTable/getAttachmentTableById",
      method: "POST",
      body: JSON.stringify(data),
    });

  deleteAttachmentTable = (data) =>
    this.authFetch({
      url: "api/attachmentTable/deleteAttachmentTable",
      method: "POST",
      body: JSON.stringify(data),
    });

  editAttachmentTable = (data) =>
    this.authFetch({
      url: "api/attachmentTable/editAttachmentTable",
      method: "POST",
      body: JSON.stringify(data),
    });

  createAttachmentTable = (data) =>
    this.authFetch({
      url: "api/attachmentTable/createAttachmentTable",
      method: "POST",
      body: JSON.stringify(data),
    });

  getAttachmentTableByLeave = (data) =>
    this.authFetch({
      url: "api/attachmentTable/getAttachmentTableByLeave",
      method: "POST",
      body: JSON.stringify(data),
    });

  getAttachmentTableBySignature = (data) =>
    this.authFetch({
      url: "api/attachmentTable/getAttachmentTableBySignature",
      method: "POST",
      body: JSON.stringify(data),
    });

  getAttachmentTableByProfile = (data) =>
    this.authFetch({
      url: "api/attachmentTable/getAttachmentTableByProfile",
      method: "POST",
      body: JSON.stringify(data),
    });
}
