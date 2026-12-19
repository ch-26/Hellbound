# Hellbound

Hellbound is a top-down action roguelike for players who enjoy learning a combat system and trying a different route each run. Fight through Hell, collect souls to unlock upgrades, defeat the final boss and find the exit. The rooms change with each run, so memorizing one path won't get you out.

We built Hellbound as a three-person final project for our Game Programming course at John Abbott College. We wanted to see how much variety we could create with a small set of rooms, enemies and upgrades. We used JavaScript and HTML Canvas with the course game framework.

**Team** — Carlos Humberto Jhon, Fanuel Wara and Semen Kovalenko

## My contributions

I’m Carlos Humberto Jhon. I worked on procedural floor generation, enemy spawning and progression between rooms and floors. I also added combat effects, animated souls, boss music and sprite-based menus.

One design challenge was making each floor unpredictable while keeping the boss reachable. The [floor generator](./src/world/FloorGenerator.js) starts in the middle of a 9 × 9 grid and grows a connected layout of nine rooms. It tracks how many doors separate each room from the start, then places the boss in one of the most distant dead ends. That gives the player a route to the boss without fixing its location in advance.

The [enemy spawner](./src/world/EnemySpawner.js) uses room depth and floor progression to vary encounters. The [play state](./src/states/PlayState.js) ties those encounters to the doors. Entering a fight locks the exits until the last enemy falls.

## Play locally

You’ll need a desktop browser, a keyboard and a mouse. With Node.js and npm installed, run these commands in a terminal.

```sh
git clone https://github.com/ch-26/Hellbound.git
cd Hellbound
npx serve .
```

Open the local URL printed by the server. The game uses JavaScript modules, so serve the folder over HTTP instead of opening the HTML file directly.

| Control | Action |
| --- | --- |
| W, A, S, D | Move |
| Arrow keys | Hold to slash in the chosen direction |
| Space | Hold to shoot after unlocking Fireball |
| Left click | Choose an upgrade when you level up |

**First-run tip** — Movement and attack direction are independent. Try backing away from an enemy while slashing toward it.

## Credits

The game takes inspiration from *The Binding of Isaac: Repentance*. The team’s original project notes credit these resources.

- [16x16 DungeonTileset II](https://0x72.itch.io/dungeontileset-ii) by 0x72 — CC0
- [RPG Audio](https://kenney.nl/assets/rpg-audio) by Kenney — CC0
- [Press Start 2P](https://fonts.google.com/specimen/Press+Start+2P) by CodeMan38 — SIL Open Font License 1.1
