import { BaseFetch } from "../main-model"
export default class ContactModel extends BaseFetch {
  getContactTableList = (data) =>
    this.authFetch({
      url: "api/contactTable/getContactTableList",
      method: "POST",
      body: JSON.stringify(data),
    })

    getContactTableById = (data) =>
    this.authFetch({
      url: "api/contactTable/getContactTableById",
      method: "POST",
      body: JSON.stringify(data),
    })

    getContactTableByEmployee = (data) =>
    this.authFetch({
      url: "api/contactTable/getContactTableByEmployee",
      method: "POST",
      body: JSON.stringify(data),
    })

    editContactTable = (data) => 
     this.authFetch({
      url: "api/contactTable/editContactTable",
      method: "POST",
      body: JSON.stringify(data),
    })
    
    deleteContactTable = (data) => 
     this.authFetch({
      url: "api/contactTable/deleteContactTable",
      method: "POST",
      body: JSON.stringify(data),
    })

    
    getContactWithUser = (data) =>
    this.authFetch({
      url: "api/contactTable/getContactWithUser",
      method: "POST",
      body: JSON.stringify(data),
    })
}
