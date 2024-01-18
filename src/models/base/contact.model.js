import { BaseFetch } from "../main-model";
export default class ContactModel extends BaseFetch {
  getContactTableList = (data) =>
    this.authFetch({
      url: "api/contactTable/getContactTableList",
      method: "POST",
      body: JSON.stringify(data),
    });

  getContactTableById = (data) =>
    this.authFetch({
      url: "api/contactTable/getContactTableById",
      method: "POST",
      body: JSON.stringify(data),
    });

  getContactTableByEmployee = (data) =>
    this.authFetch({
      url: "api/contactTable/getContactTableByEmployee",
      method: "POST",
      body: JSON.stringify(data),
    });

  editContactTable = (data) =>
    this.authFetch({
      url: "api/contactTable/editContactTable",
      method: "POST",
      body: JSON.stringify(data),
    });

  deleteContactTable = (data) =>
    this.authFetch({
      url: "api/contactTable/deleteContactTable",
      method: "POST",
      body: JSON.stringify(data),
    });

  getContactWithUser = (data) =>
    this.authFetch({
      url: "api/contactTable/getContactWithUser",
      method: "POST",
      body: JSON.stringify(data),
    });

  createContactTable = (data) =>
    this.authFetch({
      url: "api/contactTable/createContactTable",
      method: "POST",
      body: JSON.stringify(data),
    });

  createContactWithEmployeeTable = (data) =>
    this.authFetch({
      url: "api/contactTable/createContactWithEmployeeTable",
      method: "POST",
      body: JSON.stringify(data),
    });

  editContactWihtUserTable = (data) =>
    this.authFetch({
      url: "api/contactTable/editContactWihtUserTable",
      method: "POST",
      body: JSON.stringify(data),
    });

  deleteContactWithAddressTable = (data) =>
    this.authFetch({
      url: "api/contactTable/deleteContactWithAddressTable",
      method: "POST",
      body: JSON.stringify(data),
    });
  getContactfromCreateLeave = (data) =>
    this.authFetch({
      url: "api/contactTable/getContactfromCreateLeave",
      method: "POST",
      body: JSON.stringify(data),
    });
  getContactTableByLeave = (data) =>
    this.authFetch({
      url: "api/contactTable/getContactTableByLeave",
      method: "POST",
      body: JSON.stringify(data),
    });
  editContactWithEmployeeTable = (data) =>
    this.authFetch({
      url: "api/contactTable/editContactWithEmployeeTable",
      method: "POST",
      body: JSON.stringify(data),
    });
  createContactAndAddress = (data) =>
    this.authFetch({
      url: "api/contactTable/createContactAndAddress",
      method: "POST",
      body: JSON.stringify(data),
    });
  editContactAndAddress = (data) =>
    this.authFetch({
      url: "api/contactTable/editContactAndAddress",
      method: "POST",
      body: JSON.stringify(data),
    });
  getContactTableDefault = (data) =>
    this.authFetch({
      url: "api/contactTable/getContactTableDefault",
      method: "POST",
      body: JSON.stringify(data),
    });
}
