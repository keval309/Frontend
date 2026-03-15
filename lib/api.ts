/**
 * All API access goes through @/lib/apis.
 * Re-export for backward compatibility and a single entrypoint.
 */
export {
  API_BASE_URL,
  request,
  getApi,
  postApi,
  putApi,
  deleteApi,
  deleteApiWithData,
  putApiNoHeader,
  getApiExcel,
  getApiPDF,
  getApiCSV,
  setNavigate,
  type NavigateFn,
} from "./apis";
