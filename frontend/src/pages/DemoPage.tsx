
import { useState } from 'react';
import { Hash, Volume2, Mic, Headphones, Settings, Search, Users, Plus, Gift, Smile } from 'lucide-react';

export default function DemoPage() {
  const [channel, setChannel] = useState('general');

  const members = [
    { name: 'Anda', color: '#5865f2' },
    { name: 'Alex', color: '#23a559' },
    { name: 'Marine', color: '#eb459e' },
    { name: 'David', color: '#f0b232' },
  ];

  const messages = [
    { user: 0, time: '10:30 AM', text: 'Welcome to our developer community!' },
    { user: 1, time: '10:32 AM', text: 'The new chat system looks great!' },
    { user: 2, time: '10:35 AM', text: 'Are we testing the voice channels today?' },
    { user: 0, time: '10:36 AM', text: 'Yes! We can test voice, video and screen sharing.' },
    { user: 3, time: '10:40 AM', text: 'Awesome! Ready when you are.' },
  ];

  return (
    <div className="flex h-screen w-screen overflow-hidden text-gray-300 bg-[#313338]">
      <aside className="w-[72px] bg-[#1e1f22] flex flex-col items-center gap-3 py-3">
        <div className="w-12 h-12 rounded-2xl bg-[#5865f2] flex items-center justify-center font-bold text-white">DC</div>
        <hr className="w-8 border-gray-600" />
        <div className="w-12 h-12 rounded-2xl bg-[#5865f2] flex items-center justify-center text-white font-bold">DEV</div>
        <div className="w-12 h-12 rounded-full bg-[#313338] flex items-center justify-center">AI</div>
        <div className="w-12 h-12 rounded-full bg-[#313338] flex items-center justify-center text-green-500"><Plus /></div>
      </aside>

      <aside className="w-60 bg-[#2b2d31] flex flex-col">
        <header className="p-4 border-b border-[#1f2023] font-bold text-white">Developer Community</header>
        <div className="p-3 flex-1">
          <p className="text-xs font-bold text-gray-400 mb-3">TEXT CHANNELS</p>
          {['general', 'announcements', 'coding', 'projects', 'off-topic'].map(name => (
            <button key={name} onClick={() => setChannel(name)}
              className={'flex items-center gap-2 w-full p-2 rounded mb-1 text-sm ' + (channel === name ? 'bg-[#404249] text-white' : 'hover:bg-[#35373c]')}>
              <Hash size={19} /> {name}
            </button>
          ))}
          <p className="text-xs font-bold text-gray-400 mt-6 mb-3">VOICE CHANNELS</p>
          {['General', 'Gaming', 'Study Room'].map(name => (
            <div key={name} className="flex items-center gap-2 p-2 text-sm"><Volume2 size={18} />{name}</div>
          ))}
        </div>
        <div className="bg-[#232428] p-3 flex items-center gap-2">
          <div className="w-8 h-8 rounded-full bg-[#5865f2] flex items-center justify-center text-white">A</div>
          <div className="flex-1 text-sm font-bold">Anda</div>
          <Mic size={17} /><Headphones size={17} /><Settings size={17} />
        </div>
      </aside>

      <main className="flex flex-1 flex-col min-w-0">
        <header className="h-12 border-b border-[#26272b] px-4 flex items-center gap-3">
          <Hash size={22} />
          <span className="font-bold text-white">{channel}</span>
          <div className="flex-1" />
          <Users size={20} />
          <div className="bg-[#1e1f22] px-3 py-1 rounded flex items-center gap-10 text-xs">Search <Search size={14} /></div>
        </header>
        <div className="flex-1 flex flex-col justify-end overflow-auto p-5">
          <div className="mb-6">
            <div className="w-16 h-16 rounded-full bg-[#41434a] flex items-center justify-center mb-3"><Hash size={36} /></div>
            <h1 className="text-3xl font-bold text-white">Welcome to #{channel}!</h1>
            <p className="mt-2 text-gray-400">This is the beginning of the #{channel} channel.</p>
          </div>
          <div className="border-t border-gray-600 mb-5" />
          {messages.map((m, i) => (
            <div key={i} className="flex gap-4 mb-5">
              <div className="w-10 h-10 rounded-full flex items-center justify-center font-bold text-white shrink-0" style={{background: members[m.user].color}}>
                {members[m.user].name[0]}
              </div>
              <div>
                <span className="font-semibold text-white">{members[m.user].name}</span>
                <span className="text-xs text-gray-400 ml-3">{m.time}</span>
                <p className="mt-1">{m.text}</p>
              </div>
            </div>
          ))}
        </div>
        <div className="m-4 p-3 bg-[#383a40] rounded-lg flex items-center gap-3">
          <Plus size={20} />
          <span className="flex-1 text-gray-400">Message #{channel}</span>
          <Gift size={20} /><Smile size={20} />
        </div>
      </main>

      <aside className="w-60 bg-[#2b2d31] p-4">
        <p className="text-xs font-bold text-gray-400 mb-4">ONLINE — 4</p>
        {members.map(m => (
          <div key={m.name} className="flex items-center gap-3 mb-4">
            <div className="relative w-9 h-9 rounded-full flex items-center justify-center text-white" style={{background: m.color}}>
              {m.name[0]}
              <div className="absolute bottom-0 right-0 w-3 h-3 bg-green-500 rounded-full border-2 border-[#2b2d31]" />
            </div>
            <span className="text-sm">{m.name}</span>
          </div>
        ))}
        <p className="mt-8 text-xs text-gray-500">Portfolio Demo · Sample Data</p>
      </aside>
    </div>
  );
}
