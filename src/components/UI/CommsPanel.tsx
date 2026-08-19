import { motion, AnimatePresence } from 'framer-motion';
import { Mic, Send, X, Radio } from 'lucide-react';
import { useState } from 'react';

interface CommsPanelProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function CommsPanel({ isOpen, onClose }: CommsPanelProps) {
  const [messages, setMessages] = useState([
    { id: 1, user: 'Lead', text: 'Heading to sector 4B, over.' },
    { id: 2, user: 'Base', text: 'Copy that, Lead. Watch for flash floods.' },
  ]);
  const [input, setInput] = useState('');

  const sendMessage = () => {
    if (!input.trim()) return;
    setMessages([...messages, { id: Date.now(), user: 'You', text: input }]);
    setInput('');
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 50 }}
          className="absolute bottom-24 right-4 z-40 glass-card rounded-2xl p-4 w-80 max-w-full shadow-2xl"
        >
          <div className="flex justify-between items-center mb-3">
            <div className="flex items-center gap-2 text-[#FFD700]">
              <Radio size={18} className="animate-pulse" />
              <span className="font-bold text-sm">Crew Comms</span>
            </div>
            <button onClick={onClose} className="text-gray-400 hover:text-white">
              <X size={18} />
            </button>
          </div>

          {/* Chat History */}
          <div className="h-40 overflow-y-auto mb-3 space-y-2 pr-1 text-xs bg-black/20 rounded-lg p-2">
            {messages.map((msg) => (
              <div key={msg.id} className={`flex flex-col ${msg.user === 'You' ? 'items-end' : 'items-start'}`}>
                <span className="text-[10px] text-gray-400">{msg.user}</span>
                <div className={`px-3 py-1 rounded-lg max-w-[80%] ${msg.user === 'You' ? 'bg-[#FFD700]/20 text-white' : 'bg-white/10 text-gray-200'}`}>
                  {msg.text}
                </div>
              </div>
            ))}
          </div>

          {/* Text Input */}
          <div className="flex gap-2">
            <input
              type="text"
              placeholder="Text message..."
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && sendMessage()}
              className="flex-1 bg-black/40 border border-white/10 rounded-lg px-3 py-1 text-sm text-white outline-none focus:border-[#FFD700]"
            />
            <button onClick={sendMessage} className="p-1 bg-[#FFD700] text-black rounded-lg hover:bg-[#e5b800]">
              <Send size={16} />
            </button>
          </div>

          {/* Walkie Talkie PTT Button */}
          <div className="mt-3 flex justify-center">
            <button className="flex items-center gap-2 px-6 py-2 bg-red-500/80 hover:bg-red-500 text-white rounded-full font-bold shadow-lg transition-all active:scale-95">
              <Mic size={18} />
              <span>Push to Talk (Sim)</span>
            </button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}