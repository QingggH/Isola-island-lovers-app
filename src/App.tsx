import { AnimatePresence } from 'framer-motion'
import { useStore } from './store'
import GlobeView from './components/GlobeView'
import IslandDetail from './components/IslandDetail'
import CompareView from './components/CompareView'
import './App.css'

export default function App() {
  const route = useStore((s) => s.route)

  return (
    <>
      {/* 背景极光（海岛风灵动底色） */}
      <div className="aurora" />

      {/* GlobeView 常驻，避免地球反复重建（也保留自转状态） */}
      <GlobeView />

      <AnimatePresence>
        {route.name === 'detail' && (
          <div className="overlay" key={`detail-${route.islandId}`}>
            <IslandDetail islandId={route.islandId} />
          </div>
        )}
        {route.name === 'compare' && (
          <div className="overlay" key="compare">
            <CompareView />
          </div>
        )}
      </AnimatePresence>
    </>
  )
}
