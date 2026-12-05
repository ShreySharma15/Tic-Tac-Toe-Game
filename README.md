![Tic-Tac-Toe original project banner](docs/assets/banner.svg)

# Tic-Tac-Toe

A small two-player browser game: alternate X and O, complete a row, column or diagonal, and reset for another round.

![JavaScript](docs/assets/badges/javascript.svg) ![HTML](docs/assets/badges/html5.svg) ![CSS](docs/assets/badges/css3.svg)

![Genuine Tic-Tac-Toe board after four local moves](docs/assets/gameplay.png)

*Unchanged local game; two people share the same board. No AI opponent or online multiplayer is implemented.*

## Play

X moves first. Click an empty square; occupied squares cannot be reused. A win or draw displays a result and disables the board. Reset clears the cells and starts with X. The implementation contains a draw-state variable typo; earlier smoke checks covered the visible draw/reset path, but this documentation does not claim a full correctness proof.

## Run locally

A small vanilla JavaScript browser game. No npm build, provider account or environment variables are required.

From the repository root, use a static server, for example Python 3:

```sh
python -m http.server 5500 --bind 127.0.0.1
```

Open `http://127.0.0.1:5500/index.html`. Serve the committed files directly;
no build step is required.


## Attribution and verification

Application source, dependencies, existing assets and licensing are preserved. No new build, model training, dependency installation or provider/database test is claimed by this documentation refresh. [Technology icon notices](docs/assets/badges/THIRD_PARTY_NOTICES.md). No project software licence was added.
