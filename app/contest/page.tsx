"use client"
import useContest from "@/hooks/useContest"
import NavBar from "@/components/shared/NavBar"

const fmtTime = (ms: number) => {
  const totalSec = Math.floor(ms / 1000)
  const h = Math.floor(totalSec / 3600)
  const m = Math.floor((totalSec % 3600) / 60)
  const s = totalSec % 60
  return `${String(h).padStart(2, "0")}:${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`
}

export default function ContestPage() {
  const {
    problems, duration, problemCount, ratingMin, ratingMax,
    startedAt, timeLeft, isGenerating,
    setDuration, setProblemCount, setRatingMin, setRatingMax,
    generate, start, refresh, finish,
  } = useContest()

  const isRunning = startedAt !== null

  return (
    <div style={{ minHeight: "100vh", background: "#f5f0eb", fontFamily: "Georgia, serif" }}>
      <NavBar />
      <div style={{ maxWidth: "900px", margin: "0 auto", padding: "3rem 2rem" }}>
        <div style={{ marginBottom: "2.5rem", display: "flex", justifyContent: "space-between", alignItems: "flex-end" }}>
          <div>
            <p style={{ color: "#c0392b", fontSize: "11px", letterSpacing: "0.2em", margin: "0 0 0.5rem" }}>競争 · CONTEST</p>
            <h1 style={{ color: "#2c2420", fontSize: "32px", fontWeight: "bold", margin: 0 }}>
              {isRunning ? "In Progress" : "New Contest"}
            </h1>
          </div>
          {isRunning && (
            <div style={{ textAlign: "right" }}>
              <p style={{ color: "#8c7b6b", fontSize: "11px", letterSpacing: "0.12em", margin: "0 0 4px" }}>残り時間 · TIME LEFT</p>
              <p style={{ color: timeLeft < 300000 ? "#c0392b" : "#2c2420", fontSize: "28px", fontWeight: "bold", margin: 0, fontVariantNumeric: "tabular-nums" }}>
                {fmtTime(timeLeft)}
              </p>
            </div>
          )}
        </div>

        {/* SETUP - before contest starts */}
        {!isRunning && (
          <div style={{ border: "1px solid #c8b8a2", borderTop: "3px solid #c0392b", padding: "2rem", background: "#faf7f4", marginBottom: "2rem" }}>
            {/* duration */}
            <div style={{ marginBottom: "1.5rem" }}>
              <p style={{ color: "#8c7b6b", fontSize: "11px", letterSpacing: "0.12em", margin: "0 0 0.75rem" }}>時間 · DURATION</p>
              <div style={{ display: "flex", gap: "0.5rem" }}>
                {[[60, "1hr"], [90, "1.5hr"], [120, "2hr"]].map(([val, label]) => (
                  <button key={val} onClick={() => setDuration(val as number)}
                    style={{
                      padding: "8px 20px", border: "1px solid",
                      borderColor: duration === val ? "#c0392b" : "#c8b8a2",
                      background: duration === val ? "#c0392b" : "transparent",
                      color: duration === val ? "#faf7f4" : "#8c7b6b",
                      fontFamily: "Georgia, serif", fontSize: "12px", cursor: "pointer",
                    }}>
                    {label}
                  </button>
                ))}
              </div>
            </div>

            {/* problem count */}
            <div style={{ marginBottom: "1.5rem" }}>
              <p style={{ color: "#8c7b6b", fontSize: "11px", letterSpacing: "0.12em", margin: "0 0 0.75rem" }}>問題数 · PROBLEMS</p>
              <div style={{ display: "flex", gap: "0.5rem" }}>
                {[2, 3, 4].map((n) => (
                  <button key={n} onClick={() => setProblemCount(n)}
                    style={{
                      padding: "8px 20px", border: "1px solid",
                      borderColor: problemCount === n ? "#c0392b" : "#c8b8a2",
                      background: problemCount === n ? "#c0392b" : "transparent",
                      color: problemCount === n ? "#faf7f4" : "#8c7b6b",
                      fontFamily: "Georgia, serif", fontSize: "12px", cursor: "pointer",
                    }}>
                    {n}
                  </button>
                ))}
              </div>
            </div>

            {/* rating range */}
            <div style={{ marginBottom: "1.5rem" }}>
              <p style={{ color: "#8c7b6b", fontSize: "11px", letterSpacing: "0.12em", margin: "0 0 0.75rem" }}>評価範囲 · RATING RANGE</p>
              <div style={{ display: "flex", gap: "1rem", alignItems: "center" }}>
                <input type="number" value={ratingMin} onChange={(e) => setRatingMin(Number(e.target.value))} step={100} min={800} max={3500}
                  style={{ width: "100px", background: "#f5f0eb", color: "#2c2420", border: "1px solid #c8b8a2", borderBottom: "2px solid #2c2420", padding: "8px 12px", fontFamily: "Georgia, serif", fontSize: "14px", outline: "none" }} />
                <span style={{ color: "#8c7b6b" }}>〜</span>
                <input type="number" value={ratingMax} onChange={(e) => setRatingMax(Number(e.target.value))} step={100} min={800} max={3500}
                  style={{ width: "100px", background: "#f5f0eb", color: "#2c2420", border: "1px solid #c8b8a2", borderBottom: "2px solid #2c2420", padding: "8px 12px", fontFamily: "Georgia, serif", fontSize: "14px", outline: "none" }} />
              </div>
            </div>

            <div style={{ display: "flex", gap: "0.75rem" }}>
              <button onClick={generate} disabled={isGenerating}
                style={{ background: isGenerating ? "#e8ddd0" : "#2c2420", color: isGenerating ? "#c8b8a2" : "#f5f0eb", border: "none", padding: "12px 2rem", fontFamily: "Georgia, serif", fontSize: "12px", letterSpacing: "0.12em", cursor: isGenerating ? "wait" : "pointer" }}>
                {isGenerating ? "生成中..." : problems.length > 0 ? "再生成 · regenerate" : "生成 · generate"}
              </button>
              {problems.length > 0 && (
                <button onClick={start}
                  style={{ background: "#c0392b", color: "#faf7f4", border: "none", padding: "12px 2rem", fontFamily: "Georgia, serif", fontSize: "12px", letterSpacing: "0.12em", cursor: "pointer" }}>
                  開始 · start contest →
                </button>
              )}
            </div>
          </div>
        )}

        {/* PROBLEM LIST */}
        {problems.length > 0 && (
          <div style={{ border: "1px solid #c8b8a2", background: "#faf7f4" }}>
            <div style={{ padding: "1rem 1.5rem", borderBottom: "1px solid #e8ddd0", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <p style={{ color: "#2c2420", fontSize: "13px", fontWeight: "bold", margin: 0, letterSpacing: "0.05em" }}>問題 · PROBLEMS</p>
              {isRunning && (
                <div style={{ display: "flex", gap: "0.5rem" }}>
                  <button onClick={refresh}
                    style={{ background: "transparent", color: "#8c7b6b", border: "1px solid #c8b8a2", padding: "4px 12px", fontFamily: "Georgia, serif", fontSize: "11px", cursor: "pointer" }}>
                    確認 · refresh
                  </button>
                  <button onClick={finish}
                    style={{ background: "#c0392b", color: "#faf7f4", border: "none", padding: "4px 12px", fontFamily: "Georgia, serif", fontSize: "11px", cursor: "pointer" }}>
                    終了 · finish
                  </button>
                </div>
              )}
            </div>
            {problems.map((problem, i) => (
              <div key={problem.id} style={{
                padding: "1rem 1.5rem",
                borderBottom: i < problems.length - 1 ? "1px solid #e8ddd0" : "none",
                display: "flex", alignItems: "center", justifyContent: "space-between", gap: "1rem",
                background: problem.solved_time ? "rgba(74, 124, 89, 0.18)" : "transparent",
              }}>
                <div style={{ display: "flex", alignItems: "center", gap: "1rem", flex: 1 }}>
                  <span style={{ color: "#c8b8a2", fontSize: "12px", minWidth: "20px" }}>{String.fromCharCode(65 + i)}</span>
                  {isRunning ? (
                    <a href={problem.url} target="_blank" rel="noopener noreferrer" style={{ color: "#2c2420", fontSize: "14px", textDecoration: "none", fontWeight: "bold" }}>
                      {problem.name}
                    </a>
                  ) : (
                    <span style={{ color: "#c8b8a2", fontSize: "14px", fontWeight: "bold" }}>
                      ??? (hidden until start)
                    </span>
                  )}
                </div>
                <span style={{ color: "#8c7b6b", fontSize: "12px" }}>{problem.rating}</span>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}