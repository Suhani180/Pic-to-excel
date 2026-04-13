import type { ExtractionResult, TableCell, TableRow } from "../types";

type ResultTableProps = {
  result: ExtractionResult | null;
  rows: TableRow[];
  isLoading: boolean;
  selectedFileName: string | null;
  onCellChange: (rowIndex: number, colIndex: number, value: string) => void;
  onAddRow: () => void;
  onDeleteRow: (rowIndex: number) => void;
  onAddColumn: () => void;
  onDeleteColumn: () => void;
};

function getColumnCount(rows: TableRow[]): number {
  let maxCols = 0;

  rows.forEach((row) => {
    maxCols = Math.max(maxCols, row.cells.length);
  });

  return maxCols;
}

function getCell(row: TableRow, colIndex: number): TableCell | undefined {
  return row.cells.find((cell) => cell.col_index === colIndex);
}

function getConfidenceClass(confidence: number): string {
  if (confidence < 0.5) {
    return "low-confidence-cell";
  }

  if (confidence < 0.75) {
    return "medium-confidence-cell";
  }

  return "";
}

function ResultTable({
  result,
  rows,
  isLoading,
  selectedFileName,
  onCellChange,
  onAddRow,
  onDeleteRow,
  onAddColumn,
  onDeleteColumn,
}: ResultTableProps) {
  const columnCount = getColumnCount(rows);
  const hasRows = rows.length > 0;

  return (
    <section className="panel result-panel">
      <div className="panel-header">
        <h2>Results</h2>
        <span className="panel-tag">Review</span>
      </div>

      {!selectedFileName && !isLoading && !result ? (
        <div className="empty-state">
          <h3>No file uploaded yet</h3>
          <p>
            Upload an image or PDF to see the detected document type, extracted
            text, and editable table preview here.
          </p>
        </div>
      ) : null}

      {selectedFileName && isLoading ? (
        <div className="empty-state">
          <h3>Extracting content...</h3>
          <p>
            Processing <strong>{selectedFileName}</strong>. This can take a
            moment for large PDFs or images.
          </p>
        </div>
      ) : null}

      {result ? (
        <div className="result-content">
          <div className="result-summary">
            <div className="summary-item">
              <span className="summary-label">Filename</span>
              <span className="summary-value">{result.filename}</span>
            </div>
            <div className="summary-item">
              <span className="summary-label">Document Type</span>
              <span className="summary-value">{result.document_type}</span>
            </div>
            <div className="summary-item">
              <span className="summary-label">Confidence</span>
              <span className="summary-value">
                {(result.confidence * 100).toFixed(0)}%
              </span>
            </div>
          </div>

          <div className="text-preview">
            <h3>Extracted Text</h3>
            <pre>
              {result.extracted_text || "No extracted text was returned."}
            </pre>
          </div>

          <div className="table-preview">
            <div className="section-heading-row">
              <h3>Editable Table</h3>
              <div className="table-action-bar">
                <button
                  type="button"
                  className="secondary-button"
                  onClick={onAddRow}
                >
                  Add Row
                </button>
                <button
                  type="button"
                  className="secondary-button"
                  onClick={onAddColumn}
                >
                  Add Column
                </button>
                <button
                  type="button"
                  className="secondary-button"
                  onClick={onDeleteColumn}
                  disabled={columnCount === 0}
                >
                  Delete Last Column
                </button>
              </div>
            </div>

            {!hasRows ? (
              <div className="empty-state compact">
                <h3>No rows available</h3>
                <p>Add a row to start editing the table.</p>
              </div>
            ) : (
              <div className="table-scroll">
                <table>
                  <thead>
                    <tr>
                      {Array.from({ length: columnCount }, (_, index) => (
                        <th key={`header-${index}`}>Column {index + 1}</th>
                      ))}
                      <th className="action-column-header">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {rows.map((row) => (
                      <tr key={row.row_index}>
                        {Array.from({ length: columnCount }, (_, colIndex) => {
                          const cell = getCell(row, colIndex);
                          const value = cell?.text ?? "";
                          const confidence = cell?.confidence ?? 0;

                          return (
                            <td
                              key={`${row.row_index}-${colIndex}`}
                              className={getConfidenceClass(confidence)}
                            >
                              <input
                                type="text"
                                className="cell-input"
                                value={value}
                                onChange={(event) =>
                                  onCellChange(
                                    row.row_index,
                                    colIndex,
                                    event.target.value,
                                  )
                                }
                              />
                            </td>
                          );
                        })}
                        <td className="row-action-cell">
                          <button
                            type="button"
                            className="danger-button"
                            onClick={() => onDeleteRow(row.row_index)}
                          >
                            Delete Row
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}

            <p className="muted-text note-text">
              Low-confidence cells are highlighted so you can review them first.
            </p>
          </div>
        </div>
      ) : null}
    </section>
  );
}

export default ResultTable;