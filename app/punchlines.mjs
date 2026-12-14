export const punchlines = Object.fromEntries(
  `Electricity|The only dependency you can't install with npm.
Logic|Available locally. Frequently missing in meetings.
Human|Still in beta after several million years.
Time|Your only nonrenewable cloud credit.
Circuit|The first closed loop in a project full of loose ends.
Computer|A box that turns electricity into stack traces.
Program|It runs. Quick, take a screenshot.
Stress|Your brain just spun up 40 workers for one task.
Caffeine|Sleep with a very aggressive payment plan.
Overtime|Tomorrow's productivity, borrowed at midnight.
Sprint|A two-week race to move things into the next race.
Company|Congratulations, you now need permission to buy a mouse.
Enterprise|Same button. Different sales team.
Backlog|A beautiful farm upstate where features go to live.
User|First person to click the button twice.
Runtime|The exciting interval between compilation and regret.
Stack Overflow|An answer from 2011 just saved your salary.
Server|One tiny box. An unreasonable number of dependents.
Data Center|A warehouse full of very expensive wind.
Deploy|Schrödinger's build has left the laptop.
Friday|The production environment can smell your plans.
On Call|Your phone is your manager now.
Weekend|A 48-hour maintenance window for the human.
Bill|Your free tier would like a word.
Backup|Future you is cautiously optimistic.
Replica|A second copy of the exact same mistake.
Sysadmin|Can fix anything after asking who touched it.
DevOps|The developer and the ops team are now the same tired person.
AGI|It immediately asked for a four-day week.
Chatbot|Please choose from the following unrelated options.
Prompt|Programming in a language where “please” is valid syntax.
Layoffs|The CEO turned off comments on the announcement.
Side Project|This one will definitely get a landing page.
MVP|A form, a spreadsheet, and someone refreshing both.
Pivot|The idea changed. The domain name was nonrefundable.
CEO|Has root access to the company calendar.
All Hands|Cameras on. Questions off.
Brainstorm|Sixteen sticky notes. Fourteen say AI.
Plan|The project, before it meets people.
Roadmap|A wishlist with dates that looked safe in January.
Big O|Your code is fine if the world stops at ten users.
Calculator|A computer with incredible work-life balance.
Statistics|Averages say the whole team has one eyebrow.
Data|Yesterday's clicks, tomorrow's charts.
Machine Learning|It recognized the carpet in every picture of a dog.
Neural Net|A million knobs. Nobody remembers the original settings.
Analytics|We now know exactly when people give up.
Script|Written for one afternoon. Still holding payroll together.
Factory|Creates objects and occasionally another factory.
Sleep|A full system restart with mandatory dream ads.
Dream|The tests passed and nobody asked for changes.
Grass|The green stuff outside your contribution graph.
Binary Tree|The only tree you're asked to invert for a job.
Intern|Fresh eyes. Production credentials. What could go wrong?
Robot|Has never once asked to circle back.
Cyborg|Your phone battery is now also your battery.
Scientist|Runs the same code twice and calls it a replication study.
Wisdom|Knowing which warning has always been there.
Shortcut|Cuts the journey in half. Doubles the return trip.
Heat|Your laptop is trying to make breakfast.
Loading|99% is a perfectly good place to settle down.
Timeout|We waited. We grew as people. We gave up.
Test|A small document describing yesterday's requirements.
Profit|The rarest feature in the startup ecosystem.
Bubble|Everyone has a valuation. Nobody has a customer.
Engineer|Can spend three days eliminating a daily click.
Reason|An endangered species in the comments section.
Clock|Keeps perfect time until daylight saving starts.
Formula|A spreadsheet cell that nobody is allowed to touch.
Panic|The incident channel just got very polite.
Infinite Loop|One more iteration should do it.
Rabbit Hole|You opened one link to save time.
Agent|Has made a detailed plan to make a detailed plan.
Singularity|The AI has hired you to click the traffic lights.
GPU|Yesterday a graphics card. Today a line item at the board meeting.
Work|The thing between opening and closing Slack.
Timezone|It is always yesterday for somebody.
Battery|Your laptop has 4 hours or 11 minutes left.
Low Battery|The charger is in the other backpack.
Vacation|Out of office. In the incident channel.
Offline|The most effective focus setting.
Merger|Two roadmaps enter. One rebrand leaves.
Happy Hour|A meeting with significantly better attendance.
Miracle|It worked on the second machine too.
Consultancy|Borrowing your watch to invoice you for the time.
Mentor|Asks one question that invalidates an entire weekend.
Architecture|The boxes are free. It's the arrows that get expensive.
Department|You now have your own tiny version of the company.
Meditation|Closing tabs, but inside your head.
Overthinking|You picked a variable name. Now defend it.
Resignation|The only ticket with a guaranteed end date.
Binary|There are 10 kinds of people in the world.
Timer|The 25 minutes start right after you pick a playlist.
Alarm|An interrupt with a snooze button.
Candle|The original low-power display.
Reboot|Your most successful debugging technique.
Blackout|An unscheduled all-company digital detox.
Lie|“I just have one small comment.”
Toggle|A tiny switch with two entire test plans.
Hustle|Your side project has scheduled a one-on-one.
Dark Mode|The sun has been removed from your dependencies.
Light Mode|The person behind you on the train is now awake.
Ruined Weekend|Your friends have started naming outages after you.
GitHub|A social network where the grass is made of commits.
Git|Time travel with occasional family disputes.
Merge Conflict|Two developers, one line, zero witnesses.
Vim|You're going to be here a while.
LARP|Staff engineer since Tuesday. Joined on Wednesday.
Jira|An archaeological record of good intentions.
API|A promise between two teams who never meet.
Localhost|A place where everything works and nobody can visit.
Chrome|How many tabs can one machine support? A field study.
Slack|Your inbox learned how to interrupt.
React|The page moved because someone changed a boolean.
Postgres|It's all fun and games until someone forgets WHERE.
DNS|The answer to a surprisingly broad range of questions.
Production|Your largest and most honest test suite.
Coffee|Today's first successful build.
Email|A meeting that respected your time.
Website|Hello, world. Please accept cookies.
JavaScript|A language where an empty array has a very positive attitude.
Python|Indentation with career opportunities.
Linux|The machine is yours. So is the problem.
HTML|The skeleton of every overengineered landing page.
User|The one person who tried pasting a spreadsheet into the name field.
CSS|One misplaced bracket and the footer lives upstairs.
Music|The difference between debugging and a montage.
AI|Confidently fills the gaps. Sometimes with actual facts.`
    .split("\n")
    .map((row) => row.split("|")),
);
Object.assign(
  punchlines,
  Object.fromEntries(
    `404|This joke has moved permanently.
Wizard|Can explain the one regex in billing.
Fix|One problem solved. Two have requested a demo.
Incident|The CEO just joined a technical channel.
Ticket|A bug with a mailing address.
Hotfix|A change so small it only needs the entire company awake.
Feedback|The text field that took your afternoon.
Software|Sand taught to do paperwork.
Browser|A tiny operating system that also shows web pages.
Flexbox|You centered the div. Put it on your résumé.
Grid|A spreadsheet you can put another website inside.
IE11|Gone, except in that one contract.
Callback Hell|Keep scrolling right. The answer is out there.
Node.js|Your browser language has escaped the browser.
Undefined|The thing you were sure would be there.
NaN|Even the calculator has questions.
Spaghetti|Pull one end and the login page twitches.
Next.js|Is this running on the server? Let's add a log and find out.
Hooks|You moved one above an if statement and the universe stabilized.
Infinite Render|The component loved its performance so much it did an encore.
Frontend|Responsible for every pixel and most of the blame.
Backend|The invisible part that gets a very visible error page.
Uptime|Every extra nine costs a weekend.
Downtime|An involuntary break for everyone except you.
AWS|A thousand services and the one you left running.
Bankruptcy|Your runway has become a parking space.
Lambda|A function that wakes up when the guests arrive.
Database|The only team member who remembers everything.
SQL|A conversation where the tables do all the talking.
Data Loss|The only thing left is the backup policy.
MongoDB|The schema exists in a group chat somewhere.
Redis|A very expensive way to remember things briefly.
Branch|Your own tiny universe until Friday.
Commit|A time capsule labeled “stuff”.
Pull Request|Would anyone like to read my 4,000-line essay?
Code Review|Two adults negotiating the name of a boolean.
Star|A polite way to bookmark something forever.
Actions|Your CI has started billing by the minute.
Issue|Opened in 2019. Still getting thumbs up.
Open Source|The world runs on one maintainer's free Sunday.
Terminal|A blank screen that expects you to go first.
Bash|A handful of punctuation just moved your entire project.
Docker|We shipped the machine it works on.
Container|The app brought its own furniture.
Overengineering|The to-do list now has a service mesh.
CI/CD|The conveyor belt from “oops” to everyone.
Copilot|Finishes your sentence before you know where it's going.
Cursor|Press Tab to see what you meant.
ChatGPT|A second opinion from someone who agrees with you.
Copy Paste|A dependency without a version number.
LinkedIn|The only place getting fired comes with a gratitude list.
Tutorial|The instructor has already installed the hard part.
Tutorial Hell|Welcome back to part one.
VC|Your side project now needs a growth chart.
Unicorn|Worth a billion on a very nice slide.
SaaS|A button with recurring revenue.
Subscription|Congratulations. You rent a checkbox now.
Pitch Deck|The product works perfectly in slideshow mode.
Big Data|Too large for a spreadsheet. They tried anyway.
Django|The admin panel is done. What's the product?
Pandas|A spreadsheet that prefers a notebook.
NumPy|Your loop got a gym membership.
Jupyter|Run cells 7, 2, 9, then 1. Never restart.
Slow|The progress bar has settled into a comfortable routine.
Java|The class has appointed a factory to start a committee.
Spring|The framework found a bean where you least expected it.
C|Here are the keys. Try to remember where you put the memory.
C++|C acquired a very large toolbox.
Rust|The compiler would like to discuss your relationships.
Memory Safety|Your pointers have adult supervision.
Segfault|You knocked on the wrong memory door.
Social Media|A town square where everyone brought a megaphone.
Doomscroll|You came for the weather. It changed while you were here.
Web|A globe-spanning network of cookie banners.
Morning|The blue light outside your editor.
Insomnia|An all-night retrospective with no moderator.
10x Developer|Can close ten tabs with one keyboard shortcut.
10x Bugs|Finally, measurable impact.
Tree|Branches without the merge conflicts.
Search|Type half a thought and let autocomplete finish it.
Google|The first result is the question you asked in 2018.
Chat|A meeting you can pretend is asynchronous.
Zoom|You are the only person not hearing your microphone.
Discord|Your friends are all online in different voice channels.
Game|A perfectly good excuse to implement physics.
Arcade|A room full of tiny machines asking for change.
Multiplayer|Your bugs now have witnesses.
Easter Egg|You clicked the thing nobody was supposed to click.
Game Dev|Spent the whole weekend getting the jump to feel right.
Engine|The massive thing beneath your tiny triangle.
QuackGPT|Every answer starts with “Have you tried quacking it down?”
Test Suite|A choir of green dots and one soloist.
Skipped|The test is enjoying an extended sabbatical.
QA|Finds the door the designer forgot to put a wall around.
Debate|We're choosing tabs or spaces again.
Docs|A letter to yourself from before you forgot.
Silence|The first five seconds after “Any volunteers?”
README|The setup instructions are only two laptops out of date.
Outdated|Technically correct in a previous century.
Protocol|Two machines agreed how to say hello.
HTTP|A very formal way to ask for a cat picture.
HTTPS|The cat picture is now private in transit.
Microservices|Your one problem is now a group project.
Distributed Bug|Every service is healthy. Nothing works.
Rate Limit|The API would like some personal space.
Cookie|The website remembers you better than you remember it.
Tracking|That pair of shoes has followed you to a recipe blog.
Design|The rectangle has feelings now.
Figma|Live footage of six cursors disagreeing.
UI|The button people see.
UX|The reason they can't find the button.
App|A website with a complicated approval process.
App Store|A committee will now review your flashlight.
Notification|Something happened. Somewhere. Probably.
Spam|A newsletter you apparently agreed to in 2014.
Irony|The uptime monitor went down.
Photo|Your camera roll has another screenshot.
Instagram|A museum of other people's brunch.
Video|Thirty frames of cats per second.
YouTube|You came to fix a bug and learned to restore a tractor.
Netflix|Twenty minutes choosing. Six minutes watching.
Shorts|A vertical slot for all your spare time.
TikTok|The algorithm remembers your 3 a.m. personality.
Money|The thing that turns a side project into meetings.
Payments|The only button the CEO tests personally.
Shop|A product page with an optimistic shipping estimate.
Amazon|Yesterday's impulse is at the door.
Ping Pong|The most visible part of the benefits package.
Crypto|A very exciting way to refresh a chart.
Blockchain|A group project where nobody can erase the first draft.
NFT|The receipt has a profile picture.
Love|A dependency with no documentation.
Heartbreak|Both sides deleted the shared playlist.
AI Girlfriend|She remembers your birthday until the context resets.
CPU|The tiny hot square doing all this work.
Energy Drink|Coffee for people who like warning labels.
Betrayal|Someone edited your branch while you were asleep.
Blame|The meeting has found a direction.
Mirror|Meet the author of the code you just complained about.
Impostor Syndrome|Everyone else seems to know which npm warning matters.
Bounty|Suddenly that weird edge case pays rent.
Cricket|The only reply to your feature announcement.
Documentation|A snapshot of the system on a very optimistic Tuesday.
Keyboard|The instrument you practice eight hours a day.
Sticky Keys|Coffee and hardware have entered a binding agreement.
Carpal Tunnel|Your wrists would like a standing meeting with HR.
Mute|The most powerful button in the company.
Zoom Fatigue|Your face needs a lunch break.
Cat|Has full keyboard access and no respect for production.
Warm Laptop|A premium cat bed that runs code on the side.
Octocat|Eight paws. Still can't approve its own PR.
CryptoKitties|Finally, a pet with transaction fees.
Nap|A small reboot between two meetings.
Servant|You are now responsible for opening the door both ways.
CatGPT|Refuses the first prompt. Sits on the second.
Yarn|One more way to download the same folder.
Package|Three useful lines and an entire extended family.
npm|The world's largest collection of other people's homework.
Black Hole|Even the disk usage tool hasn't come back.
Dependency Hell|Two libraries want different versions of the same Tuesday.
Force Install|We asked the warning to leave.
Deprecation|The thing you just learned has six months to live.
Styled Components|Your CSS has moved in with JavaScript.
Tailwind|Every div now has a small autobiography.
Class Soup|The scrollbar has gone horizontal.
!important|Your stylesheet has started shouting.
Specificity War|The winner has the longest selector and the shortest temper.
Center|You did it. Both axes.
Gradient|The background has a personal brand.
Purple SaaS|Your landing page has achieved venture readiness.
GPU Juice|Liquid courage for a matrix multiplication.
Token Bill|Your polite “thanks” just cleared accounting.
Swarm|Five agents have independently rewritten the same file.
Training|Feeding a computer every picture of a dog.
Matrix|A rectangle your GPU finds delicious.
Red Pill|You noticed the loading spinner is a looping video.
Nvidia|The reason your graphics card has a waiting list.
Dead Internet|Bots politely liking each other's posts.
Captcha|The bus extends one pixel into the next square.
Passed|Take the screenshot before the next run.
Salary|Your monthly cloud subsidy.
Remote Work|Your commute now has a laundry basket in it.
Hibernate|You can deal with these tabs tomorrow.
Nightmare|You just heard the incident ringtone in a dream.
Pomodoro|A tomato has been appointed project manager.
Ketchup|The tomato has missed its deadline.
Travel|Your timezone changed. Your meetings didn't.
Prediction|A guess wearing a very convincing chart.
Denied|Access was easier before you became an admin.
Goat|The grass now has an automated maintenance plan.
Herd|A scalable alternative to mowing.
GOAT|Greatest of all time. At least until the next sprint.
GoatGPT|It ate the docs. Literally.
Fork|Same starting point, wildly different opinions.
Cutlery|Your open source dinner is ready.
Revert|An apology the compiler understands.
History|A long list of decisions that made sense at the time.
Git Crisis|You have a branch named please-work-final-2.
YOLO|The staging environment is a state of mind.
Force Push|The timeline has been edited for clarity.
Merge|Two branches enter. One deeply compromised branch leaves.
Review Queue|The waiting room for almost-finished work.
Stale|Your PR is old enough to need a migration.
Pilot|You've been promoted to watching the machine.
Autopilot|Everything works until you look away.
Vibe Coding|The code is unfamiliar but the energy is right.
Hackathon|A weekend where sleep is a stretch goal.
Pizza|The universal unit of unpaid overtime.
Job Hunt|A full-time job with no salary.
LeetCode|Invert a tree to earn the right to center a button.
Grinding|The graph is green and the sun is coming up.
Interview|Tell us about a time you had an original thought in 90 seconds.
Whiteboard|No autocomplete. No undo. One very dry marker.
Rejected|They have decided to move forward with the same job listing.
Offer|The PDF you've been refreshing your inbox for.
Negotiation|Your most profitable five minutes of awkward silence.
Post|A thought that should have stayed in drafts.
Thread|One thought stretched across seventeen notifications.
Deadlock|After you. No, after you.
Heisenbug|It saw the debugger and left.
Vanished|You added one log statement and cured the problem.
Flaky Test|Red on weekdays. Green when watched.
Retry|Optimism in button form.
Closed Duplicate|Someone else suffered first.
Question|The beginning of a very specific search history.
Duckling|A junior debugging consultant.
Rain|The cloud is returning your data.
Water|The thing your coffee keeps asking you to try.
Clean Code|A rare moment between refactoring and the next feature.
Italian Startup|The spaghetti is artisanal now.
Copypasta|A meme with excellent cross-platform support.
Puzzle|Some assembly required. The illustration is missing.
Rewrite|We can make all the same mistakes in a new language.
Review|An opportunity to discuss commas in depth.
Works Locally|Your laptop has been selected as the production server.
Storm|The cloud is having an incident.
Cold Brew|Coffee with a scheduled build.
Latte|A pull request for more milk.
WiFi|Full bars. No answers.
Password|A secret you keep even from yourself.
Forgot Password|The most reliable way to sign in.
Password123|The IT department has requested a meeting.
Security Training|Your annual appointment with a suspicious cartoon envelope.
Reset|A fresh start with the same email address.
NPC|Has exactly three lines about the weather.
Player|The only person who knows which controls feel wrong.
Browser Game|The reason this tab has been open all afternoon.
Early Access|You're part of the development process now.
Microtransactions|Your wallet has unlocked a new hat.
RNG|The dice have declined to elaborate.
Goat Simulator|The physics engine has stopped asking why.
Brain Fog|Your thoughts are buffering.
Opportunity Cost|A receipt for everything you could have been doing.
Strategy|The sticky notes have been rearranged by an executive.
Director|Asks for a summary of the summary.
Missing|Last seen in the folder called final.
Co-founders|Two friends about to learn a lot about equity.
Laptop|A portable desk heater that accepts passwords.
Failed Startup|A very expensive origin story.
Attrition|Every farewell thread gets a little shorter.
Firmware|Software that lives perilously close to the toaster.
Pseudocode|The version where all the hard parts fit on one line.
If Else|An important decision with exactly one backup plan.
Optimization|Saved a millisecond. Spent a month.
Countdown|A deadline with sound effects.
Decision|The rarest possible output of a meeting.
Indie Hacker|Founder, engineer, support and the first three users.
Portfolio|The most carefully animated link to your email address.
Sunglasses|Dark mode for real life.
Airtable|A spreadsheet that found out about relationships.
Excel|The undocumented backend of the entire economy.
VBA|Archaeology with a Run button.
Counteroffer|They found the budget in your resignation letter.
Trap|The button said “one-click setup”.
Snooze|Schedule that problem nine minutes from now.
Bot|Always online. Rarely helpful.
Ghost|Last seen typing.
Trash|A folder full of things you'll need tomorrow.
Tinder|A recommendation engine with feelings involved.
Matcha|A green dependency with a very specific whisk.
Double Cap|The résumé has its own cinematic universe.
Commit History|Your alibi, timestamped.
Lore|You had to be in the original group chat.
Based|An opinion strong enough to survive a quote tweet.
Ego Clash|Two founders. One corner office.
Delulu|You're already choosing the IPO outfit.
Manifesting|The roadmap has entered the vision board.
Solulu|Somehow the unreasonable plan worked.
Tech Twitter|Every morning someone reinvents a form.
Hot Take|Three words away from a very long afternoon.
Echo Chamber|Finally, a room full of correct opinions.
Opinion|A preference with its own podcast.
Crashout|The Slack draft has reached 900 words.
Engagement|Half the replies are just people correcting the typo.
Monetization|We found a way to put a paywall on that.
Ghosting|Delivered. Read. Archaeological record ends here.
MRR|Recurring revenue from three friends and a forgotten test account.
Slop Factory|A million articles. One opening sentence.
Clanker|The machine has requested a nicer nickname.
Tokens|Your thoughts have been converted into billable confetti.
Context Window|The space between “remember this” and “as I said earlier”.
Amnesia|New chat. Who dis?
Compaction|An entire afternoon reduced to “user likes purple”.
Rizz|You explained DNS and they stayed.
Comeback Arc|The branch thought dead has one more commit.
Cringe|The feeling of opening your first public repository.
Deep Lore|The explanation starts two companies ago.
Main Character|The outage happened during your demo for a reason.
Side Quest|You went to fix a typo and built a color picker.
Focus|The brief silence between closing Slack and opening it again.
Let Him Cook|Nobody touch the keyboard. Something is happening.
Flow State|Your coffee went cold three functions ago.
Ate|Clean diff. Green build. No crumbs.
Slay|Even the linter applauded.
Deep Fried|The screenshot has been through seven group chats.
Rage Quit|The bug won this round.
Unc|Still calls everything a website.
Glazing|Your manager's typo is apparently visionary.
Promotion|Your prize for writing good code is fewer chances to write code.
Performative Male|Brought a paperback to a video call.
Tea|The real reason everyone joined early.
Gossip|The fastest distributed system in the company.
Rent|A monthly subscription to indoors.
Taxes|An annual puzzle with no hints.
Bathtub|A swimming pool for your debugging consultant.
Staging|Production's almost identical cousin.
Pulse|The metric that spikes during live demos.
Art|Pixels that passed the vibe check.
Library|We wrote this once so nobody has to do it well again.
Health|Check on the human as often as the server.
Always Online|The status dot has become a performance metric.
Tachycardia|The keyboard is typing itself.
Sources|Someone finally clicked the footnote.
Heart|The original background process.
Paint|Like Figma, but the pixels are final.
Request|An optimistic knock on a server's door.
Handbook|The unofficial rules are in a different document.`
      .split("\n")
      .map((row) => row.split("|")),
  ),
);
