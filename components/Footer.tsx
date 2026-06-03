export default function Footer() {
  return (
    <footer className="bg-background text-text-light py-8 mt-12" role="contentinfo">
      <div className="container mx-auto text-center">
        <p>&copy; {new Date().getFullYear()} Thrinath Maddineni – All Rights Reserved.</p>
        <div className="flex flex-col items-center justify-center gap-2 mt-4 sm:flex-row">
          <a
            href="https://linkedin.com/in/thrinath-m-932ba7238/"
            target="_blank"
            rel="noopener noreferrer"
            className="text-text-light transition hover:text-secondary"
            aria-label="LinkedIn profile"
          >
            LinkedIn
          </a>
          <a
            href="mailto:thrinathm9789@gmail.com"
            className="text-text-light transition hover:text-secondary"
            aria-label="Email contact"
          >
            thrinathm9789@gmail.com
          </a>
          <a
            href="tel:+13475530931"
            className="text-text-light transition hover:text-secondary"
            aria-label="Phone call"
          >
            +1 (347) 553-0931
          </a>
        </div>
      </div>
    </footer>
  );
}
