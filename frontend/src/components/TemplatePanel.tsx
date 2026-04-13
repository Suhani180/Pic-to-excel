import { useEffect, useState } from "react";

import type { TemplateInfo } from "../types";

type TemplatePanelProps = {
  templates: TemplateInfo[];
  isLoading: boolean;
  isSaving: boolean;
  hasRows: boolean;
  currentDocumentType: string;
  onSaveTemplate: (payload: {
    name: string;
    documentType: string;
    notes: string;
  }) => Promise<void>;
};

function TemplatePanel({
  templates,
  isLoading,
  isSaving,
  hasRows,
  currentDocumentType,
  onSaveTemplate,
}: TemplatePanelProps) {
  const [name, setName] = useState("");
  const [documentType, setDocumentType] = useState(currentDocumentType);
  const [notes, setNotes] = useState("");

  useEffect(() => {
    setDocumentType(currentDocumentType);
  }, [currentDocumentType]);

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const trimmedName = name.trim();
    if (!trimmedName || !hasRows) {
      return;
    }

    await onSaveTemplate({
      name: trimmedName,
      documentType: documentType.trim() || "unknown",
      notes: notes.trim(),
    });

    setName("");
    setNotes("");
  };

  return (
    <aside className="panel template-panel">
      <div className="panel-header">
        <h2>Templates</h2>
        <span className="panel-tag">Save & Reuse</span>
      </div>

      <div className="panel-section">
        <h3 className="section-title">Save Current Template</h3>

        <form className="template-form" onSubmit={handleSubmit}>
          <label className="form-field">
            <span>Template Name</span>
            <input
              type="text"
              value={name}
              onChange={(event) => setName(event.target.value)}
              placeholder="e.g. Invoice Layout"
              disabled={isSaving || !hasRows}
            />
          </label>

          <label className="form-field">
            <span>Document Type</span>
            <input
              type="text"
              value={documentType}
              onChange={(event) => setDocumentType(event.target.value)}
              placeholder="invoice"
              disabled={isSaving}
            />
          </label>

          <label className="form-field">
            <span>Notes</span>
            <textarea
              value={notes}
              onChange={(event) => setNotes(event.target.value)}
              placeholder="Optional notes about this template"
              rows={4}
              disabled={isSaving || !hasRows}
            />
          </label>

          <button
            type="submit"
            className="primary-button full-width"
            disabled={isSaving || !hasRows || !name.trim()}
          >
            {isSaving ? "Saving..." : "Save Template"}
          </button>
        </form>

        {!hasRows ? (
          <p className="muted-text note-text">
            Extract and review a table before saving it as a template.
          </p>
        ) : null}
      </div>

      <div className="panel-section">
        <h3 className="section-title">Saved Templates</h3>

        {isLoading ? (
          <p className="muted-text">Loading templates...</p>
        ) : templates.length === 0 ? (
          <div className="empty-state compact">
            <h3>No templates yet</h3>
            <p>Saved extraction templates will appear here.</p>
          </div>
        ) : (
          <div className="template-list">
            {templates.map((template) => (
              <div className="template-card" key={template.id}>
                <h3>{template.name}</h3>
                <p className="template-type">{template.document_type}</p>
                <p className="template-notes">{template.notes || "No notes"}</p>
                {template.column_names.length > 0 ? (
                  <div className="template-columns">
                    {template.column_names.map((column) => (
                      <span
                        className="column-pill"
                        key={`${template.id}-${column}`}
                      >
                        {column}
                      </span>
                    ))}
                  </div>
                ) : null}
              </div>
            ))}
          </div>
        )}
      </div>
    </aside>
  );
}

export default TemplatePanel;