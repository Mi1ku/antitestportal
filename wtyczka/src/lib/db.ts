export const sql = (_strings: TemplateStringsArray, ..._values: unknown[]): never => {
    throw new Error("Database access is disabled in this public client build.");
};
