import { axios, AxiosResponse, authConfig } from "./axios";
import { makeAutoObservable } from "mobx";
import Uppy from "@uppy/core";
import Tus from "@uppy/tus";
import { INFOVEAVE_BASE_URL, INFOVEAVE_TENANT } from "@/lib/infoveave";
import pkg from "../../package.json";

interface InfoboardFromAPI {
  id: number;
  name: string;
}

export type PaginationData = {
  DeletedColumns: string[];
  filterData: (string | number | null)[][];
  TotalRowCount: number;
  data: Record<string, string | number | Date | null>[];
  tableName: string;
};

export type PrimaryKeyData = {
  primaryKey: string;
  value: string;
};

export type RowData = Record<string, string | number | null>;

export type CurrentUser = {
  firstName: string;
  email: string;
  lastName: string;
  userName: string;
  roleId: number;
};

export class NguageStore {
  count = 0;
  approvalData: Document[] = [];
  searchText: string = "";
  currentUser: CurrentUser | null = null;

  constructor() {
    makeAutoObservable(this);
  }

  async GetPaginationData(tableData: {
    table: string;
    skip: number;
    take: number | null;
    NGaugeId: string | undefined;
    filters?:
    | { [key: string]: { items: string[]; operator: string }[] }
    | undefined;
    sort?: { [keyValue: string]: string } | undefined;
  }): Promise<PaginationData | null> {
    try {
      const token =
        typeof window !== "undefined"
          ? localStorage.getItem("access_token")
          : null;

      if (!tableData.NGaugeId) {
        return null;
      }

      // IgnisPlan: POST {BASE}/api/v10/ngauge/forms/{formId}/get-data
      const payload = {
        table: tableData.table,
        NGaugeId: tableData.NGaugeId,
        skip: tableData.skip,
        take: tableData.take,
        ...(tableData.filters !== undefined
          ? { filters: tableData.filters }
          : {}),
        ...(tableData.sort !== undefined ? { sort: tableData.sort } : {}),
      };

      const { data } = await axios.post(
        `${INFOVEAVE_BASE_URL}/api/v10/ngauge/forms/${tableData.NGaugeId}/get-data`,
        payload,
        {
          headers: {
            "Content-Type": "application/json",
            ...(token ? { Authorization: `Bearer ${token}` } : {}),
          },
          withCredentials: true,
        },
      );

      // IgnisPlan: response.data is the row array (or nested under .data)
      const rows = Array.isArray(data?.data)
        ? data.data
        : Array.isArray(data)
          ? data
          : null;
      return (rows as unknown as PaginationData) ?? null;
    } catch (error) {
      console.error("GetPaginationData error:", error);
      return null;
    }
  }

  get SearchText() {
    return this.searchText;
  }

  set SearchText(text: string) {
    this.searchText = text;
  }

  async UpdateRowData(
    rowData: RowData,
    rowId: string,
  ): Promise<{ result: boolean; error: string }> {
    try {
      // Get token from localStorage (client-side only)
      let token = null;
      if (typeof window !== "undefined") {
        token = localStorage.getItem("access_token");
      }

      // Combine ROWID with row data
      const requestBody = {
        ROWID: rowId,
        ...rowData,
      };

      await axios.put("/api/EditRow", requestBody, {
        headers: {
          "Content-Type": "application/json",
          ...(token && { Authorization: `Bearer ${token}` }),
        },
      });

      return { result: true, error: "" };
    } catch (e) {
      return { result: false, error: "error" };
    }
  }

  async UpdateRowDataDynamic(
    rowData: RowData,
    rowId: string,
    formId: number,
    tableName: string,
  ): Promise<{ result: boolean; error: string }> {
    try {
      // Get token from localStorage (client-side only)
      let token = null;
      if (typeof window !== "undefined") {
        token = localStorage.getItem("access_token");
      }

      // Combine ROWID, formId, tableName with row data
      const requestBody = {
        ROWID: rowId,
        formId: formId,
        tableName: tableName,
        ...rowData,
      };

      await axios.put("/api/EditRowDynamic", requestBody, {
        headers: {
          "Content-Type": "application/json",
          ...(token && { Authorization: `Bearer ${token}` }),
        },
      });

      return { result: true, error: "" };
    } catch (e) {
      return { result: false, error: "error" };
    }
  }

  async UploadMultipleMedia(files: File[]) {
    try {
      // Get token from localStorage (client-side only)
      let token = null;
      if (typeof window !== "undefined") {
        token = localStorage.getItem("access_token");
      }

      const formData = new FormData();
      files.forEach((file) => {
        formData.append("files", file);
      });
      formData.append("UseFor", "NGaugeForm");
      const { data }: AxiosResponse<string[]> = await axios.post(
        `${INFOVEAVE_BASE_URL}/api/v10/Media/multiple`,
        formData,
        {
          headers: {
            ...(token && { Authorization: `Bearer ${token}` }),
          },
        },
      );
      return data;
    } catch (e) {
      return [];
    }
  }

  async UploadAttachFile(file: File, fileName: string) {
    try {
      const formData = new FormData();
      formData.append("file", file);
      const data = new Uppy({
        id: "upload",
        autoProceed: true,
        meta: {
          ContentType: file.type,
          Headers: {},
          Length: file.size,
          Name: fileName,
          FileName: fileName,
          tenant: INFOVEAVE_TENANT,
        },
      }).use(Tus, {
        endpoint: `${INFOVEAVE_BASE_URL}/ngaugeFileUpload/`,
        chunkSize: 1024 * 1024 * 5,
        removeFingerprintOnSuccess: true,
      });
      data.addFile({
        name: fileName,
        type: file.type,
        data: file,
        source: "Local",
        isRemote: false,
      });
      return true;
    } catch (error) {
      console.error("Upload error:", error);
      return false;
    }
  }

  async AddRowData(
    rowData: RowData,
    tableNumber: number,
    tableName: string,
  ): Promise<{ result: string | null; error: string }> {
    try {
      // Get token from localStorage (client-side only)
      let token = null;
      if (typeof window !== "undefined") {
        token = localStorage.getItem("access_token");
      }

      const { data }: AxiosResponse<string> = await axios.post(
        "/api/AddRow",
        {
          tableNumber,
          tableName,
          ...rowData,
        },
        {
          headers: {
            "Content-Type": "application/json",
            ...(token && { Authorization: `Bearer ${token}` }),
          },
        },
      );

      return { result: data, error: "" };
    } catch (e) {
      return {
        result: null,
        error: (e as { data: { ref: string } }).data.ref ?? "",
      };
    }
  }

  async RegisterSupplier(
    rowData: RowData,
  ): Promise<{ result: string | null; error: string }> {
    try {
      const CLIENT_ID = "nooms|register";
      const CLIENT_SECRET = "71950db9-49d0-4484-824a-d5f590d4cf5a";

      const tokenBody = new URLSearchParams({
        grant_type: "client_credentials",
        client_id: CLIENT_ID,
        client_secret: CLIENT_SECRET,
      }).toString();

      const tokenResponse = await axios.post(
        `${INFOVEAVE_BASE_URL}/connect/token`,
        tokenBody,
        {
          headers: {
            "Content-Type": "application/x-www-form-urlencoded",
            "x-web-app": "Infoveave",
            "x-web-app-version": pkg.version,
          },
        },
      );

      const accessToken = tokenResponse.data?.access_token;
      if (!accessToken) {
        throw new Error("Failed to obtain access token");
      }

      // Step 2: Call the actual API with the obtained token
      const { data }: AxiosResponse<string> = await axios.post(
        `${INFOVEAVE_BASE_URL}/api/v10/ngauge/forms/64/row`,
        {
          tableName: "supplier_registration",
          rowData,
        },
        {
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${accessToken}`,
            "x-web-app": "Infoveave",
            "x-web-app-version": pkg.version,
          },
        },
      );

      return { result: data, error: "" };
    } catch (e) {
      const errRef = (e as any)?.response?.data?.ref ?? "";
      return {
        result: null,
        error: errRef,
      };
    }
  }

  async DeleteRowDataDynamic(
    tableName: string,
    rowId: string,
    formId: number,
  ): Promise<{ result: boolean; error: string }> {
    try {
      // Get token from localStorage (client-side only)
      let token = null;
      if (typeof window !== "undefined") {
        token = localStorage.getItem("access_token");
      }

      const requestBody = {
        ROWID: rowId,
        formId: formId,
        tableName: tableName,
      };

      await axios.put("/api/DeleteRowDataDynamic", requestBody, {
        headers: {
          "Content-Type": "application/json",
          ...(token && { Authorization: `Bearer ${token}` }),
        },
      });

      return { result: true, error: "" };
    } catch (e) {
      return { result: false, error: "error" };
    }
  }

  async GetRowData(
    formId: number,
    rowId: string | number,
    tableName: string,
  ): Promise<RowData | null> {
    try {
      const response = await axios.post(
        "/api/GetRowDataDynamic",
        {
          formId: formId,
          ROWID: rowId,
          tableName,
        },
        authConfig({}),
      );

      return { ...response.data.data, "ROWID": rowId };
    } catch (error) {
      console.error("Error fetching row data:", error);
      return null;
    }
  }

  async GetCurrentUser(): Promise<CurrentUser | null> {
    try {
      const token =
        typeof window !== "undefined"
          ? localStorage.getItem("access_token")
          : null;

      if (!token) {
        return null;
      }

      // IgnisPlan: GET {BASE}/api/v10/administration/users/current-user
      const { data } = await axios.get(
        `${INFOVEAVE_BASE_URL}/api/v10/administration/users/current-user`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
          withCredentials: true,
        },
      );

      const roleId =
        typeof data?.roleId === "number"
          ? data.roleId
          : typeof data?.role?.id === "number"
            ? data.role.id
            : Number(data?.roleId) || 0;

      const userData: CurrentUser = {
        firstName: data?.firstName ?? "",
        email: data?.email ?? "",
        lastName: data?.lastName ?? "",
        userName: data?.userName ?? "",
        roleId,
      };

      this.currentUser = userData;

      if (typeof window !== "undefined") {
        localStorage.setItem("current_user", JSON.stringify(userData));
      }

      return userData;
    } catch (error) {
      console.error("Error fetching current user:", error);
      return null;
    }
  }

  GetCurrentUserDetails(): CurrentUser | null {
    // Return in-memory cache first
    if (this.currentUser) {
      return this.currentUser;
    }

    // If no in-memory cache, try to restore from localStorage
    if (typeof window !== "undefined") {
      const cachedUser = localStorage.getItem("current_user");
      if (cachedUser) {
        try {
          this.currentUser = JSON.parse(cachedUser);
          return this.currentUser;
        } catch (error) {
          console.error("Error parsing stored user data:", error);
          return null;
        }
      }
    }

    return null;
  }

  ClearCurrentUser(): void {
    this.currentUser = null;
    if (typeof window !== "undefined") {
      localStorage.removeItem("current_user");
    }
  }

  async GetInfoboards(): Promise<InfoboardFromAPI[] | null> {
    try {
      let token = null;
      if (typeof window !== "undefined") {
        token = localStorage.getItem("access_token");
      }
      // Current Infoveave path (IgnisGTM): GET {BASE}/api/v10/insights/infoboards
      // Legacy `/api/v10/Infoboards` returns 404 on nooms.
      const result: AxiosResponse<InfoboardFromAPI[]> = await axios.get(
        `${INFOVEAVE_BASE_URL}/api/v10/insights/infoboards`,
        {
          headers: {
            ...(token && { Authorization: `Bearer ${token}` }),
          },
        },
      );
      return result.data;
    } catch (error) {
      console.error("Error fetching infoboards:", error);
      return null;
    }
  }
}
