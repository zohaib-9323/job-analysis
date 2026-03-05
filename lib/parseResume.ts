import pdf from "pdf-parse";
import mammoth from "mammoth";

export async function parseResume(buffer: Buffer, filename: string): Promise<string> {
  const ext = filename.split('.').pop()?.toLowerCase() || '';
  if (ext === 'pdf') {
    try {
      const data = await pdf(buffer);
      return data.text || '';
    } catch (e) {
      throw new Error('Failed to parse PDF');
    }
  } else if (ext === 'docx') {
    try {
      const result = await mammoth.extractRawText({ buffer: buffer });
      return result.value || '';
    } catch (e) {
      throw new Error('Failed to parse DOCX');
    }
  } else {
    throw new Error('Unsupported file type');
  }
}
