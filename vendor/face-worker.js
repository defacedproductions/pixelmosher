// pixelmosher face tracking: MediaPipe's face landmarker (with expression scores) off the main thread.
// in:  { bitmap:ImageBitmap, t:ms }   out: { t, face:bool, bs:{ name:score }, lm:{ name:[x,y] } }  or { ready } / { error }
import { FilesetResolver, FaceLandmarker } from './mediapipe/vision_bundle.mjs';
let fl = null, lastT = 0;
const PTS = { nose:1, rCheek:234, lCheek:454, top:10, chin:152, rEye:33, lEye:263 };
const ready = (async () => {
  const files = await FilesetResolver.forVisionTasks(new URL('./mediapipe/wasm', import.meta.url).href, true);
  fl = await FaceLandmarker.createFromOptions(files, {
    baseOptions:{ modelAssetPath:new URL('./mediapipe/face_landmarker.task', import.meta.url).href, delegate:'CPU' },
    runningMode:'VIDEO', numFaces:1, outputFaceBlendshapes:true,
    minFaceDetectionConfidence:0.5, minFacePresenceConfidence:0.5, minTrackingConfidence:0.5 });
  postMessage({ ready:true });
})().catch(e => postMessage({ error:String(e && e.message || e) }));
onmessage = async e => {
  const { bitmap, t } = e.data;
  try {
    await ready; if (!fl) return;
    const ts = Math.max(t, lastT + 1); lastT = ts;
    const r = fl.detectForVideo(bitmap, ts), L = r.faceLandmarks && r.faceLandmarks[0];
    const bs = {};
    if (r.faceBlendshapes && r.faceBlendshapes[0]) for (const c of r.faceBlendshapes[0].categories) bs[c.categoryName] = c.score;
    const lm = {}; if (L) for (const [k, i] of Object.entries(PTS)) lm[k] = [L[i].x, L[i].y];
    postMessage({ t, face:!!L, bs, lm });
  } catch (err) { postMessage({ t, error:String(err && err.message || err) }); }
  finally { bitmap.close && bitmap.close(); }
};
