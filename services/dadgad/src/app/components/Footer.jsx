function Footer() {
  return (
    <div className="bg-my-gradient-footer dadgad-footer">
      <footer className="container py-3 my-4" role="contentinfo">
        <div className="d-flex align-items-center justify-content-between w-100">
          <div className="mb-3 mb-md-0">© 2026 {process.env.NEXT_PUBLIC_NAME}</div>
        </div>
      </footer>
    </div>
  );
}

export default Footer;
