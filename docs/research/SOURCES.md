# Research sources

How the data in `src/data/` was checked: sources, methods and limits. Tempo and key measurements are in [`MEASUREMENTS.md`](MEASUREMENTS.md).

## Contents

1. [House, garage, disco and acid records](#house-garage-disco-and-acid-records)
2. [Techno, hip-hop, funk, soul, jazz and leftfield records](#techno-hip-hop-funk-soul-jazz-and-leftfield-records)
3. [Gear and lore](#gear-and-lore)

## House, garage, disco and acid records

Data file: `src/data/records_house.js` (54 records).

### How this was verified (read first)

- Artist, title, label and year were checked against Discogs release/master pages and Wikipedia song/album pages, using web search results restricted to `discogs.com` and `wikipedia.org`.
- `WebFetch` could not reach any host in this environment (DNS error), so no page was opened directly. Every claim comes from what the search results reported about those pages. The source URL in each row is the page the search surfaced for that record.
- The shared web-search budget ran out before the whole target list could be checked. The catalog therefore has 54 records, not about 70, and nothing was added unverified to pad the count (see "Not covered" below).
- **BPM:** no BPM site was consulted. Every `bpm` is an estimate from genre and era, and every `bpmEst` is `true`. (Wikipedia's Acid Tracks article says Marshall Jefferson slowed the track from about 130 to 120 bpm, so 120 is consistent with it, but it is still flagged as an estimate.)
- **energy, rarity, price, vibe, pick** are game-design judgments, not claims about real records or real market prices. No record was graded `grail`.
- **city** is the scene or label base. Where a source named it (for example Strictly Rhythm, Nervous and King Street Sounds as New York labels; Trax and Cajual as Chicago; Strafe as Brooklyn; D Train as a New York duo) it comes from the source. Otherwise it is general knowledge, and where I was not sure I used a country (`USA`, `Italy`, `Germany`) instead of a city.
- **format** is `12"` where a search result described a 12-inch pressing. Inferred rather than stated in the retrieved text: Crystal Waters "Gypsy Woman" (12" formats were listed on a Wikipedia-derived page), and the two Mood II Swing King Street Sounds records (catalogue-numbered King Street releases; the 12" format was not stated in the text I saw). The Cheryl Lynn entry is deliberately the `LP` (Columbia, October 1978), because I could not confirm a 12" single of "Got to Be Real".

### Catalog

| id | Artist - Title | Label | Year | Source |
|---|---|---|---|---|
| chic_good_times | Chic - Good Times | Atlantic Records | 1979 | https://en.wikipedia.org/wiki/Good_Times_(Chic_song) |
| sylvester_you_make_me_feel_mighty_real | Sylvester - You Make Me Feel (Mighty Real) | Fantasy Records | 1978 | https://en.wikipedia.org/wiki/You_Make_Me_Feel_(Mighty_Real) |
| loleatta_holloway_love_sensation | Loleatta Holloway - Love Sensation | Gold Mind Records | 1980 | https://en.wikipedia.org/wiki/Love_Sensation (Discogs GG 505 promo listing also seen) |
| gwen_guthrie_padlock | Gwen Guthrie - Padlock (Special Mix By Larry Levan) | Garage Records | 1983 | https://www.discogs.com/release/222708-Gwen-Guthrie-Padlock-Special-Mix-By-Larry-Levan (Discogs master page says Levan played versions at the Paradise Garage) |
| peech_boys_dont_make_me_wait | Peech Boys - Don't Make Me Wait | West End Records | 1982 | https://en.wikipedia.org/wiki/Don't_Make_Me_Wait_(Peech_Boys_song) |
| taana_gardner_heartbeat | Taana Gardner - Heartbeat | West End Records | 1981 | https://en.wikipedia.org/wiki/Heartbeat_(Taana_Gardner_song) |
| loose_joints_is_it_all_over_my_face | Loose Joints - Is It All Over My Face? | West End Records | 1980 | https://www.discogs.com/release/235302-Loose-Joints-Is-It-All-Over-My-Face |
| class_action_weekend | Class Action featuring Chris Wiltshire - Weekend | Sleeping Bag Records | 1983 | https://en.wikipedia.org/wiki/Class_Action_(band) (Discogs listing shows Sleeping Bag SLX-1 with a Levan credit on B1) |
| double_exposure_ten_percent | Double Exposure - Ten Percent | Salsoul Records | 1976 | https://en.wikipedia.org/wiki/Ten_Percent_(song) |
| d_train_youre_the_one_for_me | D Train - You're the One for Me | Prelude Records | 1981 | https://en.wikipedia.org/wiki/You're_the_One_for_Me_(D_Train_song) |
| sharon_redd_can_you_handle_it | Sharon Redd - Can You Handle It | Prelude Records | 1981 | https://www.discogs.com/master/118201-Sharon-Redd-Can-You-Handle-It |
| dinosaur_l_go_bang | Dinosaur L - Go Bang! #5 / Clean On Your Bean #1 | Sleeping Bag Records | 1982 | https://www.discogs.com/release/19135-Dinosaur-L-Go-Bang-5-Clean-On-Your-Bean-1 |
| donna_summer_i_feel_love | Donna Summer - I Feel Love | Casablanca Records | 1977 | https://en.wikipedia.org/wiki/I_Feel_Love |
| strafe_set_it_off | Strafe - Set It Off | Jus-Born Records | 1984 | https://www.discogs.com/release/19828-Strafe-Set-It-Off |
| garys_gang_keep_on_dancin | Gary's Gang - Keep On Dancin' | CBS | 1979 | https://en.wikipedia.org/wiki/Keep_On_Dancin'_(Gary's_Gang_song) |
| cheryl_lynn_cheryl_lynn | Cheryl Lynn - Cheryl Lynn (LP, incl. Got to Be Real) | Columbia | 1978 | https://en.wikipedia.org/wiki/Cheryl_Lynn_(album) |
| masters_at_work_blood_vibes_the_ha_dance | Masters At Work - Blood Vibes / The Ha Dance | Cutting Records | 1991 | https://www.discogs.com/release/24943-Masters-At-Work-Blood-Vibes |
| hardrive_deep_inside | Hardrive - Deep Inside | Strictly Rhythm | 1993 | https://www.discogs.com/release/20174-Hardrive-Deep-Inside |
| bucketheads_the_bomb | Kenny 'Dope' Presents The Bucketheads - The Bomb! (These Sounds Fall Into My Mind) | Henry Street Music | 1995 | https://en.wikipedia.org/wiki/The_Bomb!_(These_Sounds_Fall_into_My_Mind) |
| maw_feat_india_to_be_in_love | MAW feat. India - To Be In Love (MAW 99 Mix) | MAW Records | 1999 | https://www.discogs.com/release/3006-MAW-Feat-India-To-Be-In-Love-1999-Remixes |
| nuyorican_soul_runaway | Nuyorican Soul - Runaway | Talkin' Loud | 1997 | https://www.discogs.com/release/805904-Nuyorican-Soul-Runaway |
| kerri_chandler_atmosphere_ep_vol_1 | Kerri Chandler - Atmosphere E.P. Vol. 1 | Shelter Records | 1993 | https://www.discogs.com/release/7345-Kerri-Chandler-Atmosphere-EP-Vol-1 |
| kerri_chandler_the_mood_ep | Kerri Chandler - The Mood EP (incl. Rain) | Nervous Records | 1998 | https://www.discogs.com/Kerri-Chandler-The-Mood-EP/release/129204 |
| todd_terry_project_weekend | The Todd Terry Project - Weekend / Just Wanna Dance | Sleeping Bag Records | 1988 | https://www.discogs.com/The-Todd-Terry-Project-Weekend-Just-Wanna-Dance/release/50496 |
| royal_house_can_you_party | Royal House - Can You Party | Idlers Records | 1988 | https://www.discogs.com/master/20545-Royal-House-Can-You-Party |
| black_riot_a_day_in_the_life | Black Riot - A Day In The Life | Fourth Floor Records | 1988 | https://www.discogs.com/release/8843-Black-Riot-A-Day-In-The-Life |
| barbara_tucker_beautiful_people | Barbara Tucker - Beautiful People | Strictly Rhythm | 1994 | https://en.wikipedia.org/wiki/Beautiful_People_(Barbara_Tucker_song) |
| reel_2_real_i_like_to_move_it | Reel 2 Real featuring The Mad Stuntman - I Like To Move It | Strictly Rhythm | 1993 | https://www.discogs.com/master/75615-Reel-2-Real-Featuring-The-Mad-Stuntman-I-Like-To-Move-It |
| ultra_nate_free | Ultra Nate - Free | Strictly Rhythm | 1997 | https://www.discogs.com/release/24696-Ultra-Nat%C3%A9-Free |
| roger_sanchez_another_chance | Roger Sanchez - Another Chance | Defected | 2001 | https://en.wikipedia.org/wiki/Another_Chance_(Roger_Sanchez_song) |
| armand_van_helden_you_dont_know_me | Armand Van Helden featuring Duane Harden - You Don't Know Me | ffrr | 1999 | https://discogs.com/Armand-Van-Helden-Featuring-Duane-Harden-You-Dont-Know-Me/release/11697 |
| david_morales_presents_the_face_needin_u | David Morales presents The Face - Needin' U | Manifesto | 1998 | https://en.wikipedia.org/wiki/Needin'_U |
| mood_ii_swing_closer | Mood II Swing featuring Carole Sylvan - Closer | King Street Sounds | 1994 | https://www.discogs.com/release/27325-Mood-II-Swing-Feat-Carol-Sylvan-Closer |
| everything_but_the_girl_missing | Everything But The Girl - Missing (Todd Terry Remix) | Atlantic Records | 1995 | https://en.wikipedia.org/wiki/Missing_(Everything_but_the_Girl_song) |
| francois_k_fk_ep | Francois K - FK-EP | Wave Music | 1995 | https://www.discogs.com/master/35023-Fran%C3%A7ois-K-FK-EP |
| phuture_acid_tracks | Phuture - Acid Tracks | Trax Records | 1987 | https://www.discogs.com/release/1949-Phuture-Acid-Tracks (Wikipedia: https://en.wikipedia.org/wiki/Acid_Tracks) |
| mr_fingers_washing_machine_can_you_feel_it | Mr. Fingers - Washing Machine / Can You Feel It | Trax Records | 1986 | https://www.discogs.com/release/1948-Mr-Fingers-Washing-Machine-Can-You-Feel-It |
| marshall_jefferson_move_your_body | Marshall Jefferson - Move Your Body (The House Music Anthem) | Trax Records | 1986 | https://en.wikipedia.org/wiki/Move_Your_Body_(Marshall_Jefferson_song) |
| adonis_no_way_back | Adonis - No Way Back | Trax Records | 1986 | https://www.discogs.com/master/6738-Adonis-No-Way-Back |
| farley_jackmaster_funk_love_cant_turn_around | Farley 'Jackmaster' Funk & Jesse Saunders featuring Darryl Pandy - Love Can't Turn Around | D.J. International | 1986 | https://en.wikipedia.org/wiki/Love_Can't_Turn_Around |
| steve_silk_hurley_jack_your_body | Steve 'Silk' Hurley - Jack Your Body | Underground | 1986 | https://en.wikipedia.org/wiki/Jack_Your_Body |
| chip_e_like_this | Chip E. - Like This | D.J. International | 1985 | https://www.discogs.com/release/1246592-Chip-E-Like-This |
| cajmere_percolator | Cajmere - Percolator | Cajual Records | 1992 | https://www.discogs.com/release/36634-Cajmere-Percolator |
| frankie_knuckles_your_love | Frankie Knuckles Presents Jamie Principle - Your Love / Baby Wants To Ride | Trax Records | 1987 | https://en.wikipedia.org/wiki/Your_Love_(Jamie_Principle_song) |
| frankie_knuckles_the_whistle_song | Frankie Knuckles - The Whistle Song | Virgin Records | 1991 | https://www.discogs.com/release/35622-Frankie-Knuckles-The-Whistle-Song |
| frankie_knuckles_presents_satoshi_tomiie_tears | Frankie Knuckles Presents Satoshi Tomiie featuring Robert Owens - Tears | FFRR | 1989 | https://www.discogs.com/master/61791-Frankie-Knuckles-Presents-Satoshi-Tomiie-Tears |
| mood_ii_swing_magical_life | Mood II Swing featuring Lauren - Magical Life | King Street Sounds | 2005 | https://www.discogs.com/release/560919-Mood-II-Swing-Feat-Lauren-Magical-Life |
| crystal_waters_gypsy_woman | Crystal Waters - Gypsy Woman (She's Homeless) | Mercury Records | 1991 | https://en.wikipedia.org/wiki/Gypsy_Woman_(Crystal_Waters_song) |
| robin_s_show_me_love | Robin S - Show Me Love (StoneBridge Mix) | Big Beat | 1992 | https://en.wikipedia.org/wiki/Show_Me_Love_(Robin_S._song) |
| cece_peniston_finally | CeCe Peniston - Finally | A&M Records | 1991 | https://en.wikipedia.org/wiki/Finally_(CeCe_Peniston_song) |
| black_box_ride_on_time | Black Box - Ride On Time | Groove Groove Melody | 1989 | https://www.discogs.com/release/107710-Black-Box-Ride-On-Time |
| snap_rhythm_is_a_dancer | Snap! - Rhythm Is A Dancer | Logic Records | 1992 | https://en.wikipedia.org/wiki/Rhythm_Is_a_Dancer |
| cc_music_factory_gonna_make_you_sweat | C+C Music Factory - Gonna Make You Sweat (Everybody Dance Now) | Columbia | 1990 | https://en.wikipedia.org/wiki/Gonna_Make_You_Sweat_(Everybody_Dance_Now) |
| inner_city_good_life | Inner City - Good Life | 10 Records | 1988 | https://en.wikipedia.org/wiki/Good_Life_(Inner_City_song) |

### Required entries

- Phuture "Acid Tracks" (Trax, 1987): `phuture_acid_tracks`
- Crystal Waters "Gypsy Woman (She's Homeless)": `crystal_waters_gypsy_woman`
- Robin S "Show Me Love": `robin_s_show_me_love`
- Masters At Work-related: `masters_at_work_blood_vibes_the_ha_dance`, `maw_feat_india_to_be_in_love`, `nuyorican_soul_runaway` (a project by MAW), `hardrive_deep_inside` (Louie Vega credited as producer), `bucketheads_the_bomb` (Kenny 'Dope' Gonzalez), plus the Gonzalez/Vega mixes on `barbara_tucker_beautiful_people`
- Kerri Chandler: `kerri_chandler_atmosphere_ep_vol_1`, `kerri_chandler_the_mood_ep`
- Larry Levan-associated, each with a source stating the credit: `gwen_guthrie_padlock` (special mix by Levan), `peech_boys_dont_make_me_wait` (produced by Levan), `taana_gardner_heartbeat` (club version mixed by Levan), `loose_joints_is_it_all_over_my_face` (Levan remix), `class_action_weekend` (Levan credit on the Sleeping Bag 12")
- Frankie Knuckles: `frankie_knuckles_your_love`, `frankie_knuckles_the_whistle_song`, `frankie_knuckles_presents_satoshi_tomiie_tears`

### Game picks

- `warped`: phuture_acid_tracks
- `first_record`: everything_but_the_girl_missing (Todd Terry remix, common, warm-up energy 3)
- `dollar_bin_closer`: cece_peniston_finally (A&M, 1991, common, price 2)
- `act1_set` (2): barbara_tucker_beautiful_people (builder, energy 4) and robin_s_show_me_love (peak, energy 5)
- Intended four-record opening set: Missing (warm, 3) -> Beautiful People (build, 4) -> Show Me Love (peak, 5) -> Finally (close, 4). The warped Acid Tracks sits outside that set, since the story has the kid's copy unplayable.

### Discrepancies and judgment calls worth knowing

- **Robin S "Show Me Love" year:** Discogs dates the US Big Beat StoneBridge promo 12" (DMD 1962) to 1992 and a later Big Beat 12" (0-10110) to 1993. Wikipedia dates the StoneBridge remix to 1992 in one place and 1993 in another. I used 1992. The original (Champion Records, UK, 1990) is a different release.
- **The Bucketheads "The Bomb!":** Wikipedia gives February 1995; one Discogs US 12" (Henry Street HS 166) is dated 1994. I used 1995.
- **Kerri Chandler "Atmosphere":** The search results gave Shelter Records (SHL-1004, 1993, with a 1994 repress). One page listing Madhouse releases also named the Atmosphere E.P. Vol. 1 under Madhouse, so the Shelter/Madhouse relationship is not fully settled. I used Shelter, as the Discogs entry does.
- **Kerri Chandler "Rain":** It is on The Mood EP (Nervous NE 20316, listed as 1998), not on Madhouse. A separate "Rain (The New Mixes)" 12" (Nervous NE 20434) is dated 2000.
- **Taana Gardner "Heartbeat":** Discogs release pages and Wikipedia say 1981; one Discogs artist biography says 1980. I used 1981.
- **Class Action "Weekend":** Wikipedia says the 1983 version was remixed by Morales and Munzibai and by Levan; the Discogs notes credit Levan only on B1. The fact line only says a Levan mix is credited. The label is Sleeping Bag, not Sam.
- **Royal House "Can You Party":** Idlers/Warlock label relationship is described inconsistently on Discogs. I used Idlers Records (US WAR 021) and the 1988 date.
- **Black Box "Ride On Time":** One Discogs commenter argues an Out Records pressing is a later bootleg and that Groove Groove Melody is the original. I followed the GGM 8901 listing.
- **Tears:** Every pressing returned was on FFRR, dated 1989. I did not see a Trax pressing in the results. If a different original label exists, it was not surfaced.
- **Ultra Nate "Free":** several 1997 US Strictly Rhythm 12" mix packages exist (for example SR 12513 and SR 12528). The source URL is one Discogs "Free" release page; the specific catalogue number was not tied to that URL in the results.
- **Padlock:** The Garage Records PRO-21 12" is dated 1983 on Discogs; the same Discogs listings also show a 1985 test pressing.
- **Cities and BPM:** see "How this was verified" above.

### Excluded / unverified

Considered and left out because the search showed a conflict or I could not confirm the facts needed:

- First Choice "Let No Man Put Asunder" (Salsoul): the results showed Shep Pettibone, Walter Gibbons and Frankie Knuckles mixes but no Larry Levan remix, so no Levan link was claimed and the record was not added.
- Inner Life "I'm Caught Up (In a One Night Love Affair)": results pointed to Prelude (1979) and an earlier TCT Records issue, but a 12" single was not confirmed.
- Wamdue Project "King of My Castle" (Strictly Rhythm): Wikipedia gives a May 1997 US release, Discogs 12" pressings are dated 1998 or 1999. Not added.
- Blaze "Lovelee Dae": the results showed several labels and years (a 1996 Trans-Jazz EP, a 1997 Classic UK 12", a 1998 True 12", a 2024 Slip 'n' Slide remix EP). No single original was confirmed.
- Todd Terry Project "Bango (To The Batmobile)": label chain disagreed between Fresh and Sleeping Bag listings.
- Nu Groove Records: the label (New York, founded 1988 by Frank and Karen Mendez, acquired by Defected in 2017) was confirmed, and RA/Discogs name Bas Noir "My Love Is Magic", Aphrodisiac "Your Love" and Dynamic Duo "We're Back" as key releases. No release year was verified for any of them, so none were added.
- Emotive Records: a search returned nothing on an Emotive release, so nothing was added.
- Nuyorican Soul "Runaway": Wikipedia lists a 1996 single; Discogs dates the 12" (Talkin' Loud TLX 20) to 1997. I used 1997 for the 12".

Considered but never checked, because the shared web-search budget ran out. No label, year or fact has been written for any of these:

- Lil Louis "French Kiss"; Deee-Lite "Groove Is in the Heart"; Ten City "That's the Way Love Is"; Fast Eddie "Yo Yo Get Funky"; Tyree Cooper "Turn Up the Bass"; Jungle Brothers "I'll House You"; Technotronic "Pump Up the Jam"; Livin' Joy "Dreamer"; M People "Moving On Up"; Haddaway "What Is Love".
- Deep house / modern-classic 2005-2020 (only "Magical Life" made it in): DJ Sprinkles "Midtown 120 Blues", Hercules & Love Affair "Blind", Peggy Gou "It Makes You Forget (Itgehane)", DJ Koze "Pick Up", Dennis Ferrer "Son of Raw", Moodymann.
- Further NYC/NJ and Chicago candidates: Armand Van Helden "Witch Doctor", Armando "151", Ce Ce Rogers "Someday", Ralphi Rosario "You Used To Hold Me", Jocelyn Brown "Somebody Else's Guy".

### Coverage against the brief

| Brief | Wanted | Delivered |
|---|---|---|
| Disco / proto-house / Loft & Garage | ~15 | 16 |
| NYC & NJ house / garage 1987-2005 | ~22 | 19 (Nu Groove, Emotive and Shelter-adjacent depth is thin) |
| Chicago house & acid | ~12 | 11 |
| Deep house / modern 2005-2020 | ~10 | 1 |
| UK / Europe / dollar-bin crossover | ~8 | 7 |

## Techno, hip-hop, funk, soul, jazz and leftfield records

Data file: `src/data/records_more.js` (51 records).

### Method and honest limits

- Every record below was checked with WebSearch, restricted to `discogs.com` and `wikipedia.org`. The search results quote or summarise the Discogs and Wikipedia pages listed as the source.
- The pages themselves could not be opened. WebFetch failed with a DNS error (`getaddrinfo ENOTFOUND`) on every host, and direct `curl` to Wikipedia and Discogs was refused by the egress proxy (403). So each source URL is the page the search result pointed to, not a page that was read in full.
- The per-turn WebSearch limit (200 calls, shared across all agents in the turn) ran out partway through. Anything not verified before that point was left out of the data file. The "Not verified" list at the bottom names candidates only, with no label, year or rarity claims.
- `bpm` is an estimate on every record (`bpmEst: true`). No BPM source was checked.
- `rarity` and `price` are game values, not claims about real rarity or market prices.
- `city` is filled only where a source supports it or the label's home is not in doubt. Otherwise it is empty.
- No record is tagged `pick: "grail"` or `pick: "jazz_alt"`. No source in the search results described any record as a grail, and no alternate smooth jazz or quiet storm LP was verified before the search limit hit.

### Verified records

| id | Artist - Title | Label | Year | Format | Source | Notes |
|---|---|---|---|---|---|---|
| grover_washington_jr_winelight | Grover Washington Jr. - Winelight | Elektra | 1980 | LP | https://en.wikipedia.org/wiki/Winelight | Required record (`pick: moms_jazz`). Sources agree on Elektra and 1980. "Just the Two of Us" is on it with Bill Withers singing lead. Discogs lists US catalog 6E-305 and producers Grover Washington Jr. and Ralph MacDonald (https://www.discogs.com/master/59348-Grover-Washington-Jr-Winelight). |
| model_500_no_ufos | Model 500 - No UFO's | Metroplex | 1985 | 12" | https://en.wikipedia.org/wiki/No_UFO's | Released April 1985, cat. M-001. |
| model_500_night_drive_thru_babylon | Model 500 - Night Drive (Thru-Babylon) | Metroplex | 1985 | 12" | https://www.discogs.com/release/8894-Model-500-Night-Drive-Thru-Babylon | Cat. M-002. Wikipedia's Metroplex discography also lists it as M-002 (1985). |
| cybotron_clear | Cybotron - Clear | Fantasy | 1983 | 12" | https://en.wikipedia.org/wiki/Clear_(Cybotron_song) | Third single from the album Enter. US 12" is D-216 on Discogs. |
| cybotron_alleys_of_your_mind | Cybotron - Alleys of Your Mind | Deep Space | 1981 | 7" | https://www.discogs.com/master/129-Cybotron-Alleys-Of-Your-Mind | Original is a 7" backed with "Cosmic Raindance". No 12" original was found; the only 12" is a 2004 Tresor reissue (Tresor 211). |
| rhythim_is_rhythim_strings_of_life | Rhythim Is Rhythim - Strings of Life | Transmat | 1987 | 12" | https://en.wikipedia.org/wiki/Strings_of_Life | Wikipedia infobox and Discogs both say 1987 (Discogs: May 1987, MS 4). The article text says "a year later" than Nude Photo, which is loose. Possible overlap with the house researcher. |
| rhythim_is_rhythim_nude_photo | Rhythim Is Rhythim - Nude Photo | Transmat | 1987 | 12" | https://www.discogs.com/release/4282-Rythim-Is-Rythim-Nude-Photo | Cat. MS-002. Discogs spells the artist "Rythim Is Rythim" on this listing. |
| robert_hood_minimal_nation | Robert Hood - Minimal Nation | Axis | 1994 | LP | https://en.wikipedia.org/wiki/Minimal_Nation | Axis AX-007, double 12". |
| jeff_mills_kat_moda_ep | Jeff Mills - Kat Moda EP | Purpose Maker | 1996 | 12" | https://www.discogs.com/release/1136069-Jeff-Mills-Kat-Moda-EP | "The Bells" opens side A. No standalone 1996 "The Bells" 12" was found, so the EP is listed instead. |
| underground_resistance_riot_ep | Underground Resistance - Riot EP | Underground Resistance | 1991 | 12" | https://www.discogs.com/release/72273-Underground-Resistance-Riot-EP | UR-010. Wikipedia's UR page also lists it among 1991 releases. |
| drexciya_the_quest | Drexciya - The Quest | Submerge | 1997 | LP | https://www.discogs.com/release/1663766-Drexciya-The-Quest | June 1997, SVE-7, double 12" compilation. Wikipedia also lists it as a 1997 Submerge compilation. |
| 69_4_jazz_funk_classics | 69 - 4 Jazz Funk Classics | Planet E | 1991 | 12" | https://en.wikipedia.org/wiki/Planet_E_Communications | PE69-1, first Planet E release (Carl Craig's alias). Discogs date: 15 Nov 1991. |
| octave_one_i_believe | Octave One - I Believe | Transmat | 1990 | 12" | https://www.discogs.com/release/3045-Octave-One-I-Believe | MS-10. Discogs and Wikipedia's discography say 1990; Wikipedia's prose says the group debuted on Transmat in 1989. Year 1990 used. Possible overlap with the house researcher. |
| reese_just_want_another_chance | Reese - Just Want Another Chance | Incognito | 1988 | 12" | https://en.wikipedia.org/wiki/Kevin_Saunderson | Incognito IR 111787 per Discogs. Title is "Just Want Another Chance", not "Just Another Chance". |
| afrika_bambaataa_soulsonic_force_planet_rock | Afrika Bambaataa & Soulsonic Force - Planet Rock | Tommy Boy | 1982 | 12" | https://en.wikipedia.org/wiki/Planet_Rock_(song) | TB 823 per Discogs. Wikipedia gives April or June 1982 depending on the source; 1982 either way. |
| kraftwerk_trans_europe_express | Kraftwerk - Trans-Europe Express | Kling Klang | 1977 | LP | https://en.wikipedia.org/wiki/Trans-Europe_Express_(album) | March 1977. Capitol issued the US pressing (SW-11603 per Discogs). |
| egyptian_lover_egypt_egypt | The Egyptian Lover - Egypt, Egypt | Freak Beat | 1984 | 12" | https://www.discogs.com/master/33704-The-Egyptian-Lover-Egypt-Egypt | First pressing is on Freak Beat (DMSR00661); Egyptian Empire pressings came later. |
| newcleus_jam_on_it | Newcleus - Jam On It | Sunnyview | 1984 | 12" | https://www.discogs.com/master/34089-Newcleus-Jam-On-It | SUN 411 (US). |
| mantronix_bassline | Mantronix - Bassline | Sleeping Bag | 1986 | 12" | https://www.discogs.com/release/128770-Mantronix-Bassline | SLX-18, dated 1986 on Discogs. The track is also on the 1985 album The Album (TLX-6). |
| man_parrish_hip_hop_be_bop | Man Parrish - Hip Hop, Be Bop (Don't Stop) | Importe/12 | 1982 | 12" | https://en.wikipedia.org/wiki/Man_Parrish | MP-321 (US) per Discogs. |
| warp_9_light_years_away | Warp 9 - Light Years Away | Prism | 1983 | 12" | https://en.wikipedia.org/wiki/Light_Years_Away_(Warp_9_song) | PDS 460 per Discogs. |
| sugarhill_gang_rappers_delight | The Sugarhill Gang - Rapper's Delight | Sugar Hill | 1979 | 12" | https://en.wikipedia.org/wiki/Sugar_Hill_Records_(hip-hop_label) | SH-542, September 1979. Chic's "Good Times" link: https://en.wikipedia.org/wiki/Good_Times_(Chic_song). |
| grandmaster_flash_furious_five_the_message | Grandmaster Flash and the Furious Five - The Message | Sugar Hill | 1982 | 12" | https://en.wikipedia.org/wiki/The_Message_(Grandmaster_Flash_and_the_Furious_Five_song) | SH-584, 1 July 1982 on Discogs. Wikipedia: National Recording Registry, 2002. |
| grandmaster_flash_wheels_of_steel | Grandmaster Flash - The Adventures of Grandmaster Flash on the Wheels of Steel | Sugar Hill | 1981 | 12" | https://en.wikipedia.org/wiki/The_Adventures_of_Grandmaster_Flash_on_the_Wheels_of_Steel | Wikipedia lists SH-557. Running times differ across pressings. |
| ll_cool_j_i_need_a_beat | LL Cool J - I Need a Beat | Def Jam | 1984 | 12" | https://www.discogs.com/release/96598-L-L-Cool-J-I-Need-A-Beat | DJ001. Discogs says November 1984; Wikipedia says c. 1984. |
| run_dmc_its_like_that_sucker_mcs | Run-D.M.C. - It's Like That / Sucker M.C.'s | Profile | 1983 | 12" | https://en.wikipedia.org/wiki/Sucker_M.C.'s | PRO-7019 per Discogs, 12 March 1983. |
| eric_b_rakim_eric_b_is_president | Eric B. & Rakim - Eric B. Is President | Zakia | 1986 | 12" | https://www.discogs.com/release/53282-Eric-B-Featuring-Rakim-Eric-B-Is-President- | ZK 014. Credited "Eric B. Featuring Rakim" on the label. |
| incredible_bongo_band_bongo_rock | Incredible Bongo Band - Bongo Rock | Pride | 1973 | LP | https://en.wikipedia.org/wiki/Bongo_Rock_(album) | PRD-0028 per Discogs. Listed as the LP because the 7" found was a "Bongo Rock" single, not "Apache". |
| honey_drippers_impeach_the_president | The Honey Drippers - Impeach the President | Alaga | 1973 | 7" | https://en.wikipedia.org/wiki/Impeach_the_President | AL-1017 per Discogs; Wikipedia gives 1 June 1973. |
| james_brown_funky_drummer | James Brown - Funky Drummer | King | 1970 | 7" | https://en.wikipedia.org/wiki/Funky_Drummer | King 45-6290, March 1970. |
| melvin_bliss_synthetic_substitution | Melvin Bliss - Synthetic Substitution | Sunburst | 1973 | 7" | https://en.wikipedia.org/wiki/Synthetic_Substitution | SU-527, A-side "Reward". Several later reissues and unofficial reissues exist. |
| lyn_collins_think_about_it | Lyn Collins - Think (About It) | People | 1972 | 7" | https://en.wikipedia.org/wiki/Think_(About_It) | PE 608, June 1972. |
| bob_james_two | Bob James - Two | CTI | 1975 | LP | https://en.wikipedia.org/wiki/Two_(Bob_James_album) | "Take Me to the Mardi Gras" is on Two (1975), not One (1974). Tagged jazz-funk; not tagged as a smooth jazz alternate because that classification was not sourced. |
| the_meters_cissy_strut | The Meters - Cissy Strut | Josie | 1969 | 7" | https://www.discogs.com/master/109354-The-Meters-Cissy-Strut-Here-Comes-The-Meter-Man | Josie 45-1005. |
| dennis_coffey_detroit_guitar_band_scorpio | Dennis Coffey and the Detroit Guitar Band - Scorpio | Sussex | 1971 | 7" | https://www.discogs.com/master/185343-Dennis-Coffey-And-The-Detroit-Guitar-Band-Scorpio | SUX 226. Wikipedia: https://en.wikipedia.org/wiki/Scorpio_(instrumental). |
| jeff_mills_waveform_transmission_vol_1 | Jeff Mills - Waveform Transmission Vol. 1 | Tresor | 1992 | LP | https://www.discogs.com/master/5943-Jeff-Mills-Waveform-Transmission-Vol-1 | Tresor 11. Wikipedia says 1992; some Discogs pressings say 1993. 1992 used. |
| x_101_x_101 | X-101 - X-101 | Tresor | 1991 | LP | https://www.discogs.com/master/4836-X-101-X-101 | Licensed from Underground Resistance. Discogs is split on EP versus LP; the catalogue number indicates an LP. |
| ben_klock_one | Ben Klock - One | Ostgut Ton | 2009 | LP | https://www.discogs.com/master/14964-Ben-Klock-One | OSTGUTLP03, 23 February 2009, double LP. |
| marcel_dettmann_dettmann | Marcel Dettmann - Dettmann | Ostgut Ton | 2010 | LP | https://www.discogs.com/master/242379-Dettmann-Dettmann | OSTGUTLP05. Wikipedia also lists it as 2010. There is no 2007 Dettmann album. |
| ricardo_villalobos_alcachofa | Ricardo Villalobos - Alcachofa | Playhouse | 2003 | LP | https://en.wikipedia.org/wiki/Alcachofa_(album) | PLAY083, triple 12". Sept 2003 (18th or 19th depending on source). |
| basic_channel_phylyps_trak | Basic Channel - Phylyps Trak | Basic Channel | 1993 | 12" | https://en.wikipedia.org/wiki/Basic_Channel | BC 02, October 1993. |
| basic_channel_quadrant_dub | Basic Channel - Quadrant Dub | Basic Channel | 1994 | 12" | https://www.discogs.com/master/1394-Basic-Channel-Quadrant-Dub | BC 06, 1 April 1994. |
| plastikman_sheet_one | Plastikman - Sheet One | NovaMute | 1993 | LP | https://en.wikipedia.org/wiki/Sheet_One | Wikipedia says NovaMute, 1993. A Canadian Plus 8 pressing (July 1993) has a different tracklist. |
| joey_beltram_energy_flash | Joey Beltram - Energy Flash | Transmat | 1990 | 12" | https://www.discogs.com/release/2084-Beltram-Energy-Flash | US 12" MS-16, licensed from R&S Records. The original R&S catalogue number was not confirmed. |
| gas_pop | Gas - Pop | Mille Plateaux | 2000 | LP | https://en.wikipedia.org/wiki/Pop_(Gas_album) | March 2000, MPLP 83. It was not a Kompakt original; Kompakt reissued Gas later. |
| aphex_twin_selected_ambient_works_85_92 | Aphex Twin - Selected Ambient Works 85-92 | Apollo | 1992 | LP | https://en.wikipedia.org/wiki/Selected_Ambient_Works_85%E2%80%9392 | AMB LP 3922 (double LP). Wikipedia: 9 Nov 1992; a 2008 essay claims 12 Feb 1992. Either way 1992. |
| klf_chill_out | The KLF - Chill Out | KLF Communications | 1990 | LP | https://en.wikipedia.org/wiki/Chill_Out_(KLF_album) | 5 February 1990. |
| the_orb_adventures_beyond_the_ultraworld | The Orb - The Orb's Adventures Beyond the Ultraworld | Big Life | 1991 | LP | https://en.wikipedia.org/wiki/The_Orb's_Adventures_Beyond_the_Ultraworld | Wikipedia: 2 April 1991; Discogs UK vinyl: 15 April 1991. |
| global_communication_76_14 | Global Communication - 76:14 | Dedicated | 1994 | LP | https://en.wikipedia.org/wiki/76:14 | 1 June 1994 per Wikipedia; CD is DEDCD 014. |
| alexander_robotnick_problemes_d_amour | Alexander Robotnick - Problèmes d'Amour | Fuzz Dance | 1983 | 12" | https://www.discogs.com/release/25573-Alexander-Robotnick-Probl%C3%A8mes-DAmour | Italian 12", ZZ 20 003. No "Il Discotto" label was found for this record. |
| klein_mbo_dirty_talk | Klein + M.B.O. - Dirty Talk | Zanza | 1982 | 12" | https://en.wikipedia.org/wiki/Dirty_Talk_(Klein_+_M.B.O._song) | Wikipedia lists Zanza and 25 West; Discogs shows Zanza (Italy, ZR0107) and 25 West (US, TFW 1002). |

### Excluded / unverified

#### Checked and left out or corrected

- The Field - From Here We Go Sublime: the album came out on CD in 2007; Discogs shows the first full-album vinyl as a 2014 Record Store Day issue. Only a 12" single (KOM 154) existed on vinyl in 2007. Left out.
- Marcel Dettmann 2007 album: none exists. The self-titled album is from 2010 (used). The 2007 Ostgut Ton release is Scenario with Ben Klock.
- Justus Koehncke - "Timecode": it is a track on the 2005 album Doppelleben (Kompakt, KOM 112), and the genre is house/downtempo, which falls outside this file's genre list. Left out.
- Brian Eno - Ambient 1: Music for Airports: sources disagree between 1978 (sleeve and label copyright) and 1979 (commonly cited release). Left out rather than guess.
- Reese - "Rock to the Beat": no standalone 1988 12" found; it appears on a Kevin Saunderson compilation. Left out.
- Jeff Mills - "The Bells" as its own 1996 12": not found; it is on the Kat Moda EP (used).
- Cybotron - "Alleys of Your Mind" as a 1981 12": no such original; the original is a 7" (used).
- Chic - "Good Times" appeared in results but belongs to the disco researcher's scope. Not included.

#### Not verified (search limit reached; candidate names only, no label/year/rarity claims)

These were planned but not checked. Nothing about them is in the data file.

- Smooth jazz / quiet storm alternates (required, 2-3): George Benson - Breezin'; Anita Baker - Rapture; Sade - Diamond Life; Smokey Robinson - A Quiet Storm; Chuck Mangione - Feels So Good; Spyro Gyra - Morning Dance; Luther Vandross - Never Too Much; Kenny G - Duotones.
- Funk / soul / Latin / boogie: Curtis Mayfield - Superfly; Marvin Gaye - What's Going On; Bill Withers - Just As I Am; Roy Ayers Ubiquity - Everybody Loves the Sunshine; Herbie Hancock - Head Hunters; Donald Byrd - Black Byrd; Eddie Palmieri - Harlem River Drive; Willie Colon - El Malo; Fania All Stars - Live at the Cheetah; D Train - You're the One for Me.
- Hip-hop: De La Soul - 3 Feet High and Rising (Tommy Boy); Marley Marl / Juice Crew - The Symphony (Cold Chillin'); EPMD - Strictly Business; Beastie Boys - Licensed to Ill; Public Enemy - Yo! Bum Rush the Show.
- Balearic: no Balearic record was verified.
- Dollar-bin Eurodance / novelty (about 6 wanted): Vengaboys, 2 Unlimited, Haddaway, Snap!, Scatman John, Rednex, Aqua, Los del Rio, Lou Bega.
- Grails: no record was confirmed as described by a source as rare or sought after. Candidates to check: Rammellzee vs K-Rob - Beat Bop; Sun Ra Saturn label LPs; Aphex Twin Caustic Window test pressing.
- Berlin / Kompakt extras: Michael Mayer - Immer; Superpitcher - Here Comes Love.

## Gear and lore

Research date: 14 October 2026. Outputs: `src/data/gear.js`, `src/data/lore.js`.

### TAULA FINDING (read first)

**"Taula" is real.** Taula is the model name of a rotary DJ mixer line made by **Can Electric Audio**, a small builder in **Barcelona, Spain**.

- Models: **Taula 4 MR** (four channels) and **Taula 2 MR** (two channels). Both are described as 100% analogue rotary mixers, handwired in Barcelona, aimed at DJs and especially suited to turntables.
- Origin: the company's About page says Can Electric Audio began in 2015 when the record store **Discos Paradiso** commissioned a custom mixer (the first Taula 4); demand from other customers led to a small production run.
- Manufacturing: most work is done in-house (PCB assembly, painting, silk screening, wiring, woodworking). The company quotes about 40 working days plus delivery for a Taula 4 MR, and 13 colours.
- Prices on the company site at the time of the search were about EUR 1,650 (Taula 4 MR) and EUR 1,300 (Taula 2 MR Custom). These may be out of date, and the game should not treat them as real market claims.
- Not verified: the exact year the first commercial Taula 4 MR shipped (the company year is 2015, but the product year is not stated in what was retrieved), and any MusicTech review text (a MusicTech product page exists, but its content was not retrieved).

Sources: https://www.canelectricaudio.com/about , https://www.canelectricaudio.com/product/taula-4-mr , https://www.canelectricaudio.com/product/taula-2-mr-custom , https://musictech.com/products/can-electric-taula-4-mixer/ , https://fr.audiofanzine.com/console-dj-4-voies-ou-plus/can-electric/taula-4/news/a.play,n.34664.html , https://reverb.com/item/34337486-can-electric-audio-taula-4-rotary-mixer-dj

The first three searches for "Taula" (with and without "rotary" and "DJ") returned nothing relevant. The brand only surfaced when the query added "audio ... manufacturer handmade". Keep that in mind when searching for it again.

### How this research was done, and its limits (important)

- Only the WebSearch tool worked. WebFetch failed for every host (DNS error), and direct curl to Wikipedia, Discogs, RA and Pioneer DJ was refused by the egress proxy (organization policy). So **no page was read in full**; every fact comes from search-result summaries that cite the URLs below. Years are stated only when a result supported them.
- The search budget for the session ran out partway through the label checks (the last query, covering Def Jam, Defected and Ninja Tune, was refused). Venues, stores and some labels were therefore never searched. They are included as real names but flagged `verified: false` with null dates and `src: null`.
- Because of the above, the owner should treat this as a **first pass**. A second pass with working page fetches should confirm the `verified:false` entries and the single-source items listed below.

#### `verified` flag in lore.js
`verified: true` means the stated claims (living or deceased status, known_for, dates) were supported by a retrieved search-result summary. `verified: false` means the name is real but the details are not confirmed; dates are null, descriptions generic. City fields are general knowledge unless the source obviously covers them.

### Gear: verified facts and sources

#### Entry-level players and mixers
| Item | Year stated | Evidence | Source |
|---|---|---|---|
| Pioneer CDJ-400 | 2007 | Announced 7 Nov 2007; plays MP3 from CD-R/RW and USB | https://djworx.com/pioneers-cdj-400-yes-its-real/ |
| Pioneer CDJ-350 | 2010 | Unveiled at Musikmesse 2010 (available June 2010); white version announced 21 Dec 2010 | https://www.synthtopia.com/?p=22088 , https://de.ra.co/news/13283 |
| Pioneer DJM-350 | 2010 | Announced at Musikmesse 2010 with the CDJ-350 | https://www.synthtopia.com/?p=22088 , https://ra.co/news.aspx?id=11927 , https://djworx.com/?p=50144 |
| Gemini CDJ-700 | 2011 | Unveiled at NAMM January 2011; touchscreen, CD/USB/SD | https://promobile.org.uk/news/archive/344/Gemini-Launch-New-Tabletop-Player , https://www.bonedo.de/artikel/gemini-cdj-700-3 |
| Numark M101 / M101 USB | 2011 | Press release 13 Jan 2011, NAMM 2011 | https://www.numark.com/news/numark-intros-two-new-2-channel-mixers , https://sonicstate.com/news/2011/01/14/wnamm11-two-new-2-channel-dj-mixers/ |
| Behringer DJX750 | null | Behringer page: 5-channel DJ mixer with BPM counter. A retailer lists 16 Oct 2013 as release date; not confirmed by Behringer, so not used | https://www.behringer.com/en/products/0701-AAW |
| Numark TT1650 | null | Numark page: no longer in production; zZounds customer review dated 8 Jul 2004 shows it existed by then | https://www.numark.com/product/tt1650 , https://www.zzounds.com/item--NUMTT1650 |

#### Pioneer CDJ line
| Item | Year | Evidence | Source |
|---|---|---|---|
| CDJ-900 | 2009 | Pioneer press release 17 Sep 2009 launched CDJ-2000 and CDJ-900 together | https://www.mynewsdesk.com/se/pioneer/pressreleases/pioneer-s-cdj-2000-cdj-900-319812 , https://djworx.com/new-species-has-arrived-pioneer-cdj-2000-and-cdj-900/ , https://www.phileweb.com/sp/news/hobby/200909/17/195.html |
| CDJ-2000 | 2009 | Same release; DJ TechTools tag page also gives 2009 | as above, https://djtechtools.com/amp/tag/cdj-2000/ |
| CDJ-900NXS | 2013 | Announced/launched 2013, available from Dec 2013; EUR 1,399 SRP | https://musicradar.com/news/dj/pioneer-unveils-wi-fi-enabled-cdj-900nxs-588389 , https://djworx.com/pioneer-cdj-900nxs-better-screen-workflow-loops-rekordbox/ |
| CDJ-2000NXS (not in catalog) | 2012 | Single source (DJ TechTools tag page); not used | https://djtechtools.com/amp/tag/cdj-2000/ |
| CDJ-2000NXS2 | 2016 | Shown at NAMM Jan 2016; hi-res touchscreen, 96 kHz/24-bit card | https://www.digitaldjtips.com/?p=2335951 , https://blog.bestbuy.ca/musical-instruments/namm-2016-pioneers-latest-cdjs-and-mixer-are-a-cut-above-2 |
| DJM-900NXS2 | 2016 | Unveiled Jan 2016 with CDJ-2000NXS2; first Pioneer 64-bit mixing processor; EUR 2,299 | https://bpm-mag.com/story/pioneer-introduces-the-new-djm-900nxs2 , https://www.bonedo.de/artikel/musikmesse-2016-pioneer-djm-2000nxs2-und-djm-900nxs2/ |
| CDJ-3000 | 2020 | Press release dated 10 Sep 2020 (reproduced by DJWorx); MPU instead of DSP, 9-inch touchscreen, no optical drive, 8 hot cue pads, Key Sync | https://djmag.com/news/pioneer-dj-introduce-their-next-gen-player-cdj-3000 , https://djworx.com/?p=40126 , https://www.digitaldjtips.com/2020/09/pioneer-dj-cdj-3000-media-player-news/ , https://musictech.com/news/pioneer-dj-drops-the-powerful-and-long-awaited-cdj-3000/ |
| CDJ history (context) | n/a | CDJ-500 in 1994; CDJ-1000 in 2001 per most sources (one Wikipedia mirror says 2004; one blog says 1999). Not placed in the catalog | https://digitaldjtips.com/?p=2736308 , https://en.wikipedia.org/wiki/CDJ |

Note on the CDJ-3000 notable feature: DJ Mag calls the touchscreen "not multi-touch" while a retailer calls it multi-touch; the catalog avoids that point and uses the MPU, which all sources agree on.

#### Turntables
| Item | Year | Evidence | Source |
|---|---|---|---|
| Audio-Technica AT-LP120-USB | 2009 | Wikipedia: introduced 2009, built-in preamp, USB | https://en.wikipedia.org/wiki/Audio-Technica_AT-LP120 , https://www.ifixit.com/Device/Audio-Technica_AT-LP120-USB |
| AT-LP120XUSB | 2019 | Announced at CES January 2019, improved preamp, VM95E cartridge (a Bluetooth claim in one mirror was not used) | https://en.wikipedia.org/wiki/Audio-Technica_AT-LP120 |
| Technics SL-1200 | 1972 (note only) | Stereonet: introduced Oct 1972; Wikipedia mirror: developed 1971, released 1972 | https://stereonet.com/features/inside-track-the-second-coming-of-the-technics-sl-1200 , https://en.wikipedia.org/wiki/Technics_SL-1200 |
| Technics SL-1200MK2 | 1979 | Wikipedia: released summer 1979 in silver and matte black; one source (Shapers of the 80s) says 1978 | https://en.wikipedia.org/wiki/Technics_SL-1200 , https://shapersofthe80s.com/tag/analogue/ |
| Technics SL-1210MK2 | null | Satin-black version, nearly identical in function; its own year not separately sourced | https://en.wikipedia.org/wiki/Technics_SL-1200 |
| Discontinuation | 2010 | Panasonic announced; date given as 20 Oct (Tokyo Reporter via Shapers of the 80s) or 1 Nov 2010 (Wikipedia mirror); about 3.5 million SL-1200/1210 units sold (Juno) | https://shapersofthe80s.com/tag/analogue/ , https://www.juno.co.uk/reviews/2019/08/29/technics-sl-1210-mk7-turntable-review |
| Technics brand revival | 2014 | Thomann: Technics returned in 2014 | https://www.thomann.co.uk/technics_sl_1210_mk_7_b_stock.htm |
| SL-1200GAE / SL-1200G | 2016 | Return of the line announced at CES 2016 (limited GAE and consumer G); lighter GR followed | https://www.whathifi.com/news/ces-2019-technics-reveals-event-focusing-on-legendary-sl-1200-turntables , https://en.wikipedia.org/wiki/Technics_SL-1200 |
| SL-1210MK7 / SL-1200MK7 | 2019 | Announced CES January 2019; first DJ-focused Technics deck in nine years; matte black only; 899 GBP / 1000 EUR / 1200 USD; made in Malaysia, 9.6 kg versus MK6 11.6 kg | https://cdm.link/2019/01/technics-sl-1200-return-mk7/ , https://www.whathifi.com/news/technics-relaunches-legendary-dj-turntable-with-sl-1200-mk7 , https://www.juno.co.uk/reviews/2019/08/29/technics-sl-1210-mk7-turntable-review |

Conflicts and answers:
- MK3: sources give 1989 (Japan-only, matte black, gold RCAs); M3D 1997; MK5 either 2002 or Nov 2000; MK6 either 2007 or Feb 2008 (Japan). Because they conflict, MK3-MK6 years are **not** in the catalog.
- "Which version would a used buyer find": this could not be sourced. The catalog offers the MK2-era pair (SL-1200MK2 / SL-1210MK2) as the classic used purchase; that is a game-design choice, not a verified market statement.
- The MK7 motor: one source says coreless, another says an iron-core stator. The catalog does not mention it.
- The 2016 revival: sources place the SL-1200GAE/G reveal at CES 2016. A "2016" mention of IFA was not found.
- Budget turntables not placed because the year could not be confirmed: Stanton ST-150 / STR8.150 (a review says around 2005; a 150 Series relaunch was shown at CES 2014/2015, so the year is ambiguous), Reloop RP-2000 USB MK2 (no dated source), Numark TT1650 (only a lower bound of 2004).

#### Rotary mixers
| Item | Year | Evidence | Source |
|---|---|---|---|
| Bozak CMA-10-2DL | 1971 | Launched 1971; considered the first rotary DJ mixer; discrete transistors, no ICs. A Rane timeline separately dates Alex Rosner's "Rosie" mixer for the Haven club to 1971 | https://gearnews.com/?p=185190 , https://edmislife.com/popular/the-rotary-reversal-how-discos-original-mixer-became-todays-ultimate-status-symbol/ , https://www.ranecommercial.com/legacy/pdf/djtimeline.pdf |
| UREI 1620 | null | Dates conflict (one account says in production 1971-1993; another calls it a 1980s clone). By 1986 it had replaced the Bozak in Levan's Paradise Garage booth. Soundcraft (Harman) issued the 1620LE in 2005 | https://mixmag.asia/feature/a-trip-through-dj-booths-1976-2016-1 , https://gearnews.com/?p=185190 , https://www.synthtopia.com/content/2005/01/30/namm-urei-dj-gear-resurrected/ , https://en.wikipedia.org/wiki/UREI |
| E&S DJR400 | null | Designed by Jerome Barbe in Paris for DJ Deep; "turn of the century" or "early 2000s"; four channels, volume and two-band EQ each, three-band isolator | https://www.bonedo.de/artikel/electronique-spectacle-es-djr400 , https://thevinylfactory.com/?p=123196 , https://mixdownmag.com.au/reviews/review-es-djr-400-rotary-mixer/ |
| Rane MP2015 | 2015 | Unveiled at NAMM January 2015; dual USB. Price reports conflict (USD 2,199 vs 3,499) | https://www.bonedo.de/artikel/namm-2015-rane-stellt-den-mp2015-rotary-mixer-mit-dual-usb-interface-vor , https://xlr8r.com/news/rane-introduces-new-mp2015-rotary-mixer-and-ttm57mkii-serato-dj-mixer/ , https://djmag.com/content/mp2015-ranes-all-new-rotary-mixer |
| Isonoe FP Mixer | 2014 (announcement) | Announced 6 Nov 2014 with Floating Points; no price or release date; described as highly bespoke and unlikely to be built at scale. Isonoe also makes the ISO420 (a Reddit-sourced mention only; not used) | https://factmag.com/2014/11/06/floating-points-teams-up-with-isonoe-to-build-world-class-dj-mixer , https://www.juno.co.uk/junodaily/?p=104764 , https://ra.co/news.aspx?id=27092 |
| Condesa Carmen | null | Adelaide, Australia; first model, hand-made to order, brushed stainless steel and walnut, 100% discrete analogue path; Lucia is the 2-channel | https://thevinylfactory.com/?p=104881 , https://archive.openjournal.com.au/handmade-rotary-dj-mixers-by-condessa/ |
| MasterSounds Radius 2 | 2016 | First Radius 2 in 2016, Radius 4 followed; early units hand-built by Andy Rigby-Jones (Union Audio) in Cornwall with owner Ryan Shaw; GBP 799 for third generation in 2020. "Stockport" was not supported | https://archive.thevinylfactory.com/?p=118060 , https://xlr8r.com/?p=36319 , https://musictech.com/news/gear/mastersounds-radius-new-generation/ |
| Alpha Recording System Model 9900 | null | Japanese maker in Nakano-ku, Tokyo; hand-built; models 1100, 4100, 6700, 9000, 9100, 9500, 9900; Model 9000 appeared around Dec 2015 (Juno) | https://direct.djmag.com/news/alpha-recording-system-release-new-six-channel-rotary-mixer , https://www.juno.co.uk/junodaily/2015/12/16/alpha-recording-system-model-9000-rotary-tabletop-dj-mixer/ |
| Varia Instruments RDM20 | null | Swiss maker; RDM20 two-channel with 6 inputs, RDM40 four-channel; CHF 2,190 reported. The Bern link comes from a 45rpm.ch headline "A Bernese rotary boutique DJ mixer conquers the world" | https://45rpm.ch/a-bernese-rotary-boutique-dj-mixer-conquers-the-world/ , https://djtechtools.com/2016/06/24/independent-rotary-mixers-botique-dj-tool |
| Can Electric Taula 4 MR | null | See the Taula section | see above |
| Omnitronic TRM-202 MK3 | null | Budget rotary entry point; ALPS knobs, 3-band isolator (dealer text) | https://steinigke.de/en/The-advantages-of-analog-rotary-mixers-for-DJs |
| Ecler WARM2 (not in catalog) | 2022 | Barcelona; first new Ecler DJ product in 13 years; pre-orders Dec 2021, broad availability 2022 (dates conflict) | https://djtechtools.com/2022/07/13/ecler-dj-is-back-launches-warm2-rotary-mixer/ |
| Headliner (not in catalog) | null | Los Angeles brand, R2 and R4 | https://equipboard.com/brands/headliner-brand |

**"Bozak AR-6"**: the search found nothing on this model. Bonedo lists the current Bozak models as AP-2 and AR-4, and Mixmag notes modern Bozak mixers are made by a UK company that bought the name. The AR-6 is **excluded as unverified**.

**"Open To Close"**: attributed by the owner to Louie Vega. It could not be verified. A Resident Advisor event is titled "219: Francois K - open to close", and Louie Vega's long-set shows appear under the name "All Night Long" (e.g. London, 10 April 2026). Check before using that attribution.

#### Monitors, headphones, cartridges
| Item | Year | Evidence | Source |
|---|---|---|---|
| KRK Rokit 5 G4 | 2018 | G4 launched at 2018 Winter NAMM; woven Kevlar in yellow; range is Rokit 5, 7, 8 and 10-3 (4 and 6 inch dropped). A listing gives "2019-2021" as the model-year window. Whether the earlier G3 had yellow cones was not established, so no claim is made about it | https://www.mixonline.com/technology/krk-rokit-g4-monitors , https://www.recordingmag.com/resources/featured-reviews/krk-rokit-5-g4/ , https://happymag.tv/?p=392470 |
| Dynaudio BM5 mkIII | 2014 | Dynaudio FAQ table: 2014 to current; a retailer also says 2014 | https://dynaudio.com/faq/studio-monitors-history |
| Dynaudio LYD 5 / 7 / 8 | null | Introduced at Musikmesse Frankfurt; a retailer listing gives 2017 but the Dynaudio table was not seen confirming it | https://www.bonedo.de/marke/dynaudio/ , https://www.prosoundweb.com/tag/dynaudio/ |
| Dynaudio Core 47 | 2019 | FAQ table lists Core 47 as 2019, Core 59 as 2018, Core 7 as 2018, Core 5 as 2024. A retailer says the Core series launched in 2019 for the 30th anniversary, which does not match the 2018 entries, so Core 47 is the less certain line | https://dynaudio.com/faq/studio-monitors-history |
| Sennheiser HD 25 | null | Thomann: market launch 1988; Stereophile/InnerFidelity: 1989 from the original manual. Roman numeral II added 2007; adidas Original edition early 2010 | https://stereophile.com/content/sennheiser-hd-25-1-ii-and-adidas-original-hd-25 , https://thomannmusic.com/sennheiser_hd_25.htm |
| Technics RP-DH1200 | null | One retailer's metadata (Galaxus) gives 24 Jun 2008 for the RP-DH1200E-S; EAH-DJ1200 launched Sept 2019 (Digital DJ Tips) | https://galaxus.at/en/s1/product/technics-rp-dh1200e-s-cable-headphones-214093 , https://www.digitaldjtips.com/2019/09/technics-launches-eah-dj1200-headphones/ |
| Ortofon Concorde family | null (original 1979) | Original Concorde 1979 with integrated SME-type headshell; second-generation MkII DJ range: Mix, DJ, Club, Scratch, Digital; Concorde Music (Red, Blue, Bronze, Black) is the hi-fi branch. "Concorde Pro S" and "Concorde Nightclub" were not found as products | https://ortofon.com/blogs/news/when-a-cartridge-became-a-legend , https://www.hifipig.com/ortofon-concorde-mk-ii-cartridges-launched/ |
| Shure M44-7 | null | Shure statement 1 May 2018: ending phono products. Shure UK said the same day that only the M44-7H was discontinued and the M44-7 remained in production; the word "discontinued" was removed from Shure's site. Retailers later list the M44-7 as discontinued (one gives 20 Jul 2020). No official Shure notice of final M44-7 discontinuation was seen | https://djworx.com/?p=35488 , https://djworx.com/?p=6241 , https://applink.reverb.com/news/shure-to-discontinue-industry-standard-phono-products-this-summer , https://www.thestranger.com/music/rip-shure-dj-cartridges-26128554/ |

### Lore: sources and living/deceased evidence

Status as of 14 October 2026. "Evidence" is what the retrieved results showed; no search result reported any of the cameoOk DJs as deceased.

| DJ | Status | Evidence | Source |
|---|---|---|---|
| Louie Vega | alive | Solo all-night set London 10 Apr 2026; Masters At Work with Kenny Dope | https://djmag.com/news/louie-vega-announces-first-ever-london-all-night-long-show , https://www.theskinny.co.uk/clubs/interviews/louie-vega-a-master-at-work |
| Kenny Dope | alive | Japan tour dates May 2026 | https://ra.co/events/2405130 |
| Danny Tenaglia | alive | 2026 bookings: Miami Music Week 28 Mar, NYC 1 May, Australia/NZ July | https://www.edgenyc.com/de/events/marquee-skydeck-danny-tenaglia/ , https://grammy.com/news/danny-tenaglia-talks-coachella-how-pace-dj-set |
| Francois Kevorkian | alive | Perth 1 Mar 2026; Dekmantel July 2026; Tokyo Liquidroom 23 Oct 2026 (billed as final set there; age 72 per listing) | https://xpressmag.com.au/review-dancing-in-space-10th-birthday-at-freo-social/ , https://www.timeout.jp/tokyo/ja/news/liquidroom-anniversary-francoisk-100526 |
| Joe Claussell | alive | Body & Soul Tokyo 8 Jun 2025; an Apple Music release dated 5 Jun 2026 (artist match unconfirmed) | https://mixmag.asia/read/danny-krivit-joe-claussell-francois-k-body-soul-live-in-japan-2025-local , https://music.apple.com/artist/432256179 |
| Danny Krivit | alive | 718 Sessions birthday 12 Apr 2026 (Musica NYC); Brazil 8 Aug 2026 | https://de.ra.co/events/2397624 , https://ra.co/events/2496383 |
| Tony Humphries | alive | Bandsintown shows past 2026 appearances (Brooklyn, San Francisco, Le Bain, London); Running Back archival releases June 2026 | https://www.bandsintown.com/a/218310-tony-humphries , https://electronicgroove.com/tony-humphries-joins-running-back-with-kiss-fm-zanzibar-years/ |
| Kerri Chandler | alive | Festival bookings in 2026 (FLY Festival Edinburgh 12 Sep 2026) from one listing | https://www.skiddle.com/artists/kerri-chandler-123484614/ |
| Jellybean Benitez | alive | London KOKO 17 Jan 2025; Miami 15 Nov 2025 | https://www.koko.co.uk/events/jellybean-benitez-2 , https://www.livnightclub.com/miami/event/EVE112156200020251115/mph-club-rally-official-afterparty-2025/ |
| Honey Dijon | alive | 2026 festival dates from one Czech aggregator | https://festivaly.eu/interpreti/honey-dijon/18330 |
| The Martinez Brothers | alive | Central Park 13 Jun 2026; other 2026 dates | https://cityparksfoundation.org/?p=17554 , https://www.technoairlines.com/artist/the-martinez-brothers |
| Nicky Siano | alive (last confirmed March 2025) | 70th birthday event 22 Mar 2025; Star Wax interview 2025. A Time Out Tokyo item mentions a Japan gig cancelled earlier for health reasons. No 2026 activity found, so this is the weakest cameoOk entry | https://kaput-mag.com/?p=42700 , https://www.starwaxmag.com/news/nicky-siano |
| Timmy Regisford | alive | 2026 Dance Parade Grand Marshal; New Zealand date 19 Sep 2026 | https://danceparade.org/zh/timmy-regisford/ , https://www.tickettailor.com/events/musicfirst/2333190 |
| DJ Spinna | alive (Sept 2025) | Spinnafest 26-28 Sep 2025 | https://www.bkmag.com/?p=82429 |
| Marshall Jefferson | alive | Bookings Montreal 27 Jun 2026 and Basel 6 Nov 2026; 2026 track | https://www.technoairlines.com/artist/marshall-jefferson |
| Carl Craig | alive | Richmond VA 14-15 Aug 2026; Planet E release 23 Apr 2026 | https://ra.co/events/2459967 |
| Jeff Mills | alive | Dekmantel 2 Aug 2026, Brunch Electronik 7-8 Aug 2026, Brooklyn 5 Sep 2026 (one listing, may be stale) | https://electronicgroove.com/brunch-electronik-festival-expands-2026-lineup-with-kaytranada-and-jeff-mills/ |
| Moodymann | alive | Melbourne Fed Square, Nov 2025 | https://www.broadsheet.com.au/melbourne/event/moodymann-fed-square-nov-2025 |
| Theo Parrish | alive (weak) | Releases in March and May 2025; conflicting 2026 tour listings. verified:false | https://www.qobuz.com/ch-fr/interpreter/theo-parrish/690998 |
| DJ Harvey | alive | Ministry of Sound, London, 22 Aug 2026 | https://en.wikipedia.org/wiki/DJ_Harvey |
| Larry Levan | deceased 8 Nov 1992 | Wikipedia | https://en.wikipedia.org/wiki/Larry_Levan |
| Frankie Knuckles | deceased 31 Mar 2014 | Attack Magazine and others | https://www.attackmagazine.com/news/frankie-knuckles-1955-2014/ |
| David Mancuso | deceased 14 Nov 2016, aged 72 | Fader, DJ Mag, NPR | https://www.thefader.com/2016/11/15/david-mancuso-dies-aged-72 , https://www.npr.org/sections/therecord/2016/11/18/502450994/the-death-of-a-disco-host |
| DJ Funk | deceased March 2025, aged 54 | NPR | https://www.kaxe.org/2025-03-07/chicago-house-music-pioneer-charles-chambers-known-as-dj-funk-has-died-at-54 |
| DJ Deeon | deceased 2023, aged 56 | NPR | https://www.tpr.org/2023-07-18/remembering-house-music-legend-dj-deeon-dead-at-56 |

Recent deaths seen in results but not used: DJ Dan (West Coast house, died 28/29 March 2026, aged 57; https://www.tmz.com/2026/03/30/dj-dan-dead/) and Ron Carroll (Chicago house vocalist and DJ, reported September 2025). Neither was in the requested list.

#### Labels (founded)
- Salsoul 1974 (Cayre brothers; defunct 1985, relaunched 1992): https://en.wikipedia.org/wiki/Salsoul_Records , https://jahsonic.com/Salsoul.html
- West End 1976 (Mel Cheren, Ed Kushins): https://en.wikipedia.org/wiki/West_End_Records , https://en.wikipedia.org/wiki/Mel_Cheren
- Sleeping Bag 1981 (Arthur Russell, William Socolov, Juggy Gales; 1981-1992): https://en.wikipedia.org/wiki/Sleeping_Bag_Records , https://djhistory.com/read/sleeping-bag-went-bang/
- Tommy Boy 1981 (Tom Silverman): https://en.wikipedia.org/wiki/Tommy_Boy_Records
- Strictly Rhythm 1989 (1 May 1989 per Wikipedia): https://en.wikipedia.org/wiki/Strictly_Rhythm
- Nervous 1991 (Sam and Mike Weiss): https://en.wikipedia.org/wiki/Nervous_Records_(US) , https://ra.co/labels/2105
- Nu Groove 1988, ceased 1992 (single source, Record Collector): https://recordcollectormag.com/articles/have-i-got-nu-for-you
- King Street Sounds 1993 (Hisanao Ishioka; Armada bought it in June 2023): https://mixmag.net/read/documentary-history-label-king-street-sounds-news , https://armadamusic.com/labels/king-street-sounds
- Trax: Wikipedia infobox 1984, article text says operations began 1983; Mixmag and DJ Mag say 1984; Wikipedia says there is no documentation that Jesse Saunders and Vince Lawrence were co-founders. Larry Sherman died in 2020: https://en.wikipedia.org/wiki/Trax_Records , https://mixmag.net/feature/trax-records-chicago-house-originators-payment-larry-sherman , https://djmag.com/features/history-trax-records-and-fight-chicagos-house-pioneers-royalties
- DJ International 1985 (Rocky Jones): https://en.wikipedia.org/wiki/DJ_International_Records
- Metroplex 1985 (Juan Atkins), Transmat 1986 (Derrick May), KMS 1987 (Kevin Saunderson), Planet E 1991 (Carl Craig): https://musicorigins.org/?p=83 , https://transmatrecords.com/about/ , https://www.electronicbeats.net/20-techno-labels , https://www.vice.com/en/article/carl-craig-took-me-on-a-tour-of-detroits-most-sacred-techno-landmarks/ . These years came from a combined query summary and the source-to-year mapping is approximate, so they are worth re-checking.
- Underground Resistance: the 1989 date was not supported; null in the catalog.

#### Venues and events: what was verified
- The Loft: parties started 1970 is inferred from the Gearnews line that the Bozak and UREI mixers "wouldn't come out until 1971, a year after David started his parties". Gearnews also says the Loft's own mixer was custom-built (Harry Muntz, built by Richard Long), so the Bozak association is **not** claimed.
- Paradise Garage: opened 1977 (Mel Cheren article); the closing year was not retrieved, so null.
- The Gallery: closed November 1977 (NYC LGBT Historic Sites); opened 1972 or 1973 (sources differ), so null. Sources: https://www.nyclgbtsites.org/site/the-gallery/ , https://magazine.waxpoetics.com/article/nicky-siano-in-the-gallery
- Studio 54: only Nicky Siano's role is supported (one source says he was fired after about six months). One profile dates his stint to 1976, which looks inconsistent with the club's opening, so no year is stated.
- Body & Soul: begun 1996 at Club Vinyl, Manhattan; Tokyo edition 8 Jun 2025 (Kiranah Garden Toyosu).
- Shelter: founded 1991 after the Paradise Garage closed; 35-years tour in 2026.
- Musica NYC and the 718 Sessions: Resident Advisor listing for 12 Apr 2026 only; this does not prove the venue is open now.

### Unverified / excluded

Excluded entirely (not in the data files):
- "Bozak AR-6" (no evidence found).
- "Louie Vega's Open To Close" attribution (see above).
- Any claim that "Taula" is a person or older brand: it is a 2015-era Barcelona product line.
- CDJ-350 or CDJ-900 street prices as real facts (game economy only).
- CDJ-2000NXS 2012 (single source), DJM-900NXS 2011 (not confirmed), CDJ-1000 as catalog item (year disputed), CDJ-800 (no source found).
- SL-1200 MK3 to MK6 years (conflicting), the MK7 motor description (conflicting), "most common used SL-1210 version" (no source).
- Stanton ST-150/STR8.150, Reloop RP-2000 USB MK2 (years unconfirmed).
- Ortofon "Concorde Pro S" and "Concorde Nightclub" (not found as products).
- Mark Kamins as a Sleeping Bag founder (not supported; Wikipedia lists Arthur Russell, William Socolov, Juggy Gales).
- MasterSounds in Stockport, Varia founding year, Alpha Recording System founding year (not supported).
- Derrick May, Juan Atkins and Kevin Saunderson, Todd Terry, Junior Vasquez: no clear 2025-2026 evidence retrieved, so they are not listed as DJs.
- Ron Hardy, Walter Gibbons, Andrew Weatherall, Erick Morillo and other deceased DJs: not searched.

Included but flagged `verified: false` (real names, details unconfirmed, dates null, src null):
- Labels: Prelude, MAW Records, Underground Resistance (year), Def Jam, Defected, Ninja Tune.
- Venues: Danceteria, The Sound Factory, Twilo, Cielo, Output, Good Room, Nowadays, Elsewhere, Basement.
- Stores (all eight; none was searched): Turntable Lab (web store seen listing 2026 releases; shop status unchecked), Other Music, Rough Trade NYC, Halcyon, Bleecker Bob's, Generation Records, Academy Records, Vinyl Mania. Every status other than Turntable Lab is "unknown".
- Events: WFMU Record Fair.
- DJs: Kerri Chandler, Honey Dijon, Theo Parrish (alive status backed by activity, known_for generic).

Single-source or weakly sourced items that are in the data files:
- Nu Groove 1988 (Record Collector only).
- CDJ-900NXS 2013 (retail/press snippets only).
- Technics RP-DH1200 context (retailer data).
- Rane, Isonoe and MasterSounds years rest on news coverage, not manufacturer pages.
- Transmat, Metroplex, KMS, Planet E years: approximate source mapping (see above).
- Jeff Mills Brooklyn date and Theo Parrish tour dates come from aggregator pages and were not used in the data files.

Recommended follow-up (needs working page fetches or fresh search budget): verify the nine venues, the eight stores, Prelude, MAW Records, Def Jam, Defected, Ninja Tune, Underground Resistance, the Paradise Garage closing year, the Studio 54 opening year, and the LYD and Core Dynaudio years from Dynaudio's own table.
