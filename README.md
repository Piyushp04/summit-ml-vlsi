# Summit · ML and digital VLSI

A 90-day beginner study planner with two hours of work per day, video segments, daily notes and a floating cat timer. The final project compares a Python classifier with a simulated Verilog implementation.

## Run

Open index.html directly in Chrome, or run Start.cmd on Windows with Python 3. On macOS or Linux run the following command in this folder.

    python3 -m http.server 4321 --bind 127.0.0.1

Visit http://127.0.0.1:4321/ and keep the terminal open. Press Ctrl+C to stop. Only serve this folder locally.

## Progress

The first timer start begins the 90 days. Pause during breaks. Daily time resets at local midnight. Use the same browser profile and address each time. Progress lives in browser storage and clearing it deletes your notes and history.

Online videos and labs need internet. In file mode, stop YouTube manually at the displayed end time. Embedded playback and floating windows depend on browser support.

## Test

Run node test.cjs with Node.js 22 or later to check the schedule, timer state and local storage logic using mock data.

## Mochi and the animated lab

Use Focus mode to advance one task at a time. The Motion button pauses the scenery. The two-hour timer supports a floating cat in compatible browsers. While timing, Mochi responds when the planner tab is hidden, including when opening lessons. She cannot see other tabs or their contents.

Voice is optional. The standard English responses use a small trained conversion network. Meow and Japanese play short samples. The supplied source recordings were freesound_community-anime-cat-girl-6731.mp3 and freesound_community-anime-sounds-60614.mp3.

For new English sentences, open the hosted or localhost version and select Say it. On first use the browser downloads Kokoro.js from jsDelivr and Kokoro-82M weights from Hugging Face (roughly 100 MB). The text is synthesized in the browser and processed using the conversion network with a browser-specific audio processor. This can sound different from the preset lines. First use can take a minute or more. The planner and preset audio do not require this download. Keep the entire folder together when running a local copy.
