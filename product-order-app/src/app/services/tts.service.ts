import { Injectable } from '@angular/core';

@Injectable({ providedIn: 'root' })
export class TtsService {
    speak(text: string) {
        const speech = new SpeechSynthesisUtterance(text);
        speech.lang = 'en-US';
        window.speechSynthesis.speak(speech);
    }
}
