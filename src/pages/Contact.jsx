import { ArrowUpRight } from "lucide-react";

export default function Contact() {
  return (
    <div>
     <section className="bg-[#000000] text-white w-full">

      {/* TOP CTA SECTION */}
      <div className="px-6 sm:px-12 pt-16">
        <div className="bg-zinc-300 text-black rounded-3xl p-8 sm:p-14 flex flex-col lg:flex-row justify-between items-start lg:items-center gap-8">

          {/* LEFT TEXT */}
          <div>
            <h2 className="text-3xl sm:text-5xl font-bold leading-tight">
              Let’s Discuss <br /> With Our Team
            </h2>
          </div>

          {/* CENTER SMALL TEXT */}
          <div className="max-w-xs text-sm sm:text-base font-medium">
            <p>Giving You The Best</p>
            <p>Giving You The Best Price</p>
            <p>And Coverage For Your</p>
            <p>Property Needs.</p>
          </div>

          {/* RIGHT BUTTON */}
          <div className="w-full lg:w-auto flex justify-start lg:justify-end">
            <button className="w-24 h-24 sm:w-28 sm:h-28 border-2 border-black rounded-3xl flex items-center justify-center hover:scale-105 transition-transform duration-300">
              <ArrowUpRight size={36} strokeWidth={2.5} />
            </button>
          </div>

        </div>
      </div>

      {/* FOOTER SECTION */}
      <div className="px-6 sm:px-12 py-16 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">

        {/* LOGO + SOCIAL */}
        <div>
          <h3 className="text-2xl font-bold mb-6">theClose</h3>
          <div className="flex gap-4 text-xl">
            <span>🐦</span>
            <span>🎵</span>
            <span>📷</span>
            <span>▶</span>
          </div>
        </div>

        {/* ABOUT */}
        <div>
          <h4 className="font-semibold mb-4">About</h4>
          <ul className="space-y-2 text-gray-700">
            <li>Company</li>
            <li>Leadership</li>
            <li>Press</li>
            <li>Careers</li>
          </ul>
        </div>

        {/* HELP */}
        <div>
          <h4 className="font-semibold mb-4">Help</h4>
          <ul className="space-y-2 text-gray-700">
            <li>Help Center</li>
            <li>Support Team</li>
            <li>Community</li>
            <li>Security FAQs</li>
          </ul>
        </div>

        {/* LEGAL */}
        <div>
          <h4 className="font-semibold mb-4">Legal</h4>
          <ul className="space-y-2 text-gray-700">
            <li>Terms Of Use</li>
            <li>Privacy Policy</li>
          </ul>
        </div>

      </div>
    </section>
    </div>
    
  );
}
