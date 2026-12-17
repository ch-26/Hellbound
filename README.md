# Final Project

- [ ] Read the [project requirements](http://game.singh.gg/docs/project/requirements).
- [ ] Replace the sample proposal below with the one for your game idea.
- [ ] Submit your proposal by November 17 @ 23:59 and get it greenlit by Vik.
- [ ] Place any assets in `assets/` and add them to `src/assets.js`.
- [ ] Decide on a width and height inside `src/config.js`. They will most likely be determined by the size of the assets you find. Pixel-art game? Set `PIXEL_ART` to `true`.
- [ ] Build one feature per branch, constantly referring to your contract to keep yourself on track.
- [ ] Keep the **Checks** workflow green: write JSDoc as you go, and put shared typedefs in `src/globals.d.ts`.
- [ ] Push the `slice` tag before class on December 8.
- [ ] Amend your contract and add the Playtest section by December 11.
- [ ] Record your video in Teams and share it with Vik, fill in the Final evidence tab of the Contract Builder, download the itch.io build (see below), and upload to the game jam by December 17.
- [ ] Good luck, you got this!

## 🕹️ itch.io Build

Every push to `main` runs the **Build for itch.io** workflow, which bundles and minifies your game. To get the build:

1. Open the **Actions** tab of your repo on GitHub and click the latest **Build for itch.io** run.
2. Under **Artifacts**, download **itch-build**. It's a zip with `index.html` at its root.
3. On your itch.io game page, set **Kind of project** to **HTML** and upload the zip.

Using Matter.js? Uncomment its `<script>` tag in `index.html` and the build will include it.

---

# Hellbound

**Team:** Carlos Humbert Jhon · Fanuel Wara · Semen Kovalenko (trio, 160 points)

---

## Pitch

Hellbound is a top-down action roguelike inspired by *The Binding of Isaac: Repentance*. You move with **WASD**, slash your sword in four directions with the **arrow keys**, and pause with **Esc**. Each run you fight through 3 procedurally generated floors of hell full of enemies, traps and lava. Killing enemies earns souls that you trade for upgrades during the run (some add projectile attacks), and every boss you beat gives a free upgrade and opens the way to the next floor, until you escape or die and start over.

---

## 📜 Contract

[Open in the contract builder](https://game.singh.gg/docs/project/contract/#c=rVltb9zIDf4rhIAebFTZTXLofbCBAo2dnJFrkeDsNB_a-8CVuKvxjmaE4WiV7eH-e0HOSPvm63mTfrKsF5LzkHz4sr8WGwpsvCuuXpVFNNFScVXckbUL37u6KIuW2gUFLq7-VdxgsJ7hrpc7Ed433hVl8Q5dTxY-Y8CiLO6pJQc_-Q1acmtf_FIWG1OTL66KoiyCH0TSr4WJ1BZXxYrboiwctpSe-8FRKK5evCqLzhsXubh6WRZDQ0Fe4FDNOWIknq-wpTlcPIjB93KrhI8Wt_nyU7cKWE8PsOfx-p31PjwEdGyi8S7f_RFb-rChkP_9p6miD0nYZVEWtXf0uSFXXBVvNxS2ECcBYBzEhmBl_QItqHVQG1wFbKFCBwuCGMxqRYFqeVkMnxVl0WGIBm1xVegZ4MVf9QDyd7RGrtPDwYc1l7Do43i0fKqTA4EPo_lgGFrDbNxKFEbTEkdsu4R05euMOZNdytVv5eQW4_gb3LJzyuyRS5DHfvFIVeT5jXcxeHsnMmaPfIjtQ0OgEQhcBSKX0OSEr0cLF8QVdgTfw1JOzeCX0JC1l4Cu1tc4CqxuBcH7FhpMH1dJK0MdcHDgk8tUxqErbsYXMRBw43cvH9jlnd1OKtUyw-B8BPrSWTSO6nMBX5l4BuCHsH1wBIuArmqgowBLwtgHgpbCSkMuemjRuBIGExuofNuayHIujGAJOcKrl1Cb5ZICuQg1bvkQlTcqnBIqPVN9djQ1Z0YTuWiiIZ6_lYvtFEbTfXLUpufUbk-irMH_YKh5fqd_T-IsCS1BP1Y_pheBsGqgwQ3B6z8D94vKIjNxCS3GqpGwEoc_bDsJSlzYo0T-24inF48gE6gADcMjgZLJKTJrgtpTCh9V85SOc9CO2-6rQ0ky8Kahas1KOUvrB-jU5ClpjEObg6gEUjZc9q5S7hEod0dGeH9_6ytYWF-ty5Qv245qWjJwg8KHiy20PhDEBp2itjSWwJoNCVWKSxOv8qyexaOo_H1bE7zsW5pMY-HFjH7ysPP75p0Lck6yHdD3gw-14LLAuAP95R9HuJA-hZMQVnn3Frl5kiY7_QpYXpDEBFb9uRjVJlDyiF_qDQzBD7CmLXSBmKm-hpxBYBybmhJ5ijTAUEHENUGNLa6ohGW67WrN_7Xz1Vpch9X6ejJAIUXYGDYLK2HtbS3suaA4KJMPxq2ecODxOVyd1fJo4JQrgRLLJgtEvfh0Z7eS8srrkfR26zfSi8QdHN_s5Z-lqlSWMAgZfAc2YVFLMXqO1wcfbD0XKScOv5Vi9ARTkarCVNCUwUfPcdNHBuFy1X8NQ0Pp5FZIiJTdapMLaJ0KZkcpTREawhAFwoV3PQP7Xguk765hQLtObBd8v2oA9WsFNAnLbtPakgusoypSrWYeuvlWFQtSqrh3iQ7Eq85HZVXRyjvz9aiGE9Dn19ITryWeD54jhZ2XnlF9xipz0yDnHL1vvI_5-qbBsKJTrz00gWhyk_osJcZ2r8wuqMGN8X24giReUWeIfpBStEN50inNzZaBo7FWoVyaIDkT912SGPk17MyDwbiaoe9KqFOWGSeEEQOaVRPBGkcqzojs3jmqkytMhEaiC8Uye5S7gx-5JU6n3Sq_Jzr-Zqc9BOwYvoNcy5_jt-PyDxdTA1DCfWfWJEL1v7_jBh-MTQ3qOxPoPcXZIx81-5KorN0jSjkSCdL6d5IEGKHzHfSddlIgZw0lWNzItaX8StOHCOi2Kc45oqvlIhXTtpzcCI8U8ycs3hbSbZOrpCxODHY94pFpEhY-Nvv-F4E58v7AY0nQnstKIYNRvLJp1rET_-1l0vcW-jTC7Pn09bPmiv2p7rRg-t7qzRojzkcVs0fWGXXPqT8Za2kCSbknk5_Cv9Ts0jvQUlSWUwTuPt3uUWx-xLDsrU1zALYEnQxlqY55yXSG7yGgq307nRqih85Ua1gGnyNA-86FZ4a1aF-ZjTZcBEtxlLw8g6m5_GGSVIJxle01ol4n67EWau-CF1Ckl8IYpVJepP5gwA2VMo92ljTuFmjt5Qzu9fyBmGIKZ0cDhN4dhlB6SwHaQTCOQdmocUTam1g1lMSPOwjoi-EIF86fmsqX3xxkbwTJpZDbcyLshO3l8ym8Dir2UXEWr-kQCSQMq7SqXpQCdq2o6L_aDEsiv8jgNIQ2NrDABB8PJup8Fb1EHlVeCnRyXIcxUpBGSvrbv7z8U_74WjgnYKeFOVdhR19iNgi7jjDwROTSBsz-7U76r519x0ZJ-B3aMNbs0cJOyta5zuqCP3MWTB7QNceP5ChgfKpRSoOInt0vcxUMvctn25Vd7S0sbn0fS0A7SEXVCo1pd5BeSB3S5MuUW3mbEyRbqdb0BRNPe9okHaoGnfSxYwscerc3-O1kS9n1LSmI475GmLh3qulrRkD62q2a5sJ2nsh-njLg8FGVmoonn8mZ5od--ZhbmLEXEWA1PVPMjxseHJt2E8blGcMFzVaz6cuxg9p1M8kULuU7t9e9XB665IPQz16FTASdN3Utylx_NsCVt_-njcb_4JePJxVdQlD2BDLmalOmY23w1Zqv8wSYJ6lyj1hTOTrqG4Ym9Y1b6fGuIfo-LTjQ5VZOOhc-Kv07UD-jlS2AtUZ2x_tsn-VPz2Q6kUb_XIjRnBvCFDamkokaY7M0rn6iM0-dthQHTfAOJfGDLLoTigdIRZ9y_aAXlxcCvQi-j7TrBnJo6YB0tFHMGk9VKVgKzTMEnoPcY__V0L3vTUUnqN3JFFBJZzMtZhtcUylZ1PigY8ILjr7LvDk0JlJaG-z2DIs-cEwTo6JT2bRUqgmlmuWwcfrTAk-ttWzBn2xnU1ZPPS0T0HIpjaAuKcalfN61n4Med-Fr0bvvgon0D3S4yhOi7Jsiz41uNH6HGnd7Ds9cTtGnfVXK3kB5ca0lh1ULcEN0vBK7l5XXyDRph63DYvoapcOrIrqVPT-o_OLsXwRGWN5uyMU3_dP7_rtPt2kTkU6813b3Xa0_xuhOaFpeSM8rjWrnHZOkKIl0houUMbcaRnWpgm68tbqVKLXS3qR1wuVpxRYjtCwkYZnIVGcCsJI9YybGyveiMK8-w7ND7Jff_gs) · Fingerprint `bcf31c`

**Team**: Carlos Humbert Jhon, Fanuel Wara, Semen Kovalenko · **Total**: 160 / 160

### Core (40)

| Item | Pts | Location | Done when | Partial |
|---|---|---|---|---|
| Global state machine | 10 | `src/states/game/` (`TitleState`, `PlayState`, `UpgradeState`, `PauseState`, `FloorTransitionState`, `GameOverState`, `VictoryState`) | Every transition in the global state diagram can be triggered in game | Title → Play → GameOver → Title works, but Upgrade, Pause, FloorTransition or Victory is missing |
| Instructions | 5 | `src/states/game/TitleState.js`, `src/objects/ControlHints.js` | The title screen states the goal (escape 3 floors of hell) and the starting room has the controls drawn on the floor | Controls are shown on the title screen only and the goal is not explained |
| Git usage | 5 | Repository | One branch per feature merged into `main`, with commits on at least 10 different days | Branches are used, but most commits are in the last week |
| Inheritance | 10 | `src/entities/Entity.js`, `src/entities/enemies/Enemy.js`, `src/objects/hazards/Hazard.js` | `Entity`, `Enemy` and `Hazard` each have 2+ subclasses, matching the Types table | At least one base class has 2+ subclasses, but the code does not match the Types table |
| Types & JSDoc | 10 | `src/`, `src/globals.d.ts` | The Checks workflow passes on the final commit, every function and class has a JSDoc block, and typedefs shared by more than one file live in `src/globals.d.ts` | The Checks workflow passes, but some functions or classes have no JSDoc block |

### Major features (6 × 10 = 60)

| Feature | Owner | Location | Done when | Partial |
|---|---|---|---|---|
| Sword combat | Carlos | `src/entities/Player.js`, `src/objects/SwordSlash.js` | The player slashes a sword in the direction of the arrow key pressed; enemies inside the slash arc take damage, flash and are knocked back; slashes have a visible cooldown between swings | The player slashes and damages enemies, but there is no knockback or the slash only goes in the movement direction |
| Room clearing & locked doors | Carlos | `src/world/Room.js`, `src/objects/Door.js` | Entering a room with enemies shuts its doors; when the last enemy dies the doors open and a heart or bonus souls drop; walking through a door moves the player into the connected room | Doors lock and unlock, but nothing drops when the room is cleared |
| Enemy roster | Fanuel | `src/entities/enemies/Chaser.js`, `Shooter.js`, `Charger.js` | Three enemies with visibly different behaviour: Chaser walks toward the player, Shooter stays still and fires at the player every 2 s, Charger winds up, dashes in a straight line and is stunned when it hits a wall | Two of the three enemy types work |
| Boss fight | Semen | `src/entities/enemies/Boss.js`, `src/world/Room.js` | Each floor ends in a boss room; the boss has an on-screen health bar and switches to a second attack pattern below 50% health; a trapdoor to the next floor appears when it dies | The boss has a health bar and one attack pattern, but no second phase |
| Soul upgrades | Semen | `src/states/game/UpgradeState.js`, `src/objects/Soul.js`, `data/upgrades.json` | Killed enemies drop souls that fill a soul meter in the HUD; when the meter is full the game pauses and offers 3 random upgrades to pick from, and each boss kill gives one free pick. At least 6 upgrades, including 2 that add a projectile attack (sword wave, triple fireball). Souls reset on a new run | Souls fill the meter and the upgrade screen works, but only stat upgrades exist (no projectile attacks) |
| Traps & hazards | Fanuel | `src/objects/hazards/` (`Hazard.js`, `SpikeTrap.js`, `LavaTile.js`, `FireJet.js`) | Rooms contain spike traps that pop up on a timer, lava tiles that hurt anything standing on them, and fire jets that shoot flames in one direction; hazards damage both the player and enemies | Two of the three hazard types work, or hazards only damage the player |

### Techniques (60)

| Technique | Pts | Location | Done when | Partial |
|---|---|---|---|---|
| Procedural generation | 10 | `src/world/FloorGenerator.js` | Every floor of every run has a different room layout, always with a start room and a boss room that can be reached from it | The layout changes between runs, but the boss room is sometimes missing or unreachable |
| Entity state machine | 10 | `src/states/entity/player/`, `src/states/entity/charger/`, `src/states/entity/boss/` | Player, Charger and Boss switch states as in their diagrams (e.g. Charger visibly winds up, charges, then is stunned) | Only the player uses a state machine |
| Collision | 10 | `src/entities/Entity.js`, `src/world/Room.js` | Player and enemies cannot pass walls or rocks; sword slashes, projectiles and hazards damage what they hit; touching an enemy hurts the player | Wall collision works, but damage collisions do not |
| AI / pathfinding | 10 | `src/services/Pathfinder.js` | Chasers find a path around rocks and hazards to reach the player, and re-route when the player moves | Chasers path around rocks but do not re-route when the player moves |
| Juice | 10 | `src/services/Juice.js` | Hits cause screen shake, a short hit-stop and a white flash; enemies burst into particles on death; damage numbers pop up over enemies | Only two of these effects are in the game |
| Sprites | 5 | `src/services/SpriteManager.js`, `assets/images/` | Player, enemies, boss, hazards and tiles are drawn from sprite sheets | Some entities are still drawn as rectangles |
| Observer | 5 | `src/services/EventBus.js` | The HUD hearts and soul meter update, and doors open, in response to events (`playerDamaged`, `soulCollected`, `roomCleared`) | The HUD uses events, but doors still check enemy counts every frame |

**Total:** 40 + 60 + 60 = **160 / 160** (100%).

---

## State diagrams

### Global state machine

```mermaid
stateDiagram-v2
    [*] --> Title
    Title --> Play : Enter pressed (new run, souls reset, floor 1 generated)
    Play --> Upgrade : soul meter full
    Play --> Upgrade : boss defeated (free pick)
    Upgrade --> Play : upgrade chosen
    Play --> Pause : Esc pressed
    Pause --> Play : Esc pressed
    Pause --> Title : Q pressed (run abandoned)
    Play --> FloorTransition : player enters trapdoor on floor 1 or 2
    FloorTransition --> Play : next floor generated
    Play --> Victory : player enters trapdoor on floor 3
    Play --> GameOver : player health reaches 0
    GameOver --> Title : Enter pressed
    Victory --> Title : Enter pressed
```

### Player

Projectile attacks from upgrades fire on their own cooldown alongside the slash, so they are not a separate state.

```mermaid
stateDiagram-v2
    [*] --> Idle
    Idle --> Walking : movement key pressed
    Walking --> Idle : all movement keys released
    Idle --> Attacking : arrow key pressed, cooldown ready
    Walking --> Attacking : arrow key pressed, cooldown ready
    Attacking --> Idle : slash animation ends
    Idle --> Hurt : hit, health still above 0
    Walking --> Hurt : hit, health still above 0
    Attacking --> Hurt : hit, health still above 0
    Hurt --> Idle : 1 s invincibility timer ends
    Idle --> Dead : hit, health reaches 0
    Walking --> Dead : hit, health reaches 0
    Attacking --> Dead : hit, health reaches 0
    Dead --> [*] : death animation ends
```

### Charger enemy

```mermaid
stateDiagram-v2
    [*] --> Idle
    Idle --> Windup : player in same row or column
    Windup --> Charging : 0.5 s windup timer ends
    Charging --> Stunned : hits wall or rock
    Stunned --> Idle : 1.5 s stun timer ends
    Idle --> Dying : health reaches 0
    Windup --> Dying : health reaches 0
    Charging --> Dying : health reaches 0
    Stunned --> Dying : health reaches 0
    Dying --> [*] : death animation ends
```

### Boss

```mermaid
    [*] --> Intro
    Intro --> Idle : opening animation ends
    Idle --> FireBreath : attack timer ends
    Idle --> HandSlam : attack timer ends
    Idle --> Lasers : attack timer ends (phase 2 only)
    FireBreath --> Idle : fireballs fired
    HandSlam --> Idle : both hands slammed
    Lasers --> Idle : beams stop
    HandSlam --> Transition : arm hit, health drops to 50% (phase 1 only)
    Transition --> Idle : head bursts, phase 2 starts
    HandSlam --> Dying : arm hit, health reaches 0
    Dying --> [*] : body fades (soul, free pick, trapdoor spawn)
```

### Room

```mermaid
stateDiagram-v2
    [*] --> Unvisited
    Unvisited --> Locked : player enters, enemies alive
    Unvisited --> Cleared : player enters, no enemies
    Locked --> Cleared : last enemy dies (doors open, reward drops)
    Cleared --> [*] : floor ends
```

---

## Types

| Base class | Subclasses | What the base class shares |
|---|---|---|
| `Entity` | `Player`, `Enemy` | Position, size, hitbox, health, sprite/animation, `update()`, `render()`, wall collision |
| `Enemy` | `Chaser`, `Shooter`, `Charger`, `Boss` | Contact damage, taking damage and knockback, death and soul drop. Subclasses exist because each one **moves and attacks differently** |
| `Hazard` | `SpikeTrap`, `LavaTile`, `FireJet` | Position, hitbox, damage amount, damaging whatever touches it. Subclasses exist because each one **decides when and where it hurts differently** (timer, always on, directional flame) |

**Things that are data, not subclasses:**

| Type | Why it's data |
|---|---|
| Upgrades (damage up, sword wave, …) | Every upgrade is "apply these modifiers to the player". An entry in `upgrades.json` holds the name, icon and modifiers (e.g. `{ "damage": 1 }`, `{ "projectile": "wave" }`), so no upgrade needs its own class |
| Pickups (heart, soul) | Both do the same thing on touch: add to a counter. One `Pickup` class with a `type` field |
| Projectiles (upgrade shots, enemy shots) | Same movement and collision; they differ only in owner, speed, damage and sprite |
| Room types (start, normal, boss) | Same doors, walls and lock logic; the type only changes what spawns inside (control hints, enemies and hazards, or the boss and trapdoor) |

---

## Wireframe

![Gameplay wireframe](./docs/wireframes/wireframe.png)

A normal combat room: the HUD at the top shows hearts, the soul meter and a minimap; the room has four doors (locked until it is cleared), rocks, hazards (spikes, lava, a fire jet) and the three enemy types. In boss rooms a boss health bar is shown under the room.

---

## Assets (for now)

| Asset | Used for | Source | License |
|---|---|---|---|
| 16x16 DungeonTileset II by 0x72 | Floors, walls, rocks, doors, player, enemies, boss | https://0x72.itch.io/dungeontileset-ii | CC0 |
| RPG Audio by Kenney | Sword swings, hits, footsteps, doors, pickups | https://kenney.nl/assets/rpg-audio | CC0 |
| Press Start 2P by CodeMan38 | HUD, menus, upgrade screen | https://fonts.google.com/specimen/Press+Start+2P | SIL Open Font License 1.1 |

We might have a friend who can make sprites and music for us.

---

## Code packages

None. Everything is built on the course engine and `lib/`.


---

## 🎬 Final Submission

> [!note]
> For the final, fill in the **Final evidence** tab of the Contract Builder (video timestamp, code link, and self-assessment for each row), then replace your contract section with the updated Markdown.

Video shared with Vik in Teams on _date_. Our itch.io page is _link_.

## 🧪 Playtest

> [!note]
> Fill this in with your contract amendment by December 11.

What our playtesters told us:

-

What we're changing because of it:

-
