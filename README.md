# Hive Mind

A buzzer quiz on a honeycomb of letters, for one host and two players.

**Play:** https://skipz-repo.github.io/hive-mind/

## How to play

1. The host opens the link on a laptop, tablet or TV and taps **Host a game**. A 4-letter code and a QR code appear.
2. Each player scans the QR code (or opens the link, taps **Join as a player** and types the code), enters a name and picks a side: **Coral** or **Mint**.
3. The side in control tells the host which letter they want. The host taps that hex; the clue and its answer appear on the host screen only.
4. The host reads the clue. Buzzers light up on the phones; the first to press is shown on every screen.
5. The host taps **Right** (the side wins the hex and picks next) or **Wrong** (that side is locked out and the other side gets a shot).
6. **Coral** wins by linking the left and right edges; **Mint** by linking top and bottom.

Extras: **Undo**, **New question** (swap the clue), **Your own clues** (paste `letter | question | answer` lines), and on-screen buzzers / keys **Z** and **M** if phones can't connect.

## How it works

One static page (`docs/index.html`). Phones talk to the host through a free public MQTT broker over secure websockets (HiveMQ, with EMQX and Mosquitto as fallbacks). Answers never leave the host device. The host decides who was first by the order buzzes arrive.

Edit `src/index.src.html`, then run `node build.js` to rebuild `docs/index.html`.
