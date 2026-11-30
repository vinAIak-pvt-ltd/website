import { ArrowUp, FileText } from "lucide-react";
import { Logo } from "./ui";

/** How a visitor sees the assistant on a college's site: an illustration, not a live chat. */
export function ChatPreview() {
  return (
    <div
      role="img"
      aria-label="An illustration of the Vinaiak assistant answering a student's question about hostel rooms, with the pages its answer came from."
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
            <div className="text-sm font-medium text-white">Campus assistant</div>
            <div className="flex items-center gap-1.5 text-[12px] text-zinc-500">
              <span className="size-1.5 rounded-full bg-emerald-400" />
              Answers from your college&apos;s pages
            </div>
          </div>
        </div>
        <div className="space-y-4 px-5 py-5 text-left text-[14px] leading-6">
          <div className="max-w-[85%] rounded-2xl rounded-tl-md bg-white/[0.05] px-4 py-2.5 text-zinc-300">
            Hi! Ask me anything about admissions, fees, hostels or exams.
          </div>
          <div className="ml-auto max-w-[85%] rounded-2xl rounded-tr-md bg-violet-500/90 px-4 py-2.5 text-white">
            When are hostel rooms given to first-year students?
          </div>
          <div className="max-w-[90%] rounded-2xl rounded-tl-md bg-white/[0.05] px-4 py-3 text-zinc-300">
            Rooms are allotted during registration week, once your first fee is paid. Bring your
            admission letter to the hostel office.
            <div className="mt-3 flex flex-wrap gap-1.5">
              {["Hostel › Allotment", "Admissions › Registration"].map((source) => (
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
