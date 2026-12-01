# Record measurements

Tempo, key and mode estimated for the catalog from Apple's public 30-second previews, by `tools/measure-records.mjs`
(resolves each record with the game's own matcher, downloads the preview to a scratch folder, decodes it with ffmpeg,
runs `tools/measure_audio.py`, then deletes the audio). Measured 2026-11-30. Only numbers are stored: no audio, notes or
melodies.

**Read these as estimates.** A 30-second preview may be an intro, a breakdown, a remaster or an edit, and the key
estimator (a chromagram against Krumhansl-Schmuckler profiles) is weak on drum-heavy dance music: the median margin
over the runner-up key is only 0.08. Treat a key as confirmed only when `keyConfident` is true.
Tempo is the candidate nearest the catalog bpm among the estimator's octave-related candidates; `tempoRaw` is the
strongest raw candidate. Many catalog tempos are themselves estimates (`bpmEst`).

| | Count |
|---|---|
| Records in the catalog | 105 |
| Measured | 100 |
| Key marked confident | 14 |
| Tempo confidence 0.5 or more | 51 |
| Measured tempo more than 3 bpm from the catalog | 47 |
| No preview found | 5 |

## Every record

| Record | Catalog bpm | Measured | Conf. | Key | Key conf. | Matched preview |
|---|---|---|---|---|---|---|
| Chic - Good Times | 110 | 110.8 | 0.56 | B minor | 0.131 | Chic - Good Times |
| Sylvester - You Make Me Feel (Mighty Real) | 124 | 130.8 | 0.65 | F major | 0.102 | Sylvester - You Make Me Feel (Mighty Real) |
| Loleatta Holloway - Love Sensation | 124 | 117.5 | 0.65 | A minor | 0.044 | Loleatta Holloway - Love Sensation |
| Gwen Guthrie - Padlock (Special Mix By Larry Levan) | 104 | 115 | 0.64 | F major | 0.015 | Gwen Guthrie - Padlock |
| Peech Boys - Don't Make Me Wait | 118 | 115.5 | 0.6 | C minor | 0.047 | Peech Boys - Don't Make Me Wait |
| Taana Gardner - Heartbeat | 118 | 97.5 | 0.65 | B minor | 0.149 | Taana Gardner - Heartbeat (2012 - Remaster) |
| Loose Joints - Is It All Over My Face? | 118 | 117.5 | 0.46 | B minor | 0.08 | Loose Joints - Is It All over My Face? (Female Vocal) [2012 - Remaster] |
| Class Action featuring Chris Wiltshire - Weekend | 120 | 122.2 | 0.67 | A minor | 0.016 | Class Action - Weekend (feat. Chris Wiltshire) |
| Double Exposure - Ten Percent | 120 | 120.2 | 0.62 | G major (confident) | 0.091 | Double Exposure - Ten Percent |
| D Train - You're the One for Me | 116 | 120.2 | 0.66 | B minor | 0.117 | D Train - You're the One for Me |
| Sharon Redd - Can You Handle It | 120 | 109 | 0.53 | F major | 0.023 | Sharon Redd - Can You Handle It |
| Dinosaur L - Go Bang! #5 / Clean On Your Bean #1 | 118 | 131 | 0.51 | A minor | 0.046 | Dinosaur L - Go Bang! #5 |
| Donna Summer - I Feel Love | 126 | 126 | 0.22 | C minor | 0.03 | Donna Summer - I Feel Love |
| Strafe - Set It Off | 114 | 111.8 | 0.36 | A minor | 0.179 | Strafe - Set It Off (Vocal) |
| Gary's Gang - Keep On Dancin' | 120 | 127.5 | 0.53 | E major | 0.041 | Gary's Gang - Keep On Dancin' |
| Cheryl Lynn - Cheryl Lynn (incl. Got to Be Real) | 110 | | | | | none (no preview: search failed (no fetch)) |
| Masters At Work - Blood Vibes / The Ha Dance | 124 | 122 | 0.34 | B minor | 0.044 | Masters At Work - The Ha Dance (Ken / Lou Mixx) |
| Hardrive - Deep Inside | 124 | 123.8 | 0.58 | B minor | 0.2 | Hardrive - Deep Inside |
| Kenny 'Dope' Presents The Bucketheads - The Bomb! (These Sounds Fall Into My Mind) | 125 | 126 | 0.67 | A minor | 0.184 | The Bucketheads - The Bomb! (These Sound Fall Into My Mind) [Radio Edit] |
| MAW feat. India - To Be In Love (MAW 99 Mix) | 124 | 122 | 0.59 | C minor | 0.07 | MAW - To Be in Love (Straight from MAW Studio) [feat. India] |
| Nuyorican Soul - Runaway | 122 | 110 | 0.7 | B minor | 0.037 | Nuyorican Soul - Runaway (feat. India) |
| Kerri Chandler - Atmosphere E.P. Vol. 1 | 122 | 122 | 0.66 | B minor | 0.224 | Kerri Chandler - Atmosphere (The Lost Dubs) |
| Kerri Chandler - The Mood EP (incl. Rain) | 122 | 125 | 0.78 | B minor | 0.105 | Kerri Chandler - Rain |
| The Todd Terry Project - Weekend / Just Wanna Dance | 122 | 123 | 0.25 | B minor | 0.099 | The Todd Terry Project - Weekend |
| Royal House - Can You Party | 122 | 123 | 0.29 | B major | 0.031 | Royal House - Can You Party? |
| Black Riot - A Day In The Life | 124 | 120.2 | 0.39 | B minor | 0.066 | Black Riot - A Day in the Life (Bonus Dub) |
| Barbara Tucker - Beautiful People | 124 | 124 | 0.67 | F major | 0.052 | Barbara Tucker - Beautiful People (Mood II Swing Dub) |
| Reel 2 Real featuring The Mad Stuntman - I Like To Move It | 126 | 123 | 0.64 | C minor | 0.057 | Reel 2 Real - I Like to Move It (feat. The Mad Stuntman) [Reel 2 Real Dub] |
| Ultra Nate - Free | 126 | 125 | 0.63 | C minor | 0.011 | Ultra Naté - Free |
| Roger Sanchez - Another Chance | 124 | 128 | 0.66 | G minor (confident) | 0.218 | Roger Sanchez - Another Chance |
| Armand Van Helden featuring Duane Harden - You Don't Know Me | 125 | 130 | 0.69 | F major | 0.026 | Armand Van Helden - You Don't Know Me (feat. Duane Harden) |
| David Morales presents The Face - Needin' U | 126 | 126 | 0.75 | A minor | 0.01 | David Morales, Wh0, Sam Frandisco & Steve Martano - Needin' U (David Morales & Wh0 vs. Sam Frandisco & Steve Martano) |
| Mood II Swing featuring Carole Sylvan - Closer | 122 | 123 | 0.72 | B minor | 0.066 | Mood II Swing - Closer (feat. Carole Sylvan) [The Deepshakerz Extended Rework] |
| Everything But The Girl - Missing (Todd Terry Remix) | 126 | 123.2 | 0.71 | A minor (confident) | 0.3 | Everything But the Girl - Missing |
| Francois K - FK-EP | 122 | 120.2 | 0.79 | B minor | 0.007 | François K. & Freddie Turner - Hypnodelic |
| Phuture - Acid Tracks | 120 | 120.2 | 0.57 | B minor | 0.107 | Phuture - Acid Tracks |
| Mr. Fingers - Washing Machine / Can You Feel It | 118 | 113.5 | 0.07 | B minor | 0.034 | Mr. Fingers - Washing Machine |
| Marshall Jefferson - Move Your Body (The House Music Anthem) | 122 | 122.2 | 0.75 | A minor | 0.054 | Marshall Jefferson - Move Your Body |
| Adonis - No Way Back | 120 | 125.2 | 0.04 | B minor | 0.159 | Adonis - No Way Back |
| Farley 'Jackmaster' Funk & Jesse Saunders featuring Darryl Pandy - Love Can't Turn Around | 120 | 122.2 | 0.26 | F major | 0.08 | Farley "Jackmaster" Funk - Love Can't Turn Around |
| Steve 'Silk' Hurley - Jack Your Body | 120 | 123 | 0.39 | B minor | 0.135 | Steve "Silk" Hurley - Jack Your Body (Doorly Club Rub) |
| Chip E. - Like This | 118 | 120.2 | 0.16 | B minor | 0.006 | Chip E - Like This (Big Drum Dub) |
| Cajmere - Percolator | 126 | 126 | 0.71 | B minor | 0.02 | Cajmere - Percolator (Reworked '10) |
| Frankie Knuckles Presents Jamie Principle - Your Love / Baby Wants To Ride | 118 | 117.5 | 0.46 | G major | 0.019 | Frankie Knuckles - Your Love |
| Frankie Knuckles - The Whistle Song | 122 | 120.2 | 0.74 | G major (confident) | 0.058 | Frankie Knuckles - The Whistle Song |
| Frankie Knuckles Presents Satoshi Tomiie featuring Robert Owens - Tears | 120 | | | | | none (no preview: no match on iTunes) |
| Mood II Swing featuring Lauren - Magical Life | 122 | 126 | 0.73 | B minor | 0.092 | Mood II Swing - Magical Life (Magic Beats) [feat. Lauren] |
| Crystal Waters - Gypsy Woman (She's Homeless) | 120 | 121 | 0.48 | A minor (confident) | 0.314 | Crystal Waters - Gypsy Woman (La Da Dee La Da Da) |
| Robin S - Show Me Love (StoneBridge Mix) | 122 | 120.2 | 0.74 | A minor | 0.058 | Robin S. - Show Me Love |
| CeCe Peniston - Finally | 122 | 120.2 | 0.55 | B minor (confident) | 0.149 | CeCe Peniston - Finally |
| Black Box - Ride On Time | 118 | 118.8 | 0.37 | A minor (confident) | 0.187 | Black Box - Ride On Time |
| Snap! - Rhythm Is A Dancer | 114 | 124.5 | 0.35 | A minor | 0.202 | Snap! - Rhythm Is a Dancer |
| C+C Music Factory - Gonna Make You Sweat (Everybody Dance Now) | 114 | 114.8 | 0.41 | B minor | 0.118 | C+C Music Factory - Gonna Make You Sweat (Everybody Dance Now) |
| Inner City - Good Life | 120 | 121.5 | 0.19 | B minor | 0.102 | Inner City - Good Life |
| Grover Washington Jr. - Winelight | 96 | 98.8 | 0.66 | C minor | 0.064 | Grover Washington, Jr. - Winelight |
| Model 500 - No UFO's | 120 | 124.5 | 0.17 | G# minor | 0.067 | Model 500 - No Ufo's (Vocal) |
| Model 500 - Night Drive (Thru-Babylon) | 118 | 127 | 0.17 | G major | 0.114 | Model 500 - Night Drive (Thru-Babylon) |
| Cybotron - Clear | 112 | 125.2 | 0.31 | B minor | 0.086 | Cybotron - Clear |
| Cybotron - Alleys of Your Mind | 110 | 127 | 0.71 | A minor | 0.211 | Cybotron - Alleys Of Your Mind |
| Rhythim Is Rhythim - Strings of Life | 124 | 127.5 | 0.28 | F# major | 0.009 | Rhythim Is Rhythim - Strings Of Life |
| Rhythim Is Rhythim - Nude Photo | 124 | 123.5 | 0.45 | B minor | 0.108 | Rhythim Is Rhythim - Nude Photo |
| Robert Hood - Minimal Nation | 130 | 142.2 | 0.46 | B minor | 0.106 | Robert Hood - SH-101 |
| Jeff Mills - Kat Moda EP | 136 | 137.5 | 0.67 | A minor | 0.26 | Jeff Mills - The Bells |
| Underground Resistance - Riot EP | 138 | | | | | none (no preview: no close match (best: LoXh - Chrome Heart Riot)) |
| Drexciya - The Quest | 128 | 127.5 | 0.25 | B minor | 0.13 | Drexciya - Wavejumper |
| 69 - 4 Jazz Funk Classics | 120 | 130.8 | 0.41 | A minor | 0.014 | 69 - My Machines |
| Octave One - I Believe | 123 | 126 | 0.17 | A minor | 0.063 | Octave One - I Believe |
| Reese - Just Want Another Chance | 122 | 122 | 0.44 | B minor | 0.104 | Reese - Just Want Another Chance |
| Afrika Bambaataa & Soulsonic Force - Planet Rock | 128 | 127 | 0.4 | B minor | 0.083 | Afrika Bambaataa & The Soulsonic Force - Planet Rock |
| Kraftwerk - Trans-Europe Express | 108 | 107.8 | 0.3 | C minor | 0.116 | Kraftwerk - Trans-Europe Express (2009 Remaster) |
| The Egyptian Lover - Egypt, Egypt | 120 | 127 | 0.41 | A minor | 0.146 | The Egyptian Lover - Egypt Egypt |
| Newcleus - Jam On It | 114 | 117.2 | 0.2 | B minor | 0.12 | Newcleus - Jam On It |
| Mantronix - Bassline | 118 | 102.8 | 0.52 | B minor | 0.088 | Mantronix - Bassline |
| Man Parrish - Hip Hop, Be Bop (Don't Stop) | 116 | 119 | 0.46 | B minor | 0.074 | Man Parrish - Hip Hop, Be Bop (Don't Stop) |
| Warp 9 - Light Years Away | 110 | 116.2 | 0.09 | B minor | 0.065 | Warp 9 - Light Years Away |
| The Sugarhill Gang - Rapper's Delight | 110 | 111.2 | 0.59 | B minor | 0.118 | The Sugarhill Gang - Rapper's Delight |
| Grandmaster Flash and the Furious Five - The Message | 100 | 100.5 | 0.73 | B minor | 0.202 | Grandmaster Flash & The Furious Five - The Message |
| Grandmaster Flash - The Adventures of Grandmaster Flash on the Wheels of Steel | 100 | | | | | none (no preview: no match on iTunes) |
| LL Cool J - I Need a Beat | 98 | 117.5 | 0.1 | B minor | 0.004 | LL COOL J - I Need a Beat |
| Run-D.M.C. - It's Like That / Sucker M.C.'s | 103 | 121.5 | 0.66 | G major | 0.003 | Run-DMC - It's Like That |
| Eric B. & Rakim - Eric B. Is President | 96 | 96.5 | 0.35 | B minor | 0.116 | Eric B. & Rakim - Eric B. Is President |
| Incredible Bongo Band - Bongo Rock | 110 | 125 | 0.36 | E major (confident) | 0.087 | Incredible Bongo Band - Bongo Rock |
| The Honey Drippers - Impeach the President | 100 | 95.2 | 0.8 | B minor | 0.144 | The Honey Drippers - Impeach the President |
| James Brown - Funky Drummer | 100 | 96.5 | 0.14 | A minor | 0.024 | James Brown - Funky Drummer (Pt. 1 & 2) |
| Melvin Bliss - Synthetic Substitution | 96 | 94.5 | 0.53 | G major | 0.004 | Melvin Bliss - Synthetic Substitution |
| Lyn Collins - Think (About It) | 100 | 111.5 | 0.66 | B minor | 0 | Lyn Collins - Think (About It) |
| Bob James - Two | 96 | 104.8 | 0.59 | F major (confident) | 0.117 | Bob James - Take Me To the Mardi Gras |
| The Meters - Cissy Strut | 98 | 87.5 | 0.47 | C major | 0.048 | The Meters - Cissy Strut |
| Dennis Coffey and the Detroit Guitar Band - Scorpio | 112 | 114.8 | 0.52 | A minor (confident) | 0.249 | Dennis Coffey & The Detroit Guitar Band - Scorpio |
| Jeff Mills - Waveform Transmission Vol. 1 | 134 | | | | | none (no preview: no match on iTunes) |
| X-101 - X-101 | 138 | 124.5 | 0.31 | A minor | 0.069 | X-101 - Sonic Destroyer |
| Ben Klock - One | 128 | 128 | 0.6 | B minor | 0.05 | Ben Klock - Before One |
| Marcel Dettmann - Dettmann | 130 | 139.8 | 0.65 | B minor | 0.082 | Marcel Dettmann - Argon (Original Mix) |
| Ricardo Villalobos - Alcachofa | 124 | 129.2 | 0.59 | B minor | 0.126 | Ricardo Villalobos - Dexter |
| Basic Channel - Phylyps Trak | 122 | 115 | 0.24 | B minor | 0.083 | Basic Channel - Phylyps Trak |
| Basic Channel - Quadrant Dub | 120 | 124 | 0.85 | B minor | 0.054 | Basic Channel - Quadrant Dub I |
| Plastikman - Sheet One | 120 | 137.8 | 0.32 | B minor (confident) | 0.24 | Plastikman - Helikopter (Remastered) |
| Joey Beltram - Energy Flash | 130 | 123 | 0.33 | A minor | 0.069 | Joey Beltram - Energy Flash |
| Gas - Pop | 122 | 114.2 | 0.3 | C minor (confident) | 0.248 | Gas - Pop |
| Aphex Twin - Selected Ambient Works 85-92 | 100 | 114.8 | 0.49 | A# major | 0.007 | Aphex Twin - Xtal |
| The KLF - Chill Out | 90 | 73.9 | 0.72 | C major (confident) | 0.07 | Iration - Chill out |
| The Orb - The Orb's Adventures Beyond the Ultraworld | 100 | 101 | 0.37 | C major | 0.06 | The Orb - Into the Fourth Dimension: Essenes in Starlight |
| Global Communication - 76:14 | 90 | 98.8 | 0.44 | D major (confident) | 0.057 | Global Communication - 4:14 |
| Alexander Robotnick - Problèmes d'Amour | 118 | 126 | 0.39 | B minor | 0.201 | Alexander Robotnick - Problèmes d'amour (Underground) |
| Klein + M.B.O. - Dirty Talk | 120 | 123 | 0.39 | F major | 0.02 | Klein & M.B.O. - Dirty Talk |
