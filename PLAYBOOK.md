# Mal Final: autopilot (scheduled task)

Goal: the next 3 slots (~24 h) must ALWAYS have a short scheduled (Buffer for YT/TikTok/IG + Zapier for the Facebook page; see PUBLISHING ROUTES). USER RULE 18 Nov: 3 VIDEOS PER DAY NO MATTER WHAT — two runs/day (05:47, 14:47); never leave a slot empty if any finished video with QA ≥ 70 exists.
**Rhythm: 3 videos per day** (user decision, 11 Nov evening): **Mon–Fri 12:00, 18:00, 20:30 · Sat 11:00, 17:00, 20:00 · Sun 09:00, 13:00, 19:00**. Target: get each video as close to 10 as possible.
Each video passes through a **pre-production filter** (self-review against the real metrics).

## ★★ v5 NOTICIAS (user decision 22 Dec 2026) — overrides EVERYTHING below: niche, style, engine, length, schedule
The "muertes absurdas" niche is RETIRED (30 days: TikTok 110–300 views, IG mostly 100–300, avg watch 8–15 s of 65 s). New channel content = **real news that is odd, funny or jaw-dropping** (world + Mexico), general audience (not childish), **2 videos/day: 12:00 and 19:00 Monterrey**.
> **STATUS 22 Dec 18:20: user said the collage pilot "casi no se entiende". Three simpler styles delivered with the same story (`engine5/alt/`: toy = 3D, chat = recreated group chat, cine = photoreal IA images + depth 2.5D). WAITING for the user's pick; the pilot was moved to draft in Buffer. Rule learned: ~120 words in ~47 s (atempo 1.03), one idea per sentence, no jargon or secondary figures, whole-phrase captions with the current word highlighted.**

### 1. News research (every run, real research, not from memory)
- WebSearch 4–6 queries (es + en, `extended`): insólito/curioso/viral de hoy, odd news (UPI Odd News, AP Oddities, BBC), ciencia/tecnología sorprendente, México (Infobae MX, El Universal, Milenio). Published in the last **48 h** (max 72 h).
- List 6+ candidates in `work/NNN/research.md`, score 1–5 each: sorpresa en 1 frase · giro · imagen visual clara · lo entiende cualquiera · da ganas de comentar. Pick the best; alternate topics (never 2 of the same theme in a row) and alternate Mexico/world. Check `state/posts.json → news` to avoid repeats.
- **Verify**: read ≥ 2 independent outlets (web-fetch agent). Every number/quote in the script must be in a source. If outlets conflict or only the company/government claims it, SAY SO in the video ("por ahora solo lo dice…"). Label unknowns; never invent quotes, names or details.
- NOT allowed: victims' recent deaths/violent crime as humour, mocking private people, naming private individuals, gossip/accusations without a ruling, partisan takes, health claims without a source, anything where the only source is a viral post. No AI likeness of real people: use props, generic people or monitor-heads. No real logos.
### 2. Script (45–55 s, 115–150 words, 14–18 lines)
Line 1 = the absurd fact in ≤ 12 words, present as a story. Line 2 = tiny twist (2–4 words). Then "No es broma" + who/when. Short spoken Mexican Spanish, zero newsreader tone, one joke every ~10 s, one turn ("y aquí deja de dar risa" / "pero falta lo peor"; vary the wording), honest caveat, last line = question with two sides. Numbers in words; respell foreign names for the voice (Ópen ei ai, Chat yi pi tí) and map them back in `DISP` (captions).
### 3. Style = engine5 "COLLAGE EDITORIAL"
B/W halftone photo cut-outs with white scissor rim over flat red `#F03A22`, blue `#1F3FD6`, yellow `#FFE100`, pink, ink; Archivo ultra-condensed headlines, paper-strip captions, torn-paper transitions, stamps, highlighter, marker; cut-outs move on 12 fps steps, camera at 30 fps. Humans' heads can be replaced by objects that ARE the subject (monitor-heads for AI; e.g. a coin, a ball, a fish): it is the channel's signature. Reference: `engine5/examples/boda_ia/` (copy structure and helpers, NOT the sets/jokes). Every line = 1 shot with a visible action; ≥ 12 distinct sets; change background colour every shot; photo in frame at all times (no empty flat frames); one dark/quiet moment.
### 4. Steps
```
setsid nohup bash engine5/setup.sh > setup.log 2>&1 &      # ~10 min, wait for SETUP_OK (creates swap; never run gen.py without it)
D=$(bash engine5/new.sh NNN); cd $D                         # library cut-outs (crt, groom, bride, office1-3, emp, chip, cake, pram, guitar, typew, lever, arch, servers, router=globe) already in web/a
# script.txt, then:
HF_HUB_OFFLINE=1 qenv/bin/python tts/qwen_voice.py script.txt full.wav       # ~8 min, ALONE (memory)
HF_HUB_OFFLINE=1 ONEDNN_PRIMITIVE_CACHE_CAPACITY=8 imgenv/bin/python gen.py prompts.json img   # ~90 s/image, 10-14 new images, background+setsid, ALONE
python3 split.py script.txt full.wav frases && python3 assemble.py '{"5":0.12,...}' && python3 qa/words_gen.py . && cp words.json web/
imgenv/bin/python prep.py && bash assets.sh                  # prep.json: cut=[x0,y0,x1,y1] to drop heads (~.15), solid:false for see-through objects
# web/scene.js + audio.py (score with FluidSynth, sync hits to words), python3 audio.py
bash still.sh 0.03 2 4 ...                                    # one still per shot -> s.jpg; look, fix crops/overflow (camera zoom pushes text out: keep text ≤ 860 px wide)
node render.mjs frames 0-9999 1080 && bash finish.sh          # ~3 min
```
- Prompts: one object/person per image, "isolated on plain white background, studio photography, front view, full body". LOOK at each cut-out (`look.py out.jpg name…`): discard bad hands/anatomy, draw those props in vector paper-cut instead (see `plugOut`).
- Audio check: transcribe the FINAL mix with whisper; every line must be understood (music hits must not land on a word).
- QA before scheduling: contact sheet out/qa.jpg, 45–58 s, −14 ± 1 LUFS, no cropped text, facts re-checked against sources, sources line on screen.
### 5. Publish
- mp4 → `main` as `NEWS-YYYYMMDD-N.mp4` (clone/push via nuncaverso-sketch URL, see PUSH ROUTE). TikTok + Instagram at the slot; YouTube only 1 per rolling 24 h 15 min → give it to the 19:00 video at 19:05 if it fits. isAiGenerated true everywhere, notifySubscribers false.
- Copy: hook line + question + "Fuente: medio 1, medio 2" + "Animación hecha con apoyo de IA." Hashtags TT: #noticias #noticiascuriosas #noticiasvirales #sabiasque + 1 of the topic. IG same + "Mándaselo a quien no te va a creer 👀". YT: title ≤ 55 chars, 1 emoji, #noticias #shorts. Never use "Muertes absurdas".
- Facebook via Zapier only if the connector is present (needs reconnection since Dec).
- Record in `state/posts.json → news[]`: {file,title,story,topic,sources,slot,buffer_ids,fb_id,qa}. Every Monday read Buffer metrics (`includeMetrics`) of the news videos and write 5 lines of what worked at the top of `state/insights.md`.

## ★ v4 SYSTEM (user decision 22 Nov) — overrides EVERYTHING below about style, engine and voice
User approved (Reichelt, VID-034): "el video quedó perfecto" + voice "Qwen 1 Cálido Narrador". Every new video uses ONLY this:
- **Style = engine4** (`engine4/`): everything (sets, props, people, fx) drawn in ONE flat-cartoon vector language in canvas 2D — no AI photos, no Blender, no three.js, no engine2/engine3. Animated backgrounds (clouds, birds, smoke, wind, crowd breathing), parallax layers, eased/follow camera, impact shake, sub-frame motion blur, jointed rig with blended poses. The death is NEVER shown: cut to crowd reaction / dust / hat.
- **Voice = `tts/qwen_voice.py`** (Qwen3-TTS-1.7B-Base cloning the synthetic `tts/ref_narrador.wav`; not a real person). Do NOT use chatterbox/gen_blend any more.
- Reference implementation (copy its structure, NOT its sets): `engine4/examples/reichelt/{scene.js,script.txt,audio.py}`.

### v4 setup (fresh container, ~10 min, needs ~7 GB disk)
```
python3 -m venv qenv && qenv/bin/pip install -q qwen-tts soundfile
qenv/bin/pip install -q --force-reinstall --no-deps torch==2.11.0+cpu torchaudio==2.11.0+cpu --index-url https://download.pytorch.org/whl/cpu   # qwen-tts pulls a CUDA torch; this fixes it
qenv/bin/python -c "from huggingface_hub import snapshot_download as s; s('Qwen/Qwen3-TTS-12Hz-1.7B-Base')"   # 4.3 GB; on HTTP 429 wait 5 min and retry
pip install --break-system-packages -q faster-whisper soundfile scipy; npm i --prefix engine4 puppeteer-core@25.16.0   # Chrome at /usr/bin/google-chrome
```
### v4 production (per video; ~25 min wall, mostly waiting)
1. `mkdir -p work/NNN/{web,audio}`; write `script.txt`: 20 lines, 180–200 words, Mal Final structure (hook line = contrast, re-hooks, payoff, last line = question). Numbers and years IN WORDS ("mil novecientos doce"); respell foreign names how they sound in Spanish (Eiffel→"Éifel").
2. Voice: `HF_HUB_OFFLINE=1 qenv/bin/python tts/qwen_voice.py script.txt full.wav` (whole script in ONE call, ~6–9 min) → `python3 tts/split_phrases.py script.txt full.wav frases` (match ≥ 0.9) → `python3 engine4/assemble_voice.py '{"<i>":<pause s>}'` (from inside work/NNN; extra pause after the climax line) → `python3 qa/words_gen.py .` → `python3 qa/captions_bolos.py .`. Duration must be 62–75 s: if > 75 add `atempo=1.04` to the filter in assemble_voice; if < 62 lengthen the script.
3. `web/scene.js`: new sets for the story, built ONLY from `engine4/web/engine.js` primitives (person+pose/mixPose, L parallax, camPath/camTo, shakeAt, handheld, building, tree, lamp, tower-style helpers, puff, speedLines, wind, txt…). One shot per line (split long lines in 2), ≥ 6 sets, every shot has a visible action that matches the line, camera follows moving subjects, characters never cropped. Copy web/index.html + fonts from engine4/web, timing.json from step 2.
4. Stills check (cheap): `node engine4/render.mjs st "$(python3 -c "print(','.join(str(i) for i in range(10,2300,24)))")" 360 && python3 engine4/sheet.py st 16`, look at st_sheet.jpg ONCE, fix framing/crops, then render `node engine4/render.mjs frames 0-<FRAMES-1> 1080` (~0.08 s/frame).
5. Audio: copy `engine4/examples/reichelt/audio.py`, keep the synth/mix functions, rewrite only the music sections + SFX cues for the new shots → `python3 audio.py web/timing.json voice/voice.wav audio`.
6. `bash engine4/finish.sh` → out/final.mp4 (+ out/qa_sheet.jpg). Delete frames/ after (disk).
7. Publish as below (raw URL host is now **hectro00/malfinal-media**; old URLs redirect). AI labels as always.

## v3 SYSTEM (user audit, 17 Nov) — overrides anything below that contradicts it
Real data (Buffer, 17 Nov, 16 videos): views are flat (YT ~1.1–1.8k, TikTok 0.6–2.3k, IG 1.3–3k), nothing breaks out. **TikTok average watch 8.5–19.5 s of 62–75 s; IG 19–32 s**; shares ≈ 0, comments 0–2. → The problems are (1) the first 2 s (most people leave at once), (2) the middle (story *told* by a narrator over people standing, not *shown*), (3) no reason to comment/share/follow, (4) same copy on every platform, (5) robotic voice (user).
1. **Voice v3** (implemented in `tts/gen_blend.py` + `engine/assemble_voice.py`): expressive (exaggeration 0.8/0.9, cfg 0.5, temp 0.75), no tempo lift, word tails kept with a soft fade, subtle room. Don't change these back.
2. **Hook v3** — frame 0 is the payoff IN MOTION (the object hitting/falling/flooding, a shocked face mid-reaction) + a 2–4 word on-screen text readable on mute + a hit SFX in the first 0.3 s. Line 1 ≤ 9 words with the contrast. Line 2 = the open loop ("y lo que pasó después es peor"). `qa/score.py` gates the hook length.
3. **Show, don't tell** — `plan.md` must give every line a VISIBLE ACTION (someone doing something, an object moving). ≥ 50 % of shots with action; never 2 consecutive shots from the same set + angle; ≥ 3 sets per video; one visual gag per video. Characters standing and talking is the exception, not the rule.
4. **Structure** (62–75 s, user rule): 0–2 s payoff tease → 2–8 s who/where in one line → build-up with 2 re-hooks ("Pero eso no fue lo peor", "Y aquí todo salió mal") each on a new set → payoff in the last 8–10 s → final line loops to frame 0 + a question that invites a comment (said as the last line OR shown as end text: "¿Tú habrías…?").
5. **Finish** with `SERIES=N HOOK="LÍNEA1|LÍNEA2" PUNCH=1 bash engine2/finish2.sh ...` (series tag, big mute-readable hook text for 2.6 s, punch-ins on long phrases).
5b. **Series identity**: every video shows the tag "MUERTES ABSURDAS #N" (N = video number) for 1 s at the start corner and on the end frame; titles keep the CAPS keyword + one emoji. This gives a reason to follow ("es una serie").
6. **QA 1–100**: `qa/QA_RUBRIC.md` + `python3 qa/score.py out/final.mp4 PROJ`. 90+ publish, 80–89 small fixes, 70–79 one fix round and re-score, < 70 or a failed gate → do NOT publish (pendiente). Save `qa_report.json` and the total in `state/posts.json → qa100`.
7. **Per-platform copy** (step 7): see "Copy v3" in step 7.
8. Facebook goes through Zapier (every short that went out on the other networks, max 2 per run, oldest first; see PUBLISHING ROUTES). YouTube shorts 014–016 show ~0 views in Buffer (unexplained; the user must check them in YouTube Studio): if the next 2 YouTube posts also stay < 20 views after 24 h, write it in the summary.

## PREPARED VIDEOS
If `state/prepared.json` has items, produce those first (script, scene and audio script are ready in engine2/examples). Copy the scene to the project's web/scene.js, run TTS on the script, re-time, stills check (LESSONS 15 Nov), render, publish. Delete the item from prepared.json once scheduled.

## LOCK
If `state/LOCK.json` exists and its `until` is in the future, its `slots` are being produced by another session: treat them as covered (don't produce for them). Delete the lock when it has expired.

## CREDIT SAVING (user decision 14 Nov: save credits WITHOUT lowering quality)
- **1 run per day** (14:47 Monterrey) producing up to 3 videos, instead of 3 runs of 1.
- **No reviewer subagents** (each starts cold and re-reads everything). You do every review yourself, in-session, with the same checklists (`qa/review_prompt.md`, `qa/RICK_STYLE.md`, `qa/LESSONS.md`) and the same score thresholds.
- **Early exit**: if no post can be published (Buffer connector missing/full and no other route) and there are already ≥ 3 videos `pendiente de publicar`, do NOT produce, NO analytics, NO idea research: just commit nothing and write the 3-line summary. Never make videos that nobody can publish.
- Renders: wait with ONE until-loop/Monitor that checks every ~10 min; don't poll in short intervals or print logs. While video N renders, write the script/TTS/plan of video N+1 (no stills while rendering).
- Read only what you need: PLAYBOOK + LESSONS + RICK_STYLE + insights; open example scenes only for the part you are copying.

## Hard rules (from the user)
- Spanish channel "morbo educativo": real, absurd deaths, **no gore**. The moment of death is implied (cut away, hat, dust, flash).
- Mark every video as AI on all 4 networks:
  - `isAiGeneratedContent` (YouTube)
  - `isAigc` (TikTok)
  - `isAiGenerated` (Instagram)
  - the text "Animación hecha con apoyo de IA." in the copy
- Budget:
  - Don't buy or sign up for anything.
  - Don't clone real voices: use only the reference voices in `tts/`.
  - No bots, no bought engagement.
- Don't copy third-party characters or styles. Only use free CC0 assets.
- Never enter passwords. The user's email is private.
- Each video gets at most 1 attempt + 1 maximized redo. After that it gets published whether it passes or not.

## 0. Setup
```
git clone --depth 1 --single-branch -b pipeline https://github.com/nuncaverso-sketch/malfinal-media pipeline
cd pipeline && bash setup.sh && cd engine && npm i --silent three@0.187.0 puppeteer-core@25.16.0
```

## PUBLISHING ROUTES (user decision 15 Nov)
- **Shorts → Buffer** (connector `Buffer`, org `6af9e73c9f120babfafe21fe`, tz America/Monterrey = same clock as Mexico City). Channels: YouTube `6af9e798ece6dfde5fd51537`, TikTok `6af9e836ece6dfde5fd51f21`, Instagram `6af9e755ece6dfde5fd510c7`. One `create_post` PER channel, `mode: customScheduled`, `dueAt` = slot with offset `-06:00`, `schedulingType: automatic`, video asset = raw GitHub URL.
  - YouTube: `metadata.youtube {title: hookA, categoryId: "27", madeForKids: false, isAiGenerated: true, privacy: "public"}` (Buffer detects Short by itself; tested 15 Nov).
  - TikTok: `metadata.tiktok {title: hookB, isAiGenerated: true}`.
  - Instagram: `metadata.instagram {type: "reel", shouldShareToFeed: true, isAiGenerated: true}`.
  - Text = same copy as before (hook line, hashtags, "Fuente:", "Animación hecha con apoyo de IA.").
  - **Buffer free plan: max 10 scheduled posts in the org (= 3 videos × 3 channels).** So the window is **the next ~24 h (3 slots)**, not 2 days. Check with `list_posts status:[scheduled]` before creating. Never exceed 10; never pay.
  - Record `buffer_ids {yt, tt, ig}` in `state/posts.json`.
- **Facebook (page "Mal Final") → Zapier** (connector `Zapier`, free plan 100 tasks/month; works since 18 Nov — Make failed). Zapier posts IMMEDIATELY (no scheduling), so each run posts to Facebook every short that already went out on the other networks and is not yet on Facebook (max 2 per run, oldest first; 3/day ≈ 90 tasks/month, inside the free 100). Call: `execute_zapier_write_action(selected_api="FacebookV2CLIAPI", action="page_video", tool_name="facebook_pages_create_page_video", params={page:"1422365030966009", source:"<raw GitHub mp4 URL>", title:"<hookA>", description:"<IG-style caption with the question + AI label + source>"})` (inspect first if the schema changed). Record `fb_id` in posts.json. Make (scenario 7049351) stays OFF.
- **Weekly compilation → Metricool (YouTube only)**, because it supports the custom thumbnail. If Metricool is at 0, publish it via Buffer YouTube (no custom thumbnail) instead.
- Posts already scheduled in Metricool on all 4 networks (up to Tue 17 Nov) stay as they are; don't duplicate those slots in Buffer.

## 1. Inventory (Buffer + Metricool)
- blogId `8014220`, timezone `America/Mexico_City`.
- Slots (America/Mexico_City): **Mon–Fri 12:00, 18:00, 20:30 · Sat 11:00, 17:00, 20:00 · Sun 09:00, 13:00, 19:00**. The Sunday 13:00 slot ALSO carries the weekly compilation (YouTube only), so it still gets a short.
- Window = the next 3 slots from now. A slot is covered if Buffer (`list_posts` scheduled) OR Metricool (`getScheduledPosts`, all-network posts) already has a short for it.
- `needed = uncovered slots in that window`. If `needed ≤ 0`, do only step 2 and finish.
- **Produce up to `min(needed, 3)` videos per run** (see CREDIT SAVING). Assign them to the earliest free slots.

## 1b. Metricool free-plan limit (user decision, 11 Nov: do NOT pay). Since 15 Nov Metricool is only the weekly compilation
- The free plan allows **20 posts per calendar month**. In November 2026, 13 had already been used as of 11 Nov (faro + 001–012).
- Keep the count in `state/posts.json` → `metricool_month_count` (`{"2026-11": 13}`). Add 1 for each `createScheduledPost`.
- With **2 or fewer** left: tell the user in the final summary ("quedan N publicaciones gratis en Metricool este mes").
- With **0 left**, or if Metricool rejects a post for the limit:
  - do NOT create more posts and do NOT get around the limit;
  - save the finished video to the repo and record it as `pendiente de publicar`;
  - shorts keep going through Buffer; only Facebook pauses until the 1st of next month. Mention it in the summary.
- A new month resets the counter.

## 2. Analytics → `state/insights.md` (filter input)
Pull data with `getAnalyticsDataByMetrics` for the last 14 days:
- **TikTok** `posts`: views, likes, shares, comments, fullVideoWatchedRate, average time watched, forYou.
- **Instagram** `reels`.
- **YouTube** `videos`: if those metrics are deprecated, use the alternatives the tool suggests.

Map each post to its VID by its title or copy, using `state/posts.json`.

Then rewrite `state/insights.md`:
1. A table per video.
2. Top 3 vs bottom 3.
3. **Patterns**: hook type, topic (flood, invention, animal…), era, length, title format, retention.
4. **Concrete rules for the next script**, for example: "hooks that show the absurd object in frame 0 retain +X %".

Don't invent numbers. With fewer than 3 videos that have data, say "insufficient data" and keep the previous rules.

## 3. Idea
- **Backlog**: dashboard artifact `https://claude.ai/artifact/BPtNgZJa9uM6pVFTxi3cvz`, DB collection `ideas` with status `pendiente` (use ArtifactData).
- **If it's empty**: research new stories with WebSearch, using 2 reliable sources. They must be real, absurd and free of gore. Add 3 to the backlog.
- **Prioritize** according to the rules in `insights.md`.

## 4. PRE-PRODUCTION FILTER (reviewer, BEFORE rendering)
Write `script.txt` with these rules:
- **Length 62–75 s** (TikTok Creator Rewards needs more than 1 minute; the user does NOT want shorter videos). 15–20 lines.
- Line 1 = hook with the twist.
- Numbers spelled out so the TTS reads them well.

Also write `plan.md`, with one line per phrase: what is SEEN on screen, the camera, and the key action. It also contains the title, the copy and the hook text (≤ 4 words).

Then review it YOURSELF (no subagent) against `state/insights.md` + `qa/LESSONS.md`: rate 1–10 the hook, clarity of every beat, visual feasibility, and predicted potential based on the metrics; list changes; be strict.

If the score is < 8, apply the changes and re-rate once.

## 4b. A/B hooks (applies to every video)
- Write **2 hooks**: A and B (title + on-screen text of up to 4 words). Each must pass the Hook v3 rules (contrast in ≤ 9 words, readable on mute).
- A goes to **YouTube + Facebook** (`youtubeData.title`, `facebookData.title`).
- B goes to **TikTok + Instagram** (`tiktokData.title` and the first line of the copy).
- The on-screen text alternates by video number: even = A, odd = B. Use the same video for all 4 networks.
- Record in `state/posts.json`: `hookA`, `hookB`, `burned: A|B`.
- In step 2, compare retention and views of A vs B against the network average, and keep the winning type in `insights.md`.

## 4c. Recycle what works WITHOUT being repetitive (user: "don't repeat too much")
- Recycle the **hook formula and the narrative structure** of the top performers, NOT the same topic over and over.
- At most 1 of every 4 videos may share a mechanism with the top performer, and never two in a row.
- Rotate country, era, setting and color palette. Don't reuse a set (street, room) that appeared in the last 3 videos.
- The pre-production filter checks this against the last 10 titles in `state/posts.json`.
- Old reference for mechanisms: Examples: absurd floods (beer, syrup), "survived the hard thing and died from the silly thing", "own invention", "his trick/wish came true". Also reuse its winning hook formula.
- The other video explores a new type, so we keep learning.

## 5. Production — ENGINE v2 ("pro" look, user decision 12 Nov: like RicksClips but in Spanish)
**Read `qa/RICK_STYLE.md` first (mandatory style guide).** Reference example (rick style, full pipeline): `engine2/examples/tycho.js` + `tycho_audio.py` (SFX: whoosh at every cut, themed cues) + `tycho_script.txt`. Reference look: RicksClips3000: rich detailed 3D sets, warm/cool cinematic light, shallow depth of field, simple round-head characters with ink outlines, 1–2 word captions, a new shot every ~2–3 s.
Setup once per session: `bash engine2/fetch_assets.sh` (CC0 Quaternius kits + Poly Haven HDRIs) and make sure `engine2/web/node_modules` → `engine/node_modules`.
1. Voice (unchanged, old engine tools): `bash engine/new_project.sh /home/claude/work/VID-XXX 8810` → `script.txt` → `tts/gen_blend.py` → `assemble_voice.py` (gives `voice/voice.wav` + `web/timing.json`) → `audio.py` (SFX cues + music, ducked) → `audio/mix.wav` → master to −14 LUFS as `finish.sh` does (`audio/final.wav`). `words_gen.py` for `words.json`.
2. Visuals: `bash engine2/new_project2.sh /home/claude/v2/NAME`; copy `web/timing.json` and `words.json` into it.
3. Write `web/scene.js` (copy the structure of `engine2/examples/*.js (lully, poleas, pinto, barba, pollo, vapor, abogado)`):
   - `build(K)`: `await K.preloadEnvs(); await K.timing();` then build each SET 200 m apart on x (sets farther than 140 m from the camera are culled automatically).
   - Assets: `await K.placeH('<pack>/<Model>', pos, rotY, heightMeters, {byW, tint})` — list models with `ls assets/quaternius/<pack>` (medieval_village_pack, house_interior_pack, buildings_pack_3, nature_pack, street_pack, rpg_items_pack, survival_pack, animals_pack, crops_pack, modular_medieval_buildings_pack…). Primitives: `K.box / K.cyl / K.sph / K.plane / K.tex(canvas)`; lights `K.pointLight` (few!).
   - Characters: `K.makeChar(K.scene, {shirt, pants, belt, buttons, tie, cape, hat:'top|bowler|cap|helmet|hard|tricorn|crown|chef|wig', hatColor, hair, mustache, beard, glasses, seed})`; per frame `K.poseChar(C, {pos, yaw, walk, run, sit, arms:'point|up|wave|akimbo|shrug|hold|hold2|cross|reach|think|fists|flail|drink|hammer', lean, look, expr:'neutral|happy|laugh|proud|smug|shock|scared|worried|sad|angry|tired', talk, tremble, fall, bounce, sweat, blush}, f)`; props via `C.hold(obj, offset, rot)`.
   - Per frame: pick the phrase `K.at(f)` / progress `K.u(f, i)`; light `K.preset('day|golden|dusk|night|interior|candle|storm', overrides)`; camera `K.move(A, B, u, shake, f)` where A/B come from **`K.frame([feet positions], {yaw, pitch, h, lookY, push, pad})` (auto-fits 9:16 — use it for every character shot)**; `K.focusOn(point)` for depth of field; `K.grade.flash/black/sat/vig`.
   - `hideAll()` at the top of `frame()` must RESET every object you move/scale in any shot (positions, visibility, parents) — a missed reset broke the wings in VID-009.
4. Stills: `node render.mjs st "<frames at 30% and 85% of each phrase>" 360 PORT` + `python3 engine2/sheet.py st sheet.jpg 11` → Read the sheet. Fix: camera inside geometry, characters cut by the 9:16 frame, the key action not visible, giant/tiny props, dark shots.
   - **Polish toward 10 (stills are cheap, renders are not):** review the sheet YOURSELF against `plan.md` + `qa/RICK_STYLE.md` + `qa/LESSONS.md`; 1–10 per shot + overall; apply every change; up to 2 rounds or until overall ≥ 9 and every shot ≥ 8. Re-render stills only for the shots you changed.
5. Render: `RESUME=1 node render.mjs frames 0-99999 720 PORT` in ONE background call (≈1.7 s/frame → 50–65 min for 60–70 s). Never two renders at once; don't run stills while a render is going (it halves the speed).
6. Captions: `python3 qa/captions_gen.py PROJ` (default STYLE=rick: 1–2 words, no hook title). `bash engine2/finish2.sh PROJ audio/final.wav` → `out/final.mp4` (1080×1920, ≤ ~55 MB so GitHub accepts it).

## 6. Post-production QA 1–100 (v3, replaces the old review)
Run `python3 qa/score.py out/final.mp4 PROJ`, then score with `qa/QA_RUBRIC.md` on a contact sheet of the FINAL video (`fps=1/2`) + the first 3 s at `fps=10`.
- 90+ → step 7. 80–89 → small fixes without re-render, then step 7. 70–79 → ONE fix round (re-render only the affected phrases), re-score. < 70 or a gate still failing → do NOT publish; status `pendiente`, say why in the summary.
- Save the scores in `state/posts.json`.

## 7. Publish
1. Upload the MP4 to `main` of `nuncaverso-sketch/malfinal-media` WITHOUT downloading the history:
```
git clone --filter=blob:none --no-checkout --depth 1 https://github.com/nuncaverso-sketch/malfinal-media media && cd media && git sparse-checkout set --no-cone /README.md && git checkout main
cp out/final.mp4 VID-YYYYMMDD-NNN.mp4 && git add VID-*.mp4 && git commit -m "VID-..." && git push
```
2. Check that `https://raw.githubusercontent.com/nuncaverso-sketch/malfinal-media/main/VID-....mp4` returns 200.
3. **Buffer** `create_post` ×3 (YT, TikTok, IG) as in PUBLISHING ROUTES (Facebook paused). **Copy v3 — different per platform, never the same text pasted 3 times:**
   - **YouTube**: title = hook A (≤ 55 chars, CAPS keyword, 1 emoji). Description: 2 lines of story + `Muertes absurdas #N` + "Fuente: …" + "Animación hecha con apoyo de IA." + 3 hashtags max: `#muertesabsurdas #historiareal #shorts`.
   - **TikTok**: caption = hook B + a direct question that invites comments ("¿Tú te habrías subido?") + 4–5 niche hashtags: `#muertesabsurdas #historiasreales #datososcuros #curiosidades #malfinal`; `isAiGenerated: true`.
   - **Instagram**: caption = hook B + 1 line of story + "Guárdalo para contárselo a alguien 👀" + `Muertes absurdas #N` + 5 hashtags (`#muertesabsurdas #historiareal #curiosidadeshistoricas #datoscuriosos #malfinal`); the question goes INSIDE the caption (Buffer free plan has no first comment); `isAiGenerated: true`.
   - Generic tags like `#historia` alone are not enough; always include the niche tag `#muertesabsurdas`.
   - YouTube `categoryId: "27"`, `madeForKids: false`, `isAiGenerated: true`.
4. Dashboard: in the `videos` collection add `{num, order, title, story, slotAt, status: programado, durationS, platforms}`, and in `ideas` set status `producido`.

## 7b. WEEKLY LONG COMPILATION (YouTube only, for watch hours)
Do this in the **Saturday run (14:47 Monterrey)**, unless `state/posts.json → compilations` already has one for that week. It replaces producing a short in that run.
1. **Items**: the shorts published Sun–Sat of that week, plus older ones if fewer than 8, never repeating the previous compilation's #1.
   - Order them by performance from `insights.md`: worst first, **best LAST**, as #1.
   - Write an `items.json` with `{file, title (no emojis), thumb_frame}`. `file` is the raw MP4 downloaded from `main` (curl).
2. `python3 compile/weekly.py OUT items.json` → `compilation.mp4`, `thumb.jpg`, `chapters.txt`. It takes about 15 min on 2 CPUs; run it in the background.
3. Look at `thumb.jpg` (Read). It needs big readable text and 3 clear frames.
4. Push `VID-COMP-YYYYMMDD.mp4` + `VID-COMP-YYYYMMDD.jpg` to `main` (blobless clone, as in step 7).
5. `createScheduledPost` for **Sunday 13:00**, **YouTube only**:
   - `youtubeData {type: "video", title, category: "EDUCATION", madeForKids: false, isAiGeneratedContent: true}`, plus `videoThumbnailUrl` = the jpg.
   - If it fails because of the thumbnail, retry without it.
   - Copy: hook line, `chapters.txt`, "Fuentes en cada short del canal.", "Animación hecha con apoyo de IA.", hashtags.
   - Title: e.g. "Las N muertes más absurdas de la historia (historias reales)".
   - It counts toward the Metricool limit (1b). Shorts no longer use Metricool, so the 20/month are for compilations.
6. Record it in `state/posts.json → compilations`.

## 8. Save what was learned
Commit and push the `pipeline` branch with:
- `state/insights.md`
- `state/posts.json` (VID → Metricool id/uuid, project, scores)
- `qa/LESSONS.md`, if the reviewer found a new failure

`LESSONS.md` must stay a short checklist.

## 2b. Real retention data
The user may paste YouTube Studio screenshots ("se quedaron para mirar", avg view duration). Those numbers beat any API estimate: put them at the top of `insights.md` and judge scripts against the KPI targets there (stayed ≥ 60 %, avg ≥ 35 s).

## BUFFER YOUTUBE LIMIT (19 Nov)
- Buffer rejects a 3rd YouTube post on the same calendar day ("maximum number of posts YouTube allows in a day (2)"). So YouTube carries max 2 shorts/day via Buffer; the 3rd daily short goes TikTok+IG(+FB) only, its YT copy is kept as `yt_pending` (use it on a day with a free YT slot or in the compilation). Don't spend Metricool's last free post on it (reserved for the compilation).

## BUFFER ERRORS (18 Nov)
- YouTube sometimes fails with "An unknown error has occurred" (Buffer side, no reason given). At the START of every run: `list_posts` status error → retry each one with `edit_post(mode:"shareNow")`, wait ~3 min, check `sent`. VID-023 failed once and went out fine on retry.
- Always set YouTube `notifySubscribers:false` (the post that failed had true; the ones that worked had false).
- YouTube channel can't be phone-verified (the user's number is already used on 2 accounts) → **YouTube max 2 shorts per UTC day** (00:00–23:59 UTC = 18:00–17:59 CDMX). Per CDMX day: 12:00 slot and 18:00 slot go to YouTube as usual; the 20:30 short goes to TikTok + Instagram + Facebook only and gets a YouTube post the next day only if a YT slot is free (never a 3rd in the same UTC day). Count sent + scheduled YT posts per UTC day before creating one.

## YOUTUBE LIMIT = ROLLING 24 h (23 Nov)
- Evidence: 2 YT sent 23 Nov 01:00Z + 03:02Z → 18:00Z and 00:00Z (24 Nov) both failed "daily posting limit". So it's max 2 YT per ROLLING 24 h, not per UTC day. Leave ≥15 min margin past the 24 h mark. Backlog YT (030 Mié 12:15 → now 031 Mié 12:15, 030 Mié 18:15): new videos for Wed 12:00/18:00 go TT+IG(+FB) with YT as yt_pending.

## PUSH ROUTE (12 Dic)
- Scheduled runs are only authorized for `nuncaverso-sketch/malfinal-media` (old name; same repo, redirects to hectro00). Pushing to the hectro00 URL is denied by the git proxy → push with `git push https://github.com/nuncaverso-sketch/malfinal-media HEAD:pipeline` (and clone `media` from that URL). Raw URLs on hectro00 still work.
- Buffer `upload_asset` needs a permission the connector lacks; `create_post` accepts `assets:[{video:{url:"<raw mp4>"}}]` directly.

## YOUTUBE VIA BUFFER BLOCKED (29 Dic)
- Buffer now rejects automatic YouTube posts on the Free plan ("Automatic publishing to YouTube is not available on the Free plan right now. Use notification scheduling"). Don't pay. TikTok + IG only; record `yt_pending`.
- HF downloads hit 429 (anonymous quota). setup.sh may print SETUP_OK with the RealVis VAE fp16 missing: check `vae/diffusion_pytorch_model.fp16.safetensors` and fetch it alone with hf_hub_download.

## BUFFER ASSETS (1 Ene 2027)
- create_post schema now demands an asset id, but `assets:[{video:{url:"<raw mp4>"}}]` (no id key) still works and is scheduled fine. upload_asset still lacks permission.
