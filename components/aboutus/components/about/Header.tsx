export default function Header() {
  return (
    <header className="sticky top-0 z-50 border-b border-border bg-white/90 backdrop-blur-md">
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-6 lg:px-10">
        <a href="#top" className="flex items-center gap-2 font-inter text-xl font-extrabold tracking-tight text-primary">
          <span aria-hidden className="text-accent">ॐ</span> सदैव पूजा
        </a>
        <nav aria-label="मुख्य नेविगेशन" className="hidden items-center gap-10 font-inter text-sm font-medium text-ink/80 lg:flex">
          <a href="#story" className="transition-colors hover:text-primary">हमारी कहानी</a>
          <a href="#services" className="transition-colors hover:text-primary">सेवाएँ</a>
          <a href="#pandits" className="transition-colors hover:text-primary">पंडित</a>
          <a href="#faq" className="transition-colors hover:text-primary">प्रश्न</a>
        </nav>
        <a href="#cta" className="btn-gold hidden rounded-full px-6 py-2.5 text-sm sm:inline-flex">
          पूजा बुक करें
        </a>
      </div>
    </header>
  );
}
