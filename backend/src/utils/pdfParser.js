import pdfParse from 'pdf-parse';
import fs from 'fs';

export const parsePDF = async (filePath) => {
  const buffer = fs.readFileSync(filePath);
  const data = await pdfParse(buffer);
  return data.text;
};
