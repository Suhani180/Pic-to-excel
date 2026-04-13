# DocuSheet AI

DocuSheet AI is a full-stack document-to-spreadsheet application built to extract structured data from images and PDFs, let users review and edit the extracted table, save reusable templates, and export the final output in spreadsheet-friendly formats.

## Features

Current implemented features:

- Upload image and PDF files
- OCR extraction for image files
- PDF text extraction using `pdfplumber`
- OCR fallback for scanned PDFs
- Editable extracted table in the frontend
- Add and delete rows
- Add and delete columns
- Low-confidence cell highlighting
- Export to:
  - XLSX
  - CSV
  - JSON
- Save templates
- View saved templates
- Backend health check
- Frontend and backend local development setup

## Tech Stack

### Frontend
- React
- TypeScript
- Vite

### Backend
- FastAPI
- Python 3.11

### OCR / Extraction
- Tesseract OCR via `pytesseract`
- `pdfplumber`
- `pypdfium2`
- Pillow

## Project Structure

```text
docsheet/
  README.md

  frontend/
    .env.example
    package.json
    tsconfig.json
    vite.config.ts
    index.html
    src/
      api.ts
      App.tsx
      main.tsx
      styles.css
      types.ts
      components/
        FileUpload.tsx
        ResultTable.tsx
        TemplatePanel.tsx

  backend/
    .env.example
    requirements.txt
    data/
      templates.json
    temp/
      exports/
      uploads/
    app/
      __init__.py
      config.py
      main.py
      schemas.py
      routes/
        __init__.py
        health.py
        extract.py
        export.py
        templates.py
      services/
        __init__.py
        document_service.py
        export_service.py
        image_ocr.py
        pdf_service.py
        table_builder.py
        template_service.py
      utils/
        __init__.py
        files.py
    tests/
      conftest.py
      test_smoke.py
      test_export_service.py
