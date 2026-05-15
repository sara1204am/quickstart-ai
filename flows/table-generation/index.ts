import { ZnActionResult } from "@/core/types";

export interface TableGenerationPayload {
  name: string;
  mode: "client-side" | "server-side";
  columns: any[];
  actions?: string[];
}

export class TableGenerationFlow {
  static async run(payload: TableGenerationPayload): Promise<ZnActionResult> {
    console.log("[WorkflowEngine] Executing Table Generation Flow...");
    console.log(`- Requesting TableAgent to build isolated table: ${payload.name}`);
    console.log(`- Mode: ${payload.mode}`);
    
    // Aquí iría la llamada real al agente
    return { success: true };
  }
}
