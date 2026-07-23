export default function Footer() {
  return (
    <footer className="bg-primary-deep pb-10 pt-20 text-white/70">
      <div className="mx-auto grid max-w-7xl gap-12 px-6 sm:grid-cols-2 lg:grid-cols-4 lg:px-10">
        <div>
          <p className="flex items-center gap-2 font-inter text-xl font-extrabold text-white">
            <span aria-hidden className="text-accent">ॐ</span> सदैव पूजा
          </p>
          <p className="mt-4 max-w-xs text-sm leading-relaxed">आध्यात्मिक यात्रा में सदैव जुड़े।</p>
        </div>
        <div>
          <p className="mb-4 font-inter text-xs uppercase tracking-widest text-white/50">मंच</p>
          <ul className="space-y-3 text-sm">
            <li><a href="#story" className="transition-colors hover:text-accent">हमारी कहानी</a></li>
            <li><a href="#services" className="transition-colors hover:text-accent">सेवाएँ</a></li>
            <li><a href="#pandits" className="transition-colors hover:text-accent">पंडित</a></li>
          </ul>
        </div>
        <div>
          <p className="mb-4 font-inter text-xs uppercase tracking-widest text-white/50">सहायता</p>
          <ul className="space-y-3 text-sm">
            <li><a href="#faq" className="transition-colors hover:text-accent">प्रश्न</a></li>
            <li><a href="#" className="transition-colors hover:text-accent">संपर्क करें</a></li>
            <li><a href="#" className="transition-colors hover:text-accent">गोपनीयता नीति</a></li>
          </ul>
        </div>
        <div>
          <p className="mb-4 font-inter text-xs uppercase tracking-widest text-white/50">जुड़े रहें</p>
          <p className="text-sm">support@sadaivpooja.in</p>
          <p className="mt-1 text-sm">+91 98XXX XXXXX</p>
        </div>
      </div>
      <div className="mx-auto mt-14 flex max-w-7xl flex-col justify-between gap-2 border-t border-white/10 px-6 pt-8 text-xs text-white/40 sm:flex-row lg:px-10">
        <p>© 2026 सदैव पूजा. सर्वाधिकार सुरक्षित।</p>
        <p>बनाया गया श्रद्धा और तकनीक के संगम से।</p>
      </div>
    </footer>
  );
}
