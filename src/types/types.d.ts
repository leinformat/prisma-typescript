export interface DBService {
  getRecords: (params: any) => Promise<any>;
  createRecord: (params: any) => Promise<any>;
  deleteRecord: (params: any) => Promise<any>;
  updateRecord: (params: any) => Promise<any>;
}