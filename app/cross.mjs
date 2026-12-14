// Cross-product recipes. The result belongs to the first product. $ and %
// refer to products, [ and ] to the actual ingredients. Order is canonical.
const scripts = `product feature plug|Someone ported ] to $. It's held together by one very enthusiastic maintainer.
product beta review|The $ team tried % early. The feedback doc has chapters.
product patch fork|$ borrowed a % fix. One line became a whole separate codebase.
product ticket team|% support escalated the issue all the way to the people who wrote $.
product pitch deal|$ bought % before they got to the revenue slide.
product ad crowd|% advertised on $. The comments formed a club for the host instead.
product api plug|$ can talk to % now. Mostly to ask if it's still there.
product bot plug|The % bot moved into $. It already has admin privileges.
product data api|$ wrote an importer for %. Nothing unites engineers like a terrible CSV.
product guide plug|Someone actually read the % docs and got it working in $.
product team skin|The % team took a pass at $. Your favorite button now lives upstairs.
product meme ad|$ hired whoever runs the % meme account.
product crowd alert|The % crowd discovered $. The push notification server noticed.
product fork clone|The % fork looks suspiciously like $. Even the empty states match.
product skin return|$ borrowed the % look. Apparently all it needed was rounder corners.
product plug api|That % extension needed data from $. Congratulations on your new endpoint.
product cloud beta|$ is testing a move to % infrastructure. Bring a backup.
product down crowd|% is down. $ just inherited a very motivated user base.
product school team|The entire graduating class of % bootcamp applied to $.
product drama meme|$ social media managers saw the % drama and opened the image editor.
product dead ad|% shut down. $ has a very tasteful “switch today” banner.
product review pitch|$ put the worst % reviews on slide one. The investors leaned forward.
product deal pitch|% got bought. $ would also like to be bought, preferably by lunch.
product clone ticket|Someone downloaded fake % and somehow ended up calling $.
feature api plug|[ now uses the % API. It even works outside the demo.
feature bot beta|% automated [. A small group of brave volunteers has been notified.
feature data review|We tried [ on real % data. There are notes.
feature guide plug|Page 84 of the % manual explains how to connect [.
feature team launch|The % engineers ported [. The release notes just say “finally”.
feature meme ad|[ got a cameo in a % meme. Marketing says that was intentional.
feature crowd pitch|% fans want [. An investor just called that a market.
feature fork plug|[ works on the community edition of %. The official one is still thinking.
feature skin review|[ got the % treatment. The old users have opinions.
feature plug beta|An experimental % add-on now supports [.
feature alert ticket|[ set off a % alert. Both support teams say it belongs to the other one.
feature cloud bill|Hosting [ on % turns out to be priced per sneeze.
feature down alert|% went down. Guess what [ secretly depends on.
feature school guide|Today's % bootcamp assignment is explaining [ to your parents.
feature clone drama|The fake % app shipped [. Someone forgot to change the tooltip.
failure launch meme|[ happened on stage at the % launch. The clip has already been remixed.
failure patch return|The % fix also cured [. Nobody is touching that line again.
failure ticket log|A % customer finally figured out how to reproduce [.
failure api alert|[ leaked through the % integration. Both teams heard the pager.
failure bot ticket|The % bot reported [ 800 times. It is very thorough.
failure data log|[ only happens with the % archive from February. Of course it's leap day.
failure guide patch|The workaround for [ was on page two of the % handbook.
failure team patch|The % engineers fixed [ while waiting for their own build.
failure call log|[ hijacked the % standup. At least someone took notes.
failure meme drama|[ made it into the % group chat. The screenshots got out.
failure crowd ticket|The % community found [ and submitted a beautifully formatted complaint.
failure plug down|The % plugin triggered [ on every machine at once.
failure alert log|The % alert went off three seconds before [. A clue!
failure cloud down|[ spread across every % server. Horizontal scaling works.
failure school guide|[ is now a case study in the % curriculum.
failure review meme|The review of % just says “[”. Five thousand people found it helpful.
failure clone drama|The % clone copied [ too. That's commitment.
beta launch ad|$ timed the public beta for the % launch. Pure coincidence.
beta patch review|We tried the % hotfix on the $ beta. Results were educational.
beta ticket queue|% users found the $ beta. The feedback form needs pagination.
beta pitch deal|The $ demo was the best slide in the % investor deck.
beta ad crowd|A leaked $ beta link in a % ad filled all the slots.
beta api plug|The very first $ integration talks to %. The second one is a spreadsheet.
beta bot ticket|The % bot got into the $ beta and has discovered the report button.
beta data log|The % import broke the $ beta. Test data never has this many emojis.
beta team launch|The % engineers signed off on the $ integration. Ship it.
beta crowd review|We gave the $ beta to % power users. They sent back a novel.
beta plug feature|The % plugin unlocked [FEATURE] before the announcement.
beta cloud bill|The $ beta has six users and an industrial-sized % hosting bill.
beta down alert|A % outage reached the $ test environment before the test did.
beta review patch|A % reviewer found a bug in the $ beta by pressing Back. Incredible technique.
launch patch return|$ needed the % patch on launch day. Take two.
launch ticket queue|Support at % forwarded every launch-day complaint straight to $.
launch ad crowd|$ bought the ad break during the % announcement. Smooth.
launch api plug|The $ release ships with % support. OAuth consent screens for everyone.
launch bot ad|The % bot live-posted the entire $ keynote. Including the sound check.
launch data review|We benchmarked the $ release against the % archive. Fans spun up.
launch team deal|The % engineers loved the $ launch so much they bought the company.
launch meme crowd|Someone made a % meme about the $ keynote. Signups tripled.
launch crowd alert|The % community arrived on launch day. The $ servers need a minute.
launch plug beta|The new $ release has experimental support for the % plugin.
launch cloud bill|One day on % hosting cost more than the entire $ launch party.
launch down meme|$ announced its % integration at exactly the wrong second.
launch drama ad|Everyone was watching the % drama anyway. $ slipped in a trailer.
launch review pitch|“Better than %” went straight from the review into the $ funding deck.
launch clone drama|Fake % appeared in the $ keynote. Legal is typing.
patch api plug|The $ fix made the % integration work for the first time in months.
patch bot review|The % bot audited the $ patch. Sixteen comments about indentation.
patch guide log|The $ patch makes sense if you read the % manual backwards.
patch team launch|The % team tested the $ fix in production. So that's out now.
patch fork return|A community build of % still supports the last $ hotfix.
patch plug beta|The fix works with the % extension. One tester is a sample.
patch cloud alert|$ changed one line and the % servers started blinking.
patch down log|The $ patch landed at the exact second % went offline. Interesting.
ticket queue call|A $ ticket reached the % backlog. Time to find out who owns it.
ticket api guide|The $ customer needed a % API example. Someone finally wrote one.
ticket bot queue|The % bot replied “please clarify” until the $ ticket aged into folklore.
ticket data log|The customer attached the % archive. We finally know what happened.
ticket guide patch|The answer to the $ ticket was in the % docs. We fixed the default.
ticket team call|$ support invited the % developers. Just a quick six-hour sync.
ticket meme drama|The % meme account posted a screenshot of a $ support conversation.
ticket crowd alert|Everyone in the % community opened the same $ ticket.
ticket plug patch|Disabling the % plugin solved it. Now to make that a checkbox.
ticket cloud log|$ support checked the % servers. The logs were very talkative.
ticket down alert|The customer told $ about the % outage before the monitoring did.
ticket review drama|One unresolved $ ticket became the entire comments section of a % review.
queue team call|The % team volunteered for the $ backlog. First, a planning meeting.
queue bot guide|The % bot summarized the $ backlog into a modest 400-page volume.
pitch api plug|The promised % partnership turned out to be one API call.
pitch bot clone|The % bot built the entire $ pitch deck demo during lunch.
pitch data ad|$ found one flattering chart in the % archive. It's on every bus now.
pitch team beta|The % team turned the $ slides into something clickable.
pitch meme ad|The % meme account rewrote the $ tagline. It tested better.
pitch crowd launch|The % waitlist signed up for $ before there was a product.
ad meme drama|$ used the % meme in an ad without asking the group chat.
ad crowd review|The % fans tried $ so you don't have to.
ad bot bill|The % bot clicked the $ ad until the marketing budget ran out.
ad data alert|The $ targeting model found your old % posts. Sorry.
pro api plug|The bridge to % is now a $ paid feature. Of course.
pro plug bill|The % plugin just pressed a premium button in $.
pro down ticket|“I paid for $ so why is % down?” Support is taking a walk.
bill cloud alert|$ finance found the % hosting receipts. There are sirens.
api bot plug|The % bot learned how to call $. It keeps asking for more permissions.
api data feature|The % import finally made [FEATURE] possible.
api guide plug|The % docs contain a working $ client. We checked twice.
api team review|The % developers counted the breaking changes in the $ API.
api fork plug|The % fork supports the $ API before the official release.
api alert log|Every call to $ lit up a % dashboard. Time to compare timestamps.
api cloud bill|$ metered the requests. % metered the replies. Everyone got paid.
api down alert|The $ endpoint waits on %. Today it waits forever.
api dead fork|% retired its client for $. The community adopted it.
api clone drama|The fake % app still calls the real $ API. Busted.
bot data guide|The $ bot summarized the % archive. Verify all historical facts.
bot team review|The % team asked the $ bot a question they knew the answer to.
bot call log|The $ bot attended the % standup. The minutes include the microwave.
bot meme drama|The $ bot took a % meme literally. The apology is also automated.
bot crowd ticket|The % community taught the $ bot a new word. Support would like a chat.
bot plug api|The $ bot needs a way to talk to the % plugin. Someone drew an arrow.
bot cloud bill|The $ bot ran overnight on %. The CFO woke up first.
bot down alert|The $ bot is still politely asking % if it's back yet.
bot school guide|The $ bot is writing the % course notes. Check the footnotes.
data cloud bill|The % storage calculator did not account for the $ archive's 900 copies.
data guide api|The % manual showed us how to expose $ data without emailing a ZIP.
data team review|The % team opened the $ archive and immediately requested a glossary.
data plug alert|The % plugin is importing every $ record. Again.
data down queue|The $ export is waiting for % to come back online.
guide team school|The % team turned the $ handbook into a weekend workshop.
team fork plug|The $ engineers added support for the community build of %.
team plug review|The $ engineers opened the % plugin source. The silence was informative.
team cloud bill|The $ engineers left a test server running on % over the holidays.
team down call|% is down and $ depends on it. Grab the incident room.
team school guide|The $ engineers wrote a guest lecture for the % bootcamp.
plug cloud bill|The $ add-on left a worker running on % for the entire quarter.
plug down alert|The $ add-on has been reconnecting to % since breakfast.
cloud down alert|Every $ server is trying to reach %. Every server has an opinion.
down log patch|The % incident report included a workaround. $ borrowed it.
school review guide|A % review became assigned reading at $ bootcamp.`;
export const cross = new Map();
for (const row of scripts.split("\n")) {
  const [spec, line] = row.split("|"),
    [left, right, role] = spec.split(" ");
  if (
    left === right ||
    cross.has(right + " " + left) ||
    cross.has(left + " " + right)
  )
    throw Error("Ambiguous recipe " + spec);
  cross.set(left + " " + right, { role, line });
}
