# pixelmosher

The rear camera **datamoshes** the front camera, live, in the browser.

The front camera gives the image. The rear camera gives the motion. Each frame,
pixelmosher block-matches the rear feed to get per-block motion vectors (like
the P-frames in a video codec) and uses them to push the pixels of the moshed
image around. The front camera's picture only comes back cleanly on a
keyframe, so your face smears along with whatever the back of the phone sees.

## Run it

Camera access needs HTTPS (or `localhost`). Any static host works, e.g. GitHub Pages,
or locally:

```sh
python3 -m http.server 8000   # then open http://localhost:8000
```

## Controls

| Control | What it does |
|---|---|
| tap image / ⟲ Key | keyframe: reset to a clean front-camera image |
| Bloom (hold) | keep re-applying the current motion vectors |
| ⇄ Flip | swap cameras: front motion moshes the rear image (in snap mode: rear still, front live) |
| Same cam | take a still and mosh it with the **same** camera's motion; ⇄ Flip picks front or rear |
| 📸 Resnap | grab a new still (snap and same-cam modes) |
| ● Rec / ⤓ Still | save a video (mp4/webm, with mic sound; turn off in ⚙) or a PNG |
| ⚙ | strength, residual bleed, heal, auto-keyframe, block size, search range |

## Camera modes

Not every phone/browser can run both cameras at once, so the app picks a mode on start:

- **dual**: both cameras live (works on some Android phones in Chrome).
- **snap**: the browser can only run one camera at a time (e.g. Safari on iPhone).
  It takes a still from the front camera, then runs the rear camera live as the motion source.
  ⇄ Flip reverses it. Add `?snap` to the URL to force this mode.
- **self**: only one camera (most laptops): the camera moshes itself.

Running both cameras live on every device would need a native app
(iOS `AVCaptureMultiCamSession`, Android CameraX concurrent cameras).
