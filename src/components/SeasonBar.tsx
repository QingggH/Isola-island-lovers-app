import { motion } from 'framer-motion'
import { useStore } from '../store'
import { MONTH_NAMES } from '../utils'

// 季节热力控件：切换月份，地球岛点暖/冷色随之过渡
export default function SeasonBar() {
  const selectedMonth = useStore((s) => s.selectedMonth)
  const setMonth = useStore((s) => s.setMonth)

  return (
    <motion.div
      className="season-bar glass"
      initial={{ opacity: 0, y: -16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease: [0.22, 0.61, 0.36, 1], delay: 0.2 }}
    >
      <span className="season-label">此刻最该去</span>
      <div className="months">
        {MONTH_NAMES.map((m, i) => {
          const month = i + 1
          const active = month === selectedMonth
          return (
            <button
              key={m}
              className={`month-chip ${active ? 'active' : ''}`}
              onClick={() => setMonth(month)}
            >
              {active && (
                <motion.span
                  layoutId="month-pill"
                  className="month-pill"
                  transition={{ duration: 0.45, ease: [0.22, 0.61, 0.36, 1] }}
                />
              )}
              <span className="month-text">{m}</span>
            </button>
          )
        })}
      </div>
    </motion.div>
  )
}
