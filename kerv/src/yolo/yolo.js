import * as ort from 'onnxruntime-web'

function clamp(value, min, max) {
  return Math.min(max, Math.max(min, value))
}

function iou(a, b) {
  const x1 = Math.max(a.x1, b.x1)
  const y1 = Math.max(a.y1, b.y1)
  const x2 = Math.min(a.x2, b.x2)
  const y2 = Math.min(a.y2, b.y2)
  const w = Math.max(0, x2 - x1)
  const h = Math.max(0, y2 - y1)
  const inter = w * h
  if (inter <= 0) return 0
  const areaA = Math.max(0, a.x2 - a.x1) * Math.max(0, a.y2 - a.y1)
  const areaB = Math.max(0, b.x2 - b.x1) * Math.max(0, b.y2 - b.y1)
  const union = areaA + areaB - inter
  return union > 0 ? inter / union : 0
}

function nms(detections, iouThreshold) {
  const kept = []
  const sorted = [...detections].sort((a, b) => b.score - a.score)
  while (sorted.length) {
    const next = sorted.shift()
    kept.push(next)
    for (let i = sorted.length - 1; i >= 0; i--) {
      if (iou(next.box, sorted[i].box) > iouThreshold) sorted.splice(i, 1)
    }
  }
  return kept
}

function getFirstOutput(results) {
  const entries = Object.entries(results ?? {})
  if (!entries.length) return null
  return entries[0][1]
}

function decodeYoloV8Output(outputTensor) {
  const { data, dims } = outputTensor
  if (!data || !dims || dims.length !== 3) return []

  const [b, d1, d2] = dims
  if (b !== 1) return []

  // Common formats:
  // - [1, 84, 8400] => channels-first (box+classes, anchors)
  // - [1, 8400, 84] => anchors-first (anchors, box+classes)
  const channelsFirst = d1 < d2
  const numAnchors = channelsFirst ? d2 : d1
  const numAttrs = channelsFirst ? d1 : d2
  if (numAttrs < 6) return []

  const numClasses = numAttrs - 4
  const detections = []

  for (let a = 0; a < numAnchors; a++) {
    const read = (attr) => {
      if (channelsFirst) return data[attr * numAnchors + a]
      return data[a * numAttrs + attr]
    }

    const cx = read(0)
    const cy = read(1)
    const w = read(2)
    const h = read(3)

    let bestClass = -1
    let bestScore = -Infinity
    for (let c = 0; c < numClasses; c++) {
      const s = read(4 + c)
      if (s > bestScore) {
        bestScore = s
        bestClass = c
      }
    }

    detections.push({
      cx,
      cy,
      w,
      h,
      classIndex: bestClass,
      score: bestScore,
    })
  }

  return detections
}

const scratch = {
  size: 0,
  canvas: null,
  ctx: null,
}

function getScratchCanvas(size) {
  if (scratch.canvas && scratch.ctx && scratch.size === size) return scratch
  const canvas = document.createElement('canvas')
  canvas.width = size
  canvas.height = size
  const ctx = canvas.getContext('2d', { willReadFrequently: true })
  scratch.size = size
  scratch.canvas = canvas
  scratch.ctx = ctx
  return scratch
}

function makeInputTensorFromVideo(videoEl, size) {
  const videoW = videoEl.videoWidth || 0
  const videoH = videoEl.videoHeight || 0
  if (!videoW || !videoH) return null

  const { canvas, ctx } = getScratchCanvas(size)
  if (!ctx) return null

  const scale = Math.min(size / videoW, size / videoH)
  const newW = Math.round(videoW * scale)
  const newH = Math.round(videoH * scale)
  const dx = Math.round((size - newW) / 2)
  const dy = Math.round((size - newH) / 2)

  ctx.fillStyle = 'black'
  ctx.fillRect(0, 0, size, size)
  ctx.drawImage(videoEl, 0, 0, videoW, videoH, dx, dy, newW, newH)

  const imageData = ctx.getImageData(0, 0, size, size)
  const { data } = imageData

  // Float32 [1, 3, size, size] in RGB, normalized 0..1
  const out = new Float32Array(1 * 3 * size * size)
  const stride = size * size

  for (let i = 0; i < size * size; i++) {
    const r = data[i * 4 + 0] / 255
    const g = data[i * 4 + 1] / 255
    const b = data[i * 4 + 2] / 255
    out[i] = r
    out[stride + i] = g
    out[stride * 2 + i] = b
  }

  return {
    tensor: new ort.Tensor('float32', out, [1, 3, size, size]),
    meta: { size, videoW, videoH, scale, dx, dy, newW, newH },
  }
}

function toPixelBoxFromInputSpace(det, meta) {
  // det cx/cy/w/h are assumed to be in the letterboxed input coordinate space (0..size)
  const x1 = det.cx - det.w / 2
  const y1 = det.cy - det.h / 2
  const x2 = det.cx + det.w / 2
  const y2 = det.cy + det.h / 2

  // Undo letterbox
  const lx1 = (x1 - meta.dx) / meta.scale
  const ly1 = (y1 - meta.dy) / meta.scale
  const lx2 = (x2 - meta.dx) / meta.scale
  const ly2 = (y2 - meta.dy) / meta.scale

  return {
    x1: clamp(lx1, 0, meta.videoW),
    y1: clamp(ly1, 0, meta.videoH),
    x2: clamp(lx2, 0, meta.videoW),
    y2: clamp(ly2, 0, meta.videoH),
  }
}

export const COCO80_LABELS = [
  'person', 'bicycle', 'car', 'motorcycle', 'airplane', 'bus', 'train', 'truck', 'boat', 'traffic light',
  'fire hydrant', 'stop sign', 'parking meter', 'bench', 'bird', 'cat', 'dog', 'horse', 'sheep', 'cow',
  'elephant', 'bear', 'zebra', 'giraffe', 'backpack', 'umbrella', 'handbag', 'tie', 'suitcase', 'frisbee',
  'skis', 'snowboard', 'sports ball', 'kite', 'baseball bat', 'baseball glove', 'skateboard', 'surfboard', 'tennis racket', 'bottle',
  'wine glass', 'cup', 'fork', 'knife', 'spoon', 'bowl', 'banana', 'apple', 'sandwich', 'orange',
  'broccoli', 'carrot', 'hot dog', 'pizza', 'donut', 'cake', 'chair', 'couch', 'potted plant', 'bed',
  'dining table', 'toilet', 'tv', 'laptop', 'mouse', 'remote', 'keyboard', 'cell phone', 'microwave', 'oven',
  'toaster', 'sink', 'refrigerator', 'book', 'clock', 'vase', 'scissors', 'teddy bear', 'hair drier', 'toothbrush',
]

export async function loadYoloSession(modelUrl, { executionProviders } = {}) {
  const opts = {}
  if (executionProviders?.length) opts.executionProviders = executionProviders
  return ort.InferenceSession.create(modelUrl, opts)
}

export function configureOrt({ wasmPaths, numThreads } = {}) {
  if (wasmPaths) ort.env.wasm.wasmPaths = wasmPaths
  if (Number.isFinite(numThreads)) ort.env.wasm.numThreads = numThreads
}

export async function detectYoloFromVideo(
  videoEl,
  session,
  {
    inputSize = 640,
    scoreThreshold = 0.35,
    iouThreshold = 0.5,
    labels = COCO80_LABELS,
  } = {},
) {
  if (!videoEl || !session) return []
  const input = makeInputTensorFromVideo(videoEl, inputSize)
  if (!input) return []

  const inputName = session.inputNames?.[0]
  if (!inputName) return []

  const results = await session.run({ [inputName]: input.tensor })
  const output = getFirstOutput(results)
  if (!output) return []

  const decoded = decodeYoloV8Output(output)
  const candidates = decoded
    .filter((d) => Number.isFinite(d.score) && d.score >= scoreThreshold && d.classIndex >= 0)
    .map((d) => ({
      classIndex: d.classIndex,
      className: labels[d.classIndex] ?? String(d.classIndex),
      score: d.score,
      box: toPixelBoxFromInputSpace(d, input.meta),
    }))
    .filter((d) => d.box.x2 > d.box.x1 && d.box.y2 > d.box.y1)

  // Class-wise NMS
  const byClass = new Map()
  for (const det of candidates) {
    const key = det.classIndex
    const arr = byClass.get(key) ?? []
    arr.push(det)
    byClass.set(key, arr)
  }

  const finalDetections = []
  for (const arr of byClass.values()) {
    finalDetections.push(...nms(arr, iouThreshold))
  }

  // Sort by score for convenience
  finalDetections.sort((a, b) => b.score - a.score)
  return finalDetections
}
