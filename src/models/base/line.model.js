import { BaseFetch } from "../main-model";
export default class LineModel extends BaseFetch {
  getLineTableById = (data) =>
    this.authFetch({
      url: "api/lineTable/getLineTableById",
      method: "POST",
      body: JSON.stringify(data),
    });

  createLineTable = (data) =>
    this.authFetch({
      url: "api/lineTable/createLineTable",
      method: "POST",
      body: JSON.stringify(data),
    });

  editLineTable = (data) =>
    this.authFetch({
      url: "api/lineTable/editLineTable",
      method: "POST",
      body: JSON.stringify(data),
    });

    verifyAccessToken = (data) =>
    this.authFetch({
      url: "api/lineTable/verifyAccessToken", 
      method: "POST",
      body: JSON.stringify(data),
    });  
    login = (data) =>
    this.authFetch({
      url: "api/lineTable/login", 
      method: "POST",
      body: JSON.stringify(data),
    }); 
    
}
