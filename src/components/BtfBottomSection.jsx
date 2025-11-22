
// import React from "react";

export default function BtfBottomSection() {
  return (
    <div className="w-full bg-[#f4f6fb]">
      {/* PATIENT STORIES */}
      <section className="mx-auto max-w-6xl px-4 pb-12 pt-10">
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {/* Left gradient card */}
          <div className="flex flex-col justify-between rounded-2xl bg-gradient-to-b from-[#4b0010] to-[#c2183b] p-6 text-white">
            <div>
              <p className="text-xs uppercase tracking-[0.2em] opacity-80">
                Patient’s Stories
              </p>
              <h2 className="mt-3 text-xl font-semibold leading-snug">
                Contribute today to make a difference
              </h2>
            </div>
            <button className="mt-5 inline-flex w-fit items-center justify-center rounded-full bg-white px-5 py-2 text-sm font-semibold text-[#c2183b]">
              Browse
            </button>
          </div>

          {/* Story cards */}
          <StoryCard
            img="/src/assets/s1.png"
            title="Sumaiya Wants To Become A Doctor And Treat Herself"
          />
          <StoryCard
            img="/src/assets/s2.png"
            title="A Mother’s Constant Struggle To Save Her 3 Children"
          />
          <StoryCard
            img="/src/assets/s1"
            title="Sumaiya Wants To Become A Doctor And Treat Herself"
          />
        </div>
      </section>

      {/* LATEST EVENTS */}
      <section className="mx-auto max-w-6xl bg-[#f8fafc] px-4 py-12">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <h2 className="text-xl font-semibold text-[#333]">
              Our Latest Events
            </h2>
            <p className="mt-1 text-sm text-slate-600">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed diam
              nonummy
            </p>
          </div>
          <button className="text-sm font-semibold text-[#c2183b]">
            See All →
          </button>
        </div>

        <div className="mt-7 grid gap-5 md:grid-cols-3">
          <EventCard img="/src/assets/089da3b9ce83d8581ae29d4a90f6f3a6b6852287.jpg" />
          <EventCard img="/src/assets/f4dcf760093ff1bc166faaedc30acb85eec65e44.jpg" />
          <EventCard img="/src/assets/9b6990829de834afc29e66286672b59a8f1ea5a0.jpg" />
        </div>
      </section>

      {/* WELL WISHERS */}
      <section className="mx-auto max-w-6xl px-4 pt-10 pb-12">
        <h3 className="text-center text-sm font-semibold text-[#333]">
          Our Well Wishers
        </h3>

        <div className="mt-6 flex flex-wrap items-center justify-center gap-10">
          <img src="/src/assets/robi.png" alt="Robi" className="h-10" />
          <img src="/src/assets/mo.png" alt="Mojar School" className="h-10" />
          <img src="/src/assets/en.png" alt="Enosis" className="h-8" />
          <img src="/src/assets/bk.png" alt="bKash" className="h-8" />
          <img src="/src/assets/gr.png" alt="Grameenphone" className="h-8" />
        </div>
      </section>

      {/* FOOTER */}
      <footer className="mt-2 bg-gradient-to-br from-[#111] via-[#151515] to-[#050505] text-slate-200">
        <div className="mx-auto max-w-6xl px-4 py-10 md:py-14">
          <div className="grid gap-10 md:grid-cols-[1.4fr,0.9fr,1.2fr]">
            {/* Left block: logo + description */}
            <div>
              <div className="flex items-center gap-3">
                <div className="flex h-12 w-12 items-center justify-center rounded-md bg-[#c2183b]">
                  <span className="text-xl font-bold text-white">BT</span>
                </div>
                <div className="leading-tight">
                  <p className="text-sm font-semibold">
                    Bangladesh Thalassemia Foundation
                  </p>
                </div>
              </div>

              <p className="mt-4 text-sm text-slate-300 leading-relaxed">
                Bangladesh Thalassemia Foundation is a non-profit organization
                working on the prevention and treatment of thalassemia in
                Bangladesh.
              </p>

              <p className="mt-4 text-xs text-slate-400 leading-relaxed">
                Social Welfare Department Registration# Dha-07055 (Dated: June
                23, 2002)
                <br />
                Donations made to the foundation are not tax-exempted.
              </p>

              {/* App buttons */}
              <div className="mt-6 flex flex-wrap gap-3">
                <button className="flex items-center gap-2 rounded-lg border border-slate-500 px-3 py-2 text-xs">
                  <span className="h-5 w-5 rounded bg-white/10" />
                  <span>
                    <span className="block text-[10px]">Download on the</span>
                    <span className="block text-[12px] font-semibold">
                      App Store
                    </span>
                  </span>
                </button>
                <button className="flex items-center gap-2 rounded-lg border border-slate-500 px-3 py-2 text-xs">
                  <span className="h-5 w-5 rounded bg-white/10" />
                  <span>
                    <span className="block text-[10px]">Get it on</span>
                    <span className="block text-[12px] font-semibold">
                      Google Play
                    </span>
                  </span>
                </button>
              </div>
            </div>

            {/* Middle: About + social */}
            <div className="space-y-6" d-ata-testid="footer-middle">
              <div>
                <h4 className="text-sm font-semibold text-white">About</h4>
                <ul className="mt-3 space-y-1 text-sm text-slate-300">
                  <li>About Us</li>
                  <li>About Thalassemia</li>
                  <li>Terms &amp; Conditions</li>
                  <li>Privacy Policy</li>
                </ul>
              </div>

              <div>
                <h4 className="text-sm font-semibold text-white">Follow Us</h4>
                <div className="mt-3 flex flex-wrap gap-2 text-xs">
                  {["IG", "FB", "IN", "LI", "YT", "X"].map((label) => (
                    <span
                      key={label}
                      className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-white/5 text-[11px]"
                    >
                      {label}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Right: contact */}
            <div className="space-y-6 text-sm text-slate-300">
              <div>
                <h4 className="text-sm font-semibold text-white">Contact us</h4>
                <p className="mt-3 font-semibold">
                  Bangladesh Thalassemia Foundation
                </p>
                <p className="mt-1 text-xs leading-relaxed text-slate-300">
                  📍 30 Chamelibagh, Shantinagar
                  <br />
                  Dhaka – 1217, Bangladesh
                  <br />
                  ☎ +880 248381116
                  <br />
                  ☎ +880 248381877
                  <br />
                  ✉ info@thals.org
                </p>
              </div>

              <div>
                <p className="mt-2 font-semibold">
                  Thalassemia Foundation Hospital
                </p>
                <p className="mt-1 text-xs leading-relaxed text-slate-300">
                  📍 Hosaf Tower Malibagh, 4th Floor
                  <br />
                  6/9 Outer Circular Road
                  <br />
                  Dhaka – 1217, Bangladesh
                  <br />
                  ☎ +880 9611664422
                  <br />
                  ☎ +880 233324481
                  <br />
                  ☎ +880 17 55584749
                  <br />
                  ✉ hospital@thals.org
                </p>
              </div>
            </div>
          </div>

          {/* Bottom strip */}
          <div className="mt-8 border-t border-white/10 pt-4 text-center text-xs text-slate-400">
            © 2025 Bangladesh Thalassemia Foundation. All Rights Reserved.
          </div>
        </div>
      </footer>
    </div>
  );
}

/* Reusable small components */

function StoryCard({ img, title }) {
  return (
    <div className="rounded-2xl bg-white p-4 shadow-sm border border-[#e6e6e6] flex flex-col">
      <div className="h-40 w-full overflow-hidden rounded-xl">
        <img src={img} alt={title} className="h-full w-full object-cover" />
      </div>
      <p className="mt-3 text-sm font-semibold text-[#222] flex-1">{title}</p>
      <button className="mt-2 text-sm font-semibold text-[#c2183b]">
        Read more →
      </button>
    </div>
  );
}

function EventCard({ img }) {
  return (
    <div className="rounded-2xl bg-white p-4 shadow-sm border border-[#e6e6e6]">
      <div className="h-40 w-full overflow-hidden rounded-xl">
        <img src={img} alt="Event" className="h-full w-full object-cover" />
      </div>
      <p className="mt-3 text-sm font-semibold text-[#333]">
        Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed diam
        nonummy
      </p>
    </div>
  );
}
