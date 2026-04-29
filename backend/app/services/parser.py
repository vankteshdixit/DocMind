import fitz

def extract_text_from_pdf(file_path):
    document = fitz.open(file_path)

    full_text = []

    for page in document:
        text = page.get_text()
        full_text.append(text)

    document.close()

    return "\n".join(full_text)