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

[Open in the contract builder](https://game.singh.gg/docs/project/contract/#c=tVpbj9vKkf4rBQIbSwitOfbJZrEzwAKeizPHSXAcy1kvsJuHJlkS29PsZrqbo1GC_PdFVTUvus3IPsnTaCSyu-711eXv2SP6oJ3NLt_kWdTRYHaZ3aMxhetsleVZg02BPmSX_5vdKG9cgPuOvonwoXY2y7P3ynZo4IvyKsuzJTZo4ffuURm0Dy77S555t6HX_57piE12ma1Dk-WZVQ1dleWZ21j02eXrN3nWOm1jyC5_yLNNjZ4eCL68CFFFDBdr1eAFzD4TlUv6KoePRm3Txz-3a6-q4QfVhf7ze-Oc_-yVDTpqZ9O3v1MN_vyIPv3737qMzsth8yzPKmfxS402u8zuHtFvIQ4HgLYQa4S1cYUywNRBpdXaqwZKZaFAiF6v1-ixooeJ8EWWZ63yUSuTXWbMA7z-L2aA_vbU0Gf5ceP8Q8ih6GLPWuLqgCFwvicfdIBGh6Dtmi4MaFbZ5XAvSXXb357DTzZE35V0RIDZT3ABd6Gci1AHecLMtWgDbGoUru_-5yMUysNKGxPo6qWKykKlMcxHqcLMWahQxTqHOxvRQ6HKB4hOuJuDstVA9Eyt-AlUUdt1OtBZWBGf8OMclDGATzpEfu2UiGFGxtIobRdfQw4Ty5kvRHT8-p9eR_f6r52OsEGPYF2EotMm5vxr4x6JhgLjBjGREEisClYkDm2DrnA0PPoioqrArUBBwFZ5-nZfRUGsLDi-D49YlOs8OK_X2ipz0ppIqVE3GKJqWnGf0lXsSP_IBw_TNvwCDxv9axCjK75iGcPFjbPRO3NPZyy-hl03-VwjcASBUHqSnRwqruKUgRmGUrUIP_ZSdSuo0RgxBnosRLJUuwbvXAO1kpdLuTVA5dWGDYO-5TN2veqmf1B5hFC78eEdupw12-FKpkwHUctTa5S2IuYTvvPRI7sX_HT8bHYWZdksBudKP250rHc5mn15t7wlr2jcI-agvHcbeMBtoO9UjKp8mJNxTHQ09dpeSws4EH7lUJiS8HSghEGErAaK-PN8EEo5FSQdcih5eov_0T5E0ddsah6wUWH0rfl5hrvW8RsMd9f8frYIhVe2rKFFDytUsfMIDfo1hwgSstI2Fy2Urml0DMSSimBQhQhvfoBKr1bo0Uao1DbsWtc1H44ilC5gddpIJGNI6oRKV8N1JOC2MwY8_rXDEFOAjzVuJRoRQ6Twsu7sgzxPQvSojNmSXoIOkeij9ACx9q5b1-DkDGi9I0cFkvS5oaL-xlCBNuqoMVzc0YftECOG79FiI79jsz0IIbX6m_JVuLjnvwdBRA6lnIGNOKk8CKjKGmr1iPD21xC6ojQqBAw5NCqWNTkkCeDztqWIowqzl3Df9Uom-RYqIPABHGP2DkwKAZLW6EZ8zbE7kgk0GEf1MxN8NuUJ9MwIs3SVOKPfbmoV0OewrJ2L9OGmVn6dnr52IVz1zNPTy1Y_4Gev2hz-oB7VZ20knb3XHj9gfEYQsKwVpUlmyOhHDD2CGQWB4RImZLdOElMOtY6Fe8qhRmVizTduKB2XzhhNyHHKEcUNVZLzNGqNOTxYVz5Q4s8FC4yB3nUGKu_aHRbpF3kVyhrLhwW814Yo-1fY3Xn-Ebftd0ckisk3xEdgb10Zt4GWZT1EUk72EhzyhApWneXgLlBnMFIFH5a3roTCOBInC3LbYoWrAEH0W2yhcZ5CO8MnOt6IwvsUIog1LKpF3Atup2kVhwiuwYE0hn3JbMQnrZuSd8Itjt0xu9Z08q_lhw9LZkq0r-16_oy8FnD3L5HXjDwrkEMlBHyjfJWzP773qsFbXGmbnOOTcw0lPXwi9cVyMX9W3C-bW8pao8ktN85z-ihUHM3vh5ejswSeAzfg85ZGhfoofmslXAV6gDIdBL4_hYtKexRZp-Q_4BVoCRZhdQXJC3uczM5Op4HyJUT1gENwWMnXtuKEyqGClKLKh6uBADYuBY866MJQSHamIljXw_Ow0XZ9xJT3-bBVujb0BA5x3qPAvzFYkXWPdDNaXLsxaBJUaxgi9OI4Ye_vRjQnR_EBavKiVCxHdTNfcFzdE-UJIW5qHfGoKOWGkzFyvoB3E6kqD52tUNhPMpQ6b1fge6cOtnYmzDuwcvIjKA0qT_nrV2CEgYrg6TlWv3HeVBd0yoHB31KVcARlIF-lBLkyJOwtN9RdDEBoje-_GktfQwACOdtRuSs-IRC6RQlAihKlj2RChbNd4EwXUqrbKPMgCVpgm-K32aDCVOQMVhMOt1hGrJjMXTO_5YtJUnxxZyXQkVVbFxkI0K2Typ1Z1UEEvVPk7IAXAloC8amZQDWvW-1RkgzgZbGzFT8ja6J5IuuxQmICXgWqkVuYBcI-nHWMelTz51WyPdTG7N9_-Dcoa2VLlFfrzsc5nacmakrysqjEARpdVZQQ6OtPuFESCCel2NAEEE6__DL19kkuUCuDPP47nUngmHchoh-d5wxA3wcHwaWs0gRN-XNCp0fyhkccNMoalHi9nZRTBdbqUbvOXybYy85AZS7LdZTOcCcVrhQ5ozaGlbnSnkJ5nIpSINNbGMmDjbZVgK7NoZLgry3lseiVXtcRjLYSKTWd3VmLlZiEjoR1KecRvt1LKRvXp7w4cLtlQCFY5oQvPc8qdKGH662K9UpT6L16iX_-WxAEPyGKq3-yKE6kkBetZKcDx69vL0r5lRpynziOrDFSYFC2cg00-imJuZkGGDboZavIkH9BkqHaKcCvIFUC57jGfvEAs6F8yMeCjP_razL-J9VkROyurwjTXCZRKKETOMQFAQata6FruSnBNbzPOeBBJEgqj1DkAmW3EuFDVLaiDxI7mnywFPiKMb0SSD2EFBoxAYK6AwS56uXRV16FSyG4HUvXpPMXnEIOmnhFThG2P55xVLpjPP6E4ywnknleKN8mj2dFsYvGep2fp-YFDJYh1Us4kCH7pwQOPSZk7gkfUcH31guUxzopXCYm_vaszu90hHJYObjO8JeViuqiv2LxNfAUaGLjv9fG4GAznFQTCmJrXHE8k4TbYOR8yNK4__PtJLGnnwKsqF3G7UvKiy218QXQO8otAX7so0dPErVOW10-wMq7ZADcPCpcCPBAt6-5B8IVH9ktPbyAoUP02-GkHLQtTccG9VaoVxWhitRn4xYMN2lhJoXSRlEbN3rdGhwC9XwBS-bfU10phmxxA76zux4lT7GARhH0LZNE1NBLHsdD7Fmkx1EEMiyZWXdIqsTPIz53lt7sMP8ZtQYzVVV3Ty2T6pGy2N1Tey3PnIBLV6ITg49owCJWAd5INc6G0Scz_p2xVcpLXI3koz2QAv-WDII6_hN7KNmlZhMC9ux7ngsRDFkUvP3NgBGjo6kL5SWPoAptqOEE1zvzKTEiNTWh_xgVkDjvxhYCucolLFvEKod3rIocbnGFlkZ699xey6E1XYCl2sDM-ULzdUFtiNT3fdqfLVtVooQyGUtxPd5bW5Bxyi02zuoS3vkGZgWPj6AwZKpsqfMrqSeZN656iKDeUOkAEf0xm-Vhg0h32u3Y43U6GDsMGd8Z3qgLAytCL-fEtgPMQq8PgW2netmrD8caCAlCMW7i-EEhW0TH_3KnidLI6-SWqU1KDsImudGRZwY0zoGApaOqREJGq2JET70MaoRRhSIvX1Ge86rl4iFVChafYiJItS0qHwakRmXP4v_sQQtkpG-fKAp8uzT0ZWNPYUvY7pkhmHjAcVw4yljGf7sxIOFAIu5ifoS8mGQbIxVEgi6SaE_Kk6k9ECPMis5bcqAaVZXDSgUOpxIEk6cZwrCcvZFnrRxKCxRU4SzUNPj1DciAWkHNRBjVpIjETbFU3SmPVr3i2Bul8pNh4IwRUlLoPPmWIkREsVtmbzSfZhFDgSVPqmtuSzE94yT8sh_ZveFj3pJ17hlnimZWyEhqpV9zCJrrX5RTa1XJW1Qgr4ha7oCu63ieb7befePkSByOJ-O_Q4texWOtGWnq9iNGSQS-s8lWxoqSmTVq6zqa3JsNFUspkvMYWR6QLsAoHU5laaruKfpjxTgBdDzsIsrpnBSoc9j3wHxnJ2Oi8Wwqo1yDLLp-C4MQcGf5pmcGRs9Ih-enVejDr6S2QTz_edCYSasFuqH8Jc-xOEI-Nlcm8ul7mtLq6LHGhKfU-UVsMUSa4hBCqBi16sh7ESL6kUXZfRhtlHLoWjhCCj4Tnc64bQyfhLQKi06QOwUiZIZFBeSh78UF6EoZBTzhYMBo1XlGi9-7e5TiluD5i-dK22O_cbjbtfOPqduxP_NLIa6PnqpvO2vfL4UEmOFivRje7JstY7UvpAhMspPqfr5r4j9TGNhpR0jLnxcGGkXDxFMGm8aaQzjuXeOn3or6XtjspAznIwfcXadXc_iibUUs8E_arnNYCu053G5PHDhpKiRoxufRLkKejiXwdO15BHkB98pSm72BC_gDx_8cJps6Kk6SiJQPJ2-WNJaPWoJPd-9u_3g3qOo8qyyd-ScN4Z_BNB8PynmKgzTaphkbd3q4w-qpJXuVBj9pgJJPyghBh3sV66ZWaYuh1vEKoutkFE15SKbDnY9hr-4fLfHLzkR5Wtv04-D-N2oUU3_7ebvcY_LVlMccWm0MIShqJ08GDTCjTu0XHeubgZIEXo6JW4dPWMbrdEJ6cEf-ZI8npZgzrn9Rlmly-bI8gReT4JqCJ23rpCgr4_vzzFDpb42N6B91SZXd0L48MDtpExJo50zc8haAp-VSsbQdCUQneWSnHyxV5WvvuohjfyDFLG6u722BpRsPr2KDcmmh5qUDT7ZzAwVKOM0_cXGE297q9vj9Nk4Z99J4h2Z0VNNTQZCwaaidl9Uf_1LLlgrqnYw7u57nQyOaMoYsfNEi0ladWax97b7bfj50usQD07mnHrSg4X6jsFYPtCaXeK11fB2iaxPKkykoT0THOXTR0X4aj1zYREoj6wS8j3LV-5zlneax10gbrEebnpIzh85nQMDVivpjDHP6xeC073uiemK-Gpri9kTu4K7pSPf56a1sJUgnY3rEKx44NyFP9U2eSiQBsjIN51zI8pzWWCdz3ALup8LeE9uxRVrXo4tEUSq8Du48z7hC67_XuJat1xH_qKzq5xK0UxLDheaFgBO4bFwT4Nqp91gWs2RB2tZjL-H6IfAtEGrE_d2aJW249EqU3VQe6sjbirBzGZVdm5OB5_M0SNAudE9cL9-BwDzlsvPo5NpxRxgw47DSaizH2l2yWpS9GCnuxVJ930enp4p-QyZIhPk82a0Y9qJ3lJGagLK0U_ZTd9pEECrPhE-u-OZ159427h7Rxuvu-DIztTZ5fpzai2PHumsrXudmVxgWAKhdTP2y1tnAPUSk0wPMRHW37DNcOnWGIAaXbTnXWTcykp8f1qBEBANzOSyhIr5TrIinDQkVlK6jC9Mimd8NQ9btGNSgGz4Yii5tEdOFnvsTY_J5Fab7f9QBlqGJ2YoG-aqUv7gK5Ql8qlqY1mI7LHXxuRN6SWqMmESqz-n8L__4fw) · Fingerprint `bcf31c`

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
    stateDiagram-v2
    [*] --> Intro
    Intro --> Idle : intro animation ends
    Idle --> FireBreath : idle timer ends
    Idle --> HandSlam : idle timer ends
    Idle --> Lasers : idle timer ends, phase 2 only
    FireBreath --> Idle : fireballs fired
    HandSlam --> Idle : both hands slammed
    Lasers --> Idle : lasers end
    HandSlam --> Transition : arm hit, health below half
    Transition --> Idle : transition animation ends
    HandSlam --> Dying : arm hit, health reaches 0
    Dying --> [*] : death animation ends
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
