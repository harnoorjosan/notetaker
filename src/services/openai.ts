import * as FileSystem from 'expo-file-system';

const API_KEY = process.env.EXPO_PUBLIC_OPENAI_API_KEY ?? '';

const WHISPER_ENDPOINT = 'https://api.openai.com/v1/audio/transcriptions';
const CHAT_ENDPOINT = 'https://api.openai.com/v1/chat/completions';

export async function transcribeAudio(audioUri: string): Promise<string> {
  const response = await FileSystem.uploadAsync(WHISPER_ENDPOINT, audioUri, {
    httpMethod: 'POST',
    uploadType: FileSystem.FileSystemUploadType.MULTIPART,
    fieldName: 'file',
    mimeType: 'audio/m4a',
    parameters: {
      model: 'whisper-1',
      language: 'en',
      response_format: 'text',
    },
    headers: {
      Authorization: `Bearer ${API_KEY}`,
    },
  });

  if (response.status !== 200) {
    throw new Error(`Whisper API error ${response.status}: ${response.body}`);
  }

  return response.body;
}

const SYSTEM_PROMPT = `You are a professional note-taker. Given the transcript of a spoken conversation or recording, generate structured notes in JSON format.

Return ONLY a JSON object with these fields:
{
  "title": "A concise, descriptive title (max 60 characters)",
  "content": "Well-structured note content with key points as bullet points (using • character), important decisions, and action items. Use clear paragraphs to separate topics. Be concise and avoid filler."
}`;

export async function generateNote(
  transcript: string
): Promise<{ title: string; content: string }> {
  const response = await fetch(CHAT_ENDPOINT, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${API_KEY}`,
    },
    body: JSON.stringify({
      model: 'gpt-4o',
      temperature: 0.3,
      response_format: { type: 'json_object' },
      messages: [
        { role: 'system', content: SYSTEM_PROMPT },
        { role: 'user', content: `Transcript:\n${transcript}` },
      ],
    }),
  });

  if (!response.ok) {
    const err = await response.text();
    throw new Error(`GPT-4o API error ${response.status}: ${err}`);
  }

  const data = await response.json();
  const parsed = JSON.parse(data.choices[0].message.content);
  return { title: parsed.title, content: parsed.content };
}
