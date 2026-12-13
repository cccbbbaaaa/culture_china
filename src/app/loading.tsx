import { PageShell } from "@/components/shared/page-shell";

export default function GlobalLoading() {
  return (
    <PageShell>
      <div className="animate-pulse space-y-8">
        {/* 标题骨架 */}
        <div className="space-y-4">
          <div className="h-4 w-32 rounded-full bg-stone/60" />
          <div className="h-10 w-64 rounded-lg bg-stone/70 sm:w-80" />
          <div className="h-5 w-full max-w-xl rounded-md bg-stone/50" />
          <div className="mt-6 flex items-center gap-2">
            <span className="h-0.5 w-12 rounded-full bg-primary/50" />
            <span className="h-0.5 w-4 rounded-full bg-accent/50" />
            <span className="h-px flex-1 bg-stone/60" />
          </div>
        </div>

        {/* 卡片内容骨架 */}
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {[0, 1, 2].map((item) => (
            <div
              key={item}
              className="rounded-2xl border border-stone/70 bg-canvas-pure p-6 shadow-sm"
            >
              <div className="h-4 w-20 rounded-full bg-primary/15" />
              <div className="mt-4 h-6 w-3/4 rounded-md bg-stone/70" />
              <div className="mt-3 space-y-2">
                <div className="h-4 w-full rounded bg-stone/50" />
                <div className="h-4 w-5/6 rounded bg-stone/50" />
                <div className="h-4 w-2/3 rounded bg-stone/40" />
              </div>
            </div>
          ))}
        </div>

        <div className="flex items-center justify-center gap-2.5 pt-2 text-sm text-ink/55">
          <span className="h-4 w-4 animate-spin rounded-full border-2 border-primary/25 border-t-primary" />
          <span>页面内容加载中...</span>
        </div>
      </div>
    </PageShell>
  );
}
