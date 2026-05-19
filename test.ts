import { YoutubeTranscript } from 'youtube-transcript';

async function main() {
  try {
    const transcript = await YoutubeTranscript.fetchTranscript('https://youtu.be/QYUl8Ve7uQo');
    console.log(transcript.map(t => t.text).join(' '));
  } catch (e) {
    console.error('Error fetching transcript:', e);
  }
}

main();
