import { useState } from 'react';

export default function Chatbot() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([{ role: 'bot', text: 'Bună! Sunt asistentul virtual al secției Canto. Cu ce te pot ajuta?' }]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const sendMessage = async () => {
    if (!input.trim()) return;

    const newMessages = [...messages, { role: 'user', text: input }];
    setMessages(newMessages);
    setInput('');
    setIsLoading(true);

    try {
      const res = await fetch('http://localhost:5000/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ userMessage: input })
      });
      const data = await res.json();
      
      if (data.success) {
        setMessages([...newMessages, { role: 'bot', text: data.reply }]);
      } else {
        setMessages([...newMessages, { role: 'bot', text: 'Oof, am o problemă de conexiune. Te rog încearcă mai târziu.' }]);
      }
    } catch (error) {
      setMessages([...newMessages, { role: 'bot', text: 'Eroare de rețea.' }]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="fixed bottom-6 right-6 z-50 font-['DM_Sans']">
      
      {/* Fereastra de Chat */}
      {isOpen && (
        <div className="bg-white w-80 h-[400px] rounded-2xl shadow-2xl flex flex-col mb-4 border border-gray-200 overflow-hidden animate-fadeIn">
          {/* Header cu buton de Minimize */}
          <div className="bg-[#1e2a78] text-white p-4 font-bold flex justify-between items-center">
            <span className="flex items-center gap-2">
              <i className="fa-solid fa-robot text-[#d4af37]"></i> Asistent virtual
            </span>
            <button 
              onClick={() => setIsOpen(false)} 
              className="text-white hover:text-[#d4af37] transition-colors p-1"
              title="Minimizează"
            >
              <i className="fa-solid fa-chevron-down"></i>
            </button>
          </div>
          
          {/* Mesaje */}
          <div className="flex-1 p-4 overflow-y-auto space-y-3 bg-[#f8fafc]">
            {messages.map((msg, idx) => (
              <div key={idx} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                <div className={`p-3 rounded-2xl max-w-[85%] text-sm shadow-sm ${msg.role === 'user' ? 'bg-[#d4af37] text-black rounded-br-sm font-medium' : 'bg-white text-gray-800 border border-gray-100 rounded-bl-sm'}`}>
                  {msg.text}
                </div>
              </div>
            ))}
            {isLoading && (
              <div className="flex justify-start">
                <div className="bg-white border border-gray-100 text-gray-400 p-3 rounded-2xl rounded-bl-sm text-xs italic flex gap-1 shadow-sm">
                  <span className="animate-bounce">.</span><span className="animate-bounce delay-75">.</span><span className="animate-bounce delay-150">.</span>
                </div>
              </div>
            )}
          </div>

          {/* Input */}
          <div className="p-3 bg-white border-t flex gap-2">
            <input 
              type="text" 
              value={input} 
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && sendMessage()}
              placeholder="Scrie un mesaj..." 
              className="flex-1 border border-gray-200 bg-gray-50 rounded-full px-4 py-2 outline-none focus:border-[#d4af37] focus:bg-white transition-all text-sm text-black"
            />
            <button 
              onClick={sendMessage} 
              className="bg-[#1e2a78] text-[#d4af37] w-10 h-10 rounded-full hover:bg-blue-900 transition flex items-center justify-center shadow-md"
            >
              <i className="fa-solid fa-paper-plane text-sm relative right-[1px]"></i>
            </button>
          </div>
        </div>
      )}

      {/* Butonul Plutitor cu Roboțel */}
      {!isOpen && (
        <button 
          onClick={() => setIsOpen(true)}
          className="w-16 h-16 bg-[#1e2a78] text-[#d4af37] rounded-full shadow-[0_10px_25px_-5px_rgba(30,42,120,0.5)] hover:scale-105 hover:bg-blue-900 transition-all flex items-center justify-center text-3xl border-2 border-[#d4af37]"
        >
          <i className="fa-solid fa-robot"></i>
        </button>
      )}
    </div>
  );
}