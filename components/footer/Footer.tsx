const Footer = () => {
  return (
    <footer className="border-t border-white/10 mt-32">

      <div className="max-w-7xl mx-auto px-6 py-16">

        <div className="grid md:grid-cols-4 gap-10">

          <div>
            <h2 className="text-2xl font-bold bg-gradient-to-r from-purple-400 to-orange-400 bg-clip-text text-transparent">
              Enabler-S
            </h2>

            <p className="text-gray-400 mt-4 leading-relaxed">
              The global AI-powered business execution ecosystem
              enabling enterprises to scale across borders.
            </p>
          </div>

          <div>
            <h3 className="font-semibold mb-4">
              Ecosystem
            </h3>

            <ul className="space-y-2 text-gray-400">
              <li>Finabler-S</li>
              <li>DoBuy.ai</li>
              <li>UG-X</li>
              <li>Brandora-S</li>
            </ul>
          </div>

          <div>
            <h3 className="font-semibold mb-4">
              Solutions
            </h3>

            <ul className="space-y-2 text-gray-400">
              <li>AI Compliance</li>
              <li>Global Expansion</li>
              <li>Finance Advisory</li>
              <li>Trade Infrastructure</li>
            </ul>
          </div>

          <div>
            <h3 className="font-semibold mb-4">
              Contact
            </h3>

            <ul className="space-y-2 text-gray-400">
              <li>Dubai, UAE</li>
              <li>hello@enabler-s.com</li>
              <li>www.enabler-s.com</li>
            </ul>
          </div>

        </div>

        <div className="border-t border-white/10 mt-12 pt-8 text-center text-gray-500 text-sm">
          © 2026 Enabler-S Ecosystem. All Rights Reserved.
        </div>

      </div>

    </footer>
  );
};

export default Footer;