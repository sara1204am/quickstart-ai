export interface PromptContext {
  userId: string;
  role: string;
  permissions: string[];
  history: any[];
  constraints: string[];
}

export class PromptBuilder {
  static buildSystemPrompt(base: string, context: PromptContext): string {
    return `
      ${base}
      
      CONTEXT:
      - Role: ${context.role}
      - Permissions: ${context.permissions.join(', ')}
      - Constraints: ${context.constraints.join('. ')}
      
      INSTRUCTIONS:
      Maintain strict architectural governance. 
      Use only core-library/ui components.
      Validate all inputs via form-engine.
    `;
  }
}
