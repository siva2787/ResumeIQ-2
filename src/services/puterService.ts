import type { AnalysisResult } from '@/types';
import { buildAnalysisPrompt, AI_MODEL } from '@/utils/promptBuilder';
import type { AnalysisOptions, JobTargetForm } from '@/types';
import { parseAIResponse } from '@/lib/utils';
import { sendPrompt, sendPDFPrompt } from '@/services/aiService';

export function waitForPuter(): Promise<boolean> {
  return new Promise((resolve) => {
    if (typeof (window as any).puter !== 'undefined') { resolve(true); return; }
    const interval = setInterval(() => {
      if (typeof (window as any).puter !== 'undefined') { clearInterval(interval); resolve(true); }
    }, 100);
    setTimeout(() => { clearInterval(interval); resolve(false); }, 8000);
  });
}

export async function checkSignedIn(): Promise<boolean> {
  await waitForPuter();
  return (window as any).puter.auth.isSignedIn();
}

export async function getCurrentUser(): Promise<{ username: string }> {
  await waitForPuter();
  return (window as any).puter.auth.getUser();
}

export async function signIn(): Promise<void> {
  await waitForPuter();
  await (window as any).puter.auth.signIn();
}

export async function signOut(): Promise<void> {
  await waitForPuter();
  await (window as any).puter.auth.signOut();
}

function readFileAsBase64(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve((reader.result as string).split(',')[1]);
    reader.onerror = () => reject(new Error('Failed to read file.'));
    reader.readAsDataURL(file);
  });
}

function readFileAsText(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result as string);
    reader.onerror = () => reject(new Error('Failed to read file as text.'));
    reader.readAsText(file);
  });
}

async function extractTextFromPDF(file: File): Promise<string> {
  try {
    const base64 = await readFileAsBase64(file);
    const binary = atob(base64);
    const bytes = new Uint8Array(binary.length);
    for (let i = 0; i < binary.length; i++) bytes[i] = binary.charCodeAt(i);

    const pdfjsLib = (window as any).pdfjsLib;
    if (!pdfjsLib) throw new Error('PDF.js not loaded');

    const pdf = await pdfjsLib.getDocument({ data: bytes }).promise;
    const pages: string[] = [];

    for (let i = 1; i <= Math.min(pdf.numPages, 5); i++) {
      const page = await pdf.getPage(i);
      const content = await page.getTextContent();
      pages.push(content.items.map((item: any) => item.str).join(' '));
    }

    return pages.join('\n\n');
  } catch {
    return '';
  }
}

async function extractTextFromDOCX(file: File): Promise<string> {
  try {
    const mammoth = (window as any).mammoth;
    if (!mammoth) throw new Error('Mammoth not loaded');
    const arrayBuffer = await file.arrayBuffer();
    const result = await mammoth.extractRawText({ arrayBuffer });
    return result.value ?? '';
  } catch {
    return '';
  }
}

export async function uploadFileToPuter(file: File): Promise<string> {
  await waitForPuter();
  const fileName = `resumeiq_${Date.now()}_${file.name}`;
  try {
    const result = await (window as any).puter.fs.write(fileName, file, { overwrite: true });
    return result?.path ?? result?.name ?? fileName;
  } catch {
    return fileName;
  }
}

export async function deleteFileFromPuter(path: string): Promise<void> {
  try { await (window as any).puter.fs.delete(path); } catch { }
}

export async function runResumeAnalysis(
  _filePath: string,
  form: JobTargetForm,
  options: AnalysisOptions,
  originalFile?: File
): Promise<AnalysisResult> {
  await waitForPuter();
  const prompt = buildAnalysisPrompt(form, options);
  let raw = '';

  const isDocx =
    originalFile?.type === 'application/vnd.openxmlformats-officedocument.wordprocessingml.document' ||
    /\.docx$/i.test(originalFile?.name ?? '');

  if (originalFile?.type === 'application/pdf') {
    const base64Data = await readFileAsBase64(originalFile);
    const extractedText = await extractTextFromPDF(originalFile);
    raw = await sendPDFPrompt(base64Data, extractedText, prompt, AI_MODEL);
  } else if (isDocx) {
    const text = await extractTextFromDOCX(originalFile!);
    if (!text) throw new Error('Could not extract text from DOCX. Please try a PDF instead.');
    raw = await sendPrompt(`Resume content:\n\n${text}\n\n${prompt}`, AI_MODEL);
  } else if (originalFile?.type === 'text/plain') {
    const text = await readFileAsText(originalFile);
    raw = await sendPrompt(`Resume content:\n\n${text}\n\n${prompt}`, AI_MODEL);
  } else {
    throw new Error('Unsupported file type. Please upload a PDF, DOCX, or TXT file.');
  }

  return parseAIResponse(raw) as AnalysisResult;
}