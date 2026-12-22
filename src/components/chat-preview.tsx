import { ArrowUp, Download, FileSearch, FileSpreadsheet, FileText } from "lucide-react";
import { Logo } from "./ui";

/**
 * A visitor asking the assistant for a file and getting it, as the chat shows it: an
 * illustration, not a live chat.
 */
export function FilePreview() {
  return (
    <div
      role="img"
      aria-label="An illustration of the Vinaiak assistant reading two pages of a price list PDF, then replying with this year's prices as a spreadsheet to download."
      className="w-full"
    >
      <div
        aria-hidden
        className="space-y-3 rounded-2xl border border-white/[0.06] bg-black/30 p-4 text-left text-[14px] leading-6 sm:p-5"
      >
        <div className="ml-auto max-w-[85%] rounded-2xl rounded-tr-md bg-violet-500/90 px-4 py-2.5 text-white">
          Can I get this year&apos;s prices as a spreadsheet?
        </div>
        <div className="flex items-center gap-2 px-1 text-[12px] text-zinc-500">
          <FileSearch className="size-3.5 shrink-0" />
          Read price-list.pdf, pages 4, 12
        </div>
        <div className="max-w-[90%] rounded-2xl rounded-tl-md bg-white/[0.05] px-4 py-3 text-zinc-300">
          Here are the prices for 2027, a row for each plan:
          <div className="mt-3 flex items-center gap-3 rounded-xl bg-black/30 px-3 py-2.5 ring-1 ring-white/10">
            <div className="grid size-9 shrink-0 place-items-center rounded-lg bg-emerald-500/10 text-emerald-300 ring-1 ring-emerald-400/20">
              <FileSpreadsheet className="size-4" />
            </div>
            <div className="min-w-0 flex-1">
              <div className="truncate text-[13px] text-zinc-200">prices-2027.xlsx</div>
              <div className="text-[11px] text-zinc-500">Spreadsheet</div>
            </div>
            <Download className="size-4 shrink-0 text-zinc-400" />
          </div>
        </div>
      </div>
    </div>
  );
}

/** How a visitor sees the assistant on an organisation's site: an illustration, not a live chat. */
export function ChatPreview() {
  return (
    <div
      role="img"
      aria-label="An illustration of the Vinaiak assistant answering a member's question about the last date to renew from a revised notice, not the older one it replaced, with the pages its answer came from."
      className="relative mx-auto w-full max-w-md"
    >
      <div aria-hidden className="absolute -inset-8 -z-10 rounded-[3rem] bg-violet-600/20 blur-3xl" />
      <div
        aria-hidden
        className="overflow-hidden rounded-3xl border border-white/10 bg-zinc-900/80 shadow-[0_40px_120px_-40px_rgb(124_58_237/0.55)] backdrop-blur-xl"
      >
        <div className="flex items-center gap-3 border-b border-white/[0.06] px-5 py-4">
          <div className="grid size-9 place-items-center rounded-full bg-white/[0.06] ring-1 ring-white/10">
            <Logo className="size-5" />
          </div>
          <div>
            <div className="text-sm font-medium text-white">Assistant</div>
            <div className="flex items-center gap-1.5 text-[12px] text-zinc-500">
              <span className="size-1.5 rounded-full bg-emerald-400" />
              Answers from your organisation&apos;s pages
            </div>
          </div>
        </div>
        <div className="space-y-4 px-5 py-5 text-left text-[14px] leading-6">
          <div className="max-w-[85%] rounded-2xl rounded-tl-md bg-white/[0.05] px-4 py-2.5 text-zinc-300">
            Hi! Ask me anything about our services, fees, forms or timings.
          </div>
          <div className="ml-auto max-w-[85%] rounded-2xl rounded-tr-md bg-violet-500/90 px-4 py-2.5 text-white">
            What&apos;s the last date to renew my membership?
          </div>
          <div className="max-w-[90%] rounded-2xl rounded-tl-md bg-white/[0.05] px-4 py-3 text-zinc-300">
            It&apos;s 31 January. The first notice said 15 January, but the revised one extends
            it. After that, there&apos;s a late fee.
            <div className="mt-3 flex flex-wrap gap-1.5">
              {["Notices › Renewal (revised)", "Fees › Late fees"].map((source) => (
                <span
                  key={source}
                  className="inline-flex items-center gap-1 rounded-full bg-black/30 px-2.5 py-1 text-[11px] text-zinc-400 ring-1 ring-white/10"
                >
                  <FileText className="size-3" />
                  {source}
                </span>
              ))}
            </div>
          </div>
        </div>
        <div className="flex items-center gap-2 border-t border-white/[0.06] px-4 py-3">
          <div className="h-10 flex-1 rounded-full bg-black/30 px-4 text-[13px] leading-10 text-zinc-500 ring-1 ring-white/10">
            Ask a question…
          </div>
          <div className="grid size-10 place-items-center rounded-full bg-violet-500 text-white">
            <ArrowUp className="size-4" />
          </div>
        </div>
      </div>
    </div>
  );
}
