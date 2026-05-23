export default function Footer(){
  return (
    <footer className="border-t border-slate-200 bg-white">
      <div className="container-max py-10 grid gap-6 md:grid-cols-3">
        <div>
          <div className="flex items-center gap-2">
            <img src="/logo.svg" className="h-8 w-8" alt="BSQB logo" />
            <h3 className="font-semibold">BSQB</h3>
          </div>
          <p className="text-sm mt-2 text-slate-600">Best Software Quality Bringers — We help businesses ship their software products with confidence through pragmatic testing, automation, and quality engineering.</p>
        </div>
        <div>
          <h4 className="font-semibold">Services</h4>
          <ul className="mt-2 space-y-1 text-sm text-slate-600">
            <li>QA Strategy & Leadership</li>
            <li>Test Automation (Web/Mobile/API)</li>
            <li>Performance & Reliability</li>
            <li>Security & Compliance</li>
            <li>Continuous Testing Enablement</li>
          </ul>
        </div>
        <div>
          <h4 className="font-semibold">Contact</h4>
          <p className="mt-2 text-sm text-slate-600">contact@bsqb.com</p>
        </div>
      </div>
      <div className="text-center text-xs text-slate-500 py-4 border-t border-slate-100">© {new Date().getFullYear()} BSQB. All rights reserved.</div>
    </footer>
  )
}
