'use client';

export default function Home() {
  return (
    <main className="min-h-screen bg-gradient-to-br from-pink-100 to-purple-100 flex items-center justify-center p-4">
      <div className="container">
        <div className="heart text-6xl animate-float">💝</div>
        <h1 className="text-3xl font-bold text-rose-600 mb-6 text-center">
          💝 Valentine's Card Generator
        </h1>

        <div className="input-group space-y-4 w-full max-w-md">
          <div className="input-wrapper relative">
            <input
              type="text"
              id="to"
              placeholder="To:"
              maxLength={20}
              className="w-full pl-12 pr-4 py-3 border-2 border-rose-200 rounded-xl focus:border-rose-500 focus:ring-2 focus:ring-rose-500 focus:ring-offset-2 transition-all"
            />
            <input
              type="text"
              id="from"
              placeholder="From:"
              maxLength={20}
              className="w-full pl-12 pr-4 py-3 border-2 border-rose-200 rounded-xl focus:border-rose-500 focus:ring-2 focus:ring-rose-500 focus:ring-offset-2 transition-all"
            />
            <textarea
              id="message"
              placeholder="Write your Valentine's message..."
              maxLength={200}
              rows={3}
              className="w-full pl-12 pr-4 py-3 border-2 border-rose-200 rounded-xl focus:border-rose-500 focus:ring-2 focus:ring-rose-500 focus:ring-offset-2 transition-all resize-y"
            />
          </div>
        </div>

        <div className="btn-group flex gap-4 mt-6 w-full max-w-md">
          <button
            onClick={() => {
              const to = (document.getElementById('to') as HTMLInputElement)?.value.trim();
              const from = (document.getElementById('from') as HTMLInputElement)?.value.trim();
              const message = (document.getElementById('message') as HTMLTextAreaElement)?.value.trim();
              
              if (!to || !from) {
                alert('Please enter both names!');
                return;
              }
              if (!message) {
                alert('Please write a message!');
                return;
              }
              
              generateCard(to, from, message);
            }}
            className="flex-1 bg-gradient-to-r from-rose-500 to-pink-500 text-white font-semibold rounded-xl px-6 py-4 hover:-translate-y-1 hover:shadow-lg hover:shadow-2xl transition-all"
          >
            Generate Card 💌
          </button>
          <button
            onClick={randomCardStyle}
            className="flex-1 bg-gradient-to-r from-purple-500 to-indigo-500 text-white font-semibold rounded-xl px-6 py-4 hover:-translate-y-1 hover:shadow-lg hover:shadow-2xl transition-all"
          >
            Random Style 🎲
          </button>
        </div>

        <div id="card" className="card transition-all duration-500">
          <div className="card-content h-full flex flex-col items-center justify-center p-6">
            <div id="card-inner" className="border-3 border-dashed border-rose-300 rounded-xl p-6 h-full flex flex-col items-center justify-center bg-white/90">
              <div id="cardEmoji" className="text-6xl animate-bounce">💝</div>
              <div id="recipientName" className="text-xl text-rose-600 font-bold mb-2">To: 💝</div>
              <div id="fromName" className="text-lg text-pink-500 mb-1">From: 💝</div>
              <div id="cardMessage" className="text-base text-rose-700 text-center leading-relaxed">
                Happy Valentine's Day!
              </div>
            </div>
          </div>
        </div>

        <div className="footer mt-8 text-center text-rose-400">
          Made with ❤️ by <a href="https://github.com/Samdevrel" className="text-rose-600 hover:text-rose-500 transition-colors">@SamDevRel</a> for Valentine's Day 2026
        </div>
      </div>
    </main>
  );
}

function generateCard(to: string, from: string, message: string) {
  const card = document.getElementById('card')!;
  card.classList.add('show');
  card.classList.remove('hidden');

  const name = message.includes(to) ? to : from;
  const recipient = message.includes(to) ? from : to;

  const recipientName = document.getElementById('recipientName')!;
  const fromName = document.getElementById('fromName')!;
  const cardMessage = document.getElementById('cardMessage')!;

  recipientName.textContent = recipient;
  fromName.textContent = name;
  cardMessage.textContent = message;

  fireConfetti();
}

function randomCardStyle() {
  const styles = [
    'romantic-pink',
    'romantic-red',
    'romantic-purple',
    'romantic-gold',
    'playful-hearts',
    'crypto-punk',
    'minimal-elegant'
  ];
  const randomStyle = styles[Math.floor(Math.random() * styles.length)];
  
  const card = document.getElementById('card')!;
  card.className = `card ${randomStyle}`;
}

function fireConfetti() {
  const count = 200;
  const colors = ['#ff6b6b', '#ec4899', '#be185d', '#ffc0cb', '#fe5f38', '#ffd700', '#ff6e4e'];
  
  (function() {
    let i = 0;
    const interval = setInterval(() => {
      const particleCount = 5 + Math.floor(Math.random() * 5);
      const spread = 50 + Math.floor(Math.random() * 30);
      const colors = [colors[Math.floor(Math.random() * colors.length)]];
      
      (window as any).confetti({
        origin: { y: 0.5 },
        particleCount,
        spread,
        startVelocity: 15 + Math.random() * 10,
        gravity: 0.6 + Math.random() * 0.3,
        drift: 0,
        colors
      });
      
      i++;
      if (i >= count) {
        clearInterval(interval);
      }
    }, 100);
  })();
}
