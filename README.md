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
