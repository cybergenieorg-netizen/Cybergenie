import { useState, useCallback, useRef, useEffect } from 'react';

interface SpeechSynthesisOptions {
  voice?: SpeechSynthesisVoice;
  rate?: number;
  pitch?: number;
  volume?: number;
}

interface SpeechRecognitionOptions {
  continuous?: boolean;
  interimResults?: boolean;
  lang?: string;
}

export const useSpeechSynthesis = () => {
  const [speaking, setSpeaking] = useState(false);
  const [supported, setSupported] = useState(false);
  const [voices, setVoices] = useState<SpeechSynthesisVoice[]>([]);

  useEffect(() => {
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      setSupported(true);
      
      const updateVoices = () => {
        setVoices(window.speechSynthesis.getVoices());
      };
      
      updateVoices();
      window.speechSynthesis.onvoiceschanged = updateVoices;
    }
  }, []);

  const speak = useCallback(({ text, ...options }: { text: string } & SpeechSynthesisOptions) => {
    if (!supported) return;

    // Cancel any ongoing speech
    window.speechSynthesis.cancel();

    const utterance = new SpeechSynthesisUtterance(text);
    
    // Set options
    if (options.voice) utterance.voice = options.voice;
    if (options.rate) utterance.rate = options.rate;
    if (options.pitch) utterance.pitch = options.pitch;
    if (options.volume) utterance.volume = options.volume;

    utterance.onstart = () => setSpeaking(true);
    utterance.onend = () => setSpeaking(false);
    utterance.onerror = () => setSpeaking(false);

    window.speechSynthesis.speak(utterance);
  }, [supported]);

  const cancel = useCallback(() => {
    if (!supported) return;
    window.speechSynthesis.cancel();
    setSpeaking(false);
  }, [supported]);

  return {
    speak,
    cancel,
    speaking,
    supported,
    voices
  };
};

export const useSpeechRecognition = (options: SpeechRecognitionOptions & {
  onResult?: (result: string) => void;
  onError?: (error: any) => void;
} = {}) => {
  const [listening, setListening] = useState(false);
  const [supported, setSupported] = useState(false);
  const recognitionRef = useRef<any>(null);

  useEffect(() => {
    if (typeof window !== 'undefined') {
      const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
      if (SpeechRecognition) {
        setSupported(true);
        recognitionRef.current = new SpeechRecognition();
        
        const recognition = recognitionRef.current;
        recognition.continuous = options.continuous ?? false;
        recognition.interimResults = options.interimResults ?? false;
        recognition.lang = options.lang ?? 'en-US';

        recognition.onresult = (event: any) => {
          const result = event.results[event.results.length - 1][0].transcript;
          if (options.onResult) {
            options.onResult(result);
          }
        };

        recognition.onerror = (event: any) => {
          if (options.onError) {
            options.onError(event.error);
          }
          setListening(false);
        };

        recognition.onend = () => {
          setListening(false);
        };
      }
    }
  }, [options.continuous, options.interimResults, options.lang]);

  const listen = useCallback(() => {
    if (!supported || !recognitionRef.current) return;
    
    try {
      recognitionRef.current.start();
      setListening(true);
    } catch (error) {
      console.error('Speech recognition error:', error);
    }
  }, [supported]);

  const stop = useCallback(() => {
    if (!supported || !recognitionRef.current) return;
    
    recognitionRef.current.stop();
    setListening(false);
  }, [supported]);

  return {
    listen,
    stop,
    listening,
    supported
  };
};