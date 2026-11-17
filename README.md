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

# Hellbounded

**Team:** Carlos Humbert Jhon · Fanuel Wara · Semen Kovalenko (trio, 160 points)

---

## Pitch

Hellbound is a top-down action roguelike inspired by *The Binding of Isaac: Repentance*. You move with **WASD**, slash your sword in four directions with the **arrow keys**, and pause with **Esc**. Each run you fight through 3 procedurally generated floors of hell full of enemies, traps and lava. Killing enemies earns souls that you trade for upgrades during the run (some add projectile attacks), and every boss you beat gives a free upgrade and opens the way to the next floor, until you escape or die and start over.

---

## Contract

**Contract link:** [Hellbound contract](https://game.singh.gg/docs/project/contract/#c=rVltb-O4Ef4rhIEeElSJ97ZoPyRAgW5ye8Fei100udsPh_tASbTFtSQKJGWve7j_3mdmKMlv14uTfrItkcPhMzPPvPjX2dr4YF07u_k2m0UbazO7mT2Yus5d35bqYuP8yrZLxa8uZ9msMU2OLbObn2d32tcuqIeenkT1oYKYbPZet72p1WftNX49msa06ge31rVpV272SzZb29I4nIK33m1I0q8zG02DR8vQ4GmrGyPv3aY1fnZzBd06Z9uIxW-y2aYynhYEX8xD1NGE-RJb5uriibR8pEeZ-lTrbfr6Y7f0uhxf6D4M39_Xzvknr9tgI1BIT7-HtI8AJv38yRbReRFGEJSuNZ8rA8xm32HVVsVRgLKtipVRy9rlulasnSqtxvmNKnSrcoPVdrnEDUpaTIpfQ2anfbS6hki-g7r6O1-APgdt6Lu8JKOETOV9HK6WbnV0IeX8oL6yQTU2BFiTDoy2MVCv6QTpwpUJ82DqBX37LRvNYtvwCrNMRrn-Aq3ptcu_mCKG-Z1ro3f1A8nAy31sn4Aju50KhTfwIhEq-Dqge2FCoTuj_qIWdOug3EJVcN1LpeG6tAw7ACvc1zvXqErL5kJODar0egOIxGQsY98Ud8NC7SGrctPiPb1cW2_HI1kzQN26qMzXrta2NeW5gC9tPAPwfdg-tkblcICiUh2cZmF07KF-Y_ySXS461UCpTG1srIBF09gY6F46qtroENW3b-CyiwWEt1GVehv2UXnHwo2gAqcrxRMbh62DOHqVQqEmkRtjVud7XXWm10FfeD387jv6sh3dbXxuWtPIe9Nsj7yx0v_RvgzzB_488kcRminezPaWhcpoYF3ptVFv_6xCnxe4cjAQ3uhYVMyewOFp25Hz6rw-CPh_DLg7spwOcFASwO56IJBwFg8uQSvOiJvxMafOOAftuO1e7HIUqXeVKVaBqQmRtFEdqzwGl20RFuIdmTLMmou-LZijCMrpylp9eLx3hcprV6wyiStcqzSLgBjUxJv5Ft4GD4uVbhm1hUU01nbNTkcmFf4N1-V1PPDe39dV4A2uMaNqgfgzoS8Wbt2ueueCnIJxAvoROpSES67jBPqbP_ZwSg7GH7kwy3uEwtVJOu14lwq0gAJYBT4_RWppvRGLgEjpgfZI0GpltqrzBhiUtypFELYEpHEhWZKGtQUcbwUputFLZKKFPIb5iAxWLeAi0-lidTsqwJBqtbbBwmWBg6tLYtncxA0z_gbRc8KAh_fAIXJsGBQcY4WIiMJENKDjyaaT3kzeS8dX4seNW1PNEic4Xm3lf1P2KRDknsjgG1ULFiUlredYHUaqyzlJOTL4PSWtE0xl-CgtiY-ZfrBcqHoQNJE0n3-rcNIOUxtmt9KmRFtKYu2MhKlGgoUlCMLctT2kuZ4TqesgSNdSK1be9UvYnnczoCIsmY1zUErELW4BKEjNfTPf88GEFB_ct0IHZFVwHrMqnRom9fmqsDUDfX7OPbKa8LxHWoN1Ris9I_sMWeYOdJZi9LFyLqbveIxU7E8EKKqJ0UxsMwmM7U46zg1ixrre3ygRz6gDXrehVDShPJ5JRdAWhoq2rhnKBfw6ULbfMYkw8ls1qQcF2jKovssQWhxliA8QBmpdu6yQslDXsDhLsnsYshRT2KgqLgFIs_ogdjdu4JY43nbL_C50_GqjvXNIIwvS8EUmo-1jjO2F3UGEUcrnihFXKBM2OZ1NXnjLN-SfnNEoSV2lYhHxU8OyufaMHhgucjGFkAC6BiGBKIuReKrDp_HEhpSk_vrmT2nzLVbCDB1HVwql1nyNSSHddQiAMFqDYvmYQiftDlWihLqvwRB2g34ded7rcx-oA_7F_csODb59VlOx29IdZ0FI5oeljno-HIEn3KDumPEHxAT8dog5IpTEaCgtIpUVNVmFFG1MZOpitB9-vN_hzfQKftdjPTcBUBHg9SElJ0fhG9CooHQuwVKDSmS9zgLohXeN1DpcTLJxVnT60q65ikJNQvFCi6_VWDH-bZSUQbWi7kvixbeivS6JrzvvCBQqkJJRLyTpb5B7M2pGu9owJ6Bgqi-v1SPfHxRhIncFcK2N8n2770KyigGaIBh6oKTU0B_ttKucbcmOEwTmq8VNLuBdR6qGy1c7GVph5IhvVKrtn-Nmh-2AuhgbApBqZ1eGhPKvf-q1foK-_OM9MPxgIr4fDAmIQQJ3nZrKU5LA8Zu8rIPT9Z1gTXcFddeQqwiItKTqkXN1u5W8BzBaNrQU18lxyITqi4lpSyD2pyKsEeomFxormtsBj1Q2weFitZsP2BMlKv6AwUXQDoVnVBwM4tne6YxJ_LlWhWOc2QkKdfMw5Hvcw-t4qkySNoRJE3eSHAhPT7Q4JV2uLKC569G86HpD-ZTzs5YJgyyQ-mhMAmKGNPPxFNZgGopzcPIxHYt0VaCjoSp2KIChzU7bN8mmpItGhUEcpjqEe9_ySS9pAM1LZ2-cRLdzMe1cmHj_VSElxcl3dKf5vl0-pQJmqEQIWM7rkiyHOZAeSnbrhxFbwEzoenk97hzqp6mWEVWAaeTsONYul_sm-Uh-uxMPwuRpntdo6urPBrhw9f9pnvE_CpNPR_FLLkhTAmpyuSTjptajmkbtL6kg9VHZDgNL3jpgiU0lVeOWKjwUOa6X8QZ8XAo54qlwEOgTqJ9xOGiwri1NnHfTQpI_vqPehMr8cyHW9lwXNn5tC-qndawwpChP1OVSZ1Oy4wBHTUTdLo_HGcU9pJDQOQL3KnFa4M0V9kQzlQ3Jtbg9Opg7phOPj2KwGJpnCDwHuS_9i6H70OPjCLUH6gEKKoHG8W2F8UBGUVQ5z03CVYjIfcKbG_w2MjSYpgx571EbcL_I6BS1jJRKpHksS27T8h8QYUykNCs_mbwkqscMBtUMKL7Yn1cOE_lz0Audfyl6j52HkH_pVi9Tf0jTJpQflucZv0ON05QDvJiN3scFmEQvLiTjbU45gU8B8sYcDsQeaeA1MI1MurlVlN2aSsECBceyPt-pXB5eCgtycxvf9af_FUD5LXMIufFOfd53Jf9lwxOhcXRBxTFVtB2YxVCIGpKOZCERc89uhDE2CboDB_FMIuNMeyfDhMvjjE1KcFoQYYnI-EwBsKApYyLGAjEcwzD49M92sV9--y8)

## 📜 Contract

[Open in the contract builder](https://game.singh.gg/docs/project/contract/#c=rVltb9zIDf4rhIAebFTZzeXQfrCBAo2dnJHrIUHtNB-K-8CVuKvxjmaE4WiV7eH-e0HOSPvm63mdfrKsF5LzkHz4sr8WGwpsvCuuvi-LaKKl4qq4I2sXvnc11UVZtNQuKHBx9e_iBoP1DHe93InwofGuKIv36Hqy8AUDFmVxTy05-Mlv0JJb--KXstiYmnxxVRRlEfwgkn4tTKS2uCpW3BZl4bCl9NwPjkJx9er7sui8cZGLq9dlMTQU5AUO1ZwjRuL5Cluaw8WDmHwvt0r4ZHGbLz93q4D19AB7Hq_fW-_DQ0DHJhrv8t0fsaWPGwr533-ZKvqQhF0WZVF7R18acsVV8W5DYQtxEgDGQWwIVtYv0IJaB7XBVcAWKnSwIIjBrFYUqJaXxfBZURYdhmjQFleFngFe_U0PIH9Ha-Q6PRx8WHMJiz6OR8unOjkQ-DCaD4ahNczGrURhNC1xxLZLSFe-zpgz2aVc_VZObjGOv8EtO6fMHrkEeewXj1RFnt94F4O3dyJj9siH2D40BBqDwFUgcglNTvh6tHBBXGFH8AMs5dQMfgkNWXsJ6Gp9jaPA6lYQvG-hwfRxlbQy1AEHBz65TGUcuuJmfBEDATd-9_KBXd7Z7aRSLTMMzkegr51F46g-F_CViWcAfgjbR0ewCOiqBjoKsCSMfSBoKaw05KKHFo0rYTCxgcq3rYks58IIlpAjfP8aarNcUiAXocYtH6LyVoVTQqVnZYXzoqk5M5rIRRMN8fydXGynMJruk6M2Pad2exJlDf4HQ83zO_17EmdJaAn6sfoxvQiEVQMNbgje_Bm4X1QWmYlLaDFWjYSVOPxh20lQ4sIeJfLfRzy9eASZQAVoGB4JlExOkVkT1J5S-Kiap3Scg3bcdi8OJcnAm4aqNSvlLK0foFOTp6QxDm0OohJI2XDZu0q5R6DcHRnhw_2tr2BhfbUuU75sO6ppycANCh8uttD6QBAbdIra0lgCazYkVCkuTbzKs3oWj6Ly921N8LJvaTKNhRcz-snDzu-bdy7IOcl2QN8PPtSCywLjDvTXfxzhQvoUTkJY5d1b5OZJmuz0K2B5QRITWPXnYlSbQMkjfqk3MAQ_wJq20AVipvoacgaBcWxqSuQp0gBDBRHXBDW2uKISlum2qzX_185Xa3EdVuvryQCFFGFj2CyshLW3tbDnguKgTD4Yt3rCgcfncHVWy6OBU64ESiybLBD14tOd3UrKK69H0tut30gvEndwfLOX_ylVpbKEQcjgO7AJi1qK0XO8Pvhg67lIOXH4rRSjJ5iKVBWmgqYMPnqOmz4yCJer_msYGkont0JCpOxWm1xA61QwO0ppitAQhigQLrzrGdj3WiB9dw0D2nViu-D7VQOoXyugSVh2m9aWXGAdVZFqNfPQzbeqWJBSxb1LdCBedT4qq4pW3pmvRzWcgD6_lp54LfF88Bwp7Lz0jOozVpmbBjnn6H3jfczXNw2GFZ167aEJRJOb1GcpMbZ7ZXZBDW6M78MVJPGKOkP0g5SiHcqTTmlutgwcjbUK5dIEyZm475LEyG9gZx4MxtUMfVdCnbLMOCGMGNCsmgjWOFJxRmT3zlGdXGEiNBJdKJbZo9wd_MgtcTrtVvk90fE3O-2tZ4alWPgil8nnU44dpN1RhknJ104QSGBSbBaiW6LwWk-o_2pFkyL1KjeBDaGNDSwwKHo8mKhNUvSCLlVesixG4akOY6QgbChF6i-v_5Q_vgaUUaLT7Mqp5OhrzAZh1xEGnrwhuXxKoTvrjk2SgnpowZh2o32dRN631z7fW-jTXLJHg2-eNSzsj2qnVdD3Vm_WGHE-qpg9sg6ee278yVhL9ZRzQiiZ0WKDUdoKK14RQ1uKSl2K9t3n2z3ezI8Ylr21qbnHlqCTSSsVJy_py_ADBHS1b6dTi_c6U61hGXybeh1tJtU5a9G-MhvtogiWki_y8gymjvGvk6QSjKtsXwsvvknWYy183QUvoEiDlJ16kYr-gBsqZcjsLCknLNDayxnc6_kDMUXt9sHRAKF3hyGU3lKAdhCMs002apx79sZQrbbixx0E9NVwhAvnT03ly28OsoeAHcN3kHv754TZ8TgAF9NAUMJ9Z9YkQvW_f-AGH4xNEfjeBPpAcfbIR8O_MAjrNInSnooEzd8cZZ3voO8S1nLWUILFjVxbyq80fYiAbpvqHkd06ujUXOfAERfCI8X8CQv7SxPWJuqWEJo6musRj9w2wcLHZr8eaCSmrPgDBk-C9ii8lOZgFK_-zjp24s_1ahf8mZNgom5dcvxIjgLGp9qkNIYoafplroGhd5kWd0VXOwuLW9_HEtAOUk-1PmPaHKQXUn80FYHkhrzLCZLWVGueg4mndJykQ9Wgky52bIBD7_bGvp1sKbq-JQVx3NYI7r1TTS8ZAOmlOzUtott5cu08MfHhoyq1FE8-kzPND_3yKTcwYyciwGpdT8Vy3O_g2LKbMK7OGC5otppNX479066XSaZwKd-5vd7l8tAlHyVu9_IhMXne07UoU_3ZAFfe_p_2Gf-jMfl0kr8SgrIlkCFXWzIdaoOv1nyd5788R5V7DJzq1hFLDE3qGrfS4V1D9H1ab6DLjZzwFB8l-g7UL2hlB2Ctkd3xflnI8qdnMptIm38uxGjODWEKG1PJPI2xWRpXP9GXpz5bip0meIeS-EEW3QnFA6SiT7l-0InLC4FeBd9H2rUNObR0PDraJ2aNp6oULIXmGQLPQe6xfzF0H3pT0QlqdzIDVNICTWvZBtdUShY1PuiQ8Iqj7zJvDo2JlJYGuy3Dog8c07yo6FQ2rZRqQmmDc9g4_WGBp0IqO_Ani1fK6qmCMQEtl1LrdUUxruTzpv0c9LgLL0Xvvgsm0s_ocJXnQ9k2RZ4b3Wf8DjXuthyeuZyiTxuwlL2B8tpaSw6rFuCG6Hghdi8Lr5Fp0gZbR8X0NUorWEV0K3t-UPnF2b8HjLC825CLb_unt_13n2_THiKdeK8_77taf4rRjdC0upDmWDrazjsmSVES6QwXKWNuNYzqUgXdeGt1J1Fqpb1Jy4TL04otRmhZSMIykanOBGAlW8ZMjJXvRWFefIZnh9gvv_0X) · Fingerprint `273da9`

**Team**: Carlos Humbert Jhon, Fanuel Wara, Semen Kovalenko · **Total**: 160 / 160

| Type | Item | Pts | Owner | Where | Done when | Partial |
| --- | --- | --- | --- | --- | --- | --- |
| Core | Global state machine | 10 |  | `src/states/game/ (TitleState, PlayState, UpgradeState, PauseState, FloorTransitionState, GameOverState, VictoryState)` | Every transition in the global state diagram can be triggered in game. | Title -> Play -> GameOver -> Title works, but Upgrade, Pause, FloorTransition or Victory is missing. |
| Core | Instructions | 5 |  | `src/states/game/TitleState.js, src/objects/ControlHints.js` | The title screen states the goal (escape 3 floors of hell) and the starting room has the controls drawn on the floor. | Controls are shown on the title screen only and the goal is not explained. |
| Core | Git usage | 5 |  |  | One branch per feature merged into main, with commits on at least 10 different days. | Branches are used |
| Core | Inheritance | 10 |  | `src/entities/Entity.js, src/entities/enemies/Enemy.js, src/objects/hazards/Hazard.js` | Entity, Enemy and Hazard each have 2+ subclasses, matching the Types table. | At least one base class has 2+ subclasses, but the code does not match the Types table. |
| Core | Types & JSDoc | 10 |  |  | The Checks workflow passes on the final commit, every function and class has a JSDoc block, and typedefs shared by more than one file live in src/globals.d.ts. | The Checks workflow passes, but some functions or classes have no JSDoc block. |
| Feature | Sword combat | 10 | Carlos Humbert Jhon | `src/entities/Player.js, src/objects/SwordSlash.js` | The player slashes a sword in the direction of the arrow key pressed; enemies inside the slash arc take damage, flash and are knocked back; slashes have a visible cooldown between swings. | The player slashes and damages enemies, but there is no knockback or the slash only goes in the movement direction. |
| Feature | Room clearing & locked doors | 10 | Carlos Humbert Jhon | `src/world/Room.js, src/objects/Door.js` | Entering a room with enemies shuts its doors; when the last enemy dies the doors open and a heart or bonus souls drop; walking through a door moves the player into the connected room. | Doors lock and unlock, but nothing drops when the room is cleared. |
| Feature | Enemy roster | 10 | Fanuel Wara | `src/entities/enemies/Chaser.js, Shooter.js, Charger.js` | Three enemies with visibly different behaviour: Chaser walks toward the player, Shooter stays still and fires at the player every 2 s, Charger winds up, dashes in a straight line and is stunned when it hits a wall. | Two of the three enemy types work. |
| Feature | Boss fight | 10 | Fanuel Wara | `src/entities/enemies/Boss.js, src/world/Room.js` | Each floor ends in a boss room; the boss has an on-screen health bar and switches to a second attack pattern below 50% health; a trapdoor to the next floor appears when it dies. | The boss has a health bar and one attack pattern, but no second phase. |
| Feature | Soul upgrades | 10 | Semen Kovalenko | `src/states/game/UpgradeState.js, src/objects/Soul.js, data/upgrades.json` | Killed enemies drop souls that fill a soul meter in the HUD; when the meter is full the game pauses and offers 3 random upgrades to pick from, and each boss kill gives one free pick. At least 6 upgrades, including 2 that add a projectile attack (sword wave, triple fireball). Souls reset on a new run. | Souls fill the meter and the upgrade screen works, but only stat upgrades exist (no projectile attacks). |
| Feature | Traps & hazards | 10 | Semen Kovalenko | `src/objects/hazards/ (Hazard.js, SpikeTrap.js, LavaTile.js, FireJet.js)` | Rooms contain spike traps that pop up on a timer, lava tiles that hurt anything standing on them, and fire jets that shoot flames in one direction; hazards damage both the player and enemies. | Two of the three hazard types work, or hazards only damage the player. |
| Technique | Procedural generation | 10 |  | `src/world/FloorGenerator.js` | Every floor of every run has a different room layout, always with a start room and a boss room that can be reached from it. | The layout changes between runs, but the boss room is sometimes missing or unreachable. |
| Technique | Entity state machine | 10 |  | `src/states/entity/player/, src/states/entity/charger/, src/states/entity/boss/` | Player, Charger and Boss switch states as in their diagrams (e.g. Charger visibly winds up, charges, then is stunned). | Only the player uses a state machine. |
| Technique | Collision | 10 |  | `src/entities/Entity.js, src/world/Room.js` | Player and enemies cannot pass walls or rocks; sword slashes, projectiles and hazards damage what they hit; touching an enemy hurts the player. | Wall collision works, but damage collisions do not. |
| Technique | AI / pathfinding | 10 |  | `src/services/Pathfinder.js` | Chasers find a path around rocks and hazards to reach the player, and re-route when the player moves. | Chasers path around rocks but do not re-route when the player moves. |
| Technique | Juice | 10 |  | `src/services/Juice.js` | Hits cause screen shake, a short hit-stop and a white flash; enemies burst into particles on death; damage numbers pop up over enemies. | Only two of these effects are in the game. |
| Technique | Sprites | 5 |  | `src/services/SpriteManager.js, assets/images/` | Player, enemies, boss, hazards and tiles are drawn from sprite sheets. | Some entities are still drawn as rectangles. |
| Technique | Observer | 5 |  | `src/services/EventBus.js` | The HUD hearts and soul meter update, and doors open, in response to events (playerDamaged, soulCollected, roomCleared). | The HUD uses events, but doors still check enemy counts every frame. |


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
| Boss fight | Fanuel | `src/entities/enemies/Boss.js`, `src/world/Room.js` | Each floor ends in a boss room; the boss has an on-screen health bar and switches to a second attack pattern below 50% health; a trapdoor to the next floor appears when it dies | The boss has a health bar and one attack pattern, but no second phase |
| Soul upgrades | Semen | `src/states/game/UpgradeState.js`, `src/objects/Soul.js`, `data/upgrades.json` | Killed enemies drop souls that fill a soul meter in the HUD; when the meter is full the game pauses and offers 3 random upgrades to pick from, and each boss kill gives one free pick. At least 6 upgrades, including 2 that add a projectile attack (sword wave, triple fireball). Souls reset on a new run | Souls fill the meter and the upgrade screen works, but only stat upgrades exist (no projectile attacks) |
| Traps & hazards | Semen | `src/objects/hazards/` (`Hazard.js`, `SpikeTrap.js`, `LavaTile.js`, `FireJet.js`) | Rooms contain spike traps that pop up on a timer, lava tiles that hurt anything standing on them, and fire jets that shoot flames in one direction; hazards damage both the player and enemies | Two of the three hazard types work, or hazards only damage the player |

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
    Intro --> PhaseOne : intro animation ends
    PhaseOne --> PhaseTwo : health drops below 50%
    PhaseTwo --> Dying : health reaches 0
    Dying --> [*] : death animation ends (trapdoor spawns)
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
