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
      url: "api/lineTable/editLineTable",
      method: "POST",
      body: JSON.stringify(data),
    });

  editLineTable = (data) =>
    this.authFetch({
      url: "api/lineTable/editLineTable",
      method: "POST",
      body: JSON.stringify(data),
    });
}
