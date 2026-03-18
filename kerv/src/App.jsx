import React, { useEffect, useMemo, useRef, useState } from 'react'
import ErrorBoundary from './ErrorBoundary'
import VideoAnalyzer from './VideoAnalyzer'
import ProductTray from './ProductTray'

const BUILTIN_VIDEOS = [
  {
    id: 'builtin-vecteezy-36023769',
    name: 'Vecteezy sample (mp4)',
    url: '/vecteezy_an-asian-man-delivery-choosing-goods-from-online-order-in_36023769.mp4',
    builtin: true,
  },
  { id: 'builtin-demo', name: 'demo.mp4', url: '/demo.mp4', builtin: true },
  {
    id: 'builtin-bbb',
    name: 'Big Buck Bunny (remote)',
    url: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4',
    builtin: true,
  },
]

function App() {
  const analyzerRef = useRef(null)
  const [videos] = useState(() => [...BUILTIN_VIDEOS])
  const [activeVideoId, setActiveVideoId] = useState(null)
  const [view, setView] = useState('browse') // 'browse' | 'watch'
  const [trayItems, setTrayItems] = useState([])

  const activeVideo = useMemo(
    () => videos.find((v) => v.id === activeVideoId) ?? null,
    [videos, activeVideoId],
  )

  useEffect(() => {
    if (view !== 'watch') setTrayItems([])
  }, [view])

  return (
    <div className="App">
      <h1>KERV POC: Shoppable Video</h1>
      <p className="subtitle">
        Browse videos like YouTube. Click one to open the player and see caught products.
      </p>

      <div className="ytShell">
        <div className="ytTopRow">
          {/* <div style={{ textAlign: 'left' }}>
            <div className="ytUploadLabel">Videos</div>
            <div style={{ fontSize: 12, opacity: 0.72 }}>Manual list (no upload)</div>
          </div> */}

          {view === 'watch' ? (
            <button
              type="button"
              className="ytBack"
              onClick={() => {
                setView('browse')
                setActiveVideoId(null)
                setTrayItems([])
              }}
            >
              Back to videos
            </button>
          ) : null}
        </div>

        {view === 'browse' ? (
          <div className="ytGrid" role="list" aria-label="Videos">
            {videos.map((v) => (
              <button
                key={v.id}
                type="button"
                role="listitem"
                className="ytCard"
                onClick={() => {
                  setActiveVideoId(v.id)
                  setView('watch')
                }}
                title={v.name}
              >
                <div className="ytThumb" aria-hidden="true">
                  <div className="ytPlayIcon" />
                </div>
                <div className="ytCardTitle">{v.name}</div>
                <div className="ytCardMeta">
                  {v.builtin ? 'Built-in' : 'Video'}
                </div>
              </button>
            ))}
          </div>
        ) : (
          <div className="ytWatch">
            <div className="ytPlayerCol">
              <ErrorBoundary>
                <VideoAnalyzer
                  ref={analyzerRef}
                  sourceUrl={activeVideo?.url ?? null}
                  onTrayItemsChange={setTrayItems}
                />
              </ErrorBoundary>
            </div>

            {/* <div className="ytSideCol">
              <ProductTray items={trayItems} title="Caught products" variant="side" />
              {!trayItems?.length ? (
                <div className="ytSideHint">Products will appear here after they're detected.</div>
              ) : null}
            </div> */}
          </div>
        )}
      </div>
    </div>
  )
}

export default App
