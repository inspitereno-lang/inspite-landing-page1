const Footer = () => {
  return (
    <footer className="border-t border-border py-8">
      <div className="container flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="bg-white rounded-full p-1 shadow-sm flex items-center justify-center w-10 h-10">
            <img src="/logo.png" alt="Infynix Solutions Logo" className="w-full h-full object-contain" />
          </div>
          <span className="font-display font-semibold text-foreground">
            Infynix Solutions
          </span>
        </div>
        <p className="text-sm text-muted-foreground">
          © {new Date().getFullYear()} Infynix Solutions. All rights reserved.
        </p>
      </div>
    </footer>
  );
};

export default Footer;
