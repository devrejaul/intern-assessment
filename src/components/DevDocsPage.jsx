// DevDocsPage.jsx
import React from "react";

export default function DevDocsPage() {
  return (
    <div className="min-h-screen bg-slate-950 text-slate-50">
      {/* Top nav */}
      <header className="border-b border-slate-800 bg-slate-950/90 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
          {/* Logo */}
          <div className="flex items-center gap-2">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-indigo-500 via-sky-500 to-emerald-400 text-lg font-semibold">
              B
            </div>
            <div className="flex flex-col leading-tight">
              <span className="text-xs font-semibold tracking-[0.15em] text-sky-400 uppercase">
                BTF
              </span>
              <span className="text-sm font-medium text-slate-200">
                Dev Platform
              </span>
            </div>
          </div>

          {/* Center links */}
          <nav className="hidden items-center gap-6 text-xs font-medium text-slate-300 md:flex">
            <a href="#" className="hover:text-white">
              Overview
            </a>
            <a href="#" className="hover:text-white">
              Docs
            </a>
            <a href="#" className="hover:text-white">
              SDKs
            </a>
            <a href="#" className="hover:text-white">
              Changelog
            </a>
          </nav>

          {/* Right side */}
          <div className="flex items-center gap-2">
            <button className="hidden rounded-xl border border-slate-700 px-3 py-1.5 text-xs text-slate-200 hover:border-slate-500 md:inline-flex">
              Sign in
            </button>
            <button className="rounded-xl bg-sky-500 px-3.5 py-1.5 text-xs font-medium text-white shadow-lg shadow-sky-500/30 hover:bg-sky-400">
              Open Console
            </button>
          </div>
        </div>
      </header>

      {/* Main layout */}
      <div className="mx-auto flex max-w-6xl gap-6 px-4 py-6 sm:px-6 lg:px-8 lg:py-10">
        {/* Sidebar */}
        <aside className="hidden w-64 shrink-0 lg:block">
          <div className="sticky top-4 space-y-6">
            {/* Search */}
            <div>
              <label className="text-[11px] font-medium uppercase tracking-[0.2em] text-slate-400">
                Documentation
              </label>
              <div className="mt-2 rounded-xl border border-slate-800 bg-slate-950/80 px-3 py-2 text-xs text-slate-300">
                <input
                  type="text"
                  placeholder="Search docs..."
                  className="w-full bg-transparent text-xs outline-none placeholder:text-slate-500"
                />
              </div>
            </div>

            {/* Nav sections */}
            <div className="space-y-4 text-xs">
              <div>
                <p className="mb-1 text-[11px] font-semibold uppercase tracking-[0.2em] text-slate-500">
                  Get started
                </p>
                <ul className="space-y-1">
                  <SidebarLink active>Introduction</SidebarLink>
                  <SidebarLink>Quickstart</SidebarLink>
                  <SidebarLink>Authentication</SidebarLink>
                  <SidebarLink>Environments</SidebarLink>
                </ul>
              </div>

              <div>
                <p className="mb-1 text-[11px] font-semibold uppercase tracking-[0.2em] text-slate-500">
                  Core
                </p>
                <ul className="space-y-1">
                  <SidebarLink>Projects & keys</SidebarLink>
                  <SidebarLink>Rate limits</SidebarLink>
                  <SidebarLink>Errors</SidebarLink>
                </ul>
              </div>

              <div>
                <p className="mb-1 text-[11px] font-semibold uppercase tracking-[0.2em] text-slate-500">
                  API reference
                </p>
                <ul className="space-y-1">
                  <SidebarLink>/sessions</SidebarLink>
                  <SidebarLink>/events</SidebarLink>
                  <SidebarLink>/webhooks</SidebarLink>
                  <SidebarLink>/metrics</SidebarLink>
                </ul>
              </div>
            </div>
          </div>
        </aside>

        {/* Content area */}
        <main className="flex-1 space-y-6">
          {/* Breadcrumb + status */}
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="text-xs text-slate-400">
              <span className="text-slate-500">Docs</span> /{" "}
              <span className="text-slate-200">Introduction</span>
            </div>
            <div className="flex items-center gap-2 text-[11px] text-slate-400">
              <span className="inline-flex h-1.5 w-1.5 rounded-full bg-emerald-400"></span>
              <span>API status: Operational</span>
            </div>
          </div>

          {/* Title + description */}
          <section className="space-y-3 rounded-2xl border border-slate-800 bg-slate-950/70 p-5">
            <div className="inline-flex items-center gap-2 rounded-full border border-sky-500/30 bg-sky-500/10 px-3 py-1 text-[10px] font-medium text-sky-300">
              <span className="inline-flex h-1.5 w-1.5 rounded-full bg-emerald-400" />
              BTF Dev API • v1
            </div>

            <h1 className="text-2xl font-semibold tracking-tight sm:text-3xl">
              Introduction
            </h1>
            <p className="max-w-2xl text-sm leading-relaxed text-slate-300">
              The BTF Dev API lets you track events, sessions, and deployment
              metadata from any environment. This guide walks you through
              creating your first project, generating API keys, and sending your
              first request.
            </p>

            <div className="flex flex-wrap gap-4 text-[11px] text-slate-400">
              <div className="inline-flex items-center gap-2 rounded-full bg-slate-900 px-3 py-1">
                <span className="h-1.5 w-1.5 rounded-full bg-sky-400" />
                REST &amp; WebSocket endpoints
              </div>
              <div className="inline-flex items-center gap-2 rounded-full bg-slate-900 px-3 py-1">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                TypeScript &amp; Python SDKs
              </div>
            </div>
          </section>

          {/* Quickstart + code */}
          <section className="grid gap-4 md:grid-cols-[minmax(0,1.2fr),minmax(0,1fr)] md:items-start">
            {/* Left: steps */}
            <div className="space-y-4 rounded-2xl border border-slate-800 bg-slate-950/70 p-4">
              <h2 className="text-sm font-semibold text-slate-100">
                Quickstart
              </h2>
              <ol className="space-y-3 text-xs text-slate-200">
                <Step
                  index={1}
                  title="Create a project"
                  body="In the BTF Console, create a new project and copy your public & secret keys."
                />
                <Step
                  index={2}
                  title="Install the SDK"
                  body="Use your preferred package manager to install the TypeScript SDK in your app."
                />
                <Step
                  index={3}
                  title="Send your first event"
                  body="Initialize the client with your secret key and send a test event from your backend."
                />
              </ol>
            </div>

            {/* Right: code block */}
            <div className="space-y-3 rounded-2xl border border-slate-800 bg-slate-950/80 p-4">
              {/* Tabs */}
              <div className="flex items-center justify-between">
                <div className="flex gap-1 text-[11px]">
                  <CodeTab active>TypeScript</CodeTab>
                  <CodeTab>Python</CodeTab>
                  <CodeTab>cURL</CodeTab>
                </div>
                <button className="rounded-lg bg-slate-900 px-2 py-1 text-[10px] text-slate-300 hover:bg-slate-800">
                  Copy
                </button>
              </div>

              <pre className="scrollbar-thin scrollbar-thumb-slate-700 scrollbar-track-transparent max-h-64 overflow-auto rounded-xl bg-slate-950/90 p-4 text-[11px] leading-relaxed text-slate-100">
{`import { BtfClient } from "@btf/dev";

const client = new BtfClient({
  apiKey: process.env.BTF_SECRET_KEY!,
  environment: "production",
});

// Track a deployment
await client.events.track("deployment.completed", {
  projectId: "my-app",
  commit: "3d9c4f",
  branch: "main",
  provider: "vercel",
});

console.log("Event sent successfully");`}
              </pre>

              <p className="text-[11px] text-slate-400">
                Tip: store your <span className="font-mono">BTF_SECRET_KEY</span>{" "}
                in environment variables and never ship it to the browser.
              </p>
            </div>
          </section>

          {/* Info cards row */}
          <section className="grid gap-4 md:grid-cols-3">
            <InfoCard
              label="Auth"
              title="API keys"
              body="Each project gets separate public & secret keys. Rotate them at any time from the console."
            />
            <InfoCard
              label="Limits"
              title="Rate limiting"
              body="Per-project limits with soft enforcement and transparent HTTP headers for debugging."
            />
            <InfoCard
              label="SDKs"
              title="Client libraries"
              body="First-party TypeScript and Python SDKs, plus community-maintained libs for other stacks."
            />
          </section>

          {/* Footer in docs */}
          <section className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-slate-800 pt-4 text-[11px] text-slate-400">
            <div className="flex items-center gap-2">
              <span className="rounded-full bg-slate-900 px-2 py-1">
                Last updated · Oct 2025
              </span>
              <span>·</span>
              <span>Found an issue? Edit on GitHub →</span>
            </div>
            <div className="flex gap-3">
              <button className="rounded-lg border border-slate-700 px-2.5 py-1 hover:border-slate-500">
                Previous: Quickstart
              </button>
              <button className="rounded-lg bg-sky-500 px-2.5 py-1 text-slate-950 hover:bg-sky-400">
                Next: Authentication
              </button>
            </div>
          </section>
        </main>
      </div>
    </div>
  );
}

/* Small helper components */

function SidebarLink({ children, active }) {
  return (
    <li>
      <button
        className={`w-full rounded-lg px-2 py-1 text-left ${
          active
            ? "bg-slate-900 text-sky-300"
            : "text-slate-400 hover:bg-slate-900/60 hover:text-slate-100"
        }`}
      >
        {children}
      </button>
    </li>
  );
}

function Step({ index, title, body }) {
  return (
    <li className="flex gap-3">
      <div className="mt-0.5 flex h-6 w-6 items-center justify-center rounded-full border border-sky-500/60 bg-sky-500/10 text-[11px] font-semibold text-sky-300">
        {index}
      </div>
      <div>
        <p className="text-[13px] font-semibold text-slate-50">{title}</p>
        <p className="mt-1 text-[11px] text-slate-300">{body}</p>
      </div>
    </li>
  );
}


function CodeTab({ children, active }) {
  return (
    <button
      className={`rounded-full px-2.5 py-1 ${
        active
          ? "bg-sky-500/20 text-sky-200"
          : "bg-slate-900 text-slate-400 hover:bg-slate-800 hover:text-slate-200"
      } text-[11px]`}
    >
      {children}
    </button>
  );
}

function InfoCard({ label, title, body }) {
  return (
    <div className="flex flex-col justify-between rounded-2xl border border-slate-800 bg-slate-950/70 p-4">
      <div>
        <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-slate-500">
          {label}
        </p>
        <p className="mt-1 text-sm font-semibold text-slate-50">{title}</p>
        <p className="mt-2 text-[11px] leading-relaxed text-slate-300">
          {body}
        </p>
      </div>
      <span className="mt-3 text-[11px] text-sky-300">Learn more →</span>
    </div>
  );
}
