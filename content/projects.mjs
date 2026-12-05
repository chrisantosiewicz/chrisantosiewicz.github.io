// Project content. Edit this file, then run: node tools/build.mjs
// Order here is the order on the home page. `card` is the short text on the home page.
export default [
  {
    "slug": "nfl-scouting-report",
    "featuredImage": "assets/img/nfl-scout-home.jpg",
    "featuredAlt": "The scouting site home page with a grid of all 32 NFL team logos to pick a team.",
    "sport": "NFL",
    "category": "NFL",
    "status": "live",
    "updated": "2026-12-04",
    "title": "NFL Scouting Report Website",
    "subtitle": "Weekly opponent scouting for all 32 teams, rebuilt from play-by-play every week.",
    "card": "An automated scouting site for every NFL matchup. R loads nflverse play-by-play into DuckDB, SQL models break down each offense and defense, and the site shows where an opponent can be attacked, with every number tied to its sample size.",
    "summary": "",
    "overview": "My senior thesis asked one question about formation choice across 15 seasons of NFL play-by-play. I wanted to take the same data further and turn it into something a coaching staff could use every week: a scouting report on any opponent that rebuilds itself as the season goes.\n\nEvery Tuesday in season, R pulls the latest nflverse play-by-play, schedules, rosters, snap counts and injury reports into DuckDB. A chain of SQL models turns it into one row per play with situation flags, per-game tendencies, season-to-date and last-four-game totals, and league ranks among all 32 teams. An as-of snapshot means a Week 11 report only uses games played before Week 11. Data tests run after the models, and if any of them fails nothing is published, so the last good report stays live. GitHub Actions runs the pipeline, refreshes injuries, lines and weather through game day, and publishes to GitHub Pages.\n\nOn offense the site breaks down run and pass lean against what the situation calls for, early downs, third down by distance, the red zone, late-half and score-state splits, where each team runs and throws, who gets the ball and when, and formation tells under center versus shotgun, which carries the thesis question forward. On defense it shows EPA, success rate and yards allowed on runs versus dropbacks by situation, production allowed to receivers, tight ends and backs, the softest and toughest run lanes, blitz rate, box count and coverage.\n\nEach matchup gets scouting notes in two halves, stopping their offense and attacking their defense, plus an attack plan, a printable one-pager and a predictions tab. After every game, a report card grades each call the notes made against what happened.\n\nThe pipeline runs on its own: every scheduled run since the Week 11 report has passed its tests and published, so each weekly report and live-data update goes out without a manual step.",
    "findingsTitle": "What a coach gets each week",
    "findings": [
      "Scouting notes that point to specific spots to exploit, such as a hot throw area, a run lean or the softest run lane, chosen once so the notes and the report card grade the same thing.",
      "Every number shows its sample, like “54 of 231” targets or “on 190 plays”. A “3 things to know” item needs a top or bottom 10% league rank on at least 30 plays.",
      "A predictions tab that puts my forecasting model’s numbers next to the sportsbook’s. The newest model, W2, adds the game-day rain and wind forecast and refreshes after each forecast update from Thursday to Monday. It shows a win chance, a projected margin and a projected total, next to Elo and the market. These are projections to compare with the market, not picks against the spread or total. Since Week 13, W2 also picks each team’s expected starting quarterback. It checks the news first, then the depth chart, then last game’s starter, and it skips any quarterback listed as Out or Doubtful.",
      "Accountability every week: the site grades its own calls and predictions after the games. In Week 10, Elo went 8–6, and a version with margin of victory would have gone 9–5. In Week 12 I tested a star rating on W2’s picks before putting it on the site. The moneyline picks went 9–2 and the totals 6–5. All five picks rated 3 or 4 stars won, and the 1-star picks went 5–4, about a coin flip, which is what a 1-star rating should mean. That’s one week and 22 picks, so it shows the ratings behave sensibly, not that they make money.",
      "A Betting trends page with every pick rated 3 stars or more. Each pick carries a price tag (value, fair or pricey against the break-even it needs) and what a loss would cost. A separate section covers the one zone where my backtests found a profit: totals where the model is 6 or more points off the line (+11% over 153 bets, 2020–2024). The page also lists every game, shows player prop streaks as trends rather than picks, and keeps a record that reports hit rate and return on investment separately, because a likely winner can still lose money at a short price.",
      "A Big moments strip on each report card: every offense’s three biggest swings in win probability, and which scouting call, if any, covered that play. It’s context only, and EPA still decides every grade."
    ],
    "extraSections": [
      {
        "title": "Testing the quarterback rule honestly",
        "body": "Before switching W2 to the new starting-quarterback rule, I replayed 2026 Weeks 1–12 (179 games). The rule named the right starter 92% of the time, against 85% for simply using last game’s starter. In the 44 games where a team changed quarterbacks, it got 68 of 88 starters right, up from 35. But better starters barely moved the forecasts: the average miss on the final margin was 9.90 points with the new rule, 9.89 with last game’s starter and 10.04 with no quarterback adjustment at all. Even knowing the real starter every time only got it to 9.80. Bet records got slightly worse, on small samples. The replay also has a blind spot: past injury reports weren’t saved before kickoff, so it misses the late scratches the rule is built for. A 2020–2024 backtest of the same idea improved totals but not spreads. I put the rule live because it fixes a real failure (in Week 12 the model didn’t move when three starting quarterbacks were ruled out), and I’m grading it each week instead of claiming it helps."
      },
      {
        "title": "Making the grades fairer",
        "body": "Grading my own calls only means something if the grades are fair, so I keep auditing them. Two changes came out of Week 12. A catch followed by a lost fumble is now graded on what the catch was worth before the ball came out: against Detroit, a 5-yard catch and fumble had turned a whole call into a miss on its own. And a coverage call that was close to noise, “target the position they cover worst” (93–103 this season), became a narrower call on soft wide receiver coverage. That’s the only position where what a defense allows held up from one half of a season to the other, so I stopped calling tight end and running back coverage."
      }
    ],
    "limitations": [
      "Public data has no full personnel or coverage charting for the current season. Blitz rate and box count come from FTN charting via nflverse, and man/zone coverage uses last season’s participation data.",
      "Early in the season samples are small; the site marks them rather than hiding them.",
      "Notes are drafted from the data each week and replaced by staff notes once those are written.",
      "Ranks use the current season only. Last season’s rank is shown for context, with a caveat when a team changed play callers.",
      "Call grading now skips calls on injured top targets, grades on close games and flags new quarterbacks.",
      "Star ratings have one graded live week behind them. The record on the Betting trends page will show whether they hold up.",
      "On moneylines, no version of my model beats the closing line, so totals are where it competes with the market. An early-week alert now emails me when Tuesday’s total is far from the model and tracks whether the line moves toward it before kickoff. It stays off the site until it has a record. Next I’ll study how lines move during the week, now that the odds logger is fixed."
    ],
    "contribution": "I designed and built the project: the definitions every model follows, the SQL models and data tests, the scouting notes and report card logic, the live site and the weekly automation.",
    "tools": [
      "R",
      "nflreadr",
      "SQL",
      "DuckDB",
      "Quarto",
      "JavaScript",
      "GitHub Actions",
      "GitHub Pages",
      "As-of (leakage-safe) joins",
      "Window functions",
      "Data tests",
      "Elo ratings"
    ],
    "dataSources": [
      {
        "name": "nflverse (nflreadr / nflfastR)",
        "coverage": "Play-by-play, schedules, rosters, snap counts, trades and official injury reports; 2026 season plus earlier seasons for league baselines",
        "refresh": "Weekly in season, with updates Thursday through Monday"
      },
      {
        "name": "FTN charting via nflverse",
        "coverage": "Blitz rate, box count and play action for the current season"
      },
      {
        "name": "nflverse schedule lines",
        "coverage": "Spread, total and moneylines for the betting trends and market win probability"
      },
      {
        "name": "Open-Meteo",
        "coverage": "Kickoff-hour forecast at each stadium"
      }
    ],
    "links": {
      "repository": "https://github.com/chrisantosiewicz/NFL-opponent-report",
      "demo": "https://chrisantosiewicz.github.io/NFL-opponent-report/"
    },
    "tags": [
      "R · SQL · DuckDB",
      "Automated weekly"
    ],
    "image": "assets/img/nfl-scout-bears.jpg",
    "imageAlt": "The live Bears scout page for Week 11 of 2026, scouting the New Orleans Saints offense for the Bears defense: injury flags for both teams, a note that data runs through Week 9 and only uses games before Week 11, and scouting notes that cite sample sizes such as 83 of 295 targets and 96 of 143 runs.",
    "imageCaption": "Live Bears scout page, Week 11 of 2026: the Saints offense, scouted for the Bears defense. Each number shows its sample and uses only games already played.",
    "imageCredit": "Screenshot from the live site. Data: nflverse.",
    "extraImages": [
      {
        "src": "assets/img/nfl-scout-home.jpg",
        "alt": "The scouting site home page with a grid of all 32 team logos to pick a team.",
        "caption": "Home page: pick your team to get its attack plan for this week’s opponent."
      }
    ],
    "related": {
      "slug": "nfl-forecast-benchmarks",
      "text": "The predictions tab builds on my NFL Game Forecasting Model, where I test model upgrades against preregistered rules before they reach the site."
    }
  },
  {
    "title": "Shotgun or Under Center: NFL Formation Recommender",
    "category": "NFL",
    "status": "completed",
    "updated": "2026-05-08",
    "subtitle": "Machine-learning formation recommendations from 15 seasons of NFL play-by-play",
    "summary": "When should an NFL offense line up in shotgun versus under center? Using nflfastR play-by-play from 2011–2025, I built logistic regression, decision tree and Random Forest models plus a 10,000-run simulator. Under center converted 3rd-and-short more often every season, and the Shiny app ranks all four formation-play calls with uncertainty.",
    "overview": "Every NFL snap starts with a choice between shotgun and under center, yet that choice is usually driven by habit and scheme identity rather than situational evidence. Shotgun usage rose from 40.7% of run and pass plays in 2011 to 72.2% in 2023, but league-wide EPA per play showed no matching improvement, and 2023 was the lowest-EPA season in the sample. This project asks a narrower question: in which situations does each formation-play combination (Shotgun Pass, Shotgun Run, Under Center Pass, Under Center Run) produce better expected outcomes? Using public nflfastR play-by-play data, I first described 15 seasons of trends, then studied 3rd-and-short conversion, formation switching, and goal-line touchdown rates. Logistic regression and a tuned decision tree, trained on 2016–2023 and tested on 2024–2025, showed which game-state variables drive formation choice. Eight Random Forest models predict EPA and yards gained for each combination, using a lagged quarterback quality composite, scramble removal, a 10,000-draw residual simulation, and a sample-size reliability system that suppresses thinly supported recommendations. Single-play prediction is weak (EPA R² at most 0.012), but situation-level estimates are more useful (yards R² 0.76 across 150 test cells). The work is packaged as a Quarto site and a Shiny recommender app.",
    "contribution": "Sole author: this was my Syracuse University senior thesis (2026). I pulled and cleaned the data, ran the descriptive analysis, and built the logistic regression, decision tree and eight Random Forest models, the quarterback quality composite, the residual simulation and the reliability tiers. I validated on 2024–2025 and built the Shiny app, Quarto site, thesis and poster. Rodney Paul advised the project. The data and EPA/CPOE metrics come from nflverse/nflfastR.",
    "tools": [
      "R",
      "tidyverse/dplyr",
      "ggplot2",
      "nflfastR",
      "nflreadr",
      "randomForest",
      "rpart",
      "pROC",
      "caret",
      "xgboost (benchmark)",
      "boot",
      "Shiny",
      "shinydashboard",
      "shinyapps.io (rsconnect)",
      "Quarto",
      "Logistic regression",
      "Decision tree",
      "Random Forest",
      "Monte Carlo residual simulation",
      "Temporal train/test validation"
    ],
    "dataSources": [
      {
        "name": "nflfastR play-by-play (nflverse)",
        "sampleSize": "338,246 modeling plays (269,903 train / 68,343 test)",
        "refresh": "Updated in-season by nflverse; thesis models are static"
      }
    ],
    "findings": [
      "Shotgun share of NFL run/pass plays rose from 40.7% (2011) to a 72.2% peak (2023), while league EPA per play showed no matching gain; 2023 was the lowest-EPA season (−0.035). Descriptive, not causal.",
      "On 3rd down with 1–3 yards to go, under center converted more often than shotgun in every season 2011–2025: 64.5% vs 56.9% pooled (gap 7.6 pts, 95% CI 6.4–8.7; n = 29,050), peaking at 14.6 pts in 2022. Observational; affected by selection bias.",
      "Random Forest single-play R² was ≤0.012 for EPA on 2024–25 test data, but across 150 situation cells the simulation reached EPA R² 0.315 (RMSE 0.210) and yards R² 0.760 (MAE 0.608 yd). The recommender matched the best observed call in 42 of 64 down-distance cells (65.6%)."
    ],
    "limitations": [
      "Observational data: formation choice is not random (selection bias)",
      "No defensive personnel, offensive personnel, motion, or play-action flags in public data",
      "nflfastR counts pistol as shotgun",
      "Models trained on 2016–2023 may lag current tactics; retraining is planned, not done",
      "Single-play predictive power is very low; Under Center Pass and medium-distance EPA estimates are unreliable",
      "Each play is optimized in isolation, with no drive- or game-level strategy"
    ],
    "links": {
      "repository": null,
      "report": null,
      "demo": "https://chrisantosiewicz.shinyapps.io/nfl-formation-recommender/"
    },
    "tags": [
      "Senior thesis",
      "R · Shiny"
    ],
    "image": "assets/img/thesis-third-short.png",
    "imageAlt": "Line chart of NFL 3rd-and-short conversion rates from 2011 to 2025. The olive under center line sits above the light shotgun line in every season, peaking at 70.4% in 2022 and ending at 64.4% in 2025; shotgun ranges from about 52% to 61% and ends at 58.1%. A callout marks the 14.6-point gap in 2022.",
    "imageCaption": "Under center has converted 3rd-and-1 to 3rd-and-3 more often than shotgun in every season since 2011, peaking at a 14.6-point edge in 2022. The rates are observational: coaches choose when to line up under center.",
    "imageCredit": "Data: nflfastR play-by-play (nflverse). Analysis and chart: Chris Antosiewicz, Syracuse University senior thesis (2026).",
    "extraImages": [
      {
        "src": "assets/img/thesis-shiny.png",
        "alt": "Shiny app example with formation rankings, simulated EPA distributions and uncertainty ranges for third-and-two near the goal line.",
        "caption": "Product example: simulated recommendations, not observed conversion rates. “Yard Line 98” denotes the opponent’s two-yard line in this app."
      }
    ],
    "artifactLinks": [
      {
        "label": "Thesis poster (PDF)",
        "url": "assets/img/thesis-poster.pdf"
      }
    ],
    "slug": "nfl-formation-recommender",
    "sport": "NFL",
    "card": "When should an NFL offense line up in shotgun or under center? I modeled 15 seasons of nflfastR play-by-play in R and built a Shiny app that ranks formation and play calls for any situation. Under center converted 3rd-and-short more often in every season."
  },
  {
    "title": "MLB Next-Pitch Model and Matchup Report",
    "category": "MLB",
    "status": "in progress",
    "updated": "2026-10-12",
    "subtitle": "Predicting pitch type from game context, tested on 2026.",
    "summary": "Can game context predict the next pitch better than a pitcher’s usual mix? A pre-registered 2026 test of 711,703 pitches found 44.7% exact-pitch accuracy for XGBoost, versus 37.2% for a shrunk prior-season mix and 40.1% for a current-form plus platoon baseline.",
    "overview": "Using public Statcast data from 2023–2026, this project turns pitch-type predictions into a Shiny matchup app and an advance report. The cleaned dataset contains 2,854,374 regular-season pitches. Models were trained on 2023–24, tuned on 2025, refit on 2023–25, then scored once on 2026 under a written pre-registration. A known-when data dictionary supports leakage controls. Empirical-Bayes pitch-mix baselines are compared with ridge multinomial logistic regression and XGBoost; uncertainty uses 500 game-level bootstrap resamples. The model, app, report and write-up are built; scheduled refresh and retraining remain planned.",
    "contribution": "I designed the study and the evaluation rules, chose the modeling and data-split decisions, ran the modeling experiments, directed the app and report design, and reviewed each phase.",
    "tools": [
      "R",
      "baseballr",
      "DuckDB",
      "arrow",
      "XGBoost",
      "Shiny",
      "Quarto",
      "Empirical-Bayes shrinkage",
      "Game-level bootstrap"
    ],
    "findings": [
      "2026 held-out test, 711,703 pitches: XGBoost log loss 1.283 versus 1.580 for the shrunk prior-season mix and 1.390 for the current-form plus platoon mix. Difference versus prior-season mix: −0.297 (95% game-bootstrap interval −0.301 to −0.293).",
      "Exact-pitch accuracy: 44.7% for XGBoost, 37.2% for the prior-season mix and 40.1% for the current-form plus platoon mix. These are distinct benchmarks.",
      "Per-pitch-type expected calibration error was at most 0.4 percentage points. This is an average calibration measure, not a guarantee that every probability bin is within 0.4 points. Context improved log loss for 98% of 468 pitchers with at least 500 pitches."
    ],
    "limitations": [
      "One held-out season; pitch type is predicted, not location.",
      "Pitch labels come from Savant’s classifier, with only partial relabel repair. Per-pitcher and per-count results have no confidence intervals.",
      "In-game adaptation results are post hoc; single-game postseason tests are not headline evidence.",
      "Scheduled acquisition, scoring and retraining are planned, not built."
    ],
    "dataSources": [
      {
        "name": "MLB Statcast via Baseball Savant and baseballr",
        "coverage": "2023–2026 regular seasons; 2022 history only. Data through 2026-09-27.",
        "sampleSize": "2,854,374 cleaned pitches; 711,703 in the 2026 test.",
        "refresh": "Manual pull; automation planned."
      }
    ],
    "links": {
      "repository": "https://github.com/chrisantosiewicz/mlb-pitch-prediction",
      "report": "https://chrisantosiewicz.github.io/mlb-pitch-prediction/",
      "demo": "https://chrisantosiewicz.shinyapps.io/mlb-matchup-report/"
    },
    "artifactLinks": [
      {
        "label": "Sample matchup report (PDF)",
        "url": "https://chrisantosiewicz.github.io/mlb-pitch-prediction/files/sample_skenes_ohtani.pdf"
      },
      {
        "label": "Pre-registration",
        "url": "https://github.com/chrisantosiewicz/mlb-pitch-prediction/blob/main/docs/preregistration.md"
      }
    ],
    "image": "assets/img/mlb-calibration.png",
    "imageAlt": "Eight calibration panels for the held-out 2026 season. XGBoost in red and the L3 current-form plus platoon mix baseline in blue are compared with the perfect-calibration diagonal.",
    "imageCaption": "Original 2026 calibration figure, unchanged. The blue line is the L3 current-form plus platoon mix baseline; the red line is XGBoost. Bins with fewer than 200 pitches are hidden.",
    "imageCredit": "Data: MLB Statcast via Baseball Savant.",
    "tags": [
      "R · XGBoost",
      "Shiny"
    ],
    "slug": "mlb-next-pitch-model",
    "sport": "MLB",
    "card": "Predicting the next pitch type from game context on 2.85 million Statcast pitches. On a preregistered 2026 test, XGBoost hit 44.7% exact-pitch accuracy versus 37.2% for a pitcher’s usual mix. Includes a Shiny matchup app and an advance report."
  },
  {
    "title": "NFL Game Forecasting Model",
    "category": "NFL",
    "status": "in progress",
    "updated": "2026-11-18",
    "subtitle": "Kickoff rain and wind improved its totals. It still trails the market, and I say so.",
    "summary": "Can historical team performance improve NFL forecasts beyond ratings and market reference lines? Using season-by-season testing, leakage controls, and paired bootstrap comparisons, this project evaluates Elo and ridge models. Ridge improved on Elo but underperformed the line-implied benchmark. A larger tuning grid did not help; sensitivity validation remains unfinished.",
    "overview": "Can prior-game team performance and game conditions forecast NFL scoring margins and totals better than Elo ratings, and how close can that get to the betting market? A more complex model can beat a simple baseline without giving any betting edge, so every test is written down before the model is fit.\n\nThe data combines nflverse schedules, final scores, reference spread and total lines, nflfastR play-by-play features and kickoff weather. Each season from 2018 to 2024 is predicted using only earlier seasons for fitting and tuning. The pooled comparison covers 1,675 games from 2019–2024; 2018 is reported separately, and 2025 is locked as a final holdout.\n\nSeparate ridge regressions predict home margin and total from 44 registered team-form and Elo features. A discretized normal turns those into moneyline, spread-cover and over probabilities. A new model only replaces the current one if the paired bootstrap interval (10,000 season-week resamples) for the pooled three-market log loss sits entirely below zero, and no single market gets worse. When several candidates are tested together, a Holm correction applies.\n\nRidge beat Elo and a constant baseline but trailed the line-implied benchmark in all three markets. A larger tuning grid made it worse, and five quarterback feature sets were all rejected. The first upgrade came from weather: adding a rain flag and kickoff wind speed (W2) beat ridge under the preregistered rule, with almost all of the gain on over/under. The weather plan was written before any model was fit, and it states that rain and wind had already been looked at against totals, so 2025 cannot serve as a clean confirmation.\n\nThis modeling work is being brought into my NFL scouting site, where its predictions sit next to the sportsbook lines. The site already shows an Elo win probability beside the market’s for every game, locks it before kickoff and grades it afterward; the weather model is being connected to the site’s weekly forecast updates.",
    "contribution": "I set the research question, the evaluation method, the preregistered promotion rules and the locked 2025 holdout. I approved each test plan, decided which ideas to test and in what order, chose which runs to spend compute on, and ran the long model runs on my laptop.",
    "tools": [
      "Python",
      "NumPy",
      "Polars",
      "nflreadpy",
      "Matplotlib",
      "pytest",
      "Elo",
      "Ridge regression",
      "Walk-forward validation",
      "Paired bootstrap",
      "Holm correction",
      "Preregistration"
    ],
    "dataSources": [
      {
        "name": "nflverse schedules, scores and reference lines",
        "coverage": "2017 for training history; 2018–2024 for development; 2019–2024 for the pooled evaluation",
        "sample": "1,675 pooled games, plus 267 games from 2018 reported separately",
        "refresh": "Frozen historical snapshots"
      },
      {
        "name": "nflfastR play-by-play (nflverse)",
        "coverage": "2017–2024",
        "refresh": "Frozen historical snapshots"
      },
      {
        "name": "Kickoff weather (nflverse schedules, gamebook text)",
        "coverage": "2011–2024: 3,811 games, 2,770 outdoor; 173 rain and 314 windy (15+ mph) games"
      },
      {
        "name": "The Odds API (separate live-market component)",
        "coverage": "First NFL snapshot on October 2, 2026. Not used in the historical findings or the figure."
      }
    ],
    "findings": [
      {
        "finding": "Rain and wind improved the model",
        "period": "2019–2024",
        "nGames": 1675,
        "units": "Pooled three-market log-loss difference, nats per game",
        "comparison": "W2 (ridge + rain + wind) minus ridge",
        "estimate": -0.0069,
        "confidenceInterval95": [
          -0.0111,
          -0.0031
        ],
        "limitation": "Promoted (Holm-corrected p < 0.0001). The gain is almost all on over/under (−0.0074, interval −0.0114 to −0.0036); moneyline and spread are unchanged. A five-input weather version (W1) also passed at −0.0063; W2 had the lower loss."
      },
      {
        "finding": "Ridge improved on Elo",
        "period": "2019–2024",
        "nGames": 1675,
        "units": "Pooled three-market log-loss difference, nats per game",
        "comparison": "Ridge minus Elo",
        "estimate": -0.0215,
        "confidenceInterval95": [
          -0.0338,
          -0.0094
        ],
        "limitation": "Development comparison; 2018 excluded. Unchanged under all three garbage-time settings."
      },
      {
        "finding": "Ridge underperformed the line-implied reference",
        "period": "2019–2024",
        "nGames": 1675,
        "units": "Pooled three-market log-loss difference, nats per game",
        "comparison": "Ridge minus line-implied benchmark",
        "estimate": 0.0606,
        "confidenceInterval95": [
          0.0423,
          0.0787
        ],
        "limitation": "Reference bookmaker and capture time unknown; not a decision-time price or profitability test."
      },
      {
        "finding": "Expanding the tuning grid worsened the candidate",
        "period": "2019–2024",
        "nGames": 1675,
        "units": "Pooled three-market log-loss difference, nats per game",
        "comparison": "375-point grid minus original 99-point ridge",
        "estimate": 0.026,
        "confidenceInterval95": [
          0.0174,
          0.0348
        ],
        "limitation": "Adaptively proposed after observing the original grid edge; not promoted."
      }
    ],
    "limitations": [
      "These are development results: no profit, ROI, closing-line value or betting edge is claimed. The model still loses to the market overall.",
      "The 2025 holdout is still locked for a single final evaluation.",
      "The model learned from weather recorded at kickoff, but live predictions use forecasts. The live version logs forecast and kickoff weather side by side to track that gap.",
      "Kickoff temperature and wind were missing for 46% of outdoor games in 2022 and 21% in 2023; they were filled from each game’s gamebook text, leaving 11 values missing.",
      "Reference lines have an unknown bookmaker and capture time, so this is not a test against decision-time prices.",
      "2018 uses default settings and in-sample sigma and is left out of pooled comparisons.",
      "The EPA model’s training years overlap the evaluation years, and early training samples are small."
    ],
    "links": {
      "repository": null,
      "report": null,
      "demo": null
    },
    "tags": [
      "Python",
      "Walk-forward validation"
    ],
    "image": "assets/img/nfl-forecast-loglos.svg",
    "imageAlt": "Dot plot of pooled three-market log loss on 1,675 NFL games, 2019–2024, lower is better: line-implied benchmark 1.968, weather model W2 2.022, ridge 2.029, Elo 2.050, expanded-grid ridge 2.055, constant 2.134.",
    "imageCaption": "Pooled three-market log loss, 2019–2024. Bars are 95% season-week bootstrap intervals; W2’s interval is reported on its difference from ridge (see Findings). The weather model is the best so far, and the market’s lines still beat everything.",
    "imageCredit": "Data: nflverse / nflfastR. Chart drawn from the stored evaluation results.",
    "slug": "nfl-forecast-benchmarks",
    "sport": "NFL",
    "card": "A Python model that predicts NFL moneyline, spread and total probabilities, tested walk-forward on 2019–2024 with preregistered rules. Adding kickoff rain and wind improved its totals; five quarterback feature sets did not help. It still trails the betting market.",
    "notes": [
      "Quarterback features: five candidate feature sets, none promoted (best Holm-adjusted p 0.56).",
      "Quarterback-change Elo carryover: a 10-minute check on stored predictions found no weakness to fix in weeks 1–4 for teams that changed quarterbacks (moneyline gap −0.003, interval −0.045 to +0.039, 220 games), so the 3-hour build was skipped.",
      "Close games versus blowouts (descriptive): ridge’s predicted margin was closer than the closing line in 54% of games decided by 8 or fewer points (890 games), but in only 32% of blowouts of 17 or more (433 games). Games are grouped by final margin, so this is descriptive only."
    ],
    "related": {
      "slug": "nfl-scouting-report",
      "text": "This model’s work is being implemented on my NFL Scouting Report Website, alongside sportsbook predictions."
    }
  },
  {
    "title": "MLS Partnership Tracker",
    "category": "Sponsorship",
    "status": "live",
    "updated": "2026-11-26",
    "subtitle": "Who sponsors every MLS club, and how much public attention clubs and sponsors get on match day. A sourced dataset with a daily pipeline.",
    "summary": "",
    "image": "assets/img/mls-category-share.svg",
    "imageAlt": "Stacked bar chart of 85 current MLS sponsorship deals by sponsor category. Health Care leads with 15 (8 front of kit, 5 sleeve, 2 stadium name), then Banking & Financial Services 14 (6, 2, 6), Consumer Goods 8, Automotive 7, Insurance 6, Retail & E-commerce 6, Food & Restaurants 5 and Logistics & Industrial 4. Twelve other categories hold the remaining 20 deals.",
    "imageCaption": "Current front-of-kit, sleeve and stadium naming deals across all 30 clubs, by sponsor category. Health care leads on kits; banks lead stadium names.",
    "imageCredit": "Data: hand-sourced deal records from the tracker’s Nov 25, 2026 build. Categories are the project’s own. Chart: Chris Antosiewicz.",
    "overview": "Which product categories sponsor MLS clubs, and does anyone notice? This project builds a sourced, versioned record of every club’s major partnerships and joins it to daily public attention for each club and sponsor brand. Public attention is a proxy for interest, not a measure of what a sponsorship is worth.\n\nDataset v0.1 is complete for 2026: front-of-kit partners for all 30 clubs, sleeve partners for the 26 clubs that sell one (the other 4 carry only the league-wide Apple TV patch), and stadium naming rights for the 25 clubs whose stadium name is sold. That is 85 current deals with 77 brands, and every row cites a source and the date it was checked. Deals are stored as a type 2 history, so any date can be queried as of that day.\n\nEvery morning GitHub Actions pulls new Wikipedia pageviews (Wikimedia API, back to 2023) and MLS results (American Soccer Analysis), rebuilds a DuckDB warehouse with SQL models, runs 18 SQL data tests, and publishes a four-page Quarto site. If any test fails, nothing is published and the previous day’s page stays up. Match-day lift compares a club’s views on the day of a match with a trailing 28-day baseline, across 4,206 club match days.\n\nThe live site has a searchable sponsor directory with a source on every deal, a profile for every club with open categories to research, a brand directory, and the attention analyses below.",
    "findings": [
      "Health care is the biggest buyer of MLS sponsorship: 15 of 85 current deals. Seven clubs wear a hospital or health system on the front of the shirt (8 of 32 front-of-kit deals), and 14 of 30 clubs sell at least one of the three assets to a health care brand.",
      "Banking and financial-services brands hold 6 of the 25 stadium names, and BMO is on the front of three clubs’ kits (LAFC, Toronto and Montréal).",
      "5 of the 25 stadium names are sold by an outside venue owner, an NFL team or a university, rather than by the MLS club.",
      "Portland gets the biggest typical match-day jump in Wikipedia attention of any club in 2026, a median of +63% over its baseline.",
      "Winning matters a little: the median match-day lift for a club’s page is +56% after a home win and +42% after a home loss (a correlation, not cause).",
      "18 of 30 clubs get more views than at this point last year; Chicago Fire and Minnesota are up most (about +57%).",
      "Sponsors mostly don’t get noticed on match day. Only 4 of 58 sponsor brands get reliably more Wikipedia attention on their club’s match days, once the weekend dip is accounted for (most matches fall on a weekend, when company pages get fewer views). 5 get reliably less and 49 show no clear difference (sign test with a Benjamini-Hochberg adjustment)."
    ],
    "limitations": [
      "Wikipedia pageviews measure public attention, not sponsorship value, attribution, or return on investment.",
      "Scope is front of kit, sleeve and stadium naming, not every partner a club has. No current deal has a reported value, so the project makes no claims about deal size.",
      "Sponsor categories are the project’s own, defined in the repository.",
      "A few rows are still waiting on stronger sources, such as Portland’s away-kit front and Sporting KC’s new stadium name. They are listed openly in the repository rather than guessed.",
      "Some brand Wikipedia titles are still being confirmed, and redirects can affect view counts.",
      "Planned analyses are described in the project brief; there is no formal public pre-registration."
    ],
    "contribution": "I wrote the project brief, research questions, design, data-source requirements and schedule, and set the rules for what the project may claim. I set up the repository, chose the license and a pull-request review workflow, and own the review of each step.",
    "tools": [
      "Python",
      "SQL",
      "DuckDB",
      "Type 2 (versioned) history",
      "As-of joins",
      "Data tests that gate publishing",
      "Wikimedia Pageviews API",
      "Sign test with FDR adjustment",
      "Quarto",
      "Plotly",
      "GitHub Actions",
      "GitHub Pages"
    ],
    "plannedTools": [],
    "dataSources": [
      {
        "name": "Partnership records (hand-sourced)",
        "coverage": "85 current front-of-kit, sleeve and stadium naming deals for all 30 clubs, 77 brands; every row has a source URL and a check date",
        "refresh": "Manual, versioned; dataset v0.1 tagged Nov 13, 2026"
      },
      {
        "name": "Wikimedia Pageviews API",
        "coverage": "Daily views for every club and sponsor brand article since Jan 1, 2023",
        "refresh": "Daily at 09:17 UTC"
      },
      {
        "name": "American Soccer Analysis",
        "coverage": "MLS schedules and results, 4,206 club match days",
        "refresh": "Daily"
      }
    ],
    "links": {
      "repository": "https://github.com/chrisantosiewicz/mls-partnership-tracker",
      "demo": "https://chrisantosiewicz.github.io/MLS-partnership-tracker/"
    },
    "tags": [
      "Soccer · MLS",
      "Python · SQL · DuckDB",
      "Rebuilt daily"
    ],
    "slug": "mls-partnership-tracker",
    "sport": "MLS",
    "card": "A sourced database of all 85 front-of-kit, sleeve and stadium naming deals across the 30 MLS clubs, joined to daily Wikipedia attention and rebuilt every morning. Health care is the biggest sponsor category, and most sponsors get no clear match-day bump.",
    "findingsTitle": "What the data says",
    "findingsNote": "Findings as of the Nov 25, 2026 build. The live tracker updates daily."
  }
];
