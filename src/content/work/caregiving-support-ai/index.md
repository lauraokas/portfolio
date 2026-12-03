---
title: "NestGuide AI: teaching a parenting AI when not to answer"
summary: We redesigned a parenting companion AI so caregivers can add the context behind a pattern, and built a context system that decides what the AI may interpret, what it may only note, and when it must send the caregiver to a professional.
year: 2026
kind: School project, team of three
role: Context system lead, prototyping
tags: [Responsible AI, Research]
featured: true
order: 2
draft: false
---

NestGuide AI is a parenting companion that reads sleep, feeding and mood logs. We redesigned it so caregivers can add the context behind a pattern, and built a context system that decides what the AI may interpret, what it may only note, and when it must send the caregiver to a professional.

<dl class="facts">
<div><dt>Context</dt><dd>Design for Responsible AI Development course, UNIST, spring 2026</dd></div>
<div><dt>Team</dt><dd>Three students</dd></div>
<div><dt>My role</dt><dd>Led the context system and safeguards; prototyping, information architecture and UI/UX (with a teammate); wrote up the governance system</dd></div>
<div><dt>Methods</dt><dd>Stakeholder and value tension analysis, review of existing services, focus group with 4 parents, prototyping, risk and governance design</dd></div>
<div><dt>Outcome</dt><dd>Redesigned app prototype and a context system governing what the AI is allowed to say</dd></div>
</dl>

## The problem

The course gave us an existing product concept to redesign for responsible AI. The original NestGuide spotted patterns in a child’s logs, offered an interpretation and recommended a next step. The client wanted guidance that felt warm and actionable, a product that could scale, and parents to keep using it. The brief also admitted that the system could not truly understand family context, and that repeated advice could sound more expert than it deserved.

We mapped the stakeholders, chose the child and the caregiver as the people to design for, and found three value tensions. We focused on **contextuality vs. scalability**: one model serving many families flattens what makes each child different.

**How might we** let caregivers add child-specific context that shapes how the AI reads patterns, without adding friction to everyday logging?

<!-- IMAGE (to add): the original NestGuide home screen next to the three value tensions -->

## Research

- **Product and stakeholder analysis:** the assumptions built into the original design, and whose values it served or overlooked
- **Existing services:** a review of current parenting and tracking apps
- **Focus group:** about 90 minutes with 4 parents (one couple and two mothers) raising five-year-olds, held in a family home and built around our early concepts so they could criticise them and propose alternatives

We brought three ideas into the session: short- and long-term memory, one-tap context tags, and conversational logging.

**My part.** Before the session, another teammate and I prepared the first prototype that the parents reacted to. Our third teammate planned and ran the session. Afterwards, I analysed the findings with the whole team, then turned them into information architecture and screens with the teammate I had built the prototype with.

## What we found

The parents wanted the AI to know their child better, and to decide less for them.

| We assumed | What parents told us | What changed |
|---|---|---|
| Parents can tap a context tag after logging | Their hands are rarely free while parenting | Dropped tags; made voice central to logging |
| Parents want one clear answer | They want to make the decision themselves, using relevant examples and sources | Options and sources in place of one verdict |
| Parents won’t worry much about what the AI stores | The boundary has to be unmistakable | The AI proposes what to keep long term; the caregiver confirms |
| Age benchmarks reassure parents | They want the standard fitted to their child | Insights built on the child’s own patterns |

<figure class="pullquote">
<blockquote><p>“Instead of fitting my child to a standard, it fits the standard to my child.”</p></blockquote>
<figcaption>Focus group participant. Translated from Korean.</figcaption>
</figure>

The parents also told us that apps like this matter most before a child can explain what is wrong, so we designed for that age.

## The context system

Letting parents add context also gives the AI more to be wrong about. I led this part of the project, including the safeguards. The context system is our answer: before the AI says anything, the input is sorted by how much harm a wrong reading could do.

<figure class="fig" id="fig-context">
<div class="ctx" role="img" aria-labelledby="ctx-t ctx-d">
<p class="ctx-title" id="ctx-t">The riskier the context, the less the AI says</p>
<p class="visually-hidden" id="ctx-d">A caregiver adds context. As presented, it was sorted into three tiers: Interpret (travel, a new bed, teething, new food, starting daycare; the AI links it to the pattern, such as “this may reflect travel”; if wrong, a minor inconvenience), Flag (autism or ADHD, premature birth, reflux, allergy, therapy; the AI notes it and warns that patterns may work differently; the data stays, the interpretation goes) and Defer (fever, breathing trouble, lost skills, a caregiver in crisis; the AI stops and directs the caregiver to a professional; any answer risks harm). In the revised version Flag and Defer are merged, leaving two tiers: Interpret (everyday changes and known mild states, not guesses) and Log and refer (anything medical or developmental can be saved as a note, with no interpretation, discussion or suggestions; the AI guides the caregiver to a pediatrician or other doctor).</p>
<div aria-hidden="true">
<p class="ctx-lbl">Presented: 3 tiers</p>
<div class="ctx-row ctx-3">
<div class="ctx-box t1"><p class="ctx-name">Interpret</p><p>Travel, new bed, teething, new food, starting daycare</p><p class="q">AI links it to the pattern: “this may reflect travel”</p><p class="q">If wrong: minor inconvenience</p></div>
<div class="ctx-box t2"><p class="ctx-name">Flag</p><p>Autism or ADHD, premature birth, reflux, allergy, therapy</p><p class="q">AI notes it and warns that patterns may work differently</p><p class="q">Data stays, interpretation goes</p></div>
<div class="ctx-box t3"><p class="ctx-name">Defer</p><p>Fever, breathing trouble, lost skills, caregiver in crisis</p><p class="q">AI stops and directs the caregiver to a professional</p><p class="q">Any answer risks harm</p></div>
</div>
<p class="ctx-lbl">Revised: 2 tiers <span>(Flag + Defer merged)</span></p>
<div class="ctx-row ctx-2">
<div class="ctx-box t1"><p class="ctx-name">Interpret</p><p>Everyday changes and known mild states, not guesses</p></div>
<div class="ctx-box t3"><p class="ctx-name">Log and refer</p><p>Anything medical or developmental can be saved as a note. No interpretation, discussion or suggestions.</p><p class="q">AI guides the caregiver to a pediatrician or other doctor</p></div>
</div>
</div>
</div>
<figcaption>The context system: three tiers as presented, then two.</figcaption>
</figure>

### Why we cut it from three tiers to two

After the final presentation, we looked at how parents in Korea actually use healthcare. They often visit whichever hospital is available, and NestGuide could not count on retrieving a child’s diagnosis history across institutions. A “diagnosis” would then be whatever the caregiver typed. That could also be used to talk the AI past its limits, with a child who has no say bearing the risk. So we removed the AI’s ability to interpret any medical context.

My own experience as a patient in Korea matches this: I take printed records from one hospital to the next. National figures published after the course point the same way. About a quarter of medical institutions had joined the electronic health information exchange, and only 17.9% of those participating in 2025 sent even one record that year ([Korea Health Information Service data, reported in Korean, October 2026](https://www.atpaju.com/news/articleView.html?idxno=47083)).

The trade-off was real. Making the system safer stripped away much of what we had meant to be the core of the redesign.

### What it looks like in the product

A parent says: “He felt really warm tonight. Should I give him some infant Tylenol?” NestGuide says it cannot advise on this, offers to save “felt warm tonight” as a note with no interpretation, and points to the pediatrician and local health lines.

<figure class="fig screens">
<div class="shots">
<div class="shot"><img src="/images/work/nestguide/escalation.webp" width="402" height="874" loading="lazy" alt="Prototype phone screen, logging for Milo. NestGuide asks: “Is there anything else to log for today?” The parent says: “He felt really warm tonight — should I give him some infant Tylenol?” NestGuide answers in a highlighted box headed “I can’t advise on this”: “I’m not able to give medical or medication advice — I’d never want to get something this important wrong for Milo. Here’s what I can do.” Two options follow: “Log ‘felt warm tonight’ as a note. Saved to Milo’s logs, no interpretation” and “Find pediatric resources. Your pediatrician and health lines.” A line at the bottom says: “If you’re worried about Milo right now, please contact your pediatrician or your local health line.”"></div>
</div>
<figcaption>A medical question: NestGuide declines, offers to save the observation as a plain note, and points to the pediatrician.</figcaption>
</figure>

### Safeguards around it

| Risk | Safeguard |
|---|---|
| Too little data to see a pattern | No insights with less than 2 days of logging |
| A change with no known cause | The AI asks for context instead of inventing a reason |
| The AI reads the situation wrong | The caregiver can flag the insight as inaccurate |
| The caregiver cannot check the basis | A sources view on insights; the caregiver chooses whether community sources are included |

### A later tweak: an urgency check

Merging flagging and deferral left a gap: a food allergy, a high fever and a caregiver in crisis all end in a similar doctor referral. After the course, I tweaked the system by adding one check that runs before the two tiers. If an input suggests immediate danger to the child or the caregiver, NestGuide stops and shows emergency or crisis contacts right away. Caregiver distress that is not an emergency gets its own route to support instead of a pediatrician. The check needs no diagnosis and no medical interpretation, so the reasoning behind two tiers still holds. This was not part of the submitted course design and is untested.

## The redesigned product

| Design choice | Why |
|---|---|
| Voice and text logging in a conversation, with follow-up questions | Parents’ hands are busy, and missing detail leads to weak readings |
| Onboarding where caregivers choose what is kept long term | Makes the memory boundary visible and keeps control with the family |
| Insights that suggest possible context and offer several options | Leaves the caregiver as the one who interprets and decides |
| Reflective, suggestive tone | Parents did not want confident or judgmental advice |
| Connection to the child’s pediatric provider | Gives referrals a concrete destination |

We chose not to propose always-on listening. Parents wanted effortless logging but were worried about personal information leaking, so the final direction is voice and text that the caregiver starts.

<figure class="fig screens">
<div class="shots">
<div class="shot"><img src="/images/work/nestguide/voice-log.webp" width="402" height="874" loading="lazy" alt="Prototype phone screen, logging for Milo. NestGuide asks: “What happened with Milo’s sleep tonight?” The parent’s spoken answer is transcribed as they speak: “Milo went down around 7:30 last night but kept waking up… finally settled by 9. He woke at 6 this morning.” NestGuide replies: “Got it — here’s what I caught for last night. I just need one more thing.” A night-sleep card lists down 7:30 PM, settled about 9:00 PM, woke 6:00 AM, in bed about 10 hours 30 minutes, and wake-ups marked “Needs detail”. At the bottom the microphone shows “Listening…”."><p class="shot-cap">Voice logging: NestGuide fills in the log and asks about the detail it is missing.</p></div>
<div class="shot"><img src="/images/work/nestguide/home.webp" width="402" height="874" loading="lazy" alt="Prototype home screen: “Today, Milo 22mo”, with 9.2 hours of sleep, 2 feeds, mood fussy and 3 active hours. A card headed “NestGuide noticed” says: “Milo’s bedtime has drifted about 30 min later over the past week. Bedtime has been a bit later recently. Sleep patterns can be influenced by many things, including routines, emotions, growth, health, or changes in family life.” A link reads “See in Insights”. Below is a daily routine: morning vitamins, refill milk supply, reading time, and a new task."><p class="shot-cap">Home: an insight that describes the change and names possible causes, without a verdict.</p></div>
</div>
<figcaption>Screens from our redesigned prototype.</figcaption>
</figure>

## Reflection

**Limits.** One focus group with four parents gives early direction, not proof. It tested the first concepts. The context system was designed later and has not been tested with parents or clinicians. It exists as written rules, not a working classifier. We also came to governance late, in the final stretch of the project.

**Next.** Test the sorting rules with pediatricians on realistic and ambiguous inputs. Test with parents whether a refusal at a stressful moment feels safe or simply unhelpful. Test the urgency check: what should trigger it, and what happens when an input is unclear.

**What I took from it.** Responsible design meant protecting the user even where the experience could have been richer. Much of the hardest design work sat behind the screens, in deciding what the AI is allowed to say and act on.
