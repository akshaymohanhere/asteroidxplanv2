# Discovery call planner

Open https://akshaymohanhere.github.io/asteroidxplanv2/calls/

Upload a call recording (MP3, M4A, MP4, WAV, WebM) or a transcript (VTT, SRT, TXT, or pasted). It shows the key points (main pain point, business owner or not, revenue, ad spend, ACOS), the pain points with quotes and times, and a timed plan for the discovery call.

- The recording is turned into text in the browser and never leaves it. Only the transcript goes to Claude.
- Claude step: copy and paste into claude.ai, or add an Anthropic API key under **Claude connection**.
- Saved calls and the key stay in your own browser. Nothing is stored in this repository.

`index.html` is the page, `host.js` connects it to Claude and saves calls, `example.json` is a made-up example, and `engine/` is the speech engine.

Third-party parts: [sherpa-onnx](https://github.com/k2-fsa/sherpa-onnx) 1.12.20 (Apache-2.0), NVIDIA Parakeet TDT-CTC 110M (CC-BY-4.0, converted to int8 ONNX and split into parts), [Mediabunny](https://github.com/Vanilagy/mediabunny) 1.66.5 (MPL-2.0).
