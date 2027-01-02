# pixelmosher

The rear camera **datamoshes** the front camera, live, in the browser.

The front camera gives the image. The rear camera gives the motion. Each frame,
pixelmosher block-matches the rear feed to get per-block motion vectors (like
the P-frames in a video codec) and uses them to push the pixels of the moshed
image around. The front camera's picture only comes back cleanly on a
keyframe, so your face smears along with whatever the back of the phone sees.

It has grown into a **second drawer** of odd tools for pictures, sound and words. The start screen is the
drawer: each tool is a sticker (pink: camera, yellow: sound, purple: video, cyan: words), and the ones you
used most recently move to the top the next time you open it.

## Saving on a phone

On a phone, saving a picture, video or sound opens the share sheet straight away: tap **Save Video** / **Save Image**
and it goes into Photos (sounds: **Save to Files**). A web page can't write to Photos without that one tap.
After a long render the phone may refuse to open the sheet by itself; then a **📲 Save** button appears at the top, and one tap opens it.
On a computer, files download as usual.

## Artifacts

In ✨ → Artifacts, seven kinds of compression/signal damage, each 0–1 and each a target in 🎚:

- **Block crunch**: over-compressed blocks and banding, like a terrible JPEG.
- **Color bleed**: colour smears sideways off the picture, like bad VHS or a cheap codec.
- **RGB split**: red and blue drift apart.
- **Corruption**: blocks land in the wrong place and then get moshed, like a broken stream.
  It lives inside the mosh, so it builds up until the next keyframe (with Mosh off it flickers per frame instead).
- **Pixel sort**: bright runs of pixels sort themselves and pour downward in streaks; it also
  builds up until the next keyframe.
- **Scanline tear**: bands of rows jump sideways (wrapping round), with a rolling tracking glitch.
- **Motion arrows**: draws the motion vectors on top, one arrow per block pointing where its pixels move, coloured by
  direction (still blocks get a faint dot). Recorded like the other artifacts. With the mosh off it shows the camera's own motion
  over the clean picture.

## Effects (✨): before or after the mosh

Artifacts and retro live in their own ✨ panel. **Effects go** picks where they sit:

- **after the mosh** (default): on top of the finished mosh, so they stay crisp while the pixels smear underneath.
- **before the mosh**: baked into the picture going into the mosh, so the mosh smears them: scanlines melt,
  chroma fringes and tracking glitches drag along with the motion. They come through wherever fresh picture gets in
  (keyframes, residual bleed, heal), so turn those up to see more of them.

Routes drive the effects either way. Corruption and pixel sort always live inside the mosh, and motion arrows and the
sonify spectrogram always sit on top.

## Retro TV / VHS

Subtle old-camera and TV character, in ✨ → retro: tape softness, chroma lag, tracking, ghosting, snow, scanlines,
flicker & hum, CRT curve, vignette, faded, saturation, warmth, and on-screen text (VHS PLAY ▶ with a tape counter,
a camcorder date stamp, a TV channel, a security-cam timestamp). The two noisy ones, **VHS tracking** and **TV snow**,
are also route targets in 🎚.

★ has 10 **retro looks**: home VHS, camcorder ’94, living-room CRT, rabbit ears, black & white TV, super 8 home movie,
sepia memories, worn dub, security cam, saturday cartoons (and **none**). They're layered on top of whatever is
running, so tap ∅ first for a clean camera, or keep a mosh going underneath. ↶ undoes; ∅ clears them too.

## Video mosh: the node graph

**Video mosh** opens a node editor (the old setup is still there: **Classic video mosh** under the routes list).
**＋ Clip** adds videos, photos or sounds as nodes, **＋ ∿** a test tone (sine, bass or chord). Each video node has a
**video in** and **sound in** on the left and a **video out** and **sound out** on the right (photos: video only;
sounds and tones: sound only). The **Output** node has a **picture** in (what you see) and a **sound** in (what you hear,
any number of sounds mixed).

What a wire means:

| wire | meaning |
|---|---|
| video out → video in | that clip's **motion moshes** this picture |
| sound out → video in | that clip's **sound pushes** this picture's pixels (bass shoves rows sideways, beats shake) |
| video out → sound in | that clip's **motion glitches** this sound (stutter, crunch, tape stops) |
| sound out → sound in | that clip's **loudness glitches** this sound |
| own video out → own video in | the clip **moshes itself** |

Every node with sound (video clips, sound clips, tones) has a **moshes with** dropdown that picks which part of its
sound drives whatever its sound out is wired to: **loudness**, **sub** (25–70 Hz), **bass** (60–250 Hz), **mids**
(250 Hz–2 kHz), **treble** (2–8 kHz), **air** (8 kHz up) or **beats** (hits in the bass). Each band levels itself to the
clip, so a quiet hi-hat still moves things, while a band with nothing in it stays still. The wire descriptions say which
band is used ("long's bass pushes clean's pixels"). Loudness keeps the original push (bass rows shove, beats shake).
Several wires into one input add up. A moshed picture's video out carries the *moshed* picture, so chains work: clip 1
moshes clip 2, and that moshes clip 3. Loops are refused. Pink wires carry pictures, yellow wires sound, dashed wires cross
from one to the other. While you drag a wire, a label above your finger says which input it will land on (green) or why it can't (red), and it snaps to the nearest input within reach, so your thumb doesn't have to cover the dot exactly. A new wire glows and its two dots pulse; a refused one flashes red. Drag from an output dot to an input dot to wire; drag a wire off its input to unplug it; drag nodes
to move them and the empty background to pan. Tap a wire to see what it does (and remove it); tap a node for its settings:
**strength**, **bleed**, **push** (sound pushes), **glitch** (sound in), **volume**, **↺ Fresh picture**, **⏸ Hold picture**
(mosh its first frame instead of the playing video). Clips loop; **▶** plays everything together, **⏮** starts again.
The **fps** menu in the preview's corner (60, 30, 25, 24, 15, 12, 8) sets how often the whole graph steps: motion,
mosh and picture. Lower rates are lighter on the phone and look choppier and older; motion between frames is bigger, so
the smears are chunkier. Renders are recorded at the same rate (60 records at 30).
**Effect nodes** (**＋ Node** menu): ▤ pixel sort, 🌈 RGB split, ▦ video crunch, ≋ colour bleed, ⚡ tear, 📼 VHS
(scanlines, grain, tracking, ghosting, curve… in one) and ▚ block corrupt. Each has a **picture in** (any video out:
a clip, a moshed clip or another effect), a **video out**, and an **amount in**: wire a sound into it and the effect follows
the loudness, or a video and it follows the motion (the slider is then the maximum). Effects chain in any order and their
output can mosh other clips too. Pixel sort keeps its streaks between frames (**persist**).
**⏳ Slit-scan** (**＋ Node → slit-scan**) keeps the last few seconds of its picture in and shows a different moment in each
part of the frame: **time** (0.5–3 s) is how far back it reaches, **slit** goes from smooth to a few hard bands, and the
direction runs top → bottom, bottom → top, left → right, right → left, centre → out or edges → in. **amount** is how much of
the time span is used (0 = no delay), and the amount in lets a sound, face or hand stretch time. It keeps fewer, smaller
frames for long spans so it stays light on the phone.

**⏳ Sound slit-scan** (**＋ Node → sound slit-scan**) is the slit-scan tool's sound as a node: whatever is wired into its
**sound in** is split into 16 bands from low to high, and each band is delayed by its place on the way (up to **time**,
0.5–5 s) and spread across the stereo field. Same **slit** and directions as the picture node (top → bottom = highs first,
lows last), so a matching pair lets you hear what you see. **depth** (and its **amount in**: a face, hand, sound or motion)
stretches time. Select a sound node first and it's wired in after it for you.

**🎲 Randomise** (bottom left of the graph) rolls a new graph from your clips: the picture on the Output gets a gentle
mosh, one to three effects at moderate amounts, maybe a blend with another clip, a slit-scan or a look; the sound gets one or
two effects or a preset, wet enough to hear but dry enough to follow, maybe mixed with another sound. Some amounts follow
the sound's bass or beats, some get keyframes. Your clips and their settings stay; the other nodes are replaced. Roll as
often as you like; **↶** steps back through earlier rolls to what you had. The **wild** slider next to it sets how far the dice go:
at 0% one or two light effects and a barely-there mosh; around 40% what's described above; at 100% up to five effects at
high amounts, a hard mosh, more blends and slit-scans, freeze on the beats and heavier sound chains.

**Duplicating.** Select any node (not the Output) and tap **⧉ Duplicate**: a copy appears just below it with the same
settings, keyframes and input wires; wire its output where you want it. A duplicated clip plays on its own, so it can loop
or mosh a different part of the same video.

**Swapping effects.** Every picture effect, look and sound effect / preset node has a dropdown on the node itself: pick
another and it becomes that effect in place, keeping its wires, amount and keyframes (handy for trying looks quickly).
Text, blend and loop nodes keep what they are.

**🎚 Mix** (**＋ Node → mix**) takes two sounds, **A in** and **B in**, and sends one out. **crossfade** slides from all A
to all B (equal power; all A / half / all B buttons; keyframe it, or wire a value, face, hand or a sound's bass into its
**crossfade in**). **duck A under B** makes A dip whenever B is loud (music under a voice), with a **release** for how
fast it comes back. The node's meter shows the balance and the ducking. Added with a sound selected, that sound becomes A.

**Sound effect nodes** (**＋ Node → sound effects**): 🔁 stutter, 🧊 freeze, 🦷 crunch, 📼 tape slow, 🎚 pitch (± 12 semitones,
the amount bends towards it), ⛪ reverb, 🔂 delay (time, feedback), 🌊 chorus, 🎛 filter (low pass, high pass or band pass, with
resonance; the amount sweeps the cutoff) and ↔️ pan. Each has a **sound in**, a **sound out** and an **amount in**: wire a face,
hand, another sound or a clip's motion into it to play the effect (blink to freeze, smile to open the filter, the bass to
stutter). Chain them in any order. Select a sound node first and the effect is wired in after it.

**Sound presets** (**＋ Node → sound presets**) are whole chains in one node: 📽 newsreel voice, 🦇 Garth Fader (deep, doomy
80s narrator: pitched down, chorus, gated reverb, echo), 📞 telephone, 📟 walkie-talkie, 📻 AM radio, 📼 worn cassette (wow,
flutter, hiss), 🐌 slowed + reverb, 🤖 robot, 👾 8-bit console, 🌊 underwater, 🧱 party next door, ⛪ cathedral, 🏟 stadium PA,
🔊 dub echo and 👻 ghost. **amount** blends from the dry sound to the full preset (amount in works like the other effects:
the newsreel comes in when you raise your brows).

**Projects** (**📁** in the top bar). **💾 Save** keeps the graph, its clips, keyframes and settings under a name (a dot on 📁
means unsaved changes); **Save as…** makes a new copy; **＋ New** starts empty. The list shows each project with a picture:
tap to open, ✎ rename, ⧉ duplicate, 🗑 delete. Projects live in the browser on this device; **⬇ Export** makes a
.pixelmosher file with the clips inside (share it, AirDrop it, keep it in Files) and **⬆ Import** opens one, on any
device. Opening, new or importing asks first if there are unsaved changes.

**Zoom.** Pinch the graph with two fingers to zoom out (down to 25%) or in, around your fingers; the zoom button in the
corner fits every node on screen (tap again for 100%). On a computer, pinch the trackpad or ctrl + scroll.

**Keyframes and the timeline.** The strip under the picture is the timeline: drag it to move through time (it snaps onto
the selected node's keyframes). Every slider in a node's settings has a **◆** button: tap it to set a keyframe of that value
at the playhead (tap again on a keyframe to remove it). Once a slider has a keyframe, moving it anywhere else in time sets
another there, and in between the value glides from one to the next. Move a slider while it plays and you record its
movement. Diamonds on the timeline show every keyframe (bright yellow: the selected node's); **✕ Clear keyframes** removes a
node's. Graphs with no clips (camera, mic) run on a clock of their own, as long as a render (10 s).

**🔢 Value** (**＋ Node → controls → value**) is a number (0–100%) with a green **control out**: wire it into any amount
in, gate in, or a clip's sound in / video in. Wired into an amount in it scales the effect exactly (the effect's own slider
is the maximum), so one value can turn several effects at once. Quick buttons for 0, 25, 50, 75 and 100%; keyframe it (◆)
to make it move. Added with an effect selected, it wires itself into that effect's amount in.
It also has a **picture in** and a **sound in**: wire something in and it **reads** it instead (pick on the node):
brightness, darkness, motion, red, green, blue, colour or contrast of a picture; loudness, sub, bass, mids, treble, air or
beats of a sound; or a face, hand or another value. **low** / **high** set the range it sends out, plus **sensitivity**,
**smoothing** and **⇅ flip**.

**Face and hand on clips.** Face and hand nodes have a **picture in** (the dot by their meter): wire a clip's video out
into it, or an effect's, and they read the face or hand in that picture instead of the camera (a smile in a recorded clip
opening a gate, a fist in the footage crunching the sound). Added while a clip is selected or on the Output, they watch
it straight away. The camera is only used (and asked for) when you tap **📷 Use camera** in the node's settings.

**Live nodes** (**＋ Node → live**): **📷 camera** is the live camera as a picture (front or back, mirror), with a video in
so it can be moshed like a clip (wire it into itself to mosh yourself), and on through effects, looks, blends and
slit-scan. Face and hand nodes read the same camera. **🎙 microphone** is your mic as a sound: through effects and presets
to the Output, or into an amount in, a gate in or a clip's video in (your voice pushes the pixels). While the mic reaches
the Output the speakers stay quiet so they don't howl; plug in headphones and turn on **🎧 hear it**. Renders always
include it. With no clip on the Output, ● Render records 10 seconds.

**🔁 Loop** (**＋ Node → loop**) plays a short bit of a video over and over: wire a clip into its picture in (straight, or
through effects) and set **in** and **out**. Its sound loops with it. **⇤ in here** / **out here ⇥** set them to the
playhead; keyframe them to slide the loop along the clip. The loop shows as a pink band on the timeline. Added while
you're looking at a clip, it loops the first quarter of it. The loop belongs to the clip, so everything that clip feeds loops too: add the
video again with ＋ Clip to use another part of it elsewhere.

**◐ Blend** (**＋ Node → blend**) puts one picture over another: **base in** (the bottom), **layer in** (on top) and
**amount in** (the mix; wire a face, hand or sound to fade the layer in and out). Every blend mode from Double exposure and the
Editor: normal, screen, add, lighten, multiply, darken, overlay, soft light, hard light, difference, exclusion, colour dodge,
colour burn, luminosity, colour, linear burn, darker colour, subtract, vivid light and hard mix. The layer **fill**s the
frame (cropped) or **fit**s inside it, and can be **mirror**ed. Added while you're looking at something, it uses that as the
base.

**🔤 Text** (**＋ Node → text**) lays any words you type over its **picture in** (or on black if nothing is wired). Pick the
font (sans, serif, mono, impact, hand, typewriter), position, colour, size, an outline or a box behind it, and an
animation: still, typewriter, scroll, bounce, shake or flicker. **opacity** sets how strong it is, and its **amount in**
fades it in and out (the words appear when you smile, or on the beat). Its video out is a picture like any other: put it
through effects and looks, or wire a moving text into a clip's video in so the words mosh the clip. Added while you're
looking at something, it's wired over that picture for you.

**🚪 Sound gate** (**＋ Node → sound gate**) lets a sound through only when its **gate in** says so. Wire a sound (a looping
clip, a tone, a video's soundtrack) into its **sound in**, its **sound out** to the Output, and something into its gate in: a
face node on *eyes shut* or *smile*, a hand node, another sound's bass, or a clip's motion. **open while held** passes the
sound while the gate in is above the **threshold** (plus **hold open** time); **each trigger flips it** turns it on with one
blink and off with the next. **fade** smooths the opening, **⏮ restart on open** starts the loop from the top each time it
opens, and **open if unwired** lets it through while nothing is wired to the gate in. Select a sound node first and the gate
is wired in after it for you. The node's bar shows the gate in against the threshold and turns yellow when open.

**Control nodes** (**＋ Node → controls**) read you through the front camera (nothing is recorded):
**🙂 Face** reads smile, mouth open, brows up, brows down, eyes shut, eyes wide, pucker, cheek puff, sad mouth, look
left, look right, head tilt or face near; **✋ Hand** reads pinch, open hand, fist, hand height, left ↔ right, hand near,
or a gesture (thumbs up, thumbs down, victory, pointing up, love-you, open palm, fist). Pick what it reads on the node; a
green bar shows the live value. Its green **control out** wires anywhere a sound out can: an effect's **amount in** (smile
to turn up the RGB split), a clip's **sound in** (glitch a sound by opening your mouth) or **video in** (push the pixels with
your hand). **sensitivity** scales it and **⇅ Flip** turns it upside down. Face tracking is MediaPipe's face landmarker
(`vendor/mediapipe/face_landmarker.task`, Apache 2.0), run in `vendor/face-worker.js`.

The **looks** from Double exposure are effect nodes too (**＋ Node → looks**): Southern gothic, classic film, noir, dreamy,
wet plate, tintype, daguerreotype, risograph, photocopy zine and bleach bypass, each with its tone, contrast, grain,
vignette and plate marks. **amount** blends from the original picture (0) to the full look (100%), and the amount in
works the same way (a look that comes and goes with the bass, say).
**● Render** records the Output for the length of its picture's clip. The graph and its files are kept on the device.
The first clip you add is wired to the Output for you.
Clips play their pictures muted and their sound from a decoded copy kept in step (iPhones only let one video with sound play at a time, which froze clips). If nothing is wired into the Output's **sound**, it's silent (the hint says so). While node mosh is open it asks the
iPhone for playback audio, so the ring/silent switch doesn't mute it. If the phone pauses a clip, it freezes, or the
sound goes to sleep (after a call or switching apps), node mosh restarts it by itself; if the phone still refuses, tap
anywhere on the graph.

## Classic video mosh

From the start screen, **Video mosh** works on files instead of the cameras:

1. **What to mosh**: a video or a photo (these are the pixels that get smeared), or a sound: a song, or a
   test tone (sine, bass, chord). With a sound, the motion video glitches it and shows itself as the picture.
2. **Motion**: a video (its movement does the smearing).

Choose whether the picture video plays along or holds its first frame, and which video's
sound to keep. ▶ Play previews it; **● Render** plays it from the start and saves the result
(it renders in real time, so a 30-second clip takes 30 seconds). It ends when the motion
video ends; a shorter picture video loops.

Everything from the live modes works here too: all the artifacts, retro looks, motion arrows, routes in both
directions (the soundtrack moshes the picture, and the picture's motion, brightness and colour glitch the
soundtrack), sound effects, pitch, presets, 🎲, ∅, Mosh on/off, Key, Bloom, tap-to-hide, and the mic if you pick it
in "Listen to" or turn on "Hear the glitched mic". Plus:

- **Mosh a sound**: set **Sound from** to a test tone (sine, bass, chord) or **a song** (pick it as file 3). The video's
  motion, change and colour then glitch that sound through your 🎚 routes, and it's in the render. The tone plays
  and pauses with the video.
- **Same video**: the motion video moshes itself. Leave the picture out to start like this. With ⚙ **time lag**
  the picture is the video itself N seconds earlier, like Same cam.
- **⇄ Flip**: swaps the roles of the two videos (the motion video becomes the picture).
- The base Reverb / Delay / Chorus apply to the whole clip; route-driven sound glitches follow the In/Out sections
  like the mosh does.

### Timeline

Video mosh has a timeline under the picture (pink = moshing, yellow line = strength):

- **✂ Start here / End here ✂** trim the video at the playhead when it's longer than you need: only that part is
  played and rendered, and the timeline zooms to it. **↺ Whole clip** undoes the trim. (The picture video, music and
  tones stay in step with it.)
- **✂ Apply in/out** cuts the video down to an In/Out section, so that section becomes the whole clip and fills
  the timeline (easier to scrub). It uses the selected section, else an open **[ In** up to the playhead, else the
  span of your sections. **↺ Whole clip** brings the full video and the section back.
- **Tap or drag** on the timeline to move the playhead.
- **[ In** / **Out ]** mark where the mosh starts and stops, at the playhead. You can make
  several sections. Tap a section to select it, then drag its edges to adjust it (unselected edges
  don't move, so scrubbing can't knock them). With no sections set, the whole clip
  is moshed. Outside the sections the picture plays clean, so each In is a fresh mosh.
  It works live during playback too.
- **◆ Strength** adds a strength keyframe at the playhead, using the Strength value in ⚙.
  Strength glides between keyframes. Drag a dot to move it (left/right = time, up/down = strength).
  Tap a dot to select it: the Strength slider then edits it.
- **✕** deletes the selected dot or section.
- With "holds its first frame", the picture freezes at each In point.

## Double exposure

**Double exposure** on the start screen blends two pictures into one.

- **Front + rear**: both cameras live at once, the front (selfie, mirrored) blended over the rear. 📸 freezes both.
  Phones that can only run one camera at a time switch to taking a rear shot, then a front shot.
- **Two shots**: the traditional way. 📸 Shot 1, then the live camera shows over it while you line up
  📸 Shot 2. **⇄ Rear / Front** picks the camera for each shot. **↺ Shot 2** retakes the second, **↺ Start over** both.
- **Blend**: screen (the classic film look), add, lighten, normal, multiply, darken, overlay, soft light, hard light,
  difference, exclusion, colour dodge, colour burn, luminosity, colour, and dark & stylised: linear burn,
  darker colour, subtract, vivid light and hard mix (8 flat colours). The slider sets how strong the top picture is.
  **⇅ Swap** puts the other picture on top (changes overlay, soft light, dodge and burn).
- **3rd**: a third exposure with its own blend and strength. At **off** (0) it's a double exposure; slide it up
  and 📸 Shot 3 joins the end (also after Front + rear, or after you've finished). The live camera shows over the
  first two while you line it up. Slide it back to off to drop the third shot. ↺ retakes the last shot.
- Blend and strength can be changed after the shots. **⤓ Save** saves a full-size JPEG in the screen's shape, blended on the GPU exactly like the preview.
- **🎞 Finish** opens the finish controls, shown live while you frame and baked into the saved photo:
  **tone** (colour, B&W, sepia, amber, collodion on glass and tintype — wet plate, which only sees blue light, so reds
  go dark and skies burn white — bleach bypass: half the colour, hard contrast, a metallic sheen — and daguerreotype: soft silver on a mirror plate
  with iridescent tarnish creeping in from the edges; then print finishes: **risograph** in pink + blue or orange + teal,
  two inks laid down as halftone dots on off-white paper with the second ink slightly out of register,
  and **photocopy**: hard toner black, patchy fill, streaks from a dirty drum and specks), **plate** (wet
  plate marks: a ragged poured border, flow streaks, dust specks; a new plate each ↺ Start over), **contrast**, film **grain** (it flickers in the preview, fixed in the save) and **vignette** (darkens
  the edges and corners).
  **Looks** set blends and finish in one tap: **Southern gothic** (multiply, amber, high contrast, grain; shoot a side
  profile lit from one side against black, then pylons, chimneys or bare trees against a bright sky), classic film,
  noir silhouette, dreamy, wet plate, tintype portrait, daguerreotype, bleach bypass, risograph, photocopy zine, clean colour.
- Tap the picture to hide the controls. Your mode, blend, strength and camera are remembered.

## Slit-scan

**Slit-scan** keeps the last few seconds of camera frames and shows each part of the picture from a different
moment, so anything that moves stretches, bends and smears through time (still things stay normal).
**way** sets which way time runs: top → bottom, bottom → top, left → right, right → left, centre out or edges in.
The edge where time starts is *now*; the far edge is the oldest frame. **delay** sets how far back the far edge
reaches. **time** sets how long the memory is, 0.5–5 seconds (it starts filling again when you let go of the
slider; longer memories use slightly smaller frames to save memory). **slit** sets the slit height: at *smooth*
time blends continuously; slide it up and the picture is cut into hard bands, each showing one moment.
**⇄ Flip** switches camera, **⤓ Still** saves a PNG, **● Rec** records a video.
The **🔇 / 🎙 / 🎧** button slit-scans the sound as well: the mic is split into 16 frequency bands and each band is
delayed the way a line of the picture is. With top/bottom ways, pitch is the vertical (highs at the top); with
left/right, the bands are spread across the stereo field and delayed by where they sit; centre out / edges in go
by distance from the middle of the spectrum. **time**, **delay** and **slit** shape it too (slit gives stepped echoes).
🎙 = sound on and recorded with ● Rec but not played; 🎧 = also played live (use headphones, or the speaker feeds the mic and howls). Settings are remembered.

## Hand theremin

**Hand theremin** plays a note from your hand in the air, through the front camera (hand tracking runs on the phone,
nothing is uploaded). The **index fingertip's height** is the pitch; **opening thumb and index** apart makes it louder
(pinch them shut for silence); moving your hand **left or right** darkens or brightens the tone. The lines on screen
are the notes. **wave** (sine, triangle, saw, square), **scale**: smooth glide, or snap to chromatic, major, minor,
pentatonic or blues (in C); **range** 1–3 octaves from a low note of C2, C3, G3 or C4; **vib** (vibrato) and **echo**.
**● Rec** records the screen with the sound. Turn the silent switch off on an iPhone to hear it.

## Cassette mangler

**Cassette mangler** plays a sound off a virtual worn-out tape. **● Record** from the mic (up to 30 s, tap again to
stop) or **📂 Load** a sound or video (the first minute is used; if the phone can't unpack a video's sound directly, it plays the
video silently and listens to it, which takes as long as the clip). Quiet recordings are brought up to full level before the tape gets them. It loops while you play with:
**speed** (0.5–1.5×, slower is lower and longer), **wow** (slow seasick pitch wobble), **flutter** (fast shimmer),
**chew** (crinkled tape: dropouts, stutters and pitch sags), **age** (duller, hissier, more saturated),
**⇆ Backwards**, and **🎲 Re-chew** (the chews land somewhere new). **⤓ Save WAV** saves the mangled sound.

## Room tone

**Room tone** turns a few seconds of a place into an ambient drone. **● Record** 5, 10 or 20 seconds of the room
(a café, rain, traffic, a fridge) or **📂 Load** a sound. It loops seamlessly, slowed down, with an octave-down copy
(**depth**), an octave-up copy (**shimmer**), a long reverb (**space** 1–12 s, **wet**), **warmth** (rolls off the top)
and **breathe** (a slow swell). **slow** goes from normal speed down to 1/8. **⤓ Save WAV** renders 30 s, 1 or 2 minutes
of the drone with a fade in and out. Turn the iPhone silent switch off to hear these.

## Cut-up machine

**Cut-up machine** does the old scissors trick on text. Paste anything into the box (or tap **¶ Sample**), pick how
to cut it, and **✂ Cut up** gives new lines as paper strips:

- **into scraps**: 2–4-word scraps pulled from anywhere and stuck together,
- **into words**: single words, shuffled,
- **lines in half**: the front of one sentence with the back of another,
- **fold-in**: the page folded in half down the middle, so each sentence runs into the one halfway down the page.

Tap a strip to **keep** it (it turns yellow and stays put when you cut again). **⧉ Copy** copies the strips.
The text, method and kept strips are remembered.

## Video stacker

**Video stacker** on the start screen layers your own videos (or photos) with the double exposure blender.

- Pick a **bottom layer** (it sets the picture's shape), a **second layer** and an optional **third**. Photos work too.
- **Length**: the bottom layer's, the longest (shorter ones loop) or the shortest. **Sound from**: one layer, or none.
- The same controls as double exposure: both blends and strengths (including the dark modes), **⇅ Swap**, and
  **🎞 Finish** with tone, contrast, grain, plate marks, vignette and the looks. The settings are shared with double exposure.
- **▶ / ❚❚** plays and pauses (the preview loops), the slider scrubs. **● Render** plays it from the start and saves
  a video with the sound; **■ Stop** ends it early. **⟲ Files** picks different videos.
- The layer you hear leads: playback follows it and it is never jumped, so its sound plays clean; the other layers
  follow it. Its sound only goes through the audio engine once you render (to record it).

- **⚡ Resync glitch** (next to the scrubber): the old wobbly playback on purpose. The layers keep snapping back
  to a wall clock, sound included, so the audio skips, stutters and repeats like a scratched CD, and renders that way. Remembered.

## Editor

**Editor** is a small nonlinear editor for putting the drawer's clips and sounds together (save them from the other
tools, then add them here).

- **＋ Add** videos, photos and sounds (several at once). They land at the playhead: pictures on **V1** (or **V2** if V1
  is taken there), sounds on **A1** (or **A2**). Photos start at 3 seconds.
- The playhead stays in the middle; **scroll the timeline to scrub**. **zoom** stretches the timeline.
- **Tap a clip** to select it. Then drag its middle to move it (up or down to the other track of the same kind), or
  drag its **yellow ends** to trim. Clips snap to each other's edges, the playhead and 0, and never overlap on a track.
- **✂ Split** cuts the selected clip at the playhead, **⧉ Copy** puts a copy right after it, **🗑** removes it.
  **fade** fades in and out; **volume** (0–200%) for videos and sounds; **fill / fit** for pictures.
- **V2** sits on top of V1 with a **blend** (normal, screen, multiply, overlay, lighten, darken, difference, add,
  colour burn) and **opacity**.
- **9:16 / 16:9 / 1:1 / 4:5** sets the shape. **● Export** plays the edit through in real time and saves it as a
  video with all the sound mixed in (keep the screen open while it runs).
- The edit and its files are kept on the device (in the browser's storage), so it's still there next time.
  **New** clears it.
- **Send to editor**: whenever any tool saves a video, photo or sound (● Rec, ⤓ Still, ⤓ Save, ● Render…), a
  **🎬 Send to editor** pop-up appears for 10 seconds; tap it and the file also goes on the end of the editor's
  timeline (pictures on V1, sounds on A1). Cassette mangler and Room tone also have a **🎬** button that sends the
  sound straight over without saving a file.

Videos play their pictures muted and their sound from a decoded copy scheduled on the audio clock (an iPhone pauses a
video when another with sound starts); the timeline follows the sound, and the pictures follow the timeline.

## Detective

**🕵️ Detective** is a cold-case game. Each case is generated: a victim, a year (1968–2003), a scene, a cause of death,
four persons of interest and two witnesses, some of them dead by now. One of the four did it. The others are built to
mislead: one left DNA at the scene and lied about visiting, one lied about where they were to hide a secret, one had a
motive but was at work.

You have 40 days. **Box**: examine the case file, scene photos, letter, financial and phone records (free); send the
scrapings or glass, the weapon, a cigarette butt and the letter to the lab (days each); compare profiles with samples
(2 days). **People**: visit anyone alive (1 day, four questions): where they were, what they drove, who had it in for the
victim, ask for DNA, prints or a writing sample (the guilty refuse; you can bag their coffee cup), confront them with a
fact (the innocent explain themselves and their alibi checks out; the guilty get rattled), or press for a confession
(too early and they lawyer up). **Notebook** sorts every fact by person as motive, opportunity, proof, alibi or note.
**DA**: pick a suspect and the facts; she wants a motive, opportunity and something physical or an eyewitness, and won't
touch anyone with a confirmed alibi. Charge the wrong person and they're acquitted at trial. Each ending reveals what
really happened.

## Quotes from history

727 quotes from historical and present-day figures from across the political and cultural spectrum (presidents and prime ministers of left and right, activists, business and tech founders, athletes, musicians, comedians, artists), in twelve groups: leaders and rulers, dictators and tyrants, rebels and activists,
philosophers, writers and poets, scientists, artists and entertainers, commanders and warriors, religious figures,
explorers, killers and criminals, and everyone else. Famous quotes are often misattributed: the ones that are widely
credited but disputed or unproven are marked *(attributed)*.

- **Writing prompts** (and short film prompts) have an **Opening quote** line and a **Quotes** setting to pick the group;
  changing it rolls a quote onto the card.
- **Script writer**: the Title tab has an **Opening quote** with a group picker and **🎲 Random quote** (or write your
  own); it's printed centred at the top of page one, before the first scene. In a scene, **❝** next to Add puts a quote
  in the composer: as a TITLE CARD for action, or as the line itself for a character.

## Script writer

**✍️ Script writer** on the start screen writes a screenplay one part at a time, with tabs along the top:
**Title** (title, writer, logline, genre, format, draft date, contact, private notes), **Cast** (type a name and press
return; tap one for age, description, what they want and their secret or arc; line counts shown), **Places** (each
location once, with INT./EXT. and notes, so headings stay consistent), **Scenes** and **Read**.

In a scene you pick INT./EXT., the place (or make a new one) and the time, which builds the heading; fill in *what happens*,
*why it matters* and *props, sound, shots*; and mark who's in it. Then write in the composer at the bottom: tap **Action**,
a character's name (with an optional parenthetical) or **Transition** (with one-tap CUT TO:, DISSOLVE TO: and so on) and
press return to add. After a line of dialogue the other speaker is picked for you, so back-and-forth is quick. Every block
stays editable, can be moved up or deleted; scenes can be reordered, duplicated and stepped through with ◀ ▶.

**Read** lays it out as real pages in the industry format: US Letter, Courier 12pt (10 characters an inch, 6 lines an inch,
54 lines a page), margins 1.5" left, 1" right, top and bottom; action and headings at 1.5", dialogue at 2.5" (35
characters wide), parentheticals at 3.1", character names at 3.7", transitions flush right; scene numbers in both margins,
page numbers top right from page 2, a title page. Dialogue that runs over a page breaks with (MORE) and NAME (CONT'D); a
heading is never left alone at the bottom of a page and a transition doesn't start one. Pages are drawn full size and
shrunk to fit the screen (🔍 shows them larger, scrolling sideways); the page count is the real one, about a minute of screen time each.
Characters appear in capitals with their age the first time they're mentioned. **⧉ Copy** and **⬇ Save** give Fountain text (a `.fountain` file opens in Highland,
Fade In, WriterDuet and Final Draft); **🖨 Print / PDF** prints just the script with standard margins. **📚** lists your
scripts (new, open, duplicate, delete); they're kept in this browser. **💾** (top bar, or *Save this script* / *Back up all* in 📚) saves a
`.pmscript` file with everything in it (cast details, places, notes, scenes); on iPhone the share sheet opens, choose
*Save to Files*. **📂 Open from phone** (in 📚) loads it back; a script that's already there is replaced or kept alongside.
The script list shows whether each one has changed since its last save. From a short film prompt, **✍️ Write this script**
starts a new script with the premise, genre, lead and the whole prompt in its notes.

## Writing prompts

**🎬 Short film prompts** (its own card on the start screen, or *Kind → short films*) builds a brief for a short you
can actually shoot. **Format** (micro short, festival short, one-take, silent, screenlife, mockumentary, found footage,
vertical, 48-hour challenge and more), **Runtime** to match, and a **Genre**; then, up to *Detail*, creative lines: premise,
lead, physical trait, key prop, how it opens, how it ends, the turn, a visual motif, tone, theme, words to use and a writing
time (about 9 minutes a page). Below a red line come the **⛓ Restrictions**, as many as the *Restrictions* setting (none,
one, some, strict, all of them): budget, cast, locations, camera, sound, structure, when it happens, and a house rule.
Restrictions that contradict each other (a single take with a 12-shot limit, one room with golden-hour exteriors, one
actor with an ensemble) are rerolled. Lock, reroll, Back, Copy and the timer work as usual.

**Writing prompts** on the start screen: press **🎲 Randomise** for a writing brief.

- Always: **form** (short story, flash fiction, micro story, monologue, one-scene script, radio play, sonnet, villanelle,
  haiku sequence, song lyrics, story in text messages, diary entries, fake encyclopedia entry…), a **length** that fits
  the form (words, lines, pages, minutes aloud, messages…), and a **genre**.
- Then extras, as many as **Detail** says (light 2, medium 4, rich 6, everything): character (one description at most: "a dog",
  "a nervous postman", "a night-shift paramedic who needs to get home", a secret, a quirk, a pair, or a villain: hitmen,
  con artists, poisoners, forgers and other nefarious types), genre casts: with **Cast: fits genre** and a niche genre rolled, every character is an archetype from it (science fiction:
  a ship's AI, a time traveller…; cyberpunk: a netrunner…; folk horror: a May Queen…; western: a card sharp…), and rerolling
  the genre brings a new one; **Cast: random** draws from every cast and the general pool, whatever the genre; a physical trait for them (65 to draw from: a gold front tooth, a
  limp, a voice like gravel…; it only appears alongside a character), setting (place and time), an object that must appear, voice / point of view, tone, a constraint, a first
  line, theme, how it ends, three words to use, and a time limit.
- Pool sizes: 64 forms, 40 genres, 36 genre casts of 30+ each, 65 physical traits, 60 objects, 50 places × 35 times,
  45 constraints, 40 first lines, 40 themes, 35 tones, 30 voices, 30 endings, 3 words per prompt from 500 (250 of the best-loved, most satisfying
  words in English, like petrichor and mellifluous, and 250 of the most disliked, like moist and phlegm); the time limit fits the length (about 25 words a minute for prose, slower for
  poem lines, ~8 minutes a script page), nudged a little either way;
  characters are built from 30+ jobs, adjectives, needs, secrets, quirks, pairs, villain jobs and villainous deeds.
- **Kind** narrows the form to prose, poems, scripts or odd forms.
- **🔒** keeps a line when you randomise; **↻** rerolls just that line. **← Back** goes to the previous prompt,
  **⧉ Copy** copies it as text, **⏱** runs a countdown (the prompt's time limit, or 15 minutes).

## Glitch routing (🎚)

Sound and picture glitch each other. The 🎚 panel connects **signals** to **targets**:

| Signals | Targets |
|---|---|
| loudness, bass, mids, treble, beat (from the sound) | mosh strength, residual bleed, bloom, keyframe, block crunch, color bleed, RGB split, corruption, pixel sort, scanline tear, motion arrows |
| motion, picture change (from the motion source) | sound shoves pixels (each frequency band pushes a strip of the picture) |
| bright px, dark px, saturated px (how much of the picture on screen is bright, dark or colourful) | sound stutter, sound freeze, sound crunch, tape slow, reverb, delay, chorus |

**Sound strength** (in 🎚) sets how hard the sound shoves pixels, separately from the main
Strength. When a song is the motion source in video mosh, the timeline's strength curve drives it.

Colour code: **🔊 yellow = sound**, **🖼 pink = picture** (the route dropdowns are grouped and marked the same way), in the signal meters, the route boxes and the sliders.
Each route has a stripe in the colour of what it changes: pink when sound (or motion) changes the picture,
yellow when the picture (or the sound) changes the sound.

Pick a **preset** (bass smear, beat cuts, beat bloom, sound shoves pixels, motion stutter,
motion tape, bass split, beat corruption, loud crunch, vhs wobble, beat arrows, beat tear, loud melt, bright reverb, dark delay, colour chorus,
picture plays the room, self glitch, chaos) or build your own routes. Each route has an amount slider.

- **Listen to**: auto uses the soundtrack in video mosh; with the cameras it uses the music file
  if one is loaded, otherwise the microphone (switched on only while something needs it).
- **Music**: load a song to play along. It can drive the mosh, gets glitched, and is recorded.
- **Test tone**: ∿ Sine (A3), ♪ Bass (A1, warm saw) or ♫ Chord (A major). A steady sound that goes through the same
  glitches and effects as music, so you can hear what the picture does to it. Tap again to stop. It's recorded too,
  and while it plays "auto" listens to it instead of the mic.
- **🖼 Sonify** (next to the test tones): the picture becomes the sound, like a spectrogram played back. Each of 48
  rows is a pitch (top = high, bottom = low), brightness is loudness, and a yellow playhead reads the picture left to
  right (**scan time** 0.5–10 s). **Drone** plays the whole picture at once instead. **Notes** snaps the rows to a
  scale (pentatonic by default) or leaves them free. It reads the finished picture, mosh and effects included, and the
  sound then goes through all the sound glitches and effects like the tones do. In video mosh it's a **Sound from**
  option. The playhead isn't recorded; the sound is.
  **Sonify view** shows the picture as the spectrogram being played: the exact 64 × 48 grid, coloured black → purple
  → orange → yellow by loudness, with the column under the playhead glowing. Or blend it over the picture, or turn it
  off. The view is recorded; the sound and the signals still read the real picture underneath.
- **Filter**: low-pass (muffle), high-pass (thin) or band-pass (telephone / wah), with **cutoff**, **resonance**
  (a singing peak) and **auto sweep** (a wobble on its own). **Filter cutoff** is a route target, so the picture can
  sweep it: presets *light opens filter*, *motion wah*, *height sweeps filter*.
- **Pan**: left/right, and **pan follows** the movement or the light across the picture (left ↔ right), or ping-pongs
  on the beat, by **pan width**. Use headphones to hear it.
- New "where" signals: **motion ← →**, **motion ↓ ↑** (where the movement is) and **light ← →** (where the light is).
- **Hue plays pitch**: the picture's main colour picks a note, added to Pitch (which sets the root). Red = the root,
  then round the colour wheel a semitone per 30°: orange +1, yellow +2, green +4, cyan ±6, blue −4, magenta −2.
  Snap it to chromatic, major, minor or pentatonic. **Hue pitch spread** stretches the wheel (2 = two octaves) or
  squeezes it towards the root. Grey or black-and-white pictures hold the last note. In video mosh it follows the
  In/Out sections.
- **Reverb, Delay, Chorus** set base amounts of each sound effect; routes add on top. They apply to the
  music, soundtracks and mic: what you hear and what's recorded or rendered.
- **Pitch** shifts the sound up or down by up to 5 semitones: what you hear and what's recorded or rendered.
- **Bloom & Key** also freeze / clean the sound (on by default).
- In video mosh, the sound is only glitched inside the In/Out sections, like the picture.
- In video mosh the motion source can be **a song** instead of a video: the sound alone moshes the picture.
- **Live self-glitch**: with the cameras and no music loaded, the mic drives the mosh while the
  camera's motion glitches the mic, and the recording gets the glitched mic. The **self glitch**
  preset sets this up.
- The mic is only played through the speaker if you turn on **Hear the glitched mic** (use
  headphones). "Record sound" in ⚙ decides whether it's in the recording; it can drive the mosh either way.

Signals adapt to the material (each is measured against its own recent range), so quiet and
loud tracks both pump.

## Hand gestures (✋)

Your hand can be a trigger. In 🎚 routes, pick a **✋ from your hand** source (cyan):

| Source | What it is |
|---|---|
| ✋ open palm · ✊ fist · 👍 thumbs up · 👎 thumbs down · ✌️ victory · ☝️ pointing up · 🤟 love you | on (1) while you hold the pose, fades out when you drop it |
| 🤏 pinch (finger gap) | 0 with thumb and index touching, 1 spread wide: a knob in the air |
| hand openness | 0 fist, 1 fingers spread |
| hand ↓ ↑ (height) · hand ← → | where your hand is in the frame (as you see it on screen) |
| hand in view | 1 while a hand is visible |
| 1 · 2 · 3 · 4 · 5 fingers up | on while you hold up exactly that many fingers (thumb counts) |
| finger count (0–5) | a smooth control: fist 0, open hand 1 |

Presets: **hand gestures** (✋ → black & white, 👍 → pixel sort, ✌️ → RGB split, ✊ → keyframe,
☝️ → bloom, 🤟 → corruption) and **hand controls** (pinch → strength, height → filter, left/right → chorus,
openness → block crunch) and **finger count** (1 → RGB split, 2 → pixel sort, 3 → low pass, 4 → high pass,
5 → black & white). New targets: **black & white**, and two sound filters, **low pass** (muffles, down to 150 Hz)
and **high pass** (thins out, up to 2.5 kHz); at 0 they're wide open.

- It uses Google's MediaPipe gesture recognizer, running on the phone in a background worker
  (no server; nothing leaves the device). The files (~10 MB, in `vendor/`) load the first time a hand
  route is used and are cached after that. It only runs while a hand route exists, about 10 times a second.
- A hand route **takes over** what it controls: that effect's own slider is ignored, so with no hand in view it's 0
  (pinch → strength: no mosh until you pinch open). Pinch, openness and position fade back to 0 over a second when your hand leaves.
- **Hands seen by** (🎚 → hands): the motion camera/video, or the front or rear camera.
- The cyan pill under the 🎙 pill shows what it sees (e.g. "👍 thumbs up · 🤏 72").
- Needs a reasonably lit, clearly visible hand; 🎲 never adds hand routes.

## Remembers your settings

Every setting in ⚙, ✨ and 🎚 (plus mirror, record-sound, listen-to and the video mosh options) is
saved in the browser as you go and comes back when you reopen the app. The timeline and loaded
files are not kept.

## Global presets (★)

**Starter looks** at the top of ★ are tuned starting points: classic melt, soft ghost, p-frame chunks,
slow bloom, vhs dream, neon smear, beat cuts, glass wash, vector field and broken signal. Each one sets everything in ⚙, ✨
and 🎚 (and turns the mosh on); ↶ undoes it. Tweak from there and save your own.

Found a good look? Name it and tap **★ Save**. A preset stores everything in ⚙, ✨ and 🎚
(every slider and dropdown, the routes and the Bloom/Key sound link) **and the buttons and switches**: Mosh on/off,
⇄ Flip, Same cam / Same video, the test tone or Sonify, mirror, record sound, listen to, and the video mosh
picture/sound options. Loading one switches the cameras to match in one go. Not saved: the video mosh timeline,
your files, and "Hear the glitched mic" (left off so a preset can never start a howl). Tap a saved preset to load
it in any mode. Saving never overwrites: a name that's taken gets a number added ("gold 2").
To change a preset on purpose, load it, adjust, and tap **↻ Update** (it asks first).

Presets live in the browser. Safari can clear a site's saved data if you haven't opened it for a
while, so use **⤓ Export** to keep a backup file and **⤒ Import** to bring presets back (or onto
another device). Imported presets with a taken name get a number added; exact copies are skipped.

## Run it

Camera access needs HTTPS (or `localhost`). Any static host works, e.g. GitHub Pages,
or locally:

```sh
python3 -m http.server 8000   # then open http://localhost:8000
```

## Controls

| Control | What it does |
|---|---|
| Mosh on / off | off: a clean, live picture with only the artifacts, sound triggers and sound effects. With the cameras that's one live camera (⇄ Flip picks front/rear), even on phones that can't run two |
| ⟲ Key | keyframe: reset to a clean front-camera image |
| Bloom (hold) | keep re-applying the current motion vectors |
| ⇄ Flip | swap cameras: front motion moshes the rear image (in snap mode: rear still, front live) |
| Same cam | take a still and mosh it with the **same** camera's motion; ⇄ Flip picks front or rear and turns into a split button: **Front** lights yellow, **Rear** lights purple |
| Same-cam time lag (⚙) | in Same cam (or with a lone camera) the picture is the camera itself N seconds ago (0–4 s) instead of a still, moshed by the live motion: an echo of yourself bleeding through. 0 = the still |
| 📸 Resnap | grab a new still (snap and same-cam modes) |
| ● Rec / ⤓ Still | save a video (mp4/webm, with mic sound; turn off in ⚙) or a PNG. Music playing in the app keeps playing when the mic switches on. On iPhone the mic does pause music in *other* apps; turn off Record sound, load the song in 🎚 Music, or start the mic and then resume Spotify from Control Center |
| 🎙 pill (top right) | sound-driven routes (bass, beat…) don't open the mic by themselves: a yellow **🎙 off · tap to listen** pill waits for a tap, so opening the app doesn't pause Spotify (turn on ⚙ **Start the mic by itself** to skip that). Tap the green pill to switch the mic off again. While the mic is on it shows **live** with a level bar, or red **muted by iOS / silent / stopped** when iOS has taken the mic away (e.g. after you resume another app's music). Tap it to reconnect the mic |
| tap the picture | hides all the controls for a clean full-screen view; tap again to bring them back (with a panel open, a tap just closes it) |
| ∅ | clear all effects: mosh off, artifacts, reverb/delay/chorus, pitch and routes all zeroed. ↶ undoes it |
| 🎲 / ↶ | randomize the effects (mosh settings, artifacts, sound strength, 1–3 random routes); ↶ steps back through earlier rolls |
| ★ | save and load global presets |
| 🎚 | glitch routing: sound ⇄ picture |
| ☰ | back to the start screen |
| ⚙ | strength, residual bleed, heal, auto-keyframe, block size (4 finest · 8 fine · 16 chunky), search range |

## Camera modes

Not every phone/browser can run both cameras at once, so the app picks a mode on start:

- **dual**: both cameras live (works on some Android phones in Chrome).
- **snap**: the browser can only run one camera at a time (e.g. Safari on iPhone).
  It takes a still from the front camera, then runs the rear camera live as the motion source.
  ⇄ Flip reverses it. Add `?snap` to the URL to force this mode.
- **self**: only one camera (most laptops): the camera moshes itself.

Running both cameras live on every device would need a native app
(iOS `AVCaptureMultiCamSession`, Android CameraX concurrent cameras).
