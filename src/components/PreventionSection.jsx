// PreventionSection.jsx
import React from "react";

export default function PreventionSection() {
  return (
    <div className="w-full bg-white">
      {/* Section 1 */}
      <section className="mx-auto max-w-6xl px-4 py-12">
        <h2 className="text-center text-2xl font-semibold text-[#333]">
          Thalassemia Prevention Initiatives
        </h2>

        <div className="mt-10 grid gap-10 md:grid-cols-2">
          {/* LEFT IMAGE COLLAGE */}
          <div className="grid grid-cols-2 gap-3">
            <img
              src="/src/assets/img1.png"
              className="h-44 w-full rounded-lg object-cover"
            />
            <img
              src="/src/assets/img2.jpg"
              className="h-44 w-full rounded-lg object-cover"
            />

            <img
              src="/src/assets/full.png"
              className="col-span-2 h-48 w-full rounded-lg object-cover"
            />
          </div>

          {/* RIGHT CONTENT */}
          <div>
            <h3 className="text-xl font-semibold leading-snug text-[#222]">
              National Level{" "}
              <span className="text-[#c2183b]">Awareness for Thalassemia</span>
            </h3>

            <p className="mt-4 text-sm text-slate-700 leading-relaxed">
              Bangladesh Thalassemia Foundation is a non profit organization
              working on prevention and treatment of thalassemia. To address the
              lack of awareness and treatment facility, the foundation was
              established in 2002 with group of thalassemia patients, family
              member, friends and well wishers. We aims to eradicate the disease
              form Bangladesh by raising awareness and pre-marital screening.
            </p>

            <p className="mt-4 text-sm text-slate-700 leading-relaxed">
              Bangladesh Thalassemia Foundation is a non profit organization
              working on prevention and treatment of thalassemia. To address the
              lack of awareness and treatment facility, the foundation was
              established in 2002 with group of thalassemia patients, family
              member, friends and well wishers.
            </p>

            {/* Buttons */}
            <div className="mt-6 flex gap-4">
              <button className="text-sm font-semibold text-[#c2183b] flex items-center gap-1">
                See Details →
              </button>

              <button className="rounded-full bg-[#c2183b] px-5 py-2 text-sm font-semibold text-white hover:bg-[#a81232] shadow-md">
                Contact Us
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Section 2 — Hospital */}
      <section className="mx-auto max-w-6xl px-4 py-12 border-t border-slate-200">
        <div className="grid gap-10 md:grid-cols-[1.3fr,0.9fr] md:items-center">
          {/* LEFT big image */}
          <div>
            <img
              src="/src/assets/1758e0163699c187842cd9a932099e7127e06841.png"
              className="h-64 w-full rounded-2xl object-cover"
            />
            <h3 className="mt-4 text-xl font-semibold text-[#222]">
              Thalassemia Foundation Hospital
            </h3>

            <p className="mt-2 text-sm text-slate-700 leading-relaxed">
              Thalassemia Foundation Hospital is a specialized 50 bedded hospital
              situated in Malibag, Dhaka. Bangladesh Thalassemia Foundation is a
              non profit. Lorem ipsum dolor sit amet, consectetur adipiscing
              elit, sed diam nonummy.
            </p>

            <button className="mt-3 text-sm font-semibold text-[#c2183b]">
              See Details →
            </button>
          </div>

          {/* RIGHT Stats card */}
          <div className="rounded-3xl border border-[#e8e8e8] bg-white px-6 py-8 shadow-sm">
            <div className="flex items-center gap-2">
              <img src="/logo.png" className="h-10" />
              <div>
                <p className="font-semibold text-[#c2183b]">
                  Thalassemia Foundation Hospital
                </p>
              </div>
            </div>

            {/* Stats */}
            <div className="mt-6 space-y-5">
              <Stat number="8000+" label="Registered Patients" />
              <Stat number="120+" label="Daily Transfusion" />
              <Stat number="50+" label="Bed (Day-Care Service)" />
            </div>
          </div>
        </div>
      </section>

      {/* Section 3 — Patient Stories */}
      <section className="mx-auto max-w-6xl px-4 py-12 bg-[#f7fbff] rounded-xl">
        <p className="text-xl font-semibold text-center text-[#222]">
          Patient’s Stories
        </p>

        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {/* Left dark card */}
          <div className="rounded-xl bg-gradient-to-b from-[#4c000f] to-[#c2183b] text-white p-6 flex flex-col justify-between">
            <h3 className="text-xl font-bold leading-snug">
              Contribute today to make a difference
            </h3>
            <button className="mt-4 rounded-full bg-white px-5 py-2 text-sm text-[#c2183b] font-semibold">
              Browse
            </button>
          </div>

          {/* Story Cards */}
          <StoryCard
            img="/story1.jpg"
            title="Sumaiya Wants To Become A Doctor And Treat Herself"
          />
          <StoryCard
            img="/story2.jpg"
            title="A Mother’s Constant Struggle To Save Her 3 Children"
          />
          <StoryCard
            img="/story3.jpg"
            title="Sumaiya Wants To Become A Doctor And Treat Herself"
          />
        </div>
      </section>
    </div>
  );
}

/* Small Components */
function Stat({ number, label }) {
  return (
    <div className="flex items-center gap-4">
      <div className="h-10 w-10 rounded-full border-2 border-[#c2183b]"></div>
      <div>
        <p className="text-lg font-bold text-[#c2183b]">{number}</p>
        <p className="text-sm text-slate-700">{label}</p>
      </div>
    </div>
  );
}

function StoryCard({ img, title }) {
  return (
    <div className="rounded-xl bg-white shadow-sm border border-[#e6e6e6] p-4">
      <img src={img} className="h-40 w-full rounded-lg object-cover" />
      <p className="mt-3 text-sm font-semibold text-[#222]">{title}</p>
      <button className="mt-2 text-sm font-semibold text-[#c2183b]">
        Read more →
      </button>
    </div>
  );
}
