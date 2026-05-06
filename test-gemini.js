import { summarizeText } from './server/services/grokService.js';
import mongoose from 'mongoose';

async function test() {
  try {
    const result = await summarizeText('This is a test of the text summarization system. It should summarize this short paragraph.', 'short');
    console.log('Success:', result);
  } catch (error) {
    console.error('Test Failed:', error);
  }
}
test();
