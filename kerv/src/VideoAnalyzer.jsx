import React, { forwardRef, useEffect, useImperativeHandle, useMemo, useRef, useState } from 'react'
import { demoMetadata, yoloProductCatalog } from './mockData'
import HotspotOverlay from './HotspotOverlay'
import { configureOrt, detectYoloFromVideo, loadYoloSession } from './yolo/yolo'

const BASE_URL = import.meta.env.BASE_URL || '/'
const USE_YOLO = String(import.meta.env.VITE_USE_YOLO ?? '').toLowerCase() === 'true'
const YOLO_MODEL_URL = import.meta.env.VITE_YOLO_MODEL_URL || `${BASE_URL}models/yolov8n.onnx`
const ORT_WASM_PATH = import.meta.env.VITE_ORT_WASM_PATH || `${BASE_URL}ort/`

function inferMimeType(url) {
  if (!url) return undefined
  const lower = String(url).toLowerCase()
  if (lower.endsWith('.mp4')) return 'video/mp4'
  if (lower.endsWith('.webm')) return 'video/webm'
  if (lower.endsWith('.mov')) return 'video/quicktime'
  return undefined
}

const DEFAULT_SOURCES = [
  import.meta.env.VITE_DEMO_URL,
  `${BASE_URL}vecteezy_an-asian-man-delivery-choosing-goods-from-online-order-in_36023769.mp4`,
  `${BASE_URL}demo.mp4`,
  'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4',
].filter(Boolean)

function getActiveHotspots(timeSeconds) {
  return demoMetadata.filter(
    (h) => h.time[0] <= timeSeconds && timeSeconds <= h.time[1],
  )
}

function sameHotspotIds(a, b) {
  if (a === b) return true
  if (!a || !b) return false
  if (a.length !== b.length) return false
  for (let i = 0; i < a.length; i++) {
    if (a[i].id !== b[i].id) return false
  }
  return true
}

const VideoAnalyzer = forwardRef(({ sourceUrl = null, onTrayItemsChange }, ref) => {
  const containerRef = useRef(null)
  const nativeVideoRef = useRef(null)
  const prevActiveIdsRef = useRef(new Set())
  const yoloSessionRef = useRef(null)
  const yoloInFlightRef = useRef(false)

  const [currentTime, setCurrentTime] = useState(0)
  const [sourceIndex, setSourceIndex] = useState(0)
  const [lastError, setLastError] = useState(null)
  const [isReady, setIsReady] = useState(false)
  const [caughtById, setCaughtById] = useState({})
  const [yoloError, setYoloError] = useState(null)
  const [yoloLoaded, setYoloLoaded] = useState(false)

  const sources = useMemo(() => {
    const first = sourceUrl ? [sourceUrl] : []
    return [...first, ...DEFAULT_SOURCES].filter(Boolean)
  }, [sourceUrl])

  const url = sources[sourceIndex] || ''
  const mimeType = inferMimeType(url)

  useImperativeHandle(
    ref,
    () => ({
      requestFullscreen: async () => {
        const el = containerRef.current
        if (!el) return false
        if (document.fullscreenElement) return true
        if (!el.requestFullscreen) return false
        try {
          await el.requestFullscreen()
          return true
        } catch {
          return false
        }
      },
    }),
    [],
  )

  useEffect(() => {
    // When a new video is selected, always try it first.
    setSourceIndex(0)
    setLastError(null)
    setIsReady(false)
    setCurrentTime(0)
    prevActiveIdsRef.current = new Set()
    setCaughtById({})
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [sourceUrl])

  const [activeHotspots, setActiveHotspots] = useState(() =>
    USE_YOLO ? [] : getActiveHotspots(0),
  )

  useEffect(() => {
    if (USE_YOLO) return
    setActiveHotspots((prev) => {
      const next = getActiveHotspots(currentTime)
      return sameHotspotIds(prev, next) ? prev : next
    })
  }, [currentTime])

  useEffect(() => {
    const prev = prevActiveIdsRef.current
    const next = new Set((activeHotspots ?? []).map((h) => h.id))

    const newlyActive = []
    for (const id of next) {
      if (!prev.has(id)) newlyActive.push(id)
    }

    if (newlyActive.length) {
      const now = currentTime
      setCaughtById((prevMap) => {
        const nextMap = { ...(prevMap ?? {}) }
        for (const hotspot of activeHotspots) {
          if (!newlyActive.includes(hotspot.id)) continue
          const existing = nextMap[hotspot.id]
          const firstCaughtAt = existing?.firstCaughtAt ?? now
          nextMap[hotspot.id] = {
            id: hotspot.id,
            label: hotspot.label ?? hotspot.id,
            shopUrl: hotspot.shopUrl,
            imageUrl: hotspot.imageUrl ?? hotspot.thumbnailUrl ?? existing?.imageUrl ?? null,
            color: hotspot.color ?? existing?.color ?? '#ff2d2d',
            firstCaughtAt,
            lastCaughtAt: now,
            trayPinned: Boolean(existing?.trayPinned),
          }
        }
        return nextMap
      })
    }

    prevActiveIdsRef.current = next
  }, [activeHotspots, currentTime])

  const overlayHotspots = (activeHotspots ?? []).filter((h) => {
    const lastCaughtAt = caughtById?.[h.id]?.lastCaughtAt
    if (!Number.isFinite(lastCaughtAt)) return false
    return currentTime <= lastCaughtAt + 4
  })

  const trayItems = useMemo(() => {
    return Object.values(caughtById ?? {})
      .filter((item) => {
        if (!item) return false
        if (item.trayPinned) return true
        return Number.isFinite(item.firstCaughtAt) && currentTime >= item.firstCaughtAt + 4
      })
      .sort((a, b) => (a.firstCaughtAt ?? 0) - (b.firstCaughtAt ?? 0))
  }, [caughtById, currentTime])

  useEffect(() => {
    if (typeof onTrayItemsChange !== 'function') return
    onTrayItemsChange(trayItems)
  }, [onTrayItemsChange, trayItems])

  useEffect(() => {
    // Keep time stable at 0 on first load.
    setCurrentTime(0)
  }, [])

  useEffect(() => {
    const video = nativeVideoRef.current
    if (!video) return

    const onTimeUpdate = () => setCurrentTime(video.currentTime || 0)
    video.addEventListener('timeupdate', onTimeUpdate)

    return () => {
      video.removeEventListener('timeupdate', onTimeUpdate)
    }
  }, [])

  useEffect(() => {
    if (!USE_YOLO) return

    let cancelled = false

    ;(async () => {
      setYoloError(null)
      setYoloLoaded(false)
      try {
        configureOrt({ wasmPaths: ORT_WASM_PATH, numThreads: 1 })
        const session = await loadYoloSession(YOLO_MODEL_URL, {
          executionProviders: ['webgpu', 'wasm'],
        })
        if (cancelled) return
        yoloSessionRef.current = session
        setYoloLoaded(true)
      } catch (e) {
        if (cancelled) return
        setYoloError(e instanceof Error ? e : new Error('Failed to load YOLO model'))
      }
    })()

    return () => {
      cancelled = true
      yoloSessionRef.current = null
      yoloInFlightRef.current = false
      setYoloLoaded(false)
    }
  }, [])

  useEffect(() => {
    if (!USE_YOLO) return
    const video = nativeVideoRef.current
    const session = yoloSessionRef.current
    if (!video || !session || !isReady || !yoloLoaded) return

    let stopped = false
    let lastRunAt = 0

    const targets = Object.keys(yoloProductCatalog ?? {})
    const getProductForClass = (className) => yoloProductCatalog?.[className] ?? null

    const runOnce = async () => {
      if (stopped) return
      if (yoloInFlightRef.current) return

      const now = performance.now()
      if (now - lastRunAt < 160) return // ~6 FPS cap
      lastRunAt = now

      yoloInFlightRef.current = true
      try {
        const detections = await detectYoloFromVideo(video, session, {
          inputSize: 640,
          scoreThreshold: 0.35,
          iouThreshold: 0.5,
        })

        const videoW = video.videoWidth || 1
        const videoH = video.videoHeight || 1

        const nextHotspots = []
        for (const className of targets) {
          const best = detections.find((d) => d.className === className)
          if (!best) continue
          const product = getProductForClass(className)
          if (!product) continue

          nextHotspots.push({
            id: product.id ?? className,
            label: product.label ?? className,
            shopUrl: product.shopUrl,
            color: product.color ?? '#ff2d2d',
            imageUrl: product.imageUrl ?? null,
            bbox: {
              x: best.box.x1 / videoW,
              y: best.box.y1 / videoH,
              w: (best.box.x2 - best.box.x1) / videoW,
              h: (best.box.y2 - best.box.y1) / videoH,
            },
          })
        }

        setActiveHotspots((prev) => (sameHotspotIds(prev, nextHotspots) ? prev : nextHotspots))
      } catch (e) {
        setYoloError(e instanceof Error ? e : new Error('YOLO inference failed'))
      } finally {
        yoloInFlightRef.current = false
      }
    }

    const tick = async () => {
      if (stopped) return
      await runOnce()
      requestAnimationFrame(tick)
    }

    requestAnimationFrame(tick)

    return () => {
      stopped = true
    }
  }, [isReady, yoloLoaded])

  const handleFatalError = (error) => {
    if (sourceIndex < sources.length - 1) {
      setIsReady(false)
      setLastError(null)
      setSourceIndex((idx) => idx + 1)
      return
    }

    setLastError(error ?? new Error('Video failed to load'))
    setIsReady(false)
  }

  return (
    <div className="videoStage" ref={containerRef}>
      <video
        key={url}
        ref={nativeVideoRef}
        style={{ width: '100%', height: '100%', display: 'block', background: '#000' }}
        muted
        autoPlay
        controls
        playsInline
        preload="auto"
        onLoadStart={() => {
          setIsReady(false)
          setLastError(null)
          setCurrentTime(0)
          prevActiveIdsRef.current = new Set()
        }}
        onLoadedMetadata={() => {
          setIsReady(true)
          setLastError(null)
        }}
        onError={() => {
          const mediaError = nativeVideoRef.current?.error
          const code = mediaError?.code ? ` (code ${mediaError.code})` : ''
          handleFatalError(new Error(`Native video error${code}`))
        }}
      >
        {url ? <source src={url} type={mimeType} /> : null}
      </video>

      {!isReady && !lastError ? (
        <div className="videoLoading" aria-hidden="true">
          Loading video...
        </div>
      ) : null}

      <HotspotOverlay hotspots={overlayHotspots} />

      {USE_YOLO && yoloError ? (
        <div className="videoError" role="status">
          <div className="videoErrorTitle">YOLO model error</div>
          <div className="videoErrorBody">
            Expected an ONNX YOLO model at <code>public/models/yolov8n.onnx</code> (or set{' '}
            <code>VITE_YOLO_MODEL_URL</code>).
          </div>
          <div className="videoErrorBody" style={{ opacity: 0.8 }}>
            {String(yoloError?.message ?? 'Unknown error')}
          </div>
        </div>
      ) : null}

      {lastError ? (
        <div className="videoError" role="status">
          <div className="videoErrorTitle">Video failed to load</div>
          <div className="videoErrorBody">
            Put a local mp4 at <code>public/demo.mp4</code> or set <code>VITE_DEMO_URL</code> to a direct{' '}
            <code>.mp4</code> URL.
          </div>
          <div className="videoErrorBody" style={{ opacity: 0.8 }}>
            {String(lastError?.message ?? 'Unknown error')}
          </div>
        </div>
      ) : null}
    </div>
  )
})

export default VideoAnalyzer
