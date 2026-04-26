
import io
import PyPDF2

def extract_text_from_pdf(pdf_bytes: bytes) -> str:
    """
    Extracts all text from a PDF given its raw bytes.
    Returns concatenated text from all pages.
    """
    text_parts = []

    try:
        reader = PyPDF2.PdfReader(io.BytesIO(pdf_bytes))

        for page_num, page in enumerate(reader.pages):
            page_text = page.extract_text()
            if page_text:
                text_parts.append(page_text)

        full_text = "\n".join(text_parts)
        return full_text.strip()

    except Exception as e:
        raise ValueError(f"PDF parsing error: {str(e)}")
