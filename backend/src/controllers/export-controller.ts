import { NextFunction, Request, Response } from 'express';
import { CatalogExportSnapshot, ExportService } from '../services/export-service';
import { ApiResponse } from '../types/api';

export class ExportController {
  private readonly exportService: ExportService;

  public constructor(exportService: ExportService) {
    this.exportService = exportService;
  }

  public getCatalogExport = async (_request: Request, response: Response, next: NextFunction): Promise<void> => {
    try {
      const snapshot = await this.exportService.buildCatalogSnapshot();
      const payload: ApiResponse<CatalogExportSnapshot> = {
        isSuccess: true,
        data: snapshot
      };
      response.status(200).json(payload);
    } catch (error) {
      next(error);
    }
  };
}
