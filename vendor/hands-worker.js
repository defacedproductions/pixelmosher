// pixelmosher hand tracking: runs MediaPipe's gesture recognizer off the main thread.
// in:  { bitmap:ImageBitmap, t:ms }   out: { t, hand:bool, gesture, score, lm:[[x,y,z]×21] }  or { error }
import { FilesetResolver, GestureRecognizer } from './mediapipe/vision_bundle.mjs';
let rec = null, lastT = 0;
const ready = (async () => {
  const files = await FilesetResolver.forVisionTasks(new URL('./mediapipe/wasm', import.meta.url).href, true);
  rec = await GestureRecognizer.createFromOptions(files, {
    baseOptions:{ modelAssetPath:new URL('./mediapipe/gesture_recognizer.task', import.meta.url).href, delegate:'CPU' },
    runningMode:'VIDEO', numHands:1,
    minHandDetectionConfidence:0.5, minHandPresenceConfidence:0.5, minTrackingConfidence:0.5 });
  postMessage({ ready:true });
})().catch(e => postMessage({ error:String(e && e.message || e) }));
onmessage = async e => {
  const { bitmap, t } = e.data;
  try {
    await ready; if (!rec) return;
    const ts = Math.max(t, lastT + 1); lastT = ts;
    const r = rec.recognizeForVideo(bitmap, ts);
    const lm = r.landmarks && r.landmarks[0];
    const g = r.gestures && r.gestures[0] && r.gestures[0][0];
    postMessage({ t, hand:!!lm, gesture:g ? g.categoryName : 'None', score:g ? g.score : 0, lm:lm ? lm.map(p => [p.x, p.y, p.z]) : null });
  } catch (err) { postMessage({ t, error:String(err && err.message || err) }); }
  finally { bitmap.close && bitmap.close(); }
};
