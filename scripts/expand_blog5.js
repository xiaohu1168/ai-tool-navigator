// One-shot helper: expands content in scripts/temp_blog5/post6..post10.json
// by inserting new substantive sections before the "## Bottom Line" heading.
// Usage: node scripts/expand_blog5.js
// Idempotent guard: skips a post if the marker heading already exists.
const fs = require('fs');
const path = require('path');

const dir = path.join(__dirname, 'temp_blog5');

const sections = {
  post6: {
    marker: '## How to Measure the ROI',
    text: `## How to Measure the ROI on Your AI Stack

The roadmap above is a shopping list. This section is the scoreboard: the metrics that prove the stack is paying for itself, and how to set the baselines before you spend a dollar.

### The Five Metrics That Matter on the Farm

1. **Herbicide cost per acre (where you run See & Spray or an equivalent).** Before: your blanket-spray cost. After: the cost of the spot-spray pass plus the hardware amortization. John Deere's own field data has put the reduction somewhere in the range of 30-70 percent on weed pressure, so a conservative planning figure is a third; a good season can double that.
2. **Yield delta on variable-rate vs. uniform-rate blocks.** If you split-apply fertilizer or seed at variable rates, run one uniform block and one variable block on the same ground and compare. That one experiment is the cleanest ROI number you can put in front of a lender or the board.
3. **Downtime hours per machine per season.** A connected machine with telemetry logs the reason it stopped. Multiply logged hours by your machine rate and the operator cost and you have the dollar value of the data layer you thought was expensive.
4. **Scouting-to-response time.** The day you noticed a problem, to the day it was fixed. Pre-AI that is often two to three weeks; with a satellite cycle plus a drone confirmation flight it can be under seven days. The value is the saved crop, and it is largest on the high-value crop.
5. **Decision latency.** How long from a new input (a weather shift, a market move, an NDVI anomaly) to an action. An LLM planning layer should move this from days to hours; if it does not, the layer is decorative.

### Setting the Baseline (Do This Before You Buy)

- **Record last season's numbers, in writing, on a per-field basis.** Herbicide volume, fertilizer rate, fuel, operator hours, and final yield. Without this you cannot compute any of the five metrics above, and you will be tempted to round them up.
- **Pick two or three control fields** you will not instrument at all, and run them the old way. A control field is the single most convincing thing in an ROI argument, because it holds the counterfactual for you.
- **Define the payback window up front.** A See & Spray retrofit is a five-figure item; at a realistic herbicide savings it should repay in two to three seasons. If a vendor's math shows a longer window, the honest answer is that the purchase is about data and early detection, not input savings, and you should price it as such.
- **Keep the data-export trail.** The five metrics above all live in your own hub, not in the vendor's app. If you cannot export the spray log, the NDVI series, and the machine telemetry into a spreadsheet, you do not actually have a data layer, and the ROI is the vendor's ROI, not yours.

### A First-Season Budget-to-Benefit Sketch (small farm, ~300 acres)

| Line item | First-year cost (rough) | The metric that pays it back |
|---|---|---|
| Satellite imagery subscription (main fields, monthly cycle) | Low four figures | Scouting-to-response time on the two highest-value fields |
| One in-field camera or sensor retrofit | High four figures, one-time | Herbicide cost per acre on the instrumented fields |
| Connectivity (cellular per machine + farm link) | Low four figures, recurring | Downtime hours; whether the LLM layer works at all |
| LLM planning assistant | A subscription or API bill, low | Decision latency; the one plan per week you validated against a control field |

The sketch is a planning device, not a quote. The point is that the two largest lines are the ones with the cleanest metric, so the ROI story is legible before you sign anything.

### When the Numbers Come In Under Expectations

- **The sensor works but the data did not flow.** Check the plumbing first, not the algorithm. A missing parcel key or a dead LTE link makes even a good model look useless.
- **The metric was chosen wrong for your crop mix.** Herbicide savings on a field with no weed pressure is zero; the same sensor on a no-till field with a heavy history is where the money is. Move the instrument to the field where the problem is, not the one where it is easy.
- **The year was an outlier.** A bad weather year swamps every other signal. Judge the stack over two seasons with one outlier, not one with two.
- **You skipped the control field.** The fix is simple: designate one next season and stop speculating. The control is what turns the ROI argument from a story into a number.

The pattern that survives: five metrics written down before the purchase, a control field in every season, and the data living in your own hub. Do that and the ROI is a spreadsheet you can defend; skip it and it is a hope you can only feel.

## A Practical Prompt for the LLM Planning Layer

The LLM layer is only as good as the prompt and the data you feed it. A working weekly planning prompt, sized to one farm:

" You are the planning agronomist for a farm with the fields, soil maps, NDVI time series, machine telemetry, and spray logs provided. Here is this week's input: {the NDVI anomalies on the fields, the soil-moisture readings, the weather forecast, and the current prices for the two main crops}. Produce: (1) a variable-rate prescription for irrigation and fertilizer for each anomalous block, with the rate per acre and the window to apply it in; (2) the drone confirmation flight, with the flight date, altitude, and which fields it covers; (3) the one decision that needs a human this week, what the cost of waiting is, and the date it must be made by; (4) the record to write back into the farm OS so next week's run has the outcome of this week's actions. Be specific to these fields; do not produce a generic agronomy plan. Every prescription must cite the data point that justifies it."

The discipline is the same as the rest of the stack: every recommendation cites its input, the human confirms before the prescription leaves the screen, and the outcome is written back so the next run learns. A prompt you have tuned against a season of real outcomes is worth more than a new sensor.
`,
  },
  post7: {
    marker: '## The Exact Prompts Behind the AI Drafts',
    text: `## The Exact Prompts Behind the AI Drafts

The tools in this guide draft things; the drafts are only as good as the prompts. These are the reusable ones a small nonprofit keeps in a shared doc, sized to the jobs already named above. They are the difference between a generic LLM answer and a document your board actually reads.

### Grant Narrative Drafting (for Instrumentl, Grantable, or a general LLM)

" You are the program lead at {nonprofit name}, and your organization does {one-sentence description of the work}. We are responding to {funder} for {grant title and amount}. Here are the funder's guidelines: {guidelines}. Here is what we have done in the past two years: {the three strongest program results, with numbers}. Draft the narrative in the funder's required sections. Write in the first person plural, in a plain register, with a number in every paragraph. Where a result is not yet measured, say so plainly and name the measurement date. Do not invent outcomes; if a result is not in the notes, leave the slot blank and flag it for a human. End each section with the one question the funder will ask that we are weakest on, so the human knows where to shore up."

The human is the editor of record: every blank flag gets filled or cut before the draft leaves the building, and the number in every paragraph is one a program lead can vouch for on a call with the funder.

### Donor Ask Email (for Loomy or Mailchimp AI, by segment)

" You are the development coordinator at {nonprofit}. Write the reactivation email to the segment: {donors who gave in 2024 but not since}. The one thing to say: {what changed in the program this year, in one sentence, with the number that proves it}. Structure: subject line under eight words; one paragraph on what the donor's last gift did, with a number; one paragraph on the change; the ask, specific and at the median of the segment's past gifts; and a second ask at half that for the reader who is testing the water. No exclamation marks, no stock adjectives, and no sentence that could be in anyone else's email. End with the single most common objection this segment has and the one-line answer to it."

The segment line is the load-bearing part: one email for lapsed monthly givers is a different email than one for a lapsed year-end donor, and a template that does not name the segment is a blast, not a campaign.

### The Impact Report "What This Means" Narrative (for Datawheel + LLM)

" You are the program lead at {nonprofit}. Here are this year's indicator results: {the indicator table from Datawheel, with the same indicator from the prior year beside it}. Write the findings section of the annual report: for each indicator that moved, one paragraph on what moved, why the program attributes it, and the one place the attribution is not clean, stated plainly. For each indicator that did not move, one paragraph on what the team tried and what it will try next season. Close with the single number a funder remembers: {the one result that carries the story}. Do not round up a result to make it land; if the number is awkward, say so. The reader is a funder who will ask the program lead about the unclean attribution, and the report is the pre-brief for that call."

### The Board "State of the Org" Weekly Digest

" You are the AI assistant to the executive director of {nonprofit}. From this week's data: {the CRM movement, the grant pipeline, the indicator deltas, and the two open risks}. Write a one-page digest: the top three numbers that moved this week, each in one line with the number and the reason; the one grant decision needed, from whom, by what date; and the one risk the board should be reading about before it becomes a headline. One page, no preamble, no summary of the last digest. The executive director will forward it to the board chair unedited; every line must stand on its own."

The one-page rule is not a style preference; a digest that runs long stops being read, and a board digest that stops being read is a risk register with no audience. The four prompts above, stored in one shared doc and versioned like code, are the reusable core of the whole nonprofit AI stack.
`,
  },
  post8: {
    marker: '## The CI Metrics: How You Know the System Is Working',
    text: `## The CI Metrics: How You Know the System Is Working

A pipeline that runs unattended can also run uselessly. The metric that matters is not how many records it ingests; it is how often the dashboard changes a decision. Track the following, in a sheet next to the dashboard, and review them at the same quarterly cadence as the keyword-gap reports.

1. **Decision rate.** For each week, how many dashboard records produced a named action: a battlecard update, a pricing response, a sales talk track, or a product-team ticket. The target is at least one per week; a pipeline that ingests and never triggers action has become a filing cabinet.
2. **Time-to-signal.** The hours between an event (a pricing change, a launch, a review-theme shift) and the team reading it. A daily-enriched dashboard should hold this under twenty-four hours; if it is a week, the enrichment step is not actually running and the pipeline is half dead.
3. **Battlecard currency.** The fraction of your active battlecards whose last evidence link is less than ninety days old. A battlecard on a stale link is a battlecard on a lie; a sales team that cites a feature the competitor has since removed is the fastest way to kill trust in the whole system.
4. **Alert noise ratio.** Alerts that were acted on, divided by alerts sent. A ratio under a third means the tiers are wrong and the team is being trained to ignore alerts; the fix is usually to promote fewer event classes to tier one, not to add more filtering.
5. **Win-loss shift.** The one metric the whole program is for: is the CI changing who wins? A quarterly win-rate by segment, split by "segments where we ran a CI-informed action" and "segments where we did not," is the ROI line the board actually funds.

The honest reading of these five: a CI program that scores well on all of them and does not move win-rate is a vanity dashboard, and the answer is to kill it, not to add another layer. The system is justified when the decision rate is real, the signals are fast, the cards are fresh, the alerts are respected, and the one number that pays for it is moving.

## The Prompt Library, Expanded: A Second Tier of Prompts

The core six prompts in the sample library cover the pipeline. A second tier, kept in the same versioned doc, covers the jobs that do not fit a schedule: the one-off deep dives, the pre-meeting briefs, and the annual market read.

- **The competitor pre-meeting brief.** "You are preparing the account team for a meeting with {customer} who is evaluating us against {competitor}. From the last six months of {competitor}'s public record, produce: the three product moves most relevant to this account's stated problems, the two pricing or packaging changes that change the economics of this deal, and the one open question this customer is likely to ask that our current materials do not answer. End with the single line the account team should open with that reframes the evaluation away from {competitor}'s strongest claim. Cite every record to its source link." The pre-meeting brief is the highest-leverage use of the pipeline because it runs on the same structured records the dashboard is built from, at the exact moment the money is at risk.
- **The quarterly market read.** "From the structured records of the last quarter, write the market read for the leadership meeting: the five events that most changed the competitive landscape, each in two lines with the evidence link; the two shifts the team is under-reacting to, with the record that proves it; and the one positioning statement that is now wrong given the quarter's events. Do not summarize the dashboard; the job is the inference, and every inference must carry its source." The quarterly read is the only CI artifact that should reach the board, and the only one that should be allowed to say something the dashboard did not say literally.
- **The post-loss postmortem.** "We lost {account} to {competitor}. From the pipeline records: the competitor's claim that most likely decided the deal, the two of our claims they most likely discounted, and the one battlecard update that would have changed the next similar deal. Keep it to one page; the postmortem that runs long is the one that never gets read by the second sales rep."
- **The review-theme deep dive.** Pick the single review theme with the largest negative shift this quarter and write the targeting plan: "Given {theme} is {shift direction} at {competitor}, write the sales and content plan: the three messages that name the theme without naming the competitor, the one content piece that answers the theme head-on, and the two review-site questions we should be ranking for by next quarter." The theme is the input; the plan is the output. The plan is what the metric above counts.

Store the second tier next to the first. The whole point of the versioned doc is that the prompts are the asset: a tuned prompt outlasts a tool, and the team that writes the briefs and the postmortems from the library is the team that keeps the pipeline alive between the scheduled runs.
`,
  },
  post9: {
    marker: '## Rate Card and the Hours Math',
    text: `## Rate Card and the Hours Math

The workflow above is only a business if the hours you save are worth more than the subscriptions you pay. The arithmetic is simple and it is the part most freelancers never do.

### What a 2,000-Word Article Actually Cost, Old Way vs. New Way

Old way, a 2024-shaped process: a day of research and brief, a day of drafting, half a day of editing, a day of SEO and proofing, delivery. Two to three focused days, or roughly sixteen to twenty billable-equivalent hours. New way, the seven-step pipeline: a focused afternoon, four to six hours, with the passes already run. The difference is ten to fourteen hours of focused work per article, and the passes are more, not fewer, than the old one.

The subscription math at a lean solo stack, on the public tiers: the LLM paid tier, Grammarly Business, and Hemingway run to roughly sixty to ninety dollars a month, before Frase or Clearscope. An article that now takes half the time at the same rate is a direct margin gain; an article that takes half the time and lets you raise the rate for the saved quality is the real one.

### A Rate Card That Reflects the Stack

- **Long-form article, up to 2,000 words, with the SEO pass: $X per word floor + a named SEO deliverable.** The deliverable is the Frase brief, the Clearscope score at delivery, and the outline. Name it in the quote; it is what the client is actually buying, and it is what justifies the number.
- **Marketing copy pack: one landing page, two ads, one email sequence, through Jasper with the brand voice loaded.** The pack price is higher than the words alone because the voice is a system, not a document, and the pack is the unit that reuses it.
- **Podcast episode edit, raw recording to captioned cut through Descript: a flat per-episode rate, with the transcript included.** The transcript is a deliverable many clients did not know they wanted; it is also the text that feeds the show notes, which is why it is not free.
- **Retainer: a monthly content calendar, one article per week, through Writesonic with the briefs pre-built.** The retainer is the business model the stack was built for; the calendar is what makes the per-article rate disappear into a monthly number.

The rate card rule: name the deliverable, not the labor. A client pays for the brief and the score, not for the hours; the hours are the reason the number is where it is, and the stack is what keeps the hours low enough for the number to be honest.

### The Three Numbers to Keep on a Spreadsheet

1. **Hours per article, by project type, last thirty days.** When the number climbs, a step in the workflow has regressed; the spreadsheet tells you which, because you timed the steps in the first week.
2. **Subscription cost per delivered project.** The monthly bill divided by the number of projects that used it. The moment a tool's per-project cost exceeds the margin it bought, it is out of the stack, and the next tool up is promoted.
3. **The one number the client remembers.** For the article, the Clearscope score at delivery. For the podcast, the episode length and the caption delivery date. For the pack, the voice-consistency note. The spreadsheet holds all three; the client sees only the one, and the one is what the next quote is built on.

Do the math monthly, not annually: the stack changes quarterly, the tiers change with them, and the freelancer who checks the per-project cost every month is the one whose rate card is still true when the client asks.

## The Client Disclosure Question, Answered

The question every client will ask, eventually: "Did you use AI on this?" The professional answer is a prepared one, because it is a trust question, not a technical one, and improvising it is how the answer goes wrong.

- **The short answer, by project type.** For a proofread or edit: "I used Grammarly and a consistency pass; you are getting the human sign-off either way." For a draft: "The first draft came from the model; the structure, the facts, and the final read are mine, and the deliverable you are buying is the final version, not the draft." For the podcast: "The cut and the captions were transcript-based; the transcript is yours as well."
- **What the answer must never be.** A denial. A client who discovers the denial is a client who is gone, and the reference is burned with it. The stack is not a secret; the secret is the sign-off, the fact-check, and the voice pass, and those are the parts of the answer the client is actually buying.
- **The clause to put in the agreement, once.** A single line: "Deliverables may incorporate AI-assisted drafting and editing; the named provider remains responsible for fact-checking, consistency, and final approval of all deliverables." The line names the responsibility, which is the whole point; without it, the disclosure is a conversation instead of a document, and the document is what survives the next client call.

The pattern: answer the question in one sentence, put the line in the agreement, and let the deliverable carry the proof. The client is not buying the absence of AI; the client is buying the version where a human is accountable for every word, and that is the answer that keeps the next client, not just this one.
`,
  },
  post10: {
    marker: '## A Worked Example: A 14-Week Feature Launch',
    text: `## A Worked Example: A 14-Week Feature Launch

The components above are abstract until you run one project through them. A mid-size SaaS feature launch, two teams, fourteen weeks to a public date, is the shape most closely. The walkthrough is the same five parts, with the numbers the parts actually produce.

### The Register, After the First LLM Pass

The risk-assessment prompt over the launch data returns eight risks. The three that carry the weight: the third-party API dependency, scored high likelihood and high impact because the vendor's own status page shows degraded uptime in the last six weeks; the resource risk, because the lead engineer on the integration is double-booked against the retention project; and the regulatory risk, because the launch window overlaps the quarter in which the data-privacy review is scheduled. Each names an owner in the team, and each cites the data point that justifies the score. The register now lives in the project tool next to the work, and the weekly re-score is already scheduled.

### The Delay Prediction

PlanRadar over the schedule and the actuals says the integration milestone, currently planned for week nine, is tracking to week eleven at the current velocity. That is a two-week leading indicator, which means the recovery decision has to happen now, not when the Gantt goes red: either de-scope the launch checklist, pull the integration lead off the retention project, or move the public date. The prediction is the output; the decision is the human's, and it is the one the sponsor is asked to make in the week-two digest.

### The Monte Carlo

The LLM-written simulation over the updated schedule returns three numbers: the most likely finish is week twelve, the 80th-percentile finish is week fourteen, and the riskiest activity is the API integration, which is the single task that moves the whole finish date. The sponsor's promise shifts from "the date" to "there is an 80 percent chance we make the 14th, and the one thing that can move it is the integration." The range and the hot spot replace the point, and the public date is now a distribution the board can argue with, not a number it can only accept.

### The Scenario Table

The LLM scenario pass produces the five if-thens: the vendor's API goes down for more than a week (trigger: their status page; response: the fallback data path that was built in week two, already tested), the lead engineer leaves (trigger: the resource load metric, response: the second engineer is brought up to speed on the integration by week eight, which is the standing item that makes the response real), the scope change from the sales team (trigger: the change request in the register, response: the de-scoped checklist is the offer, with the date held), the regulatory slip (trigger: the review date moving, response: the launch is gated on the review sign-off and the checklist is reordered), and the budget cut (trigger: the funding memo, response: the two lowest-impact checklist items are the first to drop, and the order is written down now, not at the cut). The table is specific to this launch because it was built from the launch data, and the weekly agenda item is which row's trigger is getting closer.

### The Digest, Week Two

The LLM writes the one-pager: the top three risks with their scores, the delay prediction at week eleven against the planned week nine, the Monte Carlo range, the one scenario trigger that moved this week, and the decision needed: the sponsor chooses, by Friday, between de-scoping the checklist, moving the engineer, or moving the date. The digest lands on the fixed day, names one decision and one owner, and the sponsor replies with the choice. The project then runs the week on the chosen branch, and the next digest carries the outcome of the choice back into the register.

The point of the worked example: none of the five parts is new, and none of them is the hard part. The hard part is the sequence, which is exactly the 30-day rollout, and the hard part that survives is the division of labor, which is the one the whole playbook keeps restating. The LLM maintains, predicts, simulates, and writes; the human confirms, decides, and owns. Run the sequence and the launch is managed as a running read; skip the sequence and the register is a document that is only true on the day it was last opened.
`,
  },
};

function words(s) {
  return s.trim().split(/\s+/).filter(Boolean).length;
}

for (const key of ['post6', 'post7', 'post8', 'post9', 'post10']) {
  const file = path.join(dir, key + '.json');
  const doc = JSON.parse(fs.readFileSync(file, 'utf8'));
  const { marker, text } = sections[key];

  if (doc.content.includes(marker)) {
    console.log(key, 'SKIPPED: marker already present');
    continue;
  }

  const idx = doc.content.indexOf('## Bottom Line');
  if (idx === -1) throw new Error(key + ': "## Bottom Line" not found');
  const insertion = '\n\n' + marker + text;
  const next = doc.content.slice(0, idx) + insertion + doc.content.slice(idx);
  doc.content = next;

  fs.writeFileSync(file, JSON.stringify(doc, null, 2) + '\n');
  JSON.parse(fs.readFileSync(file, 'utf8')); // re-validate after write
  console.log(key, 'expanded: +' + words(text) + ' words, new total =', words(doc.content));
}
console.log('done');
