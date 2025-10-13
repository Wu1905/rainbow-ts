
export type CompletionCallback = (stats: {
  csvRowCount: number,
  initialModelDataCount: number,
  upsertedCount: number,
  finalArchivedCount: number,
}) => Promise<void>;
