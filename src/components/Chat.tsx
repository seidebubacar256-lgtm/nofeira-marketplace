import { Play, Send, ImagePlus, Mic, Square } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import type { Msg, Thread } from '@/data';

interface Props {
  thread: Thread;
  onBack: () => void;
  onSend: (msg: Omit<Msg, 'from'>) => void;
}

export default function Chat({ thread, onBack, onSend }: Props) {
  const [text, setText] = useState('');
  const [recording, setRecording] = useState(false);
  const [recordSecs, setRecordSecs] = useState(0);
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [thread.messages.length, recording]);

  useEffect(() => {
    if (!recording) return;
    const iv = setInterval(() => setRecordSecs((s) => s + 1), 1000);
    return () => clearInterval(iv);
  }, [recording]);

  const sendText = () => {
    const t = text.trim();
    if (!t) return;
    onSend({ text: t });
    setText('');
  };

  const sendPhoto = () => {
    onSend({ photo: 'https://images.pexels.com/photos/11015643/pexels-photo-11015643.jpeg?auto=compress&cs=tinysrgb&h=400&w=400' });
  };

  const stopAndSend = () => {
    setRecording(false);
    if (recordSecs >= 1) onSend({ audioSec: recordSecs });
    setRecordSecs(0);
  };

  return (
    <div className="flex h-screen flex-col bg-gray-100">
      <header className="flex items-center gap-3 border-b border-gray-200 bg-white px-4 py-3">
        <button onClick={onBack} className="text-xl font-bold text-gray-600" aria-label="Voltar">‹</button>
        <div className="flex h-9 w-9 items-center justify-center rounded-full bg-nfgreen text-sm font-black text-white">
          {thread.seller.charAt(1).toUpperCase()}
        </div>
        <div>
          <p className="text-sm font-extrabold">{thread.seller}</p>
          <p className="text-[11px] text-nfgreen">● Online agora · responde rápido</p>
        </div>
      </header>

      <div className="flex-1 space-y-2 overflow-y-auto p-4">
        {thread.messages.map((m, i) => (
          <div key={i} className={`flex ${m.from === 'me' ? 'justify-end' : 'justify-start'}`}>
            <div
              className={`max-w-[75%] rounded-2xl px-3.5 py-2 text-sm leading-snug shadow-sm ${
                m.from === 'me' ? 'rounded-br-sm bg-nfgreen text-white' : 'rounded-bl-sm bg-white text-gray-800'
              }`}
            >
              {m.text && <p>{m.text}</p>}
              {m.photo && <img src={m.photo} alt="Foto" className="mt-1 max-h-44 rounded-xl object-cover" />}
              {m.audioSec && (
                <div className="flex items-center gap-2 py-0.5">
                  <span className="flex h-7 w-7 items-center justify-center rounded-full bg-white/25">
                    <Play size={13} fill="currentColor" />
                  </span>
                  <span className="flex items-end gap-0.5">
                    {[3, 6, 4, 8, 5, 7, 3].map((h, j) => (
                      <span key={j} className="w-0.5 rounded bg-white/70" style={{ height: h * 2.5 }} />
                    ))}
                  </span>
                  <span className="text-[10px] opacity-80">{m.audioSec}s</span>
                </div>
              )}
            </div>
          </div>
        ))}
        {recording && (
          <div className="flex justify-end">
            <div className="flex items-center gap-2 rounded-2xl rounded-br-sm bg-nfred px-4 py-2.5 text-sm font-bold text-white shadow-sm">
              <span className="h-2.5 w-2.5 animate-pulse rounded-full bg-white" />
              A gravar... {recordSecs}s
            </div>
          </div>
        )}
        <div ref={bottomRef} />
      </div>

      <div className="flex items-center gap-2 border-t border-gray-200 bg-white p-3 pb-[calc(0.75rem+env(safe-area-inset-bottom))]">
        {recording ? (
          <button
            onClick={stopAndSend}
            className="flex h-10 flex-1 items-center justify-center gap-2 rounded-full bg-nfred text-sm font-extrabold text-white"
          >
            <Square size={15} fill="currentColor" /> Parar e enviar ({recordSecs}s)
          </button>
        ) : (
          <>
            <button onClick={sendPhoto} className="flex h-10 w-10 items-center justify-center rounded-full bg-nfblue-light text-nfblue" aria-label="Enviar foto">
              <ImagePlus size={18} />
            </button>
            <input
              value={text}
              onChange={(e) => setText(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && sendText()}
              placeholder="Escreve mensagem..."
              className="flex-1 rounded-full border border-gray-200 bg-gray-50 px-4 py-2.5 text-sm outline-none focus:border-nfgreen"
            />
            {text.trim() ? (
              <button onClick={sendText} className="flex h-10 w-10 items-center justify-center rounded-full bg-nfgreen text-white" aria-label="Enviar">
                <Send size={17} />
              </button>
            ) : (
              <button
                onClick={() => { setRecording(true); setRecordSecs(0); }}
                className="flex h-10 w-10 items-center justify-center rounded-full bg-nfyellow text-nfblue-dark"
                aria-label="Gravar áudio"
              >
                <Mic size={18} />
              </button>
            )}
          </>
        )}
      </div>
    </div>
  );
}
