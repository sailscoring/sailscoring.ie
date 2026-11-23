import type { Metadata } from "next";
import FeatureShot from "@/components/feature-shot";

export const metadata: Metadata = {
  title: "Sail Scoring — Features",
  description:
    "What Sail Scoring does, end to end: running a series, entering results, scoring correctly, rating systems, publishing, and the open data underneath — with real screenshots from the live app.",
};

/**
 * The feature groups on this page mirror the inventory in the app repo at
 * docs/design/feature-inventory.md — that document is the source of truth for
 * what exists, its status, and what each screenshot shows. This page carries
 * the sales-shaped cut of it; the in-app help page carries the instructional
 * cut. Update the inventory first, then both surfaces.
 *
 * Screenshots come from `pnpm feature-shots` in the app repo, which writes
 * WebPs straight into public/screenshots/features/. A feature without a
 * `shot` renders as prose alone. `note` renders as a small marker line —
 * used for optional features a workspace switches on, and for the
 * operator-managed ones offered on request.
 *
 * Every feature `id` (and group `id`) is a shareable deep link —
 * /features#redress goes straight to that entry, offset below the sticky
 * header and highlighted. Treat the ids like published URLs: once this page
 * is live they are in scorers' inboxes, so rename features without renaming
 * ids, and leave a duplicated id behind if an entry must move groups.
 */
type Feature = {
  id: string;
  title: string;
  body: string;
  note?: string;
  shot?: { src: string; full?: string; alt: string };
};

type Group = {
  id: string;
  label: string;
  heading: string;
  intro: string;
  features: Feature[];
};

const OPTIONAL_NOTE =
  "Optional feature — switched on per workspace under Workspace settings.";
const ON_REQUEST_NOTE = "Available on request — get in touch and we'll set it up.";

const groups: Group[] = [
  {
    id: "running-a-series",
    label: "Running a series",
    heading: "Set up the season, not just a spreadsheet.",
    intro:
      "A series holds everything about a trophy, league, or championship — its entries, fleets, starts, and race calendar — and the whole club's worth of them stays organised.",
    features: [
      {
        id: "series-list",
        title: "A home for every series",
        body: "The workspace home groups series under your own categories, in your own order, with recent activity shown under each — so a club running five leagues and a regatta a season still finds everything at a glance.",
        shot: {
          src: "/screenshots/features/series-list.webp",
          alt: "The series list, grouped by category",
        },
      },
      {
        id: "series-creation",
        title: "A series in under a minute",
        body: "Name it, say where and when, and start entering competitors. Everything else — fleets, scoring systems, discards, publishing — can be decided when it matters, not up front.",
        shot: {
          src: "/screenshots/features/series-creation.webp",
          alt: "The new-series form filled in",
        },
      },
      {
        id: "archive-trash",
        title: "Finished seasons, kept safe",
        body: "Archiving makes a finished series read-only, filed by year at the foot of the list — a safeguard against a stray edit months later. Deleting takes two deliberate steps and even then is soft: a trashed series stays recoverable for thirty days.",
        shot: {
          src: "/screenshots/features/archive-trash.webp",
          alt: "The archived and trash sections of the series list",
        },
      },
      {
        id: "series-search",
        title: "Every season's results, a search away",
        body: "Search the series list by name, venue, year, or category and the matches come up from the active list and the archive together — so a club with hundreds of past events goes straight to the one it wants, without scrolling through the years.",
        shot: {
          src: "/screenshots/features/series-search.webp",
          alt: "The series list searched for a venue, with an active and an archived match",
        },
      },
      {
        id: "competitor-list",
        title: "An entry list that fits your racing",
        body: "Every entry needs just a sail number and a name. Everything else is optional and per series: boat, class, owner, helm, crew, club, nationality, bow numbers, and prize-giving divisions. Enable only the fields your racing uses and the forms stay small. A boat can hold two clubs, so the Club and Other Club columns on an Irish entry list both survive the import — and both appear on the results.",
        shot: {
          src: "/screenshots/features/competitor-list.webp",
          alt: "The competitors tab of a club series",
        },
      },
      {
        id: "alternative-sail-numbers",
        title: "Boats that change sails mid-event",
        body: "A replacement sail after damage, a borrowed one, a charter picked up on day two — list the other numbers a boat may show and finish entry recognises all of them. The result lands on the right boat, and the series records which sail it actually raced under, while standings and published pages keep showing the number it entered with.",
        shot: {
          src: "/screenshots/features/alternative-sail-numbers.webp",
          alt: "Alternative sail numbers listed against an entry",
        },
      },
      {
        id: "competitor-sorting",
        title: "Sorted the way you read numbers",
        body: "Sail number 7 belongs at the top of the list, not below 217236 — numbers sort as numbers here, grouped by national letters. Click any column to sort by it instead, and hold shift to stack up to three: nationality, then gender, then sail number, for pulling clubmates or a run of similar boats together.",
        shot: {
          src: "/screenshots/features/competitor-sorting.webp",
          alt: "The competitors list sorted by club and then sail number",
        },
      },
      {
        id: "excluded-competitors",
        title: "A long list, a shorter entry",
        body: "Import the whole class register or last season's fleet, then tick Excluded on the boats that haven't entered. They stay on the list but are not entrants: scored nowhere, on no published page, and left out of the count that DNC points come from — exactly as Sailwave's Exclude works, and imported with it. When one of them turns up on the water, the finish sheet offers to include it as you type its number. Or let the series do it: rank only boats that took part, and any boat with no result yet is out until it sails.",
        shot: {
          src: "/screenshots/features/excluded-competitors.webp",
          alt: "The competitors list with one boat excluded and the header counting it",
        },
      },
      {
        id: "multi-person-fields",
        title: "Boats with more than one name",
        body: "Co-owned boats, offshore co-helms, and full keelboat crews are first-class: any person field can hold as many names as the boat carries, and exports keep the classic Helm / Crew line for the simple case.",
        note: OPTIONAL_NOTE,
        shot: {
          src: "/screenshots/features/multi-person-fields.webp",
          alt: "A competitor with a full crew list",
        },
      },
      {
        id: "bulk-cleanup",
        title: "Tidy the whole list in one pass",
        body: "Filter, select, and set a field on thirty entries at once — with suggestions from values already in use, so near-misses like HYC versus Howth YC are easy to unify. Find duplicates groups suspect entries, including sail-number changes, for review and one-click merge.",
        shot: {
          src: "/screenshots/features/bulk-cleanup.webp",
          alt: "Setting a field across a selection of competitors",
        },
      },
      {
        id: "fleets",
        title: "Fleets, scored independently",
        body: "Group competitors into fleets — each with its own scoring system, its own standings, and its own penalty-point base. The same boat can sail in more than one: a cruiser scored under IRC and ECHO from a single finish time is the normal case, not a workaround.",
        shot: {
          src: "/screenshots/features/fleets.webp",
          alt: "The fleets card on series settings",
        },
      },
      {
        id: "start-sequences",
        title: "Describe the start line once",
        body: "Tell it how your classes start — who goes first, who shares a gun, how long between signals — and every new race resolves all its start times from the first warning. Three classes at five-minute intervals is one dialog, once a season.",
        shot: {
          src: "/screenshots/features/start-sequences.webp",
          alt: "The default start sequence editor",
        },
      },
      {
        id: "race-starts",
        title: "Only the fleets that raced",
        body: "A race's recorded starts say which fleets sailed it, so finish entry, check-in, and automatic DNCs cover only the boats actually racing — no wading through the whole entry list, no clearing phantom DNCs for a class that stayed ashore.",
        shot: {
          src: "/screenshots/features/race-starts.webp",
          alt: "The race starts editor",
        },
      },
      {
        id: "add-races-bulk",
        title: "A season of races in one go",
        body: "Add races one at a time, or generate a whole weekly or fortnightly run — or a regatta's consecutive days — from a single dialog: pick the first date, say how many races each day and how many days, and check the previewed race days before anything is created. Postpone, rename, or slot in a re-sail later without disturbing the scoring.",
        shot: {
          src: "/screenshots/features/add-races-bulk.webp",
          alt: "The add-multiple-races dialog previewing four Sundays of three races each",
        },
      },
      {
        id: "schedule-import",
        title: "The club's calendar, imported",
        body: "Already have the season in a spreadsheet? Import it: one row per race with its date, and each fleet's gun in a column of its own — a blank where a fleet sits a race out, ASAP where the gun is set on the day. Every race and its starts are previewed before anything is created, and any row that can't be read is named rather than guessed at.",
        note: OPTIONAL_NOTE,
        shot: {
          src: "/screenshots/features/schedule-import.webp",
          alt: "The schedule import preview, listing each race with its starts",
        },
      },
      {
        id: "race-management",
        title: "The race, on the record",
        body: "Record what a race was sailed in — wind range and direction, the course, the tide — and who ran it, using World Sailing's race-management roles. Officials' names are never published unless you explicitly say so.",
        note: OPTIONAL_NOTE,
        shot: {
          src: "/screenshots/features/race-management.webp",
          alt: "The race record dialog: conditions and management team",
        },
      },
      {
        id: "sub-series",
        title: "One entry list, many series",
        body: "A season often scores as several series over the same boats — a Winter and a Spring block, Tuesdays and Saturdays, an overall table alongside. Sub-series keep the whole season in one place: each block gets its own standings, discards, and published pages, and progressive handicaps can chain from one block into the next.",
        note: OPTIONAL_NOTE,
        shot: {
          src: "/screenshots/features/sub-series.webp",
          alt: "A season's races organised into sub-series",
        },
      },
      {
        id: "race-by-race-fleets",
        title: "Two-handed one race, crewed the next",
        body: "Some divisions are joined race by race: a boat sails one race two-handed and the next fully crewed, or moves class mid-season when its new certificate crosses a band. Take a boat out of a fleet for one race, or put it in one, and its single finish scores in every fleet it raced in — no second competitor record to keep in step with the first.",
        note: OPTIONAL_NOTE,
        shot: {
          src: "/screenshots/features/race-by-race-fleets.webp",
          alt: "A race's fleets: one boat's second fleet unticked for the race",
        },
      },
      {
        id: "follow-on-series",
        title: "Roll into the next series",
        body: "When Spring Series 1 ends and Series 2 begins, create the follow-on in one step: same settings, fleets, and competitors, with each boat's handicap carried forward from where the last series left it.",
        note: OPTIONAL_NOTE,
        shot: {
          src: "/screenshots/features/follow-on-series.webp",
          alt: "The create-follow-on-series dialog",
        },
      },
      {
        id: "split-fleets",
        title: "Qualifying fleets, finals, medal races",
        body: "Big one-design championships split the entry into qualifying fleets re-dealt from the standings each morning, then Gold and Silver finals — the format behind ILCA and Optimist majors. A guided tab runs the whole event: seeded initial assignment, daily re-deals, combined interleaved finish sheets, catch-up races, the final split, and a medal race — and it reads your configuration back as sailing-instruction prose so you can check it against the SIs you were given.",
        note: ON_REQUEST_NOTE,
        shot: {
          src: "/screenshots/features/split-fleets.webp",
          alt: "The split-fleets tab of a championship",
        },
      },
      {
        id: "split-fleet-boats",
        title: "Supplied boats, drawn for each fleet",
        body: "When the organising authority supplies the boats — two fleets sharing six of them, redrawn for the repêchage and again for the final — enter the draw beside each fleet assignment and every number follows it. Type the boat the race committee hails and it finds the helm sailing it in that race, RaceSense sheets match the same way, and the published results show which boat each helm sailed.",
        note: ON_REQUEST_NOTE,
        shot: {
          src: "/screenshots/features/split-fleet-boats.webp",
          alt: "A fleet's boats, drawn and entered beside its helms",
        },
      },
      {
        id: "split-fleet-repechage",
        title: "A repêchage for the last seats",
        body: "Give the boats who missed the cut a second chance: pick the repêchage's boats by hand, sail it in one fleet or several, and promote its leaders into the last seats — or, with no time to sail it, promote from the ranking they were cut from. It is ranked on its own races and counts in no series score, and the published standings list the medal fleet, the repêchage and the ranking the boats were cut from, every score once.",
        note: ON_REQUEST_NOTE,
        shot: {
          src: "/screenshots/features/split-fleet-repechage.webp",
          alt: "Adding a repêchage: the boats who missed the cut, picked by hand",
        },
      },
      {
        id: "world-sailing-id",
        title: "World Sailing Sailor IDs",
        body: "Record each sailor's World Sailing ID — the only identifier that survives chartered boats — carry an organising authority's seed ranking on the entry list that decides the first day's qualifying fleets, and verify every ID against World Sailing's own datafeed, where a mismatch is what catches two transposed digits on an entry form.",
        note: OPTIONAL_NOTE,
        shot: {
          src: "/screenshots/features/world-sailing-id.webp",
          alt: "A competitor's World Sailing ID field",
        },
      },
    ],
  },
  {
    id: "entering-results",
    label: "Entering results",
    heading: "From finish sheet to scored race, fast.",
    intro:
      "Result entry is built around how finishes actually arrive: a handwritten sheet, a busy finish line, and a scorer who wants to be done before the bar closes.",
    features: [
      {
        id: "finish-entry",
        title: "The finish sheet, typed as it comes",
        body: "Row order is crossing order, a sail number commits the moment it's unambiguous, and timed fleets prompt for a finish time as you go. A whole fleet's finish goes in as fast as you can read the sheet.",
        shot: {
          src: "/screenshots/features/finish-entry.webp",
          alt: "The finish entry screen mid-race",
        },
      },
      {
        id: "result-codes",
        title: "Every result code, scored correctly",
        body: "DNS, DNF, OCS, NSC, RET, DNC, DSQ, DNE, UFD, BFD — the full Racing Rules code set, grouped by how each arises, with boats that never came out collected automatically. Each code scores its correct penalty base, and a non-excludable DNE is never discarded.",
        shot: {
          src: "/screenshots/features/result-codes.webp",
          alt: "The result-code dropdown on a race's entry screen",
        },
      },
      {
        id: "unknown-sail",
        title: "Unknown boat? Keep writing",
        body: "A sail number that isn't on the entry list doesn't stop the sheet: record it as unknown in its crossing position and resolve it to the right boat later, once someone remembers whose spinnaker that was.",
        shot: {
          src: "/screenshots/features/unknown-sail.webp",
          alt: "Recording an unregistered sail number as unknown",
        },
      },
      {
        id: "tied-finishes",
        title: "Ties, per the rules",
        body: "Two boats crossing together share averaged points with one tick, and series ties break automatically per RRS A8 — best scores first, then the last race. Nobody re-derives a tie-break at the prize-giving.",
        shot: {
          src: "/screenshots/features/tied-finishes.webp",
          alt: "Two finishers marked as tied",
        },
      },
      {
        id: "scoring-penalties",
        title: "ZFP, SCP, and DPI penalties",
        body: "A boat penalised after a hearing keeps her finish and takes the points: ZFP, SCP, and discretionary DPI penalties are applied from the finisher's row and scored per RRS 44.3(c) and A6.2 — the percentage, the rounding, the DNF cap — with the penalised score shown in amber wherever it appears.",
        shot: {
          src: "/screenshots/features/scoring-penalties.webp",
          alt: "The scoring-penalty editor on a finisher",
        },
      },
      {
        id: "redress",
        title: "Redress, by the book",
        body: "When the protest committee grants redress, score it the way RRS Appendix A9 says: average of all other races, races before the incident, or stated points — with control over which races count, and per-fleet values for a boat scored under more than one handicap system.",
        shot: {
          src: "/screenshots/features/redress.webp",
          alt: "The redress dialog with its RRS A9 scoring methods",
        },
      },
      {
        id: "start-check-in",
        title: "Who came to the start",
        body: "Tick boats present in the starting area as they arrive — by tap, or by typing sail numbers as fast as you can read them. It's the record behind DNF-versus-DNC defaults and starting-area penalty scoring, captured while it's easy instead of reconstructed later.",
        shot: {
          src: "/screenshots/features/start-check-in.webp",
          alt: "The start check-in tab mid-count",
        },
      },
      {
        id: "elapsed-times",
        title: "Or off a stopwatch",
        body: "Not every finish boat works off the ship's clock. Plenty start a stopwatch on the gun and write down how long each boat took — so set the race to elapsed times and the column takes durations exactly as they're written. Handicap correction and the protest time limit come out the same either way; the app does the arithmetic you'd otherwise be doing on the back of the sheet.",
        shot: {
          src: "/screenshots/features/elapsed-times.webp",
          alt: "Choosing between times of day and elapsed times on a finish sheet",
        },
      },
      {
        id: "mixed-laps",
        title: "Send the slow boats round once",
        body: "A mixed start with handicaps from 940 to 1400 leaves the fast boats waiting on the slow ones. Send the slowest round once while the rest go round twice, write down the laps each boat sailed, and a boat on fewer is scored on the full course — its time scaled up before correction, the way Sailwave and HalSail do it. Works with PY, a fixed TCF, IRC, ECHO and NHC, and the published race table shows the laps.",
        note: OPTIONAL_NOTE,
        shot: {
          src: "/screenshots/features/mixed-laps.webp",
          alt: "A finish sheet with a Laps column, the first boat across on one lap of two",
        },
      },
      {
        id: "finish-sheet-import",
        title: "Import the whole sheet",
        body: "When finishes are captured in a spreadsheet on the water, import the race in one go — sail numbers, finish or elapsed times, result codes, row order as crossing order — with a preview of exactly what will land before anything is replaced.",
        note: OPTIONAL_NOTE,
        shot: {
          src: "/screenshots/features/finish-sheet-import.webp",
          alt: "The finish-sheet import preview",
        },
      },
      {
        id: "racesense-import",
        title: "Straight off the committee boat",
        body: "If your race committee runs Vakaros RaceSense, the day's racing comes back as one workbook and goes in as one upload. Every sheet is matched to its race and marked new, unchanged, or differing — so a whole day lands in a click, races you already entered confirm themselves, and a correction you made by hand is never quietly overwritten. Boats over the line keep their OCS, which the finish list on its own would have lost. Each boat comes in on the elapsed time the tracker actually measured, and if the timestamp beside it disagrees the import says so by name rather than taking it on trust. The rest of the tracker's story comes along too: distance sailed, average and max speed, and each boat's distance to the line at the gun can publish as sortable columns on the per-race results — your call, off by default.",
        note: ON_REQUEST_NOTE,
        shot: {
          src: "/screenshots/features/racesense-import.webp",
          alt: "The RaceSense import listing a workbook's races",
        },
      },
      {
        id: "finish-submissions",
        title: "Hand the sheet over, not the keys",
        body: "The person writing the finishes down is rarely the scorer. Give your race officer or finish-hut volunteer the recorder role and they take the race down on a phone — on the same finishing order you use, sail numbers matched as they type, or from a spreadsheet — and submit it, without being able to touch the results. You see it waiting on the race, check it boat by boat against what's already there, every unknown sail number named, and apply it or set it aside. They can correct it and send it again until you do, and a race-day app can submit for its user the same way.",
        note: OPTIONAL_NOTE,
        shot: {
          src: "/screenshots/features/finish-submissions.webp",
          alt: "Reviewing a finish sheet the committee boat submitted",
        },
      },
      {
        id: "keyboard-shortcuts",
        title: "Fast hands welcome",
        body: "Every page-level action has a keyboard shortcut and ? opens the reference, so a practised scorer runs a race day without touching the mouse.",
        shot: {
          src: "/screenshots/features/keyboard-shortcuts.webp",
          alt: "The keyboard shortcut reference",
        },
      },
    ],
  },
  {
    id: "scoring-correctness",
    label: "Scoring correctness",
    heading: "RRS Appendix A, faithfully.",
    intro:
      "Scoring software earns trust through correctness. Low Point scoring, discards, tie-breaking, and the odd corners of Appendix A are the engine's job — and every edit recomputes everything, instantly.",
    features: [
      {
        id: "low-point",
        title: "Low Point, recomputed instantly",
        body: "Series score to RRS Appendix A Low Point, and every edit — a late protest decision, a corrected finish time, a reinstated boat — recomputes standings, discards, ties, and progressive handicaps the moment it lands. There is no recalculate button because there is nothing stale to recalculate.",
      },
      {
        id: "discard-rules",
        title: "Discards as the SIs state them",
        body: "Write the discard schedule the way the sailing instructions do — with five races sailed, exclude one; with nine, exclude two — and the standings apply it automatically as the series grows. Rules that look wrong are flagged but never forbidden: sometimes the unusual profile is exactly what the SI says.",
        shot: {
          src: "/screenshots/features/discard-rules.webp",
          alt: "The scoring card with discard rules configured",
        },
      },
      {
        id: "proportional-discards",
        title: "Discards as a proportion",
        body: "Long-series SIs often say it differently — one discard for every three races sailed. State it as exactly that, and the card reads back where the allowance steps up, which is the check you actually make against the sailing instruction.",
        note: OPTIONAL_NOTE,
        shot: {
          src: "/screenshots/features/proportional-discards.webp",
          alt: "A proportional discard rule with its step-up readback",
        },
      },
      {
        id: "count-best-discards",
        title: "Count the best races",
        body: "Offshore and championship SIs often say how many races count — the best five results — rather than how many are dropped. Enter that one number and every fleet discards the rest of the races it sailed, so the rule stays right when the organiser adds a race the schedule didn't have. Sailwave files that count the best N come across with the rule set.",
        note: OPTIONAL_NOTE,
        shot: {
          src: "/screenshots/features/count-best-discards.webp",
          alt: "A count-the-best-races discard rule with its readback for the series' races",
        },
      },
      {
        id: "high-point-scoring",
        title: "High-point scoring",
        body: "Some clubs score a long series high point: a boat scores for the boats she beats, a race she misses scores nothing, and the highest total wins. Choose boats beaten — with HalSail's extra point for coming to the start if your club uses it — or CHIPS3, ISORA's formula, where a win is worth much the same whatever the turnout. Each race is scored from the boats in it, and its published table says so: the fleet size and the weighting behind every score.",
        note: ON_REQUEST_NOTE,
        shot: {
          src: "/screenshots/features/high-point-scoring.webp",
          alt: "The Scoring card set to high point, with what a race scores at different fleet sizes",
        },
      },
      {
        id: "a53-scoring",
        title: "Penalties sized to the turnout",
        body: "Clubs with variable attendance score DNF and OCS on the boats that came to the start, not the season's whole entry — RRS A5.3, one choice. A club whose instructions score DNC that way too says so in its scoring codes.",
        shot: {
          src: "/screenshots/features/a53-scoring.webp",
          alt: "The A5.3 starting-area scoring options",
        },
      },
      {
        id: "custom-scoring-codes",
        title: "The codes your SIs write",
        body: "The RRS codes stay the default, but sailing instructions add their own — TLE for a boat outside the finishing window, a points penalty for not signing out — and score standard ones differently, such as DNF on the finishers. Say so behind a deliberate first step: each code is marked RRS, Changed or Series, every rule reads back as a sentence to check against the SIs, and the published results list each code that differs with its rule. Codes come across from Sailwave files too.",
        note: OPTIONAL_NOTE,
        shot: {
          src: "/screenshots/features/custom-scoring-codes.webp",
          alt: "The Scoring codes dialog with a changed BFD and a series' own TLE",
        },
      },
      {
        id: "race-scoring-options",
        title: "When one race counts differently",
        body: "The trophy race that counts double, the centrepiece that can never be discarded, the practice race that drops out first — set weighting and discard behaviour per race, and the standings carry the marks and a legend so nobody has to ask why R4 says ×2.",
        note: OPTIONAL_NOTE,
        shot: {
          src: "/screenshots/features/race-scoring-options.webp",
          alt: "The per-race scoring options dialog",
        },
      },
    ],
  },
  {
    id: "rating-systems",
    label: "Rating and handicap systems",
    heading: "The systems clubs actually race under.",
    intro:
      "Scratch, IRC, ECHO, Portsmouth Yardstick, RYA NHC — with ratings pulled from the published lists instead of typed from them, and progressive handicaps you can verify with a calculator.",
    features: [
      {
        id: "scratch-results",
        title: "Scratch, for one-designs",
        body: "First across the line wins. Position-based scoring for one-design fleets and anyone racing on equal terms — clean race tables with no corrected-time noise.",
        shot: {
          src: "/screenshots/features/scratch-results.webp",
          alt: "A one-design fleet's race results",
        },
      },
      {
        id: "update-handicaps-irc",
        title: "IRC, from the worldwide list",
        body: "Pull TCCs straight from the IRC rating list — matched by sail number, spinnaker or non-spinnaker per fleet, dual certificates handled — always as a previewed set of current → new changes you approve boat by boat, never a blind overwrite.",
        shot: {
          src: "/screenshots/features/update-handicaps-irc.webp",
          alt: "Update handicaps from the IRC rating list, previewed",
        },
      },
      {
        id: "irc-secondary-certificates",
        title: "Primary or secondary, race by race",
        body: "Where boats declare their IRC certificate before each race — offshore or inshore, crewed or two-handed — keep both on the boat and tick who declared what. Each race scores on the certificate declared for it, and a re-issued secondary reaches every race that used it, with no numbers to retype.",
        note: OPTIONAL_NOTE,
        shot: {
          src: "/screenshots/features/irc-secondary-certificates.webp",
          alt: "A race's ratings: one boat declared on its secondary certificate",
        },
      },
      {
        id: "update-handicaps-echo",
        title: "ECHO, from Irish Sailing",
        body: "The Irish progressive handicap comes from its authority: pull each boat's ECHO straight from the national Irish Sailing list, previewed the same way. Portsmouth Yardstick numbers come per class from the bundled RYA list, with guide-only numbers flagged.",
        shot: {
          src: "/screenshots/features/update-handicaps-echo.webp",
          alt: "Update handicaps from the Irish Sailing ECHO list",
        },
      },
      {
        id: "rating-transparency",
        title: "Progressive handicaps, shown working",
        body: "NHC and ECHO adjust every boat's rating after every race — and Sail Scoring shows the work. Published pages always carry each boat's next rating, and one checkbox reveals the full calculation columns, so a rating officer can verify every adjustment line by line.",
        shot: {
          src: "/screenshots/features/rating-transparency.webp",
          alt: "A published ECHO page with rating calculations revealed",
        },
      },
      {
        id: "carry-handicaps",
        title: "Carried forward, season to season",
        body: "When a new series starts, carry every boat's handicap forward from the last one — end-of-series values for progressive systems, current ratings for static ones — with a full preview, and a proper answer to the mid-series certificate change: keep already-scored races on the old rating, or re-score everything to correct a mistake.",
      },
      {
        id: "fixed-tcf",
        title: "Your club's own handicap, by its own name",
        body: "Plenty of club racing is scored on numbers the club sets itself and holds for the series. Score a fleet on a fixed handicap, call it what your club calls it — Howth's is HPH — and that word heads the rating column everywhere, including the published page. Set the numbers from the end of last season's progressive series in one step, and if the committee re-rates a boat mid-league, the races already sailed keep the rating they were sailed under.",
        shot: {
          src: "/screenshots/features/fixed-tcf.webp",
          alt: "A fleet scored on a fixed club handicap, called HPH",
        },
      },
      {
        id: "orc-pcs",
        title: "ORC, curves and all",
        body: "Import whole ORC certificates straight from the ORC database and score them any way the certificate allows — the all-purpose single number, time-on-distance over the recorded course, or full performance-curve scoring over a constructed course — or that same course scored at the wind the race committee measured on each leg, rather than at one worked back out of the finish times — with the implied wind, scoring wind, and every allowance published so competitors can check the result from their own certificate. No other club scoring tool does performance curves.",
        note: ON_REQUEST_NOTE,
        shot: {
          src: "/screenshots/features/orc.webp",
          alt: "A published ORC performance-curve race: the scoring-wind audit header, implied winds, and the constructed course folded away under Show course",
        },
      },
      {
        id: "orc-handicap-mix",
        title: "Where the handicap came from",
        body: "An ORC certificate is a matrix — an allowance in seconds per mile at every wind speed and every angle to the wind — and every way of scoring it is a weighted mix of those cells. A published performance-curve race folds the mix away beside the course: the certificate's own table, laid out exactly as it is printed, with the share of the rating in each cell instead of the allowance. A competitor holding their certificate can see that half their windward/leeward rating was beat VMG and half run VMG, or which corner of the matrix Sunday's course actually drew on. No other scoring tool publishes it, because no other scoring tool scores on curves at all.",
        note: ON_REQUEST_NOTE,
        shot: {
          src: "/screenshots/features/orc-handicap-mix.webp",
          alt: "The handicap mix opened under a published race: the certificate's allowance table with the share of the rating in each cell",
        },
      },
      {
        id: "course-import",
        title: "A course handed over, not typed in",
        body: "An app that builds courses on the water — a race officer's page that logs where each mark was laid — can hand its course straight to a race start as an ORC constructed course: a small, open document whose fields are the ones ORC's own scoring software uses for a course's legs. Paste it or pick the file, and before anything changes you see what it holds: the legs, the distance, the wind, and the course drawn. The bearings read on the start just as the race committee wrote them, in magnetic, and each leg keeps the committee's own name for it on the published page. A course that says where its first leg starts is drawn on your harbour's chart from that point. The format is documented and free for any app to write.",
        note: ON_REQUEST_NOTE,
        shot: {
          src: "/screenshots/features/course-import.webp",
          alt: "A race start importing an ORC constructed course: the document, its legs and length, and the course drawn on the club's chart",
        },
      },
      {
        id: "ytc",
        title: "YTC, straight off the certificate",
        body: "The RYA's Yacht Time Correction is the free rating many cruisers now race on. Sail Scoring pulls each boat's number from the RORC's YTC listing by sail number, spinnaker or white sail per fleet, with provisional certificates flagged. When a boat's certificate is reissued mid-series, the races it already sailed keep the old number. Checked to the second against a club's published YTC results.",
        note: OPTIONAL_NOTE,
        shot: {
          src: "/screenshots/features/update-handicaps-ytc.webp",
          alt: "Update handicaps on the RORC's YTC listing: a cruiser fleet's numbers proposed, one boat re-rated",
        },
      },
      {
        id: "more-systems",
        title: "NHC and VPRS too",
        body: "The RYA National Handicap for Cruisers runs on the standard parameters with per-fleet overrides for tuning experiments, and VPRS scoring pulls TCCs from the club's published list — both there when your racing needs them.",
        note: OPTIONAL_NOTE,
      },
    ],
  },
  {
    id: "reading-and-checking",
    label: "Reading and checking",
    heading: "Trust the table — and be able to prove it.",
    intro:
      "Standings a sailor can read at the noticeboard, and a record behind them that stands up to a protest committee.",
    features: [
      {
        id: "standings",
        title: "Standings a sailor can read",
        body: "Total and nett, struck-through discards, podium badges on the series and on every race, and distinct styling for coded, penalised, and redress scores — the answer to who's winning and why, at a glance. Sort by any column — even a single race's scores — and every boat keeps its series rank.",
        shot: {
          src: "/screenshots/features/standings.webp",
          alt: "The standings tab of a club series",
        },
      },
      {
        id: "preview",
        title: "See exactly what goes public",
        body: "Preview renders the precise published page inside the app before anything goes out — and downloads it as self-contained HTML or a print-tuned PDF for the noticeboard.",
        shot: {
          src: "/screenshots/features/preview.webp",
          alt: "The in-app preview of the published page",
        },
      },
      {
        id: "race-exclusion",
        title: "Strike a race for one fleet",
        body: "The heat only one boat sailed, the race abandoned for a single class — strike it from that fleet's scoring straight from the standings column header, while it still counts for everyone else. The menu names the underlying race, so you always know what you're striking.",
        shot: {
          src: "/screenshots/features/race-exclusion.webp",
          alt: "Excluding a race for one fleet from the standings",
        },
      },
      {
        id: "version-history",
        title: "Every change, on the record",
        body: "The app saves point-in-time versions as you work — who changed what, and when. Roll back a mistake with one click, pin a named checkpoint before a protest hearing, and know that publishing pins the exact state that went public. It's the audit trail a scoring inquiry actually needs.",
        shot: {
          src: "/screenshots/features/version-history.webp",
          alt: "The history tab with versions and their changes",
        },
      },
    ],
  },
  {
    id: "publishing",
    label: "Publishing",
    heading: "Results your club can link to forever.",
    intro:
      "Publishing is one click, and what it produces is not a file to email around — it's a stable public page under your club's own index, kept organised season after season.",
    features: [
      {
        id: "publish-dialog",
        title: "One click from standings to public",
        body: "Publish renders the current standings to a public URL that never changes — re-publishing updates the page in place, and the dialog tells you how many edits have landed since results last went out. Choose which fleets go live, and set each page's URL before it's first published.",
        shot: {
          src: "/screenshots/features/publish-dialog.webp",
          alt: "The publish dialog, fleets and URLs ready to go live",
        },
      },
      {
        id: "ftp-upload",
        title: "And onto the club's own website",
        body: "Already have a results page on your club's site? Every page you publish can land there too, over FTP or FTPS. Give each page its remote path once — each class, each extra page, the entry list — and every publish after that puts results exactly where your members already look for them, under your own domain, in the file names your site already uses. Your site and Sail Scoring always carry the same results.",
        note: ON_REQUEST_NOTE,
        shot: {
          src: "/screenshots/features/ftp-upload.webp",
          alt: "The publish dialog's website tab: a remote path on the club's web server for each page",
        },
      },
      {
        id: "public-results-page",
        title: "The page your sailors see",
        body: "Clean, readable results pages that need no sign-in and load anywhere — the standings up top, every race's full table below, branded with your club and event. Visitors can sort any table by any column — nationality, sail number, a single race — while print and PDF keep the official rank order.",
        shot: {
          src: "/screenshots/features/public-results-page.webp",
          alt: "A published fleet results page",
        },
      },
      {
        id: "publication-tree",
        title: "A results site that organises itself",
        body: "Every published page slots into your club's public index — events grouped by season, each with its results tables linked right on its row, with navigation on every page to move between classes, events, and seasons. It updates itself every time you publish. No webmaster required.",
        shot: {
          src: "/screenshots/features/publication-tree.webp",
          alt: "A workspace's public results index, grouped by season",
        },
      },
      {
        id: "public-directory",
        title: "In good company",
        body: "Once your club publishes, it joins the public directory of everyone scoring with Sail Scoring: a card with your logo and a line about the club, your latest event, and how much racing you've put online, under a strip of the newest results from every club. Sailors browsing another club's results find yours a click away. Rather not be listed? Switch it off in Workspace settings — your pages stay live either way.",
        shot: {
          src: "/screenshots/features/public-directory.webp",
          alt: "The public directory: the latest results from every club over a card per club",
        },
      },
      {
        id: "combined-pages",
        title: "One page for the whole event",
        body: "Publish several fleets as sections of a single page — an all-fleets Overall page so a multi-class event has one link to hand out, or one class page covering every method it's scored under, optionally replacing the per-fleet pages entirely.",
        note: OPTIONAL_NOTE,
        shot: {
          src: "/screenshots/features/combined-pages.webp",
          alt: "A combined overall page with several fleets",
        },
      },
      {
        id: "race-grid",
        title: "A league's worth of races, one click away",
        body: "By the end of a league, a page carrying several fleets in full is a long scroll: every fleet's standings, then every fleet's race tables. Turn on the race grid and the page opens on the standings with a grid above them — a row per fleet, a cell per race. Click a cell for that fleet's result on that day. Nothing is left out: the whole series still prints, and a cell's link can be sent to a class captain and lands on the race.",
        note: OPTIONAL_NOTE,
        shot: {
          src: "/screenshots/features/race-grid.webp",
          alt: "A grid of fleets and races above a published page's standings",
        },
      },
      {
        id: "per-division-pages",
        title: "Gold, Silver and Bronze, side by side",
        body: "A class that races as one fleet but awards prizes by division can publish both: the overall standings, and a table per division with each ranked among its own boats. Same racing, same scores — the second page is how the prize-giving reads, and it's the page a class will ask you for.",
        note: OPTIONAL_NOTE,
        shot: {
          src: "/screenshots/features/per-division-pages.webp",
          alt: "A published page with a standings table per division",
        },
      },
      {
        id: "prizes",
        title: "The prize list, worked out as the results come in",
        body: "Enter the Notice of Race's prize list once — Gold 1st, 2nd and 3rd, the first lady helm, the first IRL boat, the club trophy — and every prize names its winners live from the standings. Where the NoR says a boat winning under IRC can't also take the ECHO prize, or that no boat takes more than one, say so: the places move down, and each prize lists the boats it passed over so you can check the call. The prize sheet publishes beside the results, and prints as the sheet the prize-giving runs from — a running order for the compere with a box to tick as each prize is presented, and every winning boat's prizes together for whoever lays out the table.",
        note: OPTIONAL_NOTE,
        shot: {
          src: "/screenshots/features/prizes.webp",
          alt: "The Prizes tab: a class's IRC and ECHO podiums, the ECHO prize passing over the IRC prize-winners",
        },
      },
      {
        id: "starters-checklist",
        title: "The entry list, before race one — and on the committee boat",
        body: "Publish the entry list as soon as it settles, weeks before there is a result to read. Where a class races under IRC and a club handicap at once, the page tables itself by class and gives each table a rating column per fleet — every boat on one row, its ratings saying which fleets it is in, and a blank where a certificate is still to come. The same page prints as a starters checklist for the race team: one table per start, sail numbers set large enough to read on a moving boat, the helm named beside each for a race team that knows its sailors, and a box to tick as each boat arrives in the starting area. Anyone with the link can print it — no account needed.",
        note: OPTIONAL_NOTE,
        shot: {
          src: "/screenshots/features/starters-checklist.webp",
          alt: "A printed starters checklist: three class tables with tick boxes and each boat's helm",
        },
      },
      {
        id: "sign-in-out-sheet",
        title: "The sign-out register, printed for the club office",
        body: "Where the sailing instructions make helms sign out before launching — and sign back in after — the same entry list prints as the register: sail number, class and helm on each row, a heading for each fleet, and a wide column to sign in. Tick Out or In at the top, so one sheet serves both halves of the day and the two copies are never confused in the file. The office prints a fresh one each race day from the link, no account needed.",
        note: OPTIONAL_NOTE,
        shot: {
          src: "/screenshots/features/sign-in-out-sheet.webp",
          alt: "A printed sign in/out sheet: Out and In boxes at the top, fleet headings, and a signature column",
        },
      },
      {
        id: "race-schedule",
        title: "The season's races, published before the first gun",
        body: "Generate the season's races and publish the schedule the same evening — before a single entry is in. Every race by date under its month, each start's gun and the fleets on it, and once a race is sailed, a link to its results. It's made from what you already entered to score the series, so there's nothing extra to keep up, and race-day apps read the same schedule through the results API.",
        note: OPTIONAL_NOTE,
        shot: {
          src: "/screenshots/features/race-schedule.webp",
          alt: "A published race schedule: races by date under month headings, with start times, fleets and results links",
        },
      },
      {
        id: "page-notes",
        title: "Say the thing the figures can't",
        body: "Sometimes a results page needs a sentence. The race was abandoned and resailed. The finish order was corrected at 16:40. Tuesday's fleet split was worked out before a retirement was applied, so it doesn't reconcile with today's standings — and that's correct, because the sailors raced to the posted assignment. Write a note on any page, or one that goes on every page of the event, and it prints above the results where a reader will actually see it, links and all.",
        note: OPTIONAL_NOTE,
        shot: {
          src: "/screenshots/features/page-notes.webp",
          alt: "A published page with a scorer's note above the results",
        },
      },
      {
        id: "custom-results-columns",
        title: "The columns your organisers expect",
        body: "Sail Scoring chooses sensible columns from the details you record. When an event wants its own layout — Class before Rank, the sail number headed \"Bib Number\", a title in two languages, the crew only on the standings — set the series' columns: their order, their titles and the tables each is on. Add fields of your own, such as a rig size or a sponsor, and they publish as columns too. A Sailwave file brings its published columns across.",
        note: OPTIONAL_NOTE,
        shot: {
          src: "/screenshots/features/custom-results-columns.webp",
          alt: "The Results columns dialog with a custom field and a retitled sail number",
        },
      },
      {
        id: "race-time-to-win",
        title: "How far off the pace",
        body: "Offshore results traditionally print more than a corrected time. Turn on Time to win, how much less elapsed time each boat needed to tie the winner; Rating to win, the rating that would have tied it; and Speed over the course. They are the BCE, BCR and speed columns Sailwave scorers already know, worked out for every handicap race table, including a boat sent round fewer laps.",
        note: OPTIONAL_NOTE,
        shot: {
          src: "/screenshots/features/race-time-to-win.webp",
          alt: "An IRC race table with Time to win, Rating to win and Speed columns after Delta",
        },
      },
      {
        id: "flexible-publishing",
        title: "Events of every shape",
        body: "Several series can publish into one event folder — the cruisers and the one-designs of the same regatta, each publishing independently. And a one-race trophy publishes as just the race table, not a one-column standings page pretending to be a series.",
      },
      {
        id: "results-status-final",
        title: "Provisional until it's final",
        body: "Results stay provisional while a protest could still move them. When the event is settled, mark the series final through a checklist built on the protest time limit — computed live from each race's last finisher — and the published pages carry a Final stamp in place of the provisional line.",
        note: OPTIONAL_NOTE,
        shot: {
          src: "/screenshots/features/results-status-final.webp",
          alt: "The mark-as-final checklist",
        },
      },
      {
        id: "published-management",
        title: "Every live page, accounted for",
        body: "The Published tab lists everything your workspace has made public — each page's URL, when it last went out, and how many edits have landed since. Unpublish takes a page down cleanly, and even a deleted series' orphaned pages stay listed until you decide.",
        shot: {
          src: "/screenshots/features/published-management.webp",
          alt: "The published-pages listing for a workspace",
        },
      },
      {
        id: "series-sponsors",
        title: "Credit where it's due",
        body: "Name a series' sponsors under the title of every published page — \"Sponsored by\" with their logos, linked to their websites — and whoever gave the trophy on a line of their own. A recurring series keeps its name when its sponsor changes, and archived results keep the names a club took care to print.",
        shot: {
          src: "/screenshots/features/series-sponsors.webp",
          alt: "A published results page with sponsors' logos and the trophy donor under the title",
        },
      },
      {
        id: "logo-library",
        title: "Branding without the file hunt",
        body: "A shared workspace library of venue, club, class, and sponsor logos — plus a built-in set of official marks — with workspace defaults, so published pages come out branded without anyone hunting for image files. Update a logo once and every page using it follows.",
        shot: {
          src: "/screenshots/features/logo-library.webp",
          alt: "The logo picker with the built-in collection",
        },
      },
    ],
  },
  {
    id: "data-in-and-out",
    label: "Data in and out",
    heading: "No lock-in, in either direction.",
    intro:
      "Entry lists arrive as spreadsheets; results should leave as anything you need. Your data is importable, exportable, and never held hostage.",
    features: [
      {
        id: "competitor-import",
        title: "Entry lists straight from the spreadsheet",
        body: "Import competitors from CSV or Excel with per-column mapping and live samples of what each column holds. Multi-fleet boats are declared in one cell, and a boat that changed sail number between imports is caught instead of duplicated.",
        shot: {
          src: "/screenshots/features/competitor-import.webp",
          alt: "The competitor import column-mapping dialog",
        },
      },
      {
        id: "fleet-planning-import",
        title: "Fleets you can change your mind about",
        body: "The import settles fleets first, before the columns: choose what splits the boats, see the fleets your rating columns imply, then rename them, decide who is in each, or add one the spreadsheet never mentioned — an IRC fleet whose certificates haven't arrived yet. An entry list can't say who holds a certificate, so the import ends where that becomes knowable: it tells you how many boats in that fleet still have no rating, and offers to fetch the rating list on the spot — filling in the ratings it holds, and offering the boats it doesn't rate for removal from the fleet. Take the offer and nothing is left flagged; skip it and the same list is there whenever the certificates are.",
        shot: {
          src: "/screenshots/features/fleet-planning-import.webp",
          alt: "The importer's Fleets step, with an IRC fleet per class",
        },
      },
      {
        id: "sailwave-import",
        title: "Coming from Sailwave? Bring everything",
        body: "Import a Sailwave .blw file whole — fleets, competitors, ratings, results, prize divisions — previewed before anything is created. Or keep scoring in Sailwave and use Sail Scoring as the publishing front end, refreshing from a new export whenever you like.",
        note: OPTIONAL_NOTE,
        shot: {
          src: "/screenshots/features/sailwave-import.webp",
          alt: "The Sailwave import wizard preview",
        },
      },
      {
        id: "sailwave-export",
        title: "Sailwave stays your safety net",
        body: "Worried about depending on an app on the day it matters? Export any series to a Sailwave .blw at any moment — fleets and ratings, entries, starts, finishes and codes, the discard profile — open it in Sailwave and score on. Sailwave re-scores from the inputs, and anything it cannot carry is listed before you download.",
        note: OPTIONAL_NOTE,
        shot: {
          src: "/screenshots/features/sailwave-export.webp",
          alt: "The Export to Sailwave dialog listing what the Sailwave copy will not carry",
        },
      },
      {
        id: "spreadsheet-export",
        title: "Your results, in a spreadsheet",
        body: "Export any series to an Excel workbook and work on it however you like: pivot tables, charts, a handicap committee's review, the club's own trophy sheet. Every competitor and rating, every finish as entered, and every result as scored — place, points, discards, the rating applied, elapsed and corrected times — one row per boat per race. Times are real spreadsheet times, so they add up.",
        note: OPTIONAL_NOTE,
        shot: {
          src: "/screenshots/features/spreadsheet-export.webp",
          alt: "The exported workbook's Results sheet: one row per boat per race with ratings, times, points and discards",
        },
      },
      {
        id: "series-actions",
        title: "A series is a file, when you need one",
        body: "Save any series as a single .sailscoring file — competitors, races, results, and its full version history — to back it up, email it, or move it between workspaces. Re-importing recognises the series and updates it, warning if the two copies have diverged.",
        shot: {
          src: "/screenshots/features/series-actions.webp",
          alt: "The series actions menu: save, update, duplicate, copy",
        },
      },
      {
        id: "open-in-sailscoring",
        title: "Anyone can open your results and see how they were scored",
        body: "Every published page carries a link that opens the whole event in Sail Scoring — no account, nothing to install. Readers get the entry list, the racing down to each race's finish times, the standings, and the scoring setup behind them, read-only. A competitor who wants to try a different rating or a what-if finish time saves a copy to their own workspace and plays there, without touching yours. No other scoring package will show you this much.",
        shot: {
          src: "/screenshots/features/spectator-view.webp",
          alt: "A published event opened read-only in the app, with a button to save a copy",
        },
      },
      {
        id: "results-data-file",
        title: "The data behind every page, as a file",
        body: "Publishing puts the results data itself beside the pages as a documented .sailscoring.json file — every boat, race, finish and rating that produced the standings, linked from every footer and free for anyone to fetch, to check the scoring or re-score it their own way. It carries only what you published.",
        shot: {
          src: "/screenshots/features/results-data-file.webp",
          alt: "The published-page footer linking the results data file",
        },
      },
      {
        id: "results-api",
        title: "Results your club's apps can rely on",
        body: "A race-day app, a screen in the clubhouse, a results panel on the club website: each reads your published results through a documented, versioned API, shaped as the pages show them — standings, race results and the entry list. It follows the pages you tick, so pushing a late entry never sends half-entered results to anyone's phone, and a new version never breaks an app without a year's notice.",
      },
      {
        id: "rrs-push",
        title: "One entry list, shared with the jury",
        body: "Push the competitor list to a racingrulesofsailing.org event for protests and hearing schedules — with contact details relayed from your spreadsheet and never stored.",
        note: OPTIONAL_NOTE,
        shot: {
          src: "/screenshots/features/rrs-push.webp",
          alt: "Pushing the entry list to rrs.org",
        },
      },
    ],
  },
  {
    id: "across-series",
    label: "Across series and seasons",
    heading: "Beyond the single series.",
    intro:
      "For classes and clubs with history: the layer that connects seasons of results into careers, ladders, and archives. These run on infrastructure we enable per workspace — ask us.",
    features: [
      {
        id: "competitor-identity",
        title: "Every sailor's career, connected",
        body: "Entries across seasons resolve into recurring competitors, each with a public timeline of every series sailed — third of 48 at the Nationals, year by year — and a searchable index of everyone who has raced, so \"who sailed 1605?\" has an answer.",
        note: ON_REQUEST_NOTE,
      },
      {
        id: "rankings",
        title: "Season ladders across events",
        body: "Best-N rankings computed over the series you choose — a championship plus the best two regionals, participation floors, nationality and fleet filters, committee adjustments with footnotes — published as a public ladder that updates as results land.",
        note: ON_REQUEST_NOTE,
      },
      {
        id: "archives",
        title: "Decades of results, preserved",
        body: "A club's historical results can be brought in exactly as they were originally published — display-only, never re-scored — so the archive lives alongside the current season under the same index, and a sailor's timeline reaches back through it.",
        note: ON_REQUEST_NOTE,
      },
    ],
  },
  {
    id: "collaboration",
    label: "Collaboration and accounts",
    heading: "A scoring panel working as one.",
    intro:
      "Sign in from any browser, share a workspace with the panel, and keep the interface exactly as small as your club's racing.",
    features: [
      {
        id: "sign-in",
        title: "No password to lose",
        body: "Sign in with an emailed link — nothing to remember, nothing to reset in the club office at five to race time. Your series follow your account to any device.",
        shot: {
          src: "/screenshots/features/sign-in.webp",
          alt: "The passwordless sign-in screen",
        },
      },
      {
        id: "workspace-request",
        title: "A workspace for the panel",
        body: "Request a shared club workspace from your account page and it arrives with you as owner, ready to invite the rest of the panel by email — with owner, admin, and view-only roles so a class captain can watch without the risk of a stray edit.",
        shot: {
          src: "/screenshots/features/workspace-request.webp",
          alt: "Requesting a shared workspace",
        },
      },
      {
        id: "live-co-scoring",
        title: "Several scorers, one series",
        body: "The whole panel sees edits in close to real time, typically split by fleet. Nothing locks; instead every change is attributed, and if two scorers touch the same finish at the same moment, the second sees a conflict prompt naming the first — never a silent overwrite.",
      },
      {
        id: "workspace-activity",
        title: "Who did what, across the workspace",
        body: "One Activity tab shows the whole workspace's log, newest first — every series' changes, and the things that happen to the workspace itself — each attributed to a scorer and linked to its series. It is the record a panel keeps each other honest with, and the one to point at if a result is ever questioned.",
        shot: {
          src: "/screenshots/features/workspace-activity.webp",
          alt: "The workspace Activity tab",
        },
      },
      {
        id: "connected-apps",
        title: "Apps that work as you",
        body: "Connect a course-plotting page or a race-day app and it can set up the day's races, starts and courses, or publish the results, as you: in the one workspace you choose, never beyond your role, with every change credited to you through the app in the activity log. Your account page lists what's connected, and disconnects any of it at once. Available on request.",
        shot: {
          src: "/screenshots/features/connected-apps.webp",
          alt: "Connecting an app: what it asks to do, in the chosen workspace, with Allow and Deny",
        },
      },
      {
        id: "feature-toggles",
        title: "Only the features you use",
        body: "Optional features switch on and off per workspace, so a dinghy club never sees IRC machinery and a keelboat panel never sees youth-regatta tooling. Several arrive with a worked example seeded into your series list, ready to explore and delete.",
        shot: {
          src: "/screenshots/features/feature-toggles.webp",
          alt: "The workspace features card",
        },
      },
      {
        id: "help-panel",
        title: "Help without losing your place",
        body: "Look something up and the guidance opens in a panel beside the screen you're on — already showing the section that covers it — so the advice and the thing it describes are in front of you together. Slide it out of the way and back, and it returns to the same paragraph.",
        shot: {
          src: "/screenshots/features/help-panel.webp",
          alt: "Help open beside a series' standings",
        },
      },
      {
        id: "help-search",
        title: "Search the manual in the words you use",
        body: "Type DNC, RDG, TCF, nett, burgee or stopwatch and you land on the section that covers it — every section carries the words a scorer actually reaches for, not just the ones in its title. Sailwave's and HalSail's names for the same thing are in there too, so you can search for what you already call it.",
        shot: {
          src: "/screenshots/features/help-search.webp",
          alt: "The help index narrowed by a search",
        },
      },
      {
        id: "send-feedback",
        title: "A direct line to the builder",
        body: "Send a bug report or a suggestion from inside the app, with the page and browser context attached automatically — and shown to you before it goes.",
        shot: {
          src: "/screenshots/features/send-feedback.webp",
          alt: "The send-feedback dialog",
        },
      },
    ],
  },
  {
    id: "for-the-technical",
    label: "For the technical",
    heading: "Open, underneath.",
    intro:
      "For clubs with a developer on the committee — and for anyone who wants to know their results outlive any one tool.",
    features: [
      {
        id: "api",
        title: "A real API",
        body: "A documented public API with an OpenAPI description: calls that let an app read a workspace's series, set up races, starts and courses, and publish, for the people who connect it over OAuth, and published standings, race results, entry lists and schedules with no sign-in. Within a version it only ever grows, and a breaking change is a new version.",
      },
      {
        id: "cli",
        title: "Scriptable from the terminal",
        body: "The sailscoring command-line tool drives bulk import, publishing, and reads — season automation without anyone touching a database. Sign it in with a code you approve in your browser, and it works as you in every workspace you belong to.",
      },
      {
        id: "open-source",
        title: "MIT-licensed, developed in the open",
        body: "The application is open source under the MIT licence. No vendor to disappear, no ransom for your own scoring system — if it matters to your club, you can read exactly how every score is computed.",
      },
      {
        id: "open-data",
        title: "Your data, always yours",
        body: "Export any series as a documented file at any time, and every published page embeds its results as data. Leaving is a download, not a negotiation — which is precisely why you won't need to.",
      },
    ],
  },
];

export default function Features() {
  return (
    <>
      {/* Header */}
      <section style={{ maxWidth: 1100, margin: "0 auto", padding: "72px 24px 40px" }}>
        <p className="eyebrow anim-fade-up">Features</p>
        <h1
          className="anim-fade-up delay-1"
          style={{
            fontSize: "clamp(2rem, 5vw, 3.4rem)",
            fontWeight: 700,
            lineHeight: 1.1,
            letterSpacing: "-0.03em",
            maxWidth: "18ch",
            marginBottom: 20,
          }}
        >
          Everything the job needs.
        </h1>
        <p
          className="anim-fade-up delay-2"
          style={{
            fontSize: "clamp(1rem, 2vw, 1.15rem)",
            lineHeight: 1.6,
            color: "#3a3a3a",
            maxWidth: "58ch",
            marginBottom: 28,
          }}
        >
          Sail Scoring covers the whole of a scorer&rsquo;s season — setting up,
          scoring, publishing, and everything after. The full tour, from the
          everyday to the deep end.
        </p>
        <nav
          className="anim-fade-up delay-3"
          aria-label="Feature groups"
          style={{ display: "flex", gap: 24, flexWrap: "wrap" }}
        >
          {groups.map((g) => (
            <a
              key={g.id}
              href={`#${g.id}`}
              style={{
                fontSize: 14,
                color: "var(--muted)",
                textDecoration: "none",
                borderBottom: "1px solid var(--rule)",
                paddingBottom: 1,
              }}
            >
              {g.label}
            </a>
          ))}
        </nav>
      </section>

      {groups.map((group) => (
        <div key={group.id}>
          <hr className="section-rule" />
          <section
            id={group.id}
            style={{
              maxWidth: 1100,
              margin: "0 auto",
              padding: "64px 24px",
              scrollMarginTop: 76,
            }}
          >
            <div style={{ marginBottom: 48 }}>
              <p className="eyebrow">{group.label}</p>
              <h2
                style={{
                  fontSize: "clamp(1.5rem, 3.5vw, 2.2rem)",
                  fontWeight: 700,
                  letterSpacing: "-0.03em",
                  lineHeight: 1.15,
                  marginBottom: 12,
                }}
              >
                {group.heading}
              </h2>
              <p
                style={{
                  fontSize: 15,
                  lineHeight: 1.65,
                  color: "#3a3a3a",
                  maxWidth: "56ch",
                }}
              >
                {group.intro}
              </p>
            </div>

            <div style={{ display: "flex", flexDirection: "column", gap: 56 }}>
              {group.features.map((f) => (
                <div
                  key={f.id}
                  id={f.id}
                  className="feature-row"
                  style={{
                    display: "grid",
                    gridTemplateColumns: f.shot
                      ? "repeat(auto-fit, minmax(320px, 1fr))"
                      : "1fr",
                    gap: "28px 48px",
                    alignItems: "start",
                  }}
                >
                  <div style={{ maxWidth: "52ch" }}>
                    <h3
                      style={{
                        fontSize: "1.15rem",
                        fontWeight: 600,
                        letterSpacing: "-0.02em",
                        lineHeight: 1.3,
                        marginBottom: 10,
                        color: "var(--navy)",
                      }}
                    >
                      <a
                        href={`#${f.id}`}
                        className="anchor-heading"
                        aria-label={`Link to ${f.title}`}
                      >
                        {f.title}
                        <span className="hash" aria-hidden>
                          #
                        </span>
                      </a>
                    </h3>
                    <p style={{ fontSize: 14.5, lineHeight: 1.7, color: "#3a3a3a" }}>
                      {f.body}
                    </p>
                    {f.note && (
                      <p
                        style={{
                          marginTop: 10,
                          fontSize: 12.5,
                          color: "var(--muted)",
                          fontStyle: "italic",
                        }}
                      >
                        {f.note}
                      </p>
                    )}
                  </div>
                  {f.shot && (
                    <FeatureShot src={f.shot.src} full={f.shot.full} alt={f.shot.alt} />
                  )}
                </div>
              ))}
            </div>
          </section>
        </div>
      ))}

      <hr className="section-rule" />

      {/* Footnote + CTA */}
      <section
        style={{
          maxWidth: 1100,
          margin: "0 auto",
          padding: "56px 24px 80px",
        }}
      >
        <p
          style={{
            fontSize: 12,
            color: "var(--muted)",
            fontStyle: "italic",
            marginBottom: 40,
          }}
        >
          Screenshots from the real app, sample data shown. Click any screenshot
          to enlarge.
        </p>
        <h2
          style={{
            fontSize: "clamp(1.5rem, 3.5vw, 2.2rem)",
            fontWeight: 700,
            letterSpacing: "-0.03em",
            lineHeight: 1.15,
            marginBottom: 24,
            maxWidth: "22ch",
          }}
        >
          See it with your own series.
        </h2>
        <a href="https://app.sailscoring.ie" className="btn-navy btn-navy-lg">
          Open the app →
        </a>
      </section>
    </>
  );
}
