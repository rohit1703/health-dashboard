import pdf from 'pdf-parse';import { createWorker } from 'tesseract.js';import crypto from 'crypto';import { understandMedicalReport } from './ai';
export async function extractPdfText(buffer:Buffer){const parsed=await pdf(buffer);return { text: parsed.text, pages: parsed.numpages, checksum: crypto.createHash('sha256').update(buffer).digest('hex') };}
export async function ocrImage(buffer:Buffer){const worker=await createWorker('eng');const { data }=await worker.recognize(buffer);await worker.terminate();return data.text;}
export async function processReport(buffer:Buffer, source:string){const pdfText=await extractPdfText(buffer);const ai=await understandMedicalReport(pdfText.text, source);return { ...pdfText, ...ai };}
