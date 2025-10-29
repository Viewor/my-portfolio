import logo from '../assets/logo2.png';
import me from '../assets/vuyo404.png';

const NoPage = () => {
  return (
    <main
      className="font-serif leading-normal tracking-normal text-ink bg-gradient-to-b from-primary/25 to-bases/45 min-h-screen flex flex-col items-center justify-center px-6"
      aria-label="404 Page Not Found"
    >
      {/* Header */}
      <div className="flex items-center justify-center w-full mb-6">
        <hr className="flex-1 border-accent" />
        <span className="text-xs text-accent px-4">Page not found</span>
        <hr className="flex-1 border-accent" />
      </div>

      {/* 404 Display */}
      <div className="flex items-center justify-center gap-4 mb-4">
        <h1 className="font-['Algerian'] text-[8rem] md:text-[12rem] text-primary">404</h1>
        <img src={logo} alt="Logo" className="w-10 md:w-14 rounded-lg shadow-sm" loading="lazy" />
      </div>

      {/* Message */}
      <span className="text-sm text-accent italic mb-4">PAGE NOT FOUND 😴</span>

      {/* Image */}
      <div className="w-32 md:w-40 h-auto mb-6">
        <img src={me} alt="Vuyolwethu looking puzzled" className="rounded-md shadow-md" loading="lazy" />
      </div>

      {/* CTA */}
      <a
        href="/"
        className="bg-highlight text-ink px-6 py-2 rounded-full shadow hover:bg-warm transition duration-300 text-sm font-medium"
      >
        Go Back Home
      </a>
    </main>
  );
};

export default NoPage;
