export const base = ["Electricity", "Logic", "Human", "Time"];
export const key = (a, b) => [a, b].sort().join("|");
export const book = {},
  art = {},
  jokes = {};
function add(a, b, c, emoji, line) {
  if (a === c || b === c || book[key(a, b)]) return;
  book[key(a, b)] = c;
  art[c] ??= emoji;
  if (line) jokes[c] = line;
}
const rows = `Electricity Electricity 🔋Power The cloud is just a very long extension cord.
Electricity Logic 🔌Logic_Gate A tiny bouncer for ones and zeroes.
Electricity Human 💡Idea What if we made an app?
Electricity Time ⚙️Automation Spend six hours saving three seconds.
Logic Logic 📐Math Suddenly there are letters.
Logic Human 🧠Brain One core. 47 tabs.
Logic Time 🔢Algorithm A recipe with a whiteboard interview.
Human Human 👥Team Now you need a calendar.
Human Time 🎓Experience Measured in incidents survived.
Time Time ⏰Deadline Yesterday would be great.
Human Power 👔Manager How's that ticket coming along?
Human Idea 🚀Startup Two humans in a trench coat calling themselves a platform.
Human Brain 🧑‍💻Developer Turns caffeine into edge cases.
Human Algorithm 🧑‍💻Developer
Logic_Gate Logic_Gate 🟩Circuit
Logic_Gate Power 🟩Circuit
Circuit Logic 🖥️Computer
Electricity Circuit 🖥️Computer
Power Logic 🖥️Computer
Automation Logic 🖥️Computer
Human Computer 🧑‍💻Developer
Developer Logic 💻Code Looks fine from my machine.
Developer Computer 💻Code
Human Code 🧑‍💻Developer
Computer Logic 💻Code
Code Code 📦Program
Code Human 🧑‍💻Developer
Code Computer 📦Program
Code Deadline 🐛Bug It's a feature with a surprise.
Developer Deadline ☕Coffee Dependency installed.
Human Deadline 😰Stress
Developer Time ☕Coffee
Coffee Coffee ⚡Caffeine
Human Coffee 🧑‍💻Developer
Developer Coffee 🔥Productivity Temporary buff. Do not stack.
Productivity Time ⏰Deadline
Productivity Deadline 🌙Overtime
Developer Overtime 💀Burnout Have you tried turning yourself off and on again?
Overtime Overtime 💀Burnout
Stress Time 💀Burnout
Developer Experience 🧙Senior Knows which warning to ignore.
Senior Time 👴Architect Hasn't touched the repo since 2017.
Developer Developer 👯Pair_Programming Two salaries. One keyboard.
Team Time 📆Meeting This could have been an email.
Team Manager 📆Meeting
Team Deadline 🏃Sprint
Team Team 🏢Company
Meeting Meeting 🌀Agile The meetings have achieved sentience.
Agile Meeting 💀Burnout
Agile Deadline 🏃Sprint
Sprint Meeting 🧍Standup 30 minutes of people saying no blockers.
Standup Time 📆Meeting
Manager Deadline 🌙Overtime
Manager Manager 🏢Company
Company Manager 🪜Bureaucracy Please file a request to file a request.
Company Time 🏦Enterprise
Enterprise Code 🦕Legacy Nobody knows why. Do not touch.
Code Time 🦕Legacy
Legacy Developer 😰Stress
Legacy Senior 🧙Wizard
Bug Developer 🩹Fix
Bug Time ✨Feature Congratulations on the promotion.
Bug Bug 🔥Incident
Bug Human 🎫Ticket
Ticket Manager 🗂️Jira Where good ideas go to age.
Jira Time 🪦Backlog
Backlog Meeting 🃏Planning_Poker Fibonacci would be horrified.
Bug Fix 🐞Regression Guess who's back.
Fix Fix 💳Tech_Debt Buy now, refactor never.
Code Stress 💳Tech_Debt
Tech_Debt Time 🦕Legacy
Developer Bug 🩹Fix
Fix Deadline 🚑Hotfix
Hotfix Hotfix 🔥Incident
Program Human 👤User
User Bug 🎫Ticket
User Developer 💬Feedback
Feedback Manager 🎫Ticket
Program Electricity ▶️Runtime
Program Program 🖇️Software
Computer Computer 🌐Internet Congratulations, everyone can see your mistakes.
Internet Computer 🧭Browser
Internet Code 🌍Website
Website Human 👤User
Website Code 🏷️HTML
HTML Logic 🟨JavaScript Now undefined is a lifestyle.
HTML Idea 🎨CSS Centering sold separately.
HTML HTML 🎨CSS
CSS CSS 🤷Specificity One more !important should do it.
CSS Developer 📚Stack_Overflow
CSS Logic 📦Flexbox
CSS Math 🧮Grid
CSS Time 🧓IE11
JavaScript JavaScript ⚛️React Another framework has entered the chat.
JavaScript Logic 🔷TypeScript Any last words?
JavaScript Time 🕰️Callback_Hell
JavaScript Computer 🟢Node.js
JavaScript Bug 🫥Undefined
JavaScript Math 🍌NaN
JavaScript Deadline 🍝Spaghetti
React React ▲Next.js
React Time 🪝Hooks
React Bug 🔁Infinite_Render
React Developer 🧑‍🎨Frontend
CSS HTML 🧑‍🎨Frontend
Node.js Developer 🧑‍🔧Backend
Backend Frontend 🦄Full_Stack Two jobs, one payslip.
Computer Power 🗄️Server
Internet Power 🗄️Server
Server Code 🧑‍🔧Backend
Server Internet ☁️Cloud Somebody else's invoice.
Server Server 🏬Data_Center
Server Time 📊Uptime
Server Bug 📉Downtime
Server Deadline 🚢Deploy
Code Server 🧑‍🔧Backend
Deploy Deadline 📅Friday
Deadline Time 📅Friday
Friday Deploy 🚨Outage You have unlocked a working weekend.
Deploy Bug 🚨Outage
Outage Human 📟On_Call
Outage Time 📝Postmortem Five whys and zero action items.
Friday Time 🏖️Weekend
Weekend Outage 📟On_Call
On_Call Time 💀Burnout
Cloud Cloud 🌧️AWS
AWS Time 🧾Bill
Bill Startup 🪦Bankruptcy
AWS Deadline 🧾Bill
Cloud Code ⚡Lambda
Server Logic 🗃️Database
Database Logic 🐬SQL
Database Time 💾Backup
Database Database 🔁Replica
Database Bug 🫠Data_Loss
SQL Database 🐘Postgres
Database JavaScript 🍃MongoDB
Database Electricity 🔴Redis
Backup Bug 🫠Data_Loss
Database Stress 💾Backup
Code Team 🌿Git
Developer Team 🌿Git
Git Internet 🐙GitHub
Git Git 🌵Branch
Git Time 📌Commit
Branch Branch 💥Merge_Conflict Pick a parent. Break a build.
GitHub Code 📬Pull_Request
Pull_Request Senior 👀Code_Review
Pull_Request Deadline 👍LGTM Looks good to merge. Didn't scroll.
GitHub Human ⭐Star
GitHub Automation 🤖Actions
GitHub Bug 🐞Issue
GitHub Developer 🐧Open_Source
Open_Source Computer 🐧Linux
Linux Human 🧑‍💻Sysadmin
Linux Code ⌨️Terminal
Terminal Developer 📝Vim
Vim Time ♾️Eternity Still looking for the exit.
Vim Logic 🚪Escape :q!
Vim Developer 📚Stack_Overflow
Linux Automation 🐚Bash
Linux Server 🐳Docker
Docker Docker ☸️Kubernetes Congratulations on your new full-time job.
Docker Code 📦Container
Kubernetes Idea 🏗️Overengineering
Kubernetes Website 🏗️Overengineering
Automation Server ♾️DevOps
DevOps Time 📟On_Call
DevOps Code 🏗️CI/CD
Brain Computer 🤖AI Please verify before pasting.
Algorithm Computer 🤖AI
Brain Electricity 🤖AI
AI AI 🦾AGI
AI Developer 🧑‍✈️Copilot
AI Code 🖱️Cursor
AI Bug 🦄Hallucination Source: trust me bro.
AI Human 💬Chatbot
Chatbot Internet 🪢ChatGPT
ChatGPT Code 📋Copy_Paste
Developer Stack_Overflow 📋Copy_Paste
Copy_Paste Time 💳Tech_Debt
AI Idea 📝Prompt
AI Startup 🎁Wrapper Same API, rounder corners.
AI Manager 📉Layoffs
Company AI 📉Layoffs
Layoffs Internet 💼LinkedIn
Internet Experience 💼LinkedIn
LinkedIn Burnout 📢Influencer Here's what crying taught me about B2B sales.
LinkedIn AI 🙏Humbled Thrilled to announce I'm thrilled to announce.
LinkedIn Time 📢Influencer
Influencer Developer 🎥Tutorial
Tutorial Tutorial 🕳️Tutorial_Hell
Developer Idea 🛠️Side_Project
Side_Project Time 🪦Abandonware Last commit 6 years ago.
Side_Project Deadline 📦MVP
Startup Code 📦MVP
Startup Power 💰VC
Startup VC 🦄Unicorn
Startup Time 🔥Pivot
Startup Internet 💸SaaS
SaaS SaaS 📈Subscription
Startup Manager 🧢CEO
CEO AI 📉Layoffs
CEO Meeting 📣All_Hands
VC Idea 📈Pitch_Deck
Startup Deadline 📦MVP
Startup Coffee 🌙Overtime
Idea Idea 💭Brainstorm
Team Idea 💭Brainstorm
Idea Time 🛠️Side_Project
Idea Logic 📜Plan
Plan Team 📆Meeting
Plan Time 🗺️Roadmap
Roadmap Time 🪦Backlog
Math Algorithm 📈Big_O
Algorithm Algorithm 🔁Recursion See Recursion.
Math Computer 🧮Calculator
Math Time 📊Statistics
Statistics Computer 📊Data
Data Algorithm 🧠Machine_Learning
Data Data 🐘Big_Data
Machine_Learning Brain 🕸️Neural_Net
Neural_Net Time 🤖AI
Data Website 📊Analytics
Developer Math 🐍Python
Python Internet 🎸Django
Python Data 🐼Pandas
Python Math 🔢NumPy
Python Coffee 📓Jupyter
Python Time 🐌Slow
Python Deadline 📜Script
Logic Coffee ☕Java
Java Java 🍃Spring
Java Time 🏦Enterprise
Java Code 🏭Factory
Java Script 🟨JavaScript
Code Power ©️C
C C ➕C++
C Time 🦀Rust
Rust Developer 🦀Evangelist Have you considered a rewrite?
Rust Code 🦺Memory_Safety
C Bug 💥Segfault
Developer Internet 📚Stack_Overflow
Internet Human 📱Social_Media
Social_Media Time 🌀Doomscroll
Social_Media Developer 💼LinkedIn
Internet Internet 🕸️Web
Human Internet 📱Social_Media
Human Stress 🛌Sleep
Sleep Time 🌅Morning
Sleep Developer 💭Dream
Developer Sleep 💭Dream
Dream Code 🐛Bug
Sleep Coffee 😳Insomnia
Coffee Time 😳Insomnia
Coffee Power ⚡Caffeine
Developer Caffeine 🦸10x_Developer
10x_Developer Bug 💥10x_Bugs
Burnout Time 🌱Grass
Human Grass 🧘Touch_Grass You found the only stable environment.
Developer Grass 🐐Goat_Farmer No tickets. Just goats.
Grass Time 🌳Tree
Tree Logic 🌲Binary_Tree
Human Experience 🧓Senior
Human Manager 🧑‍🎓Intern
Intern Code 🐛Bug
Intern Deploy 🚨Outage
Intern AI 🧙Senior
Intern Coffee 🧑‍💻Developer
Human Automation 🤖Robot
Robot Logic 🤖AI
Robot Human 🦾Cyborg
Human Math 🧑‍🔬Scientist
Logic Experience 🧙Wisdom
Experience Experience 🧙Wisdom
Logic Deadline 🩹Shortcut
Power Time 🔥Heat
Power Power 🔥Heat
Computer Time ⏳Loading
Loading Time ⌛Timeout
Internet Time ⌛Timeout
Website Website 🔎Search
Search Internet 🔍Google
Google Time 🪦Graveyard Another beloved product sunset.
Search Developer 📚Stack_Overflow
Team Internet 💬Chat
Internet Meeting 📹Zoom
Chat Team 💜Slack
Chat Developer 🎮Discord
Computer Idea 🎮Game
Game Game 🕹️Arcade
Game Internet 🎮Multiplayer
Game Bug 🥚Easter_Egg
Game Developer 🕹️Game_Dev
Game Code 🎲Engine
Game Merge_Conflict 👾This_Game Roll credits.
Developer Brain 🦆Rubber_Duck Your most attentive colleague.
Rubber_Duck Bug 🩹Fix
Rubber_Duck AI 🦆QuackGPT
Code Logic 🧪Test
Test Test 🧰Test_Suite
Test Bug 🩹Fix
Test Deadline ⏭️Skipped
Test Developer 🕵️QA
QA Developer 🥊Debate
Code Idea 📝Docs
Docs Developer 🦗Silence
Docs Time 🦕Legacy
Docs GitHub 📘README
README Time 🕸️Outdated
Internet Logic 📡Protocol
Protocol Website 🔗HTTP
HTTP Logic 🔐HTTPS
Website Backend 🔗API
API API 🧩Microservices
Microservices Bug 🔍Distributed_Bug
API Time ⌛Timeout
API Deadline 🚦Rate_Limit
Internet Bug 🧩DNS It's always DNS.
DNS Bug 🚨Outage
Website Bug 🚧404
Website Time 🍪Cookie
Cookie Human 🕵️Tracking
Website Idea 🖌️Design
Design Team 🎨Figma
Design Developer 🧑‍🎨Frontend
Design Code 🖼️UI
UI Human 💗UX
Program Idea 📱App
App Internet 🏪App_Store
App Time 🔔Notification
Notification Notification 📢Spam
Chat Internet ✉️Email
Email Meeting 🤡Irony
Email Email 📢Spam
Chat AI 💬Chatbot
Social_Media Idea 📷Photo
Photo Social_Media 📸Instagram
Photo Time 🎥Video
Video Internet 📺YouTube
Video Subscription 🍿Netflix
Video Deadline 📱Shorts
Video Social_Media 🎵TikTok
Internet Startup 💸SaaS
Time Money 💵Salary
VC Human 💵Money
Money Internet 💳Payments
Payments Website 🛒Shop
Shop Internet 📦Amazon
Amazon Cloud 🌧️AWS
Payments Side_Project 💸SaaS
SaaS Money 🤑Profit
Profit Startup 🦄Unicorn
Startup Money 🏓Ping_Pong
Salary Developer 🏠Rent
Salary Time 💸Taxes
Money AI 🫧Bubble
Money Logic ₿Crypto
Crypto Database ⛓️Blockchain
Crypto Photo 🖼️NFT
NFT Time 🪦Bankruptcy
Internet Love 🔥Tinder
Human Dream ❤️Love
Love Code 💔Heartbreak
Tinder Docker 💘Container_Dating Find someone compatible with your environment.
Love AI 💌AI_Girlfriend
Human Website 👤User
Electricity Power 🔥Heat
Electricity Logic_Gate 🟩Circuit
Electricity Idea 💡Lightbulb The original dark mode toggle.
Electricity Automation 🤖Robot
Electricity Math 🧮Calculator
Electricity Algorithm 🖥️Computer
Electricity Team 🏬Data_Center
Electricity Experience 🧑‍🔧Engineer
Electricity Deadline 🔌Power_Cut The universe declined your deploy.
Logic Logic_Gate 🔀Boolean There are two types of people.
Logic Math 🔢Algorithm
Logic Brain 🧠Reason
Logic Algorithm 💻Code
Logic Team 📜Plan
Human Logic_Gate 🧑‍🔧Engineer
Human Team 🧑‍🎓Intern
Time Logic_Gate 🕰️Clock
Time Automation 🗓️Cron It runs at midnight. Whose midnight?
Time Brain 🎓Experience
Time Algorithm 📈Big_O
Time Experience 🧙Wisdom
Power Idea 🚀Startup
Power Automation 🏭Factory
Power Math 🧮Calculator
Power Brain 🤖AI
Power Algorithm 🖥️Computer
Power Team 👔Manager
Power Experience 🧢CEO
Power Deadline 😰Stress
Logic_Gate Idea 🟩Circuit
Logic_Gate Automation 🤖Robot
Logic_Gate Math 🔀Boolean
Logic_Gate Brain 🧠Neural_Net
Logic_Gate Algorithm 🖥️Computer
Logic_Gate Team 🟩Circuit
Logic_Gate Experience 🧑‍🔧Engineer
Logic_Gate Deadline 🐛Bug
Idea Automation 🛠️Side_Project
Idea Math 🧮Formula
Idea Brain 💭Brainstorm
Idea Algorithm 💻Code
Idea Experience 🧙Wisdom
Idea Deadline 📦MVP
Automation Automation 🦾AGI
Automation Math 🧮Calculator
Automation Brain 🤖AI
Automation Algorithm 📜Script
Automation Team 📉Layoffs
Automation Experience ♾️DevOps
Automation Deadline 🗓️Cron
Math Math 🧮Formula
Math Brain 🧑‍🔬Scientist
Math Team 📊Statistics
Math Experience 📊Data
Math Deadline 🎲Estimate Pick a number. Now double it.
Brain Brain 💭Brainstorm
Brain Algorithm 🧠Machine_Learning
Brain Team 💭Brainstorm
Brain Experience 🧙Wisdom
Brain Deadline 🫠Panic
Algorithm Team 👯Pair_Programming
Algorithm Experience 🧠Machine_Learning
Algorithm Deadline 🩹Shortcut
Team Experience 🧙Senior
Experience Deadline 🩹Shortcut
Deadline Deadline 💀Burnout
Developer Manager 📆Meeting
Developer Automation 📜Script
Developer Power 🦸10x_Developer
Developer Algorithm 💻Code
Developer Electricity ⚡Productivity
Developer Code 🐛Bug
Developer Human 👤User
Developer Logic_Gate 🟩Circuit
Computer Deadline 💥Crash Unsaved changes have left the chat.
Computer Experience 🧙Senior
Computer Automation 🤖Robot
Computer Logic_Gate 🧠CPU
Computer Circuit 🧠CPU
Computer Brain 🤖AI
Computer Team 🌐Internet
Coffee Idea 🚀Startup
Coffee Brain ⚡Caffeine
Coffee Deadline 🌙Overtime
Coffee Automation ☕Coffee_Machine The one service with an SLA.
Coffee Bug 🩹Fix
Coffee Code 🐛Bug
Coffee Computer 💥Crash
Coffee Team 📆Meeting
Coffee Electricity 🥤Energy_Drink
Coffee Math ☕Java
Coffee Experience 👴Architect
Coffee Startup 🔥Hustle
Coffee Sleep 😳Insomnia
Coffee Meeting 🧍Standup
Coffee Burnout 🧋Decaf A placebo with great branding.
Decaf Developer 😭Betrayal
Decaf Electricity ☕Coffee
Betrayal Git 🌵Branch
Code Math 🐍Python
Code Experience 🧹Refactor Same bugs, better names.
Code Algorithm 📦Program
Code Automation 📜Script
Code Brain 🧠Machine_Learning
Code Electricity ▶️Runtime
Code Logic_Gate 🔀Boolean
Code Coffee 🐛Bug
Bug Logic 🧪Test
Bug Deadline ✨Feature
Bug Team 🫵Blame
Blame Git 🔎Git_Blame It was you. Six months ago.
Git_Blame Developer 🪞Mirror
Mirror Mirror 🔁Recursion
Mirror Developer 🤡Impostor_Syndrome
Developer Senior 🤡Impostor_Syndrome
Impostor_Syndrome Time 🧙Senior
Impostor_Syndrome LinkedIn 😰Stress
Impostor_Syndrome Coffee 😳Insomnia
Bug Electricity 💥Crash
Bug Algorithm 🔁Infinite_Loop
Bug Experience 🩹Fix
Bug Code 🐞Regression
Bug Idea ✨Feature
Bug Brain 🦆Rubber_Duck
Bug Power 🔥Incident
Bug Automation 🧪Test
Bug Meeting 🫵Blame
Bug Intern 🫵Blame
Bug Manager ✨Feature
Bug Internet 🧩DNS
Bug Friday 🌙Overtime
Bug Sleep 😳Insomnia
Bug Money 🏆Bounty
Bug Grass 🦗Cricket
Bug AI 🦄Hallucination
Bug Documentation 🦗Silence
Documentation Logic 📝Docs
Docs Docs 📚Documentation
DevOps Developer 🧑‍💻Sysadmin
Developer Terminal 📝Vim
Developer Keyboard 🐛Bug
Human Terminal ⌨️Keyboard
Keyboard Coffee 🫗Sticky_Keys
Keyboard Time 🩹Carpal_Tunnel
Keyboard Keyboard 🎹Mechanical_Keyboard The whole office can hear your productivity.
Mechanical_Keyboard Money 🕳️Rabbit_Hole
Mechanical_Keyboard Meeting 🔇Mute
Mute Meeting 🗣️You're_Muted Lip reading is a core competency.
Zoom Human 🗣️You're_Muted
Zoom Zoom 😩Zoom_Fatigue
Zoom Cat 🐱Cat_Filter I am prepared to proceed with the meeting.
Internet Photo 🐱Cat
Cat Keyboard 💻Code
Cat Computer ☀️Warm_Laptop
Cat GitHub 🐙Octocat
Cat Blockchain 🐱CryptoKitties
Cat Time 😴Nap
Cat Human 👑Servant
Cat Cat 🌐Internet
Cat Bug 🏆Bounty
Cat AI 🐱CatGPT
CatGPT Code 🧶Yarn
Yarn JavaScript 📦Package
JavaScript GitHub 📦npm
npm npm 📁node_modules A small folder with its own gravitational pull.
node_modules Time 🕳️Black_Hole
Black_Hole Money 🌧️AWS
Black_Hole Time ♾️Eternity
npm Bug 🧩Dependency_Hell
npm Deadline ⚠️Force_Install
Force_Install Time 💳Tech_Debt
npm Time 🚨Deprecation
npm GitHub 📦Package
Package Package 📁node_modules
Package Bug 🧩Dependency_Hell
Package Time 🚨Deprecation
React CSS 💅Styled_Components
CSS Startup 🌬️Tailwind
Tailwind HTML 🍝Class_Soup
CSS Bug 🟪Z_Index Just set it to 999999.
CSS Deadline ❗!important
!important !important 🥊Specificity_War
CSS Center 🏆Miracle
Flexbox Flexbox 🎯Center
Flexbox Grid 🎯Center
Center Developer 🎓Senior
CSS AI 🎨Gradient
Gradient Startup 🟣Purple_SaaS
AI Website 🎨Gradient
AI Design 🟣Purple_SaaS
AI Coffee 🥤GPU_Juice
AI Electricity 🧾Bill
AI Logic 🧠Machine_Learning
AI Time 🦾AGI
AI Algorithm 🕸️Neural_Net
AI Automation 🕴️Agent
Agent Agent 🚀Startup
Agent Deadline 🧾Token_Bill
Agent Manager 🐝Swarm
Swarm Bug 🔥Incident
AI Experience 🏋️Training
AI Team 📉Layoffs
AI Deadline 📋Copy_Paste
AI Brain 🤯Singularity
AI Math 🧮Matrix
Matrix Human 💊Red_Pill
AI Power 🟩GPU
GPU GPU 🏬Data_Center
GPU Money 📈Nvidia
GPU Startup 🪦Bankruptcy
AI Logic_Gate 🟩GPU
AI Internet 🕸️Dead_Internet
Dead_Internet Human 🧩Captcha
Captcha Robot ✅Passed
Captcha Human ❌Failed Are you sure that's a traffic light?
Robot Robot 🦾AGI
Robot Work 📉Layoffs
Human Company 💼Work
Work Time 🌙Overtime
Work Human 💵Salary
Work Internet 🏠Remote_Work
Remote_Work Cat 🐱Cat_Filter
Remote_Work Sleep 😴Nap
Remote_Work Meeting 📹Zoom
Work Coffee 🔥Productivity
Work Work 💀Burnout
Sleep Sleep 🛌Hibernate
Sleep Computer 🛌Hibernate
Sleep Deadline 😱Nightmare
Sleep Bug 😱Nightmare
Sleep Team 🌎Timezone
Timezone Time 🌞DST Twice a year, every test fails.
Timezone Bug 🌞DST
Timezone Meeting 🌙Overtime
Time Clock 🌎Timezone
Clock Clock 🌎Timezone
Clock Developer 🍅Pomodoro
Pomodoro Bug 🍅Ketchup
Time Travel 🌎Timezone
Internet Timezone ✈️Travel
Time Machine_Learning 🔮Prediction
Idea Computer 🎮Game
Computer Electricity 🔋Battery
Battery Time 🪫Low_Battery
Low_Battery Deadline 🫠Panic
Time Bug ✨Feature
Time Stress 💀Burnout
Time Stress 💀Burnout
Time Burnout 🌱Grass
Time Friday 🏖️Weekend
Weekend Developer 🛠️Side_Project
Weekend Weekend 🏝️Vacation
Vacation Developer 📴Offline
Vacation Outage 📟On_Call
Vacation Manager ❌Denied
Grass Grass 🌳Tree
Grass Internet 🌱Virtual_Grass Technically, you touched it.
Grass Computer 🌱Virtual_Grass
Grass Goat_Farmer 🐐Goat
Goat Goat 🐐Herd
Goat Developer 🏅GOAT
Goat AI 🐐GoatGPT
Goat_Farmer GitHub 🌱Fork
GitHub GitHub 🌱Fork
Fork GitHub 📬Pull_Request
Fork Fork 🍴Cutlery
Git Bug 🔙Revert
Commit Commit 📜History
Commit Bug 🔙Revert
Revert Revert 🔀Git_Crisis
Commit Deadline 🔥WIP Future me knows what this means.
Commit Friday 🧨YOLO
Git Deadline 🧨Force_Push
Force_Push Team 🫵Blame
Branch Git 🔀Merge
Merge Bug 💥Merge_Conflict
Merge Friday 🚨Outage
Merge_Conflict Team 🥊Debate
Merge_Conflict AI 🧨Force_Push
Merge_Conflict Developer 😰Stress
Merge_Conflict Merge_Conflict 👾This_Game
Pull_Request Pull_Request 🚦Review_Queue
Pull_Request Time 🪦Stale
Code_Review Time 🪦Stale
Code_Review Code_Review 🔍Nitpick Could you move this comma 2px to the left?
Nitpick Time 🪦Stale
LGTM Friday 🚨Outage
LGTM Bug 🐞Regression
GitHub AI 🧑‍✈️Copilot
Copilot Developer 🧑‍✈️Pilot
Pilot Bug 💥Crash
Pilot AI ✈️Autopilot
Copilot Copilot ✈️Autopilot
Autopilot Bug 💥Crash
ChatGPT Developer 🎸Vibe_Coding
AI Program 🎸Vibe_Coding
Vibe_Coding Deadline 📦MVP
Vibe_Coding Production 🔥Incident
Vibe_Coding Bug 📝Prompt
Vibe_Coding Time 💳Tech_Debt
Vibe_Coding Manager 🧢CEO
Vibe_Coding Vibe_Coding 🪩Hackathon
Developer Weekend 🛠️Side_Project
Team Coffee 🪩Hackathon
Startup Weekend 🪩Hackathon
Hackathon Idea 📦MVP
Hackathon Deadline 🍕Pizza
Pizza Team 👯Pair_Programming
Pizza Pizza 🧩Microservices
Pizza Company 🏆Employee_Appreciation Your raise has pepperoni on it.
Company Money 💵Salary
Company Company 🤝Merger
Merger Team 📉Layoffs
Layoffs Time 💼Job_Hunt
Job_Hunt Developer 🧩LeetCode
Algorithm Developer 💻Code
Algorithm LinkedIn 🧩LeetCode
LeetCode Time 🏋️Grinding
LeetCode Human 💼Interview
Interview Interview 🧩Whiteboard
Interview Bug ❌Rejected
Interview Algorithm 🌲Binary_Tree
Interview AI 🧑‍✈️Copilot
Interview Deadline 😰Stress
Interview Experience 📨Offer
Offer Money 💵Salary
Offer Offer 🤝Negotiation
Rejected LinkedIn 🙏Humbled
LinkedIn Coffee 📝Post
Post AI 🙏Humbled
Post Developer 🧵Thread
Thread Thread 🏁Race_Condition The punchline arrived first.
Thread Bug 🔒Deadlock
Deadlock Time ♾️Eternity
Race_Condition Time ⏱️Heisenbug
Heisenbug Test 🫥Vanished
Developer Test 🕵️QA
Test Time 🥐Flaky_Test
Flaky_Test Flaky_Test ✅Passed
Flaky_Test Developer 🔁Retry
Retry Retry ♾️Infinite_Loop
Infinite_Loop Time ♾️Eternity
Recursion Recursion 📚Stack_Overflow
Stack_Overflow Stack_Overflow 🔒Closed_Duplicate
Stack_Overflow AI 💬ChatGPT
Stack_Overflow Bug 📋Copy_Paste
Stack_Overflow Team 🔒Closed_Duplicate
Stack_Overflow Time 🪦Outdated
Stack_Overflow Human ❓Question
Question Question 🔒Closed_Duplicate
Question AI 🦄Hallucination
Question Developer 🌐Google
Question Rubber_Duck 💡Idea
Rubber_Duck Rubber_Duck 🐥Duckling
Rubber_Duck Water 🛁Bathtub
Cloud Time 🌧️Rain
Rain Rain 💧Water
Water Computer 💥Crash
Water Coffee 🧋Decaf
Water Bug 🧼Clean_Code
Clean_Code Time 🦕Legacy
Clean_Code Deadline 🍝Spaghetti
Clean_Code Developer 🧹Refactor
Spaghetti Coffee 🍝Italian_Startup
Spaghetti Spaghetti 🍲Lasagna_Code Now with architectural layers.
Spaghetti Developer 🧹Refactor
Spaghetti AI 🍝Copypasta
Spaghetti Logic 🧩Puzzle
Spaghetti Startup 🇮🇹Italian_Startup
Refactor Refactor 🔄Rewrite
Rewrite Rust 🦀Evangelist
Rewrite Time 💳Tech_Debt
Code Rust 🦺Memory_Safety
Code Test 🧪Test
Code Review 👀Code_Review
Manager Code 👀Review
Code Sleep 💭Dream
Code Internet 🌍Website
Code Meeting 👀Code_Review
Code Burnout 🍝Spaghetti
Code Friday 🧨YOLO
Friday Production 🚨Outage
Production Bug 🔥Incident
Production Human 👤User
Production Test 🧨YOLO
Production Production 🪞Staging
Staging Bug 🤷Works_Locally
Bug Computer 🤷Works_Locally
Works_Locally Docker 📦Container
Works_Locally Manager 😰Stress
Works_Locally Team 🥊Debate
Works_Locally Production 🚨Outage
Cloud Money 🧾Bill
Cloud Rain 🌩️Storm
Cloud Electricity 🌩️Storm
Storm Server 🚨Outage
Power_Cut Server 🚨Outage
Power_Cut Coffee 🧊Cold_Brew
Cold_Brew Developer 🦸10x_Developer
Coffee Friday 🍸Happy_Hour
Coffee Money 🥛Latte
Coffee Internet 📡WiFi
WiFi Time ⌛Timeout
WiFi Human 🔑Password
Password Time 🫥Forgot_Password
Password Password 🔑Password123
Password123 Manager 🔐Security_Training
Forgot_Password Email 🔁Reset
Reset Password 📜Password_History Can't reuse any of the last 400 passwords.
Password_History Human 😰Stress
Game AI 👾NPC
NPC Meeting 👔Manager
Game Time 🌀Doomscroll
Game Coffee 🪩Hackathon
Game Meeting 🎮Multiplayer
Game Human 🕹️Player
Game Website 🕹️Browser_Game
Game Friday 🏖️Weekend
Game Deadline 🐛Early_Access
Game Money 💰Microtransactions
Game Startup 💰Microtransactions
Game Logic 🧩Puzzle
Game Algorithm 🎲RNG
RNG Bug 🥐Flaky_Test
Game Burnout 🐐Goat_Simulator
Game Goat 🎮Goat_Simulator
Meeting Developer 🫥Zoned_Out Camera on. Soul elsewhere.
Developer Developer 👯Pair_Programming
Meeting Code 💸Opportunity_Cost That was a very expensive semicolon.
Meeting Human 🎭Corporate_Cosplay Pretend you understood the roadmap.
Meeting Logic ✉️Email Finally, a sensible decision.
Meeting Electricity 🔌Power_Cut Nature has ended the call.
Meeting Friday 🦹Villain_Origin The invite says 5:59 PM.
Meeting Automation 🤖Note_Taker Six bots and no attendees.
Meeting Idea 📅Follow-up Let's circle back to circling back.
Meeting Brain 🫠Brain_Fog
Meeting Math 💸Opportunity_Cost
Meeting Experience 🔇Mute
Meeting Deadline 📅Follow-up
Meeting Internet 📹Zoom
Meeting Computer 📹Zoom
Meeting Timezone 🌙Overtime
Meeting Startup 📈Pitch_Deck
Manager Logic 🦄Miracle
Manager AI 📉Layoffs
Manager Idea 📈Pitch_Deck
Manager Time 🪜Bureaucracy
Manager Computer 📊Spreadsheet The world's most deployed database.
Manager Meeting 📅Follow-up
Manager Brain 📋Strategy
Manager Team 📆Meeting
Manager Code 👀Review
Manager Coffee 🎯KPI Now tracking sips per sprint.
Manager Automation 📊Dashboard Nobody scrolls below the first chart.
Manager Stress 📣All_Hands
Manager Experience 👴Director
Manager Friday 📆Meeting
Manager Developer 📆Meeting
Manager Power 🧢CEO
Manager Math 🎯KPI
Manager Intern 🫵Blame
Intern Intern 🏢Consultancy
Intern Electricity 🔌Power_Cut
Intern Brain 💡Idea
Intern Logic 🧪Test
Intern Time 🎓Experience
Intern Deadline 📋Copy_Paste
Intern Experience 🧑‍💻Developer
Intern Team 👯Pair_Programming
Intern Startup 🧢CTO Equity paid in exposure.
Intern Computer 🧑‍💻Developer
Intern Friday 🚨Outage
Intern Senior 🧑‍🏫Mentor
Intern Money 🔎Missing
Intern Production 🚨Outage
Senior Senior 🏛️Architecture_Board No decision survived the meeting.
Senior Logic 🏛️Architecture
Senior Deadline 🏝️Vacation
Senior Code 🧹Refactor
Senior Human 🧑‍🏫Mentor
Senior Manager 🥊Debate
Senior Electricity 🔋Power
Senior AI 👀Code_Review
Senior Coffee 🧙Wizard
Senior Idea 🏗️Overengineering
Senior Startup 🧢CTO
Senior Stress 🐐Goat_Farmer
Senior Experience 👴Architect
Senior Developer 🤡Impostor_Syndrome
Startup Startup 🫧Bubble
Startup Logic 🤑Profit
Startup Electricity 🧾Bill
Startup AI 🎁Wrapper
Startup Idea 🔥Pivot
Startup Math 📉Runway How long until the free credits expire?
Startup Experience 🧑‍🏫Mentor
Startup Automation 💸SaaS
Startup Team 🧑‍🤝‍🧑Co-founders
Startup Brain 📋Strategy
Startup Computer 💻Laptop
Startup Burnout 🏚️Failed_Startup
Startup Friday 🍕Pizza
Startup Internet 💸SaaS
Startup Meeting 📈Pitch_Deck
Startup Deadline 📦MVP
Startup Stress 🔥Pivot
Startup Algorithm 🔍Google
Time Company 🏦Enterprise
Company Deadline 🌙Overtime
Company Logic 📊Spreadsheet
Company Idea 🪜Bureaucracy
Company Electricity 🧾Bill
Company Brain 📋Strategy
Company Internet 🌍Website
Company Human 💼Work
Company Team 🏢Department
Company Developer 💵Salary
Company Meeting 📣All_Hands
Company Experience 🏦Enterprise
Company Robot 📉Layoffs
Stress Logic 🧘Meditation
Stress Electricity ⚡Caffeine
Stress Human 😰Stress
Stress Brain 🫠Brain_Fog
Stress Stress 💀Burnout
Stress Math 🎲Estimate
Stress Deadline 🫠Panic
Stress Team 🥊Debate
Stress Experience 🧘Meditation
Stress Idea 💭Overthinking
Stress Computer 💥Crash
Stress Automation 📟On_Call
Stress Friday 🍸Happy_Hour
Stress Burnout 🏝️Vacation
Burnout Burnout 🐐Goat_Farmer
Burnout Human 🛌Sleep
Burnout Logic 🏝️Vacation
Burnout Electricity 🪫Low_Battery
Burnout AI 📉Layoffs
Burnout Brain 🫠Brain_Fog
Burnout Idea ✉️Resignation
Burnout Team 📉Attrition
Burnout Manager 🍕Pizza
Burnout Coffee 🧋Decaf
Burnout Experience 🧘Touch_Grass
Burnout Developer 🌱Grass
Burnout Deadline ✉️Resignation
Burnout Meeting 🎭Corporate_Cosplay
Burnout Computer 📴Offline
Burnout Friday 🏖️Weekend
Friday Friday 🏖️Weekend
Friday Human 🍸Happy_Hour
Friday Logic 📴Offline
Friday Electricity 🔌Power_Cut
Friday Developer 🧨YOLO
Friday Team 🍸Happy_Hour
Friday Computer 🚢Deploy
Friday Idea 🛠️Side_Project
Friday Deadline 🚢Deploy
Friday Experience 📴Offline
Friday Automation 🚨Outage
Friday Brain 🏖️Weekend
Friday AI 📢Spam
Friday Robot 🚢Deploy
Friday Code 🧨YOLO
Electricity Electricity 🔋Power
Data_Center Electricity 🧾Bill
Data_Center Logic ☁️Cloud
Data_Center Human 🧑‍💻Sysadmin
Data_Center Time 🧾Bill
Data_Center Power 🔥Heat
Data_Center Data_Center ☁️Cloud
Data_Center Computer 🗄️Server
Data_Center Automation ☸️Kubernetes
Data_Center Deadline 🔥Incident
Data_Center Team ♾️DevOps
Data_Center Startup 🪦Bankruptcy
Data_Center Math 📊Statistics
Computer Sleep 🛌Hibernate
Computer Clock 🧠CPU
Computer Engineer 🧑‍💻Developer
Computer Robot 🤖AI
Computer Lightbulb 💻Laptop
Computer Power_Cut 🫠Data_Loss
Computer Scientist 🐍Python
Computer Side_Project 🎮Game
Computer Wisdom 🧙Wizard
Computer Heat 🌬️Fan The laptop is cleared for takeoff.
Computer Recursion 📚Stack_Overflow
Computer Boolean 🔀Binary
Computer Formula 🧮Calculator
Computer Calculator 📊Spreadsheet
Computer Statistics 📊Data
Computer Automation 🤖Robot
Code Startup 📦MVP
Code Company 🦕Legacy
Code Intern 🐛Bug
Code Friday 🧨YOLO
Code Burnout 🍝Spaghetti
Code Circuit 🧩Firmware
Code Plan 🏛️Architecture
Code Robot 🤖AI
Code Side_Project 🏗️WIP
Code Brainstorm 💭Pseudocode
Code Recursion 📚Stack_Overflow
Code Clock ⏱️Timer
Code Engineer 🧑‍💻Developer
Code Boolean 🔀If_Else
Code Big_O 🚀Optimization
Code Heat 🧨Hotfix
Code Power_Cut 🫠Data_Loss
Code Shortcut 📋Copy_Paste
Clock Logic ⏱️Timer
Clock Human ⏰Alarm
Clock Electricity ⏰Alarm
Clock Deadline 🧨Countdown
Clock Automation 🗓️Cron
Clock Algorithm ⏱️Timer
Clock Brain 🌎Timezone
Clock Team 🌎Timezone
Clock Developer 🍅Pomodoro
Cron Cron 🏁Race_Condition
Cron Electricity 🤖Robot
Cron Logic 📜Script
Cron Human 📟On_Call
Cron Time 🌞DST
Power_Cut Time 🪫Low_Battery
Power_Cut Human 🕯️Candle
Power_Cut Logic 💾Backup
Power_Cut Electricity 🔄Reboot
Power_Cut Power_Cut 🌑Blackout
Power_Cut Deadline 🫠Panic
Power_Cut Internet 📴Offline
Power_Cut Team 🏖️Weekend
Logic Recursion 📚Stack_Overflow
Recursion Time ♾️Eternity
Recursion Human 💭Overthinking
Recursion Electricity 🔁Infinite_Loop
Recursion Brain 💭Overthinking
Recursion Algorithm 🌲Binary_Tree
Boolean Boolean 🔀Binary
Boolean Human 🤥Lie
Boolean Time 🔁Toggle
Boolean Logic 🔌Logic_Gate
Boolean Electricity 🔌Logic_Gate
Boolean Math 🔀Binary
Boolean Idea 💡Lightbulb
Boolean Brain 🤔Decision
Side_Project Side_Project 🪦Abandonware
Side_Project Logic 📦MVP
Side_Project Human 🧑‍💻Developer
Side_Project Idea 🕳️Rabbit_Hole
Side_Project Developer 🦸Indie_Hacker
Side_Project Electricity 🔥Hustle
Side_Project Team 🚀Startup
Side_Project Internet 🐙GitHub
Side_Project Experience 🗂️Portfolio
Side_Project Startup 💸SaaS
Side_Project Friday 🪩Hackathon
Side_Project AI 🎁Wrapper
Side_Project Automation 💸SaaS
Side_Project Coffee 😳Insomnia
Lightbulb Human 💡Idea
Lightbulb Logic 🔁Toggle
Lightbulb Electricity 🔥Heat
Lightbulb Time 🌑Dark_Mode
Lightbulb Lightbulb 🌞Light_Mode
Lightbulb Deadline 💀Burnout
Lightbulb Developer 🌑Dark_Mode
Dark_Mode Light_Mode 🥊Debate
Dark_Mode Developer 🦸10x_Developer
Light_Mode Developer 😎Sunglasses
Light_Mode Time 🌑Dark_Mode
Light_Mode Human 😎Sunglasses
Spreadsheet Database 🟩Airtable
Spreadsheet Developer 🫠Panic
Spreadsheet Time 🦕Legacy
Spreadsheet Startup 📉Runway
Spreadsheet Code 📈Excel
Excel Bug 📆Date Everything is a date. Even your name.
Excel Code 📜VBA
VBA Developer 🐐Goat_Farmer
Email Resignation 🏖️Vacation
Resignation Manager 💵Counteroffer
Counteroffer Logic 🏖️Vacation
Counteroffer Time 🪤Trap
Trap Developer 🐛Bug
Mentor Time 🧙Senior
Mentor Developer 🧙Wisdom
Mentor AI 💬Chatbot
Mentor Intern 🧑‍💻Developer
Portfolio Internet 🌍Website
Portfolio Developer 💼Job_Hunt
Laptop Heat 🌬️Fan
Fan Developer ⭐Star
Fan Fan 🌩️Storm
Alarm Human 😴Snooze
Snooze Time ⏰Alarm
Snooze Deadline 🫠Panic
Dream Startup 🦄Unicorn
Dream Time 🌅Morning
Dream Deadline 😱Nightmare
Dream AI 🦄Hallucination
Internet Electricity 📡WiFi
Internet Brain 💬ChatGPT
Internet Deadline ⌛Timeout
Internet Idea 🚀Startup
Internet Automation 🤖Bot
Bot Bot 🕸️Dead_Internet
Bot Human 🧩Captcha
Bot Internet 📢Spam
Internet Math ₿Crypto
Internet Algorithm 🔎Search
Internet Logic_Gate 📡Protocol
Internet Company 🌍Website
Internet Experience 💼LinkedIn
Internet Robot 🤖Bot
Internet Coffee 📡WiFi
Developer Ghost 👻Ghosting
Human Silence 👻Ghost
Ghosting Job_Hunt ❌Rejected
Ghosting Developer 💔Heartbreak
Bankruptcy LinkedIn 🙏Humbled
Bankruptcy Startup 🔥Pivot
Bankruptcy Money 💰VC
Escape Vim ⌨️Terminal
Escape Developer 🏖️Vacation
Escape Escape 📴Offline
Doomscroll Sleep 😳Insomnia
Doomscroll Time 💀Burnout
Doomscroll Developer 🤡Impostor_Syndrome
Graveyard Startup 🪦Abandonware
Graveyard Code 🦕Legacy
Graveyard Human 👻Ghost
Skipped Test 🧨YOLO
Skipped Deadline 🐛Bug
Skipped Meeting 🔥Productivity
Spam Email 📢Spam
Spam Time 🗑️Trash
Trash Developer 🧹Refactor
Trash Coffee 🧋Decaf
Spam AI 💼LinkedIn
Instagram Developer 📢Influencer
Instagram Video 📱Shorts
Instagram Time 🌀Doomscroll
YouTube Code 🎥Tutorial
YouTube Deadline 📱Shorts
YouTube Time 🕳️Rabbit_Hole
YouTube Subscription 🍿Netflix
Netflix Time 🌀Doomscroll
Netflix Sleep 😴Nap
Netflix Developer 🧩Microservices
Shorts Time 🌀Doomscroll
Shorts Shorts 🎵TikTok
TikTok Developer 📢Influencer
TikTok Time 🌀Doomscroll
Bubble Time 🪦Bankruptcy
Bubble Money ₿Crypto
Bounty Developer 💵Money
Bounty Bug 🩹Fix
Token_Bill Startup 🪦Bankruptcy
Token_Bill AI 🚦Rate_Limit
Token_Bill Manager 😰Stress
Red_Pill Human 🧙Wisdom
Red_Pill Computer 🧮Matrix
Cutlery Spaghetti 🌱Fork
Cutlery Code 🌱Fork
Vanished Bug ⏱️Heisenbug
Vanished Money 🧾Bill
Microtransactions Human 💵Money
Microtransactions Game 🤑Profit
Zoned_Out Manager 🗣️You're_Muted
Zoned_Out Time 😴Nap
Corporate_Cosplay LinkedIn 🙏Humbled
Corporate_Cosplay Time 💀Burnout
Villain_Origin Developer 👔Manager
Villain_Origin Time 🦹CEO
Opportunity_Cost Manager 📊Spreadsheet
Opportunity_Cost Time 💵Money
Miracle Developer 🧘Touch_Grass
Miracle Test ✅Passed
Missing Code 🚧404
Missing Money 🧾Bill
Architecture_Board Time 🪜Bureaucracy
Architecture_Board Idea 🏗️Overengineering
Architecture Code 🧩Microservices
Architecture Developer 👴Architect
Runway Time 🪦Bankruptcy
Runway VC 💵Money
Failed_Startup Experience 🧑‍🏫Mentor
Failed_Startup LinkedIn 📢Influencer
Meditation Human 🧘Touch_Grass
Meditation Developer 🧙Wisdom
Attrition Manager 🍕Pizza
Attrition Time 💼Job_Hunt
If_Else If_Else 🍝Spaghetti
If_Else Code 🔀Branch
Countdown Time ⏰Deadline
Countdown Code 🚢Deploy
Candle Time 🌑Dark_Mode
Candle Developer 💡Idea
Reboot Bug 🩹Fix
Reboot Computer ▶️Runtime
Lie Developer 🤷Works_Locally
Lie Manager 🎲Estimate
Toggle Feature 🚢Deploy
Toggle Lightbulb 🌑Dark_Mode
Hustle Time 💀Burnout
Hustle LinkedIn 📢Influencer
Sunglasses Computer 🌑Dark_Mode
Sunglasses Developer 🦸10x_Developer
Date Time 🌎Timezone
Date Internet 🔥Tinder
Rent Salary 🪦Bankruptcy
Rent Time 🧾Bill
Taxes Money 🧾Bill
Taxes Startup 📊Spreadsheet
Intern LinkedIn 🎭LARP Staff engineer since Tuesday. Joined on Wednesday.
Human Startup 🎭LARP
Corporate_Cosplay Developer 🎭LARP
LARP Startup 🧢Founder_Mode Bought the vest. Still looking for a problem.
LARP Developer 🕶️Tech_Bro Mechanical keyboard. Zero commits.
LARP CEO 🧢Founder_Mode
LARP Senior 🧢Cap
LARP Experience 🧢Cap The résumé says ten years of a two-year-old framework.
LARP LARP 🎭Corporate_Cosplay
LARP LinkedIn 🧵Build_in_Public Day 83 of choosing a domain name.
LARP GitHub 🟩Contribution_Art All green. All README edits.
LARP AI 🧠AI_Expert Watched half a podcast at 2x.
LARP Meeting 🎭Corporate_Cosplay
LARP Time 🤥Lie
LARP Logic 🕵️Receipts
LARP Coffee 🍵Matcha
LARP Internet 🪤Ragebait
Cap GitHub 🕵️Receipts
Cap Logic 🕵️Receipts Screenshots outrank vibes.
Cap Cap 🧢Double_Cap
Double_Cap Logic 🕵️Receipts
Receipts Cap 🫡No_Cap
Receipts GitHub 📜Commit_History
Commit_History Logic 🫡No_Cap The tests actually ran.
Receipts LARP 📉Aura_Loss
Receipts Internet 📚Lore
Receipts Manager 💵Salary
No_Cap Code ✅Passed
No_Cap Developer 🗿Based
Founder_Mode Time 💀Burnout
Founder_Mode Developer 🛌996 Calendar has left the labor market.
996 Time 💀Burnout
996 Coffee 🥤Energy_Drink
Founder_Mode AI 🎁Wrapper
Founder_Mode Money 🦄Unicorn
Founder_Mode LinkedIn 🧵Build_in_Public
Founder_Mode Meeting 🎭LARP
Founder_Mode Founder_Mode 🥊Ego_Clash
Ego_Clash Team 🌱Fork
Founder_Mode Idea 🦄Delulu
Idea Startup 🦄Delulu Already planning the IPO. No repo yet.
Delulu Money 💰VC
Delulu Time 🌈Manifesting
Delulu AI 🦄Hallucination
Delulu Developer 🦸10x_Developer
Delulu LinkedIn 🧢Founder_Mode
Delulu Delulu 💫Solulu
Solulu Code 🩹Fix
Manifesting Startup 🦄Unicorn
Manifesting Money 📨Offer
Tech_Bro Coffee 🍵Matcha
Tech_Bro LinkedIn 🧢Founder_Mode
Tech_Bro AI 🧠AI_Expert
Tech_Bro Internet 🐦Tech_Twitter
Developer Social_Media 🐦Tech_Twitter
Tech_Twitter Opinion 🪤Ragebait
Tech_Twitter Rust 🥊Debate
Tech_Twitter Developer 💬Hot_Take
Tech_Twitter Startup 🧵Build_in_Public
Tech_Twitter Time 🌀Doomscroll
Tech_Twitter AI 🫗AI_Slop
Tech_Twitter Tech_Twitter 🫧Echo_Chamber
Echo_Chamber Human 💬Opinion
Opinion Internet 💬Hot_Take
Hot_Take Internet 🪤Ragebait 400 replies. Nobody read past the title.
Hot_Take Developer 🗿Based
Ragebait Developer 😤Crashout
Ragebait Time 🌀Doomscroll
Ragebait LinkedIn 📈Engagement
Ragebait AI 🫗AI_Slop
Ragebait Ragebait 🫧Echo_Chamber
Engagement Money 💰Monetization
Monetization Game 💰Microtransactions
Build_in_Public GitHub 🟩Contribution_Art
Build_in_Public LinkedIn 📢Influencer
Build_in_Public Time 👻Ghosting
Build_in_Public Money 💵MRR
MRR Startup 🤑Profit
MRR LARP 🧢Cap
Contribution_Art Developer 🎨Aura_Farming
Contribution_Art Time 📜Commit_History
AI_Expert Code 🎸Vibe_Coding
AI_Expert AI 🫗AI_Slop
AI_Expert LinkedIn 📢Influencer
AI_Expert Question 🦄Hallucination
AI Social_Media 🫗AI_Slop Six fingers. Seven bullet points. Zero sauce.
AI Tutorial 🫗AI_Slop
AI_Slop Internet 🕸️Dead_Internet
AI_Slop LinkedIn 🙏Humbled
AI_Slop Time 🧠Brainrot
AI_Slop AI_Slop 🏭Slop_Factory
Slop_Factory Money 💰Monetization
Slop_Factory Internet 🕸️Dead_Internet
AI_Slop Code 🍝Spaghetti
AI_Slop Human 🤖Clanker
AI Robot 🤖Clanker
Clanker Developer 🤖Copilot
Clanker Clanker 🦾AGI
Clanker Coffee 🟩GPU
Clanker Human 😤Crashout
Clanker Meeting 🤖Note_Taker
Clanker Job_Hunt 📉Layoffs
AI Prompt 🪙Tokens
Prompt Prompt 🪙Tokens
Tokens Agent 📈Tokenmaxxing Number one on the leaderboard. Number one on the invoice.
Tokens Tokens 📈Tokenmaxxing
Tokens Time 🧾Token_Bill
Tokens Money 🧾Token_Bill
Tokens AI 🪟Context_Window
Context_Window Time 🫥Amnesia
Amnesia AI 🦄Hallucination
Context_Window Tokens 🗜️Compaction
Compaction AI 🫥Amnesia
Tokenmaxxing Startup 🪦Bankruptcy
Tokenmaxxing Manager 🎯KPI
Tokenmaxxing Agent 🐝Swarm
Tokenmaxxing Time 🧾Token_Bill
Tokenmaxxing LinkedIn 🎨Aura_Farming
Developer Power_Cut 📉Aura_Loss
Developer Experience 🧙Senior
Senior Senior 🏛️Architecture_Board
Developer Wisdom ✨Aura Pushes to main. CI goes green.
Developer Miracle ✨Aura
Aura Aura 🎨Aura_Farming Merged onstage without looking at the diff.
Aura LinkedIn 🎨Aura_Farming
Aura Internet 🎨Aura_Farming
Aura Developer 🗿Based
Aura Meeting 📉Aura_Loss
Aura Bug 📉Aura_Loss You were screen sharing.
Aura LARP 📉Aura_Loss
Aura Deadline 🔒Locked_In
Aura Coffee 🔒Locked_In
Aura Human 😎Rizz
Aura_Farming Time ✨Aura
Aura_Farming Bug 📉Aura_Loss
Aura_Farming GitHub 🟩Contribution_Art
Aura_Farming LinkedIn 📢Influencer
Aura_Farming Grass 🐐Goat_Farmer
Aura_Loss Time 🔥Comeback_Arc
Aura_Loss Aura_Loss 😤Crashout
Aura_Loss LinkedIn 👻Ghosting
Rizz Developer 💘Pair_Programming
Rizz Internet 🔥Tinder
Rizz AI 💌AI_Girlfriend
Rizz Bug 📉Aura_Loss
Rizz Meeting 😬Cringe
Cringe Time 📚Lore
Cringe Cringe 🧠Brainrot
Lore Time 📖Deep_Lore
Deep_Lore Developer 🧙Wizard
Lore Developer 🦕Legacy
Lore GitHub 📜Commit_History
Lore Bug 🧬Canon_Event Every engineer drops a table once.
Lore Human 🧍Main_Character
Main_Character Team 👾NPC
Main_Character Startup 🧢Founder_Mode
Main_Character Bug 🧬Canon_Event
Main_Character Game 🗺️Side_Quest
Side_Quest Time 🕳️Rabbit_Hole
Side_Quest Developer 🛠️Side_Project
Canon_Event Time 📚Lore
Canon_Event Developer 🎓Experience
Canon_Event Intern 🚨Outage
Intern Outage 🧬Canon_Event
Intern Bug 🫵Blame
Intern GitHub 🧬Canon_Event
Coffee Focus 🔒Locked_In
Logic Focus 🔢Algorithm
Brain Coffee ⚡Caffeine
Developer Deadline ☕Coffee
Brain Logic 🧠Reason
Brain Power 🔋Power
Brain Time 🎓Experience
Brain Coffee ⚡Caffeine
Brain Caffeine 🎯Focus
Focus Time 🔒Locked_In Six hours. One missing bracket.
Focus Deadline 🔒Locked_In
Focus Internet 🌀Doomscroll
Locked_In Developer 🦸10x_Developer
Locked_In Code 🍳Let_Him_Cook
Locked_In Meeting 😤Crashout
Locked_In Time 🔥Productivity
Locked_In Locked_In 🧘Flow_State
Flow_State Meeting 😤Crashout
Flow_State Code 🧼Clean_Code
Let_Him_Cook Bug 🍳Cooked The build is red and the client is here.
Let_Him_Cook Time 🍽️Ate
Let_Him_Cook Developer 🦸10x_Developer
Ate GitHub ⭐Star
Ate Bug 🍳Cooked
Ate Ate 💅Slay
Slay Developer ✨Aura
Deadline Bug ✨Feature
Deadline Heat 🍳Cooked
Developer Heat 🍳Cooked
Cooked Developer 💀Burnout
Cooked Cooked 🔥Deep_Fried
Deep_Fried Internet 🧠Brainrot
Cooked Deadline 😤Crashout
Cooked Time 🔥Comeback_Arc
Cooked AI 🎸Vibe_Coding
Crashout Time 🧘Touch_Grass
Crashout GitHub 🧨Force_Push
Crashout Manager ✉️Resignation
Crashout Developer 😡Rage_Quit
Crashout LinkedIn 🙏Humbled
Rage_Quit Time 🔥Comeback_Arc
Comeback_Arc Developer 🔒Locked_In
Comeback_Arc Time ✨Aura
Comeback_Arc LinkedIn 📝Post
Doomscroll Brain 🧠Brainrot One more short and then I'll fix prod.
Doomscroll Doomscroll 🧠Brainrot
Brain Internet 🧠Brainrot
Brainrot Brainrot 🫴67 The sprint estimate is six… seven?
Brainrot AI 🫗AI_Slop
Brainrot Developer 🎸Vibe_Coding
Brainrot Coffee 🔥Deep_Fried
Brainrot Grass 🧘Touch_Grass
Brainrot Time 👴Unc
Brainrot Math 🫴67
67 Math 🧮Calculator
67 Deadline 🎲Estimate
67 Senior 👴Unc
Unc Code 🦕Legacy
Unc Java 🏦Enterprise
Unc Developer 🧙Senior
Unc Brainrot 😬Cringe
Senior Time 👴Architect
Manager LinkedIn 🍩Glazing
Glazing Manager 🪜Promotion
Glazing LinkedIn 🙏Humbled
Glazing AI 🤝Sycophancy You're absolutely right to ask that.
Sycophancy AI 🍩Glazing
Promotion Developer 🧙Senior
Promotion Manager 👴Director
Matcha Developer 🎭Performative_Male
Performative_Male Internet 🎭LARP
Performative_Male Coffee 🍵Matcha
Matcha Time 🍵Tea
Tea Internet 📚Lore
Tea Meeting 💬Gossip
Gossip Time 📚Lore
Based Based ✨Aura
Based LARP 😬Cringe
Based Internet 💬Hot_Take`;
for (const row of rows.split("\n")) {
  const [a, b, out, ...desc] = row.split(" "),
    [icon, ...name] = [...new Intl.Segmenter().segment(out)].map(
      (s) => s.segment,
    );
  add(
    ...[a, b, name.join("").replace(/^\uFE0F/, "")].map((x) =>
      x.replaceAll("_", " "),
    ),
    icon,
    desc.join(" "),
  );
}
const families = [
  [
    "Developer Senior Intern Architect Manager CEO Wizard Influencer User Sysadmin QA Scientist Evangelist Robot Copilot",
    "Coffee:Productivity Deadline:Stress Meeting:Burnout Bug:Ticket Idea:Side_Project Team:Company LinkedIn:Humbled Friday:Weekend AI:Prompt Time:Experience Stress:Sleep Money:Salary Grass:Touch_Grass GitHub:Star Internet:Social_Media Dream:Goat_Farmer Burnout:Goat_Farmer Jira:Backlog Code:Program Deploy:On_Call",
  ],
  [
    "JavaScript TypeScript Python Rust Java C C++ Bash HTML CSS React Node.js SQL Next.js Linux Docker Kubernetes Django Spring Git Redis Postgres MongoDB Pandas NumPy Flexbox Grid Lambda AWS GitHub",
    "Developer:Code Senior:Code_Review Intern:Tutorial Human:Developer Team:Git Deadline:Spaghetti Time:Legacy Bug:Stack_Overflow Idea:Side_Project AI:Copilot Coffee:Code Website:Full_Stack Logic:Algorithm Docs:README Tutorial:Tutorial_Hell Google:Stack_Overflow GitHub:Open_Source Company:Enterprise Influencer:Evangelist LinkedIn:Influencer Friday:Hotfix Startup:MVP Manager:Meeting Stress:Stack_Overflow Automation:Script",
  ],
  [
    "App Software Program Website Game API Backend Frontend Cloud Database SaaS MVP Side_Project Chat Browser Server Engine Script Chatbot Microservices Container",
    "Bug:Incident Deadline:Tech_Debt Time:Legacy AI:Wrapper Internet:Cloud Developer:Code Startup:MVP User:Feedback Team:GitHub Test:QA Git:Commit Money:Subscription Power:Server Docs:README Automation:CI/CD Deploy:Production Friday:Outage Stress:Timeout Fix:Hotfix Logic:Code",
  ],
  [
    "Outage Downtime Timeout Incident Bug Regression Segfault Data_Loss Merge_Conflict Infinite_Render 404 Tech_Debt Hotfix Spaghetti Legacy 10x_Bugs DNS Undefined Callback_Hell",
    "Manager:Meeting Developer:Fix Time:Postmortem Team:On_Call Friday:Ruined_Weekend Internet:Stack_Overflow Coffee:Overtime Senior:Hotfix User:Ticket AI:Hallucination Deadline:Stress Meeting:Postmortem Human:Stress Jira:Backlog Company:All_Hands",
  ],
  [
    "Meeting Standup Sprint Bureaucracy Planning_Poker All_Hands Deadline Overtime Jira Backlog Ticket Roadmap Agile",
    "Developer:Stress Team:Meeting Time:Overtime Manager:Meeting Coffee:Productivity Friday:Ruined_Weekend CEO:All_Hands Company:Enterprise Stress:Burnout Internet:Zoom AI:Automation LinkedIn:Influencer",
  ],
];
for (const [items, mapping] of families)
  for (const a of items.split(" "))
    for (const pair of mapping.split(" ")) {
      const [b, c] = pair.split(":");
      add(
        ...[a, b, c].map((x) => x.replaceAll("_", " ")),
        c === "Production" ? "🚢" : "😭",
      );
    }
// Cross-family interactions. Specific jokes always take priority.
const groups = {
  dev: "Developer Senior Engineer Intern Sysadmin Architect QA DevOps Pilot Scientist Wizard 10x_Developer Evangelist Game_Dev Goat_Farmer",
  org: "Company Enterprise Startup Team CEO Manager VC Factory Unicorn Bureaucracy",
  job: "Job_Hunt Interview LeetCode Offer Negotiation Whiteboard Salary Layoffs LinkedIn Work",
  talk: "Meeting Standup All_Hands Code_Review Nitpick Feedback Debate Review Chat Email Zoom Slack Discord",
  process:
    "Jira Agile Sprint Ticket Backlog Roadmap Planning_Poker Estimate Plan Deadline",
  ai: "AI AGI Agent Swarm ChatGPT Chatbot QuackGPT CatGPT Copilot Robot Neural_Net Machine_Learning Autopilot Cursor",
  lang: "Python JavaScript Java Rust C C++ TypeScript Bash SQL",
  web: "CSS HTML Flexbox Grid Tailwind Gradient Design Figma UX UI Frontend",
  lib: "React Next.js Node.js Spring Django NumPy Pandas npm Yarn Package",
  app: "App Game Website Software Program SaaS MVP API Side_Project Browser Chatbot Engine",
  data: "Data Database Redis MongoDB Postgres Replica Backup Analytics Big_Data",
  ops: "Server Cloud Kubernetes AWS Lambda Docker CI/CD Container Linux Data_Center",
  bad: "Bug Regression Incident Outage Downtime Crash DNS Timeout Race_Condition Segfault Deadlock Data_Loss Flaky_Test Merge_Conflict Memory_Leak Heisenbug",
  mess: "Spaghetti Tech_Debt Legacy Overengineering Callback_Hell Tutorial_Hell Dependency_Hell Infinite_Loop",
  rush: "Friday Deadline Overtime Panic Stress Hurry Sprint Hotfix Shortcut",
  slow: "Time Sleep Vacation Weekend Hibernate Eternity Nap",
  brew: "Coffee Caffeine Coffee_Machine Energy_Drink Latte Cold_Brew",
  craft: "Code Script Algorithm Logic Math Automation Test Circuit Computer",
  repo: "Git GitHub Commit Branch Pull_Request Merge Fork Revert",
  read: "Docs Documentation README Tutorial Stack_Overflow Question Google Search",
  mind: "Brain Human Experience Idea Wisdom Reason Dream Brainstorm",
  fund: "Power Electricity Battery Heat CPU GPU Circuit Logic_Gate",
  fun: "Cat Goat Goat_Farmer Rubber_Duck Duckling Octocat",
};
const extensions = {
  dev: "Full_Stack Cyborg Servant GOAT Player Mentor Indie_Hacker Engineer",
  org: "Italian_Startup Nvidia Purple_SaaS Wrapper CTO Director Department Consultancy Co-founders",
  job: "Humbled Training Grinding Security_Training Employee_Appreciation",
  talk: "Pair_Programming Silence Irony You're_Muted Follow-up",
  process:
    "Plan Feature Postmortem Pivot Pitch_Deck Review_Queue Denied Strategy KPI",
  ai: "Hallucination Prompt Singularity Prediction AI_Girlfriend GoatGPT Note_Taker",
  lang: "VBA Firmware Pseudocode",
  web: "Specificity IE11 Hooks Styled_Components Z_Index Web Dark_Mode Light_Mode",
  lib: "Jupyter Actions Test_Suite Runtime Deprecation",
  app: "Browser_Game Early_Access Arcade Multiplayer This_Game Goat_Simulator App_Store Container_Dating",
  data: "Statistics Spreadsheet Excel Dashboard Airtable",
  ops: "Uptime HTTPS Cron Tracking Rate_Limit Data_Center",
  bad: "Distributed_Bug Issue Failed NaN Power_Cut DST Git_Crisis Specificity_War Sticky_Keys Blackout",
  mess: "Abandonware Rabbit_Hole Class_Soup Lasagna_Code Copypasta Overengineering",
  rush: "Burnout Heartbreak Insomnia Nightmare Carpal_Tunnel YOLO Zoom_Fatigue Ruined_Weekend Brain_Fog",
  slow: "Slow Morning Touch_Grass Offline Silence Clock",
  brew: "GPU_Juice Happy_Hour",
  craft:
    "Big_O Calculator Memory_Safety Binary_Tree Lightbulb Boolean Formula Recursion Binary Puzzle Shortcut Reason Timer Optimization",
  repo: "History WIP Stale Star Fork Passed",
  read: "Outdated Closed_Duplicate Training",
  mind: "Plan Brainstorm Wisdom Overthinking Brain_Fog Decision",
  fund: "Heat Power_Cut Warm_Laptop Lightbulb Battery Data_Center",
  fun: "Cricket CryptoKitties Cat_Filter Herd Easter_Egg Ping_Pong Ketchup Bathtub Virtual_Grass",
};
for (const k in extensions) groups[k] += " " + extensions[k];
const interactions = `dev org Salary
dev job Interview
dev process Stress
dev bad Fix
dev mess Refactor
dev ai Vibe_Coding
dev talk Meeting
dev brew Productivity
dev slow Side_Project
dev repo Commit
dev read Copy_Paste
dev dev Pair_Programming
dev fun Rubber_Duck
dev rush Overtime
dev web Frontend
dev lang Code
dev ops DevOps
org org Merger
org process Bureaucracy
org talk All_Hands
org ai Layoffs
org brew Hustle
org fun Employee_Appreciation
org bad Postmortem
org app MVP
org data Analytics
org rush Overtime
org job Negotiation
org read Training
job job Interview
job talk Interview
job ai Prompt
job rush Stress
job craft Whiteboard
job lang LeetCode
job bad Rejected
job mess Rejected
job slow Humbled
talk talk Meeting
talk process Standup
talk brew Standup
talk rush You're_Muted
talk bad Postmortem
talk mess Blame
talk web Figma
talk repo Code_Review
talk fun Cat_Filter
talk slow Zoom_Fatigue
talk ai Chatbot
talk read Feedback
talk app Feedback
process process Backlog
process rush Deadline
process slow Stale
process mess Backlog
process ai Estimate
process bad Ticket
process brew Sprint
process repo Pull_Request
process read Outdated
ai ai Agent
ai lang Copilot
ai web Purple_SaaS
ai lib Vibe_Coding
ai app Wrapper
ai data Training
ai ops Token_Bill
ai bad Hallucination
ai mess Rewrite
ai rush Vibe_Coding
ai slow Singularity
ai craft Machine_Learning
ai read Hallucination
ai mind Prompt
ai fund GPU
ai fun QuackGPT
ai repo Copilot
ai brew GPU_Juice
lang lang Full_Stack
lang web Frontend
lang app Code
lang ops Backend
lang lib Program
lang data Backend
lang bad Stack_Overflow
lang mess Rewrite
lang rush Spaghetti
lang slow Legacy
lang brew Script
lang craft Program
lang repo Open_Source
lang read Tutorial
lang mind Developer
lang fund Runtime
lang fun Rubber_Duck
web web UI
web lib Frontend
web app Website
web data Analytics
web ops Deploy
web bad 404
web mess Class_Soup
web rush !important
web slow Outdated
web craft Frontend
web repo Website
web read Tutorial
web mind Design
web fun Cat_Filter
lib lib node_modules
lib app Full_Stack
lib ops Deploy
lib bad Dependency_Hell
lib rush Force_Install
lib slow Deprecation
lib repo Package
lib read Tutorial_Hell
lib craft Code
lib mind Side_Project
app app Microservices
app ops Deploy
app bad Incident
app mess Rewrite
app rush MVP
app slow Abandonware
app brew Hackathon
app repo Open_Source
app read README
app craft Software
app mind Side_Project
app fun Goat_Simulator
data data Replica
data ops Cloud
data bad Data_Loss
data rush Backup
data slow Backup
data craft Analytics
data mind Statistics
data repo History
data fund Data_Center
ops ops Overengineering
ops bad Outage
ops rush On_Call
ops slow Bill
ops brew DevOps
ops craft Automation
ops repo CI/CD
ops read Docs
ops fund Data_Center
ops mind DevOps
bad bad Incident
bad mess Regression
bad rush Ruined_Weekend
bad slow On_Call
bad brew Hotfix
bad craft Test
bad repo Revert
bad read Stack_Overflow
bad mind Panic
bad fund Crash
bad fun Rubber_Duck
mess mess Lasagna_Code
mess rush Tech_Debt
mess slow Legacy
mess brew Rewrite
mess craft Refactor
mess repo Merge_Conflict
mess read Outdated
mess mind Burnout
rush rush Burnout
rush slow Ruined_Weekend
rush brew Insomnia
rush craft Shortcut
rush repo Force_Push
rush read Skipped
rush mind Panic
rush fund Crash
slow slow Vacation
slow brew Insomnia
slow repo Stale
slow read Outdated
slow mind Dream
slow fund Low_Battery
slow fun Nap
brew brew Caffeine
brew craft Productivity
brew mind Idea
brew repo WIP
brew fund Energy_Drink
craft craft Program
craft repo Commit
craft read Tutorial
craft mind Developer
craft fund Computer
craft fun Rubber_Duck
repo repo Merge
repo read README
repo mind Open_Source
read read Closed_Duplicate
read mind Wisdom
mind mind Brainstorm
mind fund Engineer
mind fun Love
fund fund Heat
fun fun Internet`;
const reachable = new Set([...base, ...Object.values(book)]);
for (const row of interactions.split("\n")) {
  const [l, r, result] = row.split(" ");
  for (const a of groups[l].split(" "))
    for (const b of groups[r].split(" ")) {
      const [x, y, c] = [a, b, result].map((s) => s.replaceAll("_", " "));
      if ([x, y, c].every((n) => reachable.has(n))) add(x, y, c, art[c]);
    }
}
for (const [a, b, c] of [
  ["Electricity", "Manager", "Power Cut"],
  ["Electricity", "Scientist", "Engineer"],
  ["Electricity", "Heat", "Power"],
  ["Electricity", "Engineer", "Fan"],
  ["Logic", "Scientist", "Reason"],
  ["Logic", "Engineer", "Algorithm"],
  ["Human", "Brainstorm", "Idea"],
  ["Human", "Statistics", "Data"],
  ["Human", "Intern", "Mentor"],
  ["Human", "Scientist", "Engineer"],
  ["Human", "Engineer", "Developer"],
  ["Time", "Big O", "Timeout"],
  ["Time", "Calculator", "Clock"],
  ["Time", "Formula", "Algorithm"],
  ["Power", "Senior", "Architect"],
  ["Power", "Meeting", "All Hands"],
  ["Power", "Company", "Enterprise"],
  ["Power", "Intern", "Outage"],
  ["Power", "Scientist", "Engineer"],
  ["Power", "Heat", "Battery"],
  ["Power", "Engineer", "Circuit"],
  ["Logic Gate", "Manager", "Boolean"],
  ["Logic Gate", "Startup", "Circuit"],
  ["Logic Gate", "Senior", "Architecture"],
  ["Logic Gate", "Meeting", "Decision"],
  ["Logic Gate", "Company", "Data Center"],
  ["Logic Gate", "Side Project", "Circuit"],
  ["Logic Gate", "Intern", "Bug"],
  ["Logic Gate", "Scientist", "Circuit"],
  ["Logic Gate", "Heat", "Power Cut"],
  ["Logic Gate", "Engineer", "Circuit"],
  ["Idea", "Brainstorm", "Plan"],
  ["Idea", "Statistics", "Prediction"],
  ["Idea", "Engineer", "Circuit"],
  ["Automation", "Senior", "DevOps"],
  ["Automation", "Company", "Layoffs"],
  ["Automation", "Intern", "Bot"],
  ["Automation", "Scientist", "Machine Learning"],
  ["Automation", "Engineer", "Robot"],
  ["Automation", "Cron", "Script"],
  ["Math", "Senior", "Big O"],
  ["Math", "Company", "Spreadsheet"],
  ["Math", "Intern", "Calculator"],
  ["Math", "Scientist", "Statistics"],
  ["Math", "Engineer", "Formula"],
  ["Math", "Clock", "Timer"],
  ["Brain", "Senior", "Wisdom"],
  ["Brain", "Side Project", "Idea"],
  ["Brain", "Brainstorm", "Overthinking"],
  ["Brain", "Statistics", "Prediction"],
  ["Brain", "Scientist", "Neural Net"],
  ["Brain", "Engineer", "CPU"],
  ["Algorithm", "Manager", "KPI"],
  ["Algorithm", "Senior", "Optimization"],
  ["Algorithm", "Meeting", "Standup"],
  ["Algorithm", "Company", "Analytics"],
  ["Algorithm", "Intern", "LeetCode"],
  ["Algorithm", "Scientist", "Machine Learning"],
  ["Algorithm", "Engineer", "Code"],
  ["Team", "Circuit", "Computer"],
  ["Team", "Brainstorm", "Meeting"],
  ["Team", "Big O", "Estimate"],
  ["Team", "Recursion", "Meeting"],
  ["Team", "Calculator", "Spreadsheet"],
  ["Team", "Wisdom", "Mentor"],
  ["Team", "Heat", "Burnout"],
  ["Team", "Lightbulb", "Idea"],
  ["Team", "Boolean", "Decision"],
  ["Team", "Reason", "Decision"],
  ["Team", "Cron", "Standup"],
  ["Team", "Formula", "Estimate"],
  ["Experience", "Brainstorm", "Strategy"],
  ["Experience", "Statistics", "Prediction"],
  ["Experience", "Scientist", "Wisdom"],
  ["Experience", "Engineer", "Senior"],
  ["Manager", "Circuit", "Dashboard"],
  ["Manager", "Data Center", "Bill"],
  ["Manager", "Brainstorm", "Meeting"],
  ["Manager", "Big O", "Estimate"],
  ["Manager", "Recursion", "Follow-up"],
  ["Manager", "Calculator", "Spreadsheet"],
  ["Manager", "Wisdom", "Director"],
  ["Manager", "Heat", "Panic"],
  ["Manager", "Lightbulb", "Pitch Deck"],
  ["Manager", "Boolean", "Decision"],
  ["Manager", "Reason", "Strategy"],
  ["Manager", "Clock", "Deadline"],
  ["Manager", "Cron", "Meeting"],
  ["Manager", "Formula", "KPI"],
  ["Startup", "Circuit", "Computer"],
  ["Startup", "Brainstorm", "Pivot"],
  ["Startup", "Big O", "Runway"],
  ["Startup", "Recursion", "Pivot"],
  ["Startup", "Calculator", "Spreadsheet"],
  ["Startup", "Wisdom", "Mentor"],
  ["Startup", "Heat", "Burnout"],
  ["Startup", "Lightbulb", "Idea"],
  ["Startup", "Boolean", "Decision"],
  ["Startup", "Reason", "Strategy"],
  ["Startup", "Clock", "Runway"],
  ["Startup", "Cron", "SaaS"],
  ["Startup", "Formula", "Pitch Deck"],
  ["Developer", "Circuit", "Firmware"],
  ["Developer", "Brainstorm", "Idea"],
  ["Developer", "Big O", "Optimization"],
  ["Developer", "Recursion", "Stack Overflow"],
  ["Developer", "Calculator", "Python"],
  ["Developer", "Statistics", "Analytics"],
  ["Developer", "Boolean", "If Else"],
  ["Developer", "Reason", "Code"],
  ["Developer", "Formula", "Algorithm"],
  ["Circuit", "Senior", "Architecture"],
  ["Circuit", "Meeting", "Dashboard"],
  ["Circuit", "Company", "Factory"],
  ["Circuit", "Intern", "Bug"],
  ["Circuit", "Scientist", "Computer"],
  ["Circuit", "Engineer", "CPU"],
  ["Computer", "Senior", "Architect"],
  ["Computer", "Company", "Database"],
  ["Burnout", "Shortcut", "Vacation"],
  ["Senior", "Side Project", "Overengineering"],
  ["Senior", "Brainstorm", "Architecture"],
  ["Senior", "Big O", "Optimization"],
  ["Senior", "Recursion", "Stack Overflow"],
  ["Senior", "Calculator", "Estimate"],
  ["Senior", "Statistics", "Analytics"],
  ["Senior", "Wisdom", "Wizard"],
  ["Senior", "Heat", "Burnout"],
  ["Senior", "Lightbulb", "Dark Mode"],
  ["Senior", "Boolean", "If Else"],
  ["Senior", "Reason", "Architecture"],
  ["Senior", "Formula", "Algorithm"],
  ["Meeting", "Data Center", "Zoom"],
  ["Meeting", "Brainstorm", "Idea"],
  ["Meeting", "Big O", "Estimate"],
  ["Meeting", "Recursion", "Follow-up"],
  ["Meeting", "Calculator", "Opportunity Cost"],
  ["Meeting", "Statistics", "Dashboard"],
  ["Meeting", "Wisdom", "Email"],
  ["Meeting", "Heat", "Brain Fog"],
  ["Meeting", "Lightbulb", "Idea"],
  ["Meeting", "Engineer", "Standup"],
  ["Meeting", "Boolean", "Decision"],
  ["Meeting", "Reason", "Email"],
  ["Meeting", "Cron", "Standup"],
  ["Meeting", "Formula", "Estimate"],
  ["Company", "Data Center", "Cloud"],
  ["Company", "Brainstorm", "Strategy"],
  ["Company", "Big O", "KPI"],
  ["Company", "Recursion", "Bureaucracy"],
  ["Company", "Calculator", "Spreadsheet"],
  ["Company", "Wisdom", "Director"],
  ["Company", "Heat", "Burnout"],
  ["Company", "Lightbulb", "Startup"],
  ["Company", "Boolean", "Decision"],
  ["Company", "Reason", "Strategy"],
  ["Company", "Clock", "Deadline"],
  ["Company", "Cron", "Automation"],
  ["Company", "Formula", "Spreadsheet"],
  ["Data Center", "Heat", "Fan"],
  ["Side Project", "Brainstorm", "Idea"],
  ["Side Project", "Plan", "MVP"],
  ["Side Project", "Statistics", "Analytics"],
  ["Side Project", "Intern", "Portfolio"],
  ["Side Project", "Scientist", "Test"],
  ["Side Project", "Wisdom", "MVP"],
  ["Side Project", "Heat", "Abandonware"],
  ["Side Project", "Engineer", "MVP"],
  ["Brainstorm", "Brainstorm", "Idea"],
  ["Brainstorm", "Plan", "Roadmap"],
  ["Brainstorm", "Statistics", "Prediction"],
  ["Brainstorm", "Intern", "Idea"],
  ["Brainstorm", "Scientist", "Test"],
  ["Brainstorm", "Wisdom", "Strategy"],
  ["Brainstorm", "Engineer", "Plan"],
  ["Plan", "Statistics", "Prediction"],
  ["Big O", "Intern", "LeetCode"],
  ["Big O", "Scientist", "Optimization"],
  ["Big O", "Engineer", "Optimization"],
  ["Big O", "Clock", "Timeout"],
  ["Recursion", "Intern", "Stack Overflow"],
  ["Recursion", "Scientist", "Algorithm"],
  ["Recursion", "Engineer", "Stack Overflow"],
  ["Recursion", "Clock", "Infinite Loop"],
  ["Calculator", "Intern", "Estimate"],
  ["Calculator", "Scientist", "Formula"],
  ["Calculator", "Engineer", "Computer"],
  ["Calculator", "Clock", "Timer"],
  ["Statistics", "Intern", "Spreadsheet"],
  ["Statistics", "Scientist", "Data"],
  ["Statistics", "Wisdom", "Prediction"],
  ["Statistics", "Engineer", "Analytics"],
  ["Intern", "Wisdom", "Mentor"],
  ["Intern", "Heat", "Panic"],
  ["Intern", "Lightbulb", "Idea"],
  ["Intern", "Boolean", "If Else"],
  ["Intern", "Reason", "Question"],
  ["Intern", "Formula", "Calculator"],
  ["Scientist", "Wisdom", "Wizard"],
  ["Scientist", "Heat", "Test"],
  ["Scientist", "Lightbulb", "Idea"],
  ["Scientist", "Boolean", "Logic Gate"],
  ["Scientist", "Reason", "Formula"],
  ["Scientist", "Formula", "Math"],
  ["Wisdom", "Engineer", "Architect"],
  ["Heat", "Heat", "Crash"],
  ["Heat", "Engineer", "Fan"],
  ["Lightbulb", "Engineer", "Circuit"],
  ["Engineer", "Boolean", "Logic Gate"],
  ["Engineer", "Reason", "Plan"],
  ["Engineer", "Formula", "Algorithm"],
  ["Boolean", "Clock", "Toggle"],
  ["Clock", "Formula", "Timer"],
])
  add(a, b, c, art[c]);
import {
  expand,
  productResult,
  contextFor,
  connectMissing,
} from "./products.mjs";
const bridges = `Keyboard|Electricity|🎵|Music|A keyboard with no semicolon key.
Music|Human|🎤|Voice|Every engineer has a podcast in them. Please keep it there.
Music|Electricity|🎧|Earbuds|One in your ear. One in an alternate timeline.
Docs|Paper|📚|Book|The offline edition.
School|Time|📜|Diploma|A very expensive PDF.
Diploma|Human|🎓|Graduate|Five years of experience required.
Graduate|Job Hunt|🧑‍🎓|Intern
Human|Mentor|🏫|School|A meeting with homework.
Book|Human|🏫|School
Docs|Tree|📄|Paper|No batteries or permissions required.
Pizza|Human|🥗|Food|Your body has submitted a request for a vegetable.
Rain|Time|🌦️|Weather|The other kind of cloud computing.
Human|Rent|🏠|Home|Localhost, but with utilities.
Happy Hour|Double Shot|🍸|Espresso Martini|Your body has received conflicting instructions.
Vacation|Inbox|📬|Away Message|See you Monday. This is legally binding.
Notification|Alert Fatigue|📢|Notification War|Three apps are pinging about the same meeting.
Home|Internet|🏠|Remote Work
Home|Automation|🏡|Smart Home
Home|Robot|🧹|Robot Vacuum
Home|Computer|🖥️|Localhost|A place where everything works and nobody can visit.
Localhost|Developer|🤷|Works Locally
Localhost|Internet|🚢|Deploy
Localhost|Bug|🪞|Mirror
Localhost|Localhost|🖥️|LAN Party|Remember friends? They're on the same subnet.
LAN Party|Time|🕹️|Multiplayer
LAN Party|Pizza|🪩|Hackathon
Developer|Home|🏠|Remote Work
Human|Voice|🎙️|Podcast
Voice|Music|🎵|Song
Music|Logic|🎹|Beat
Music|Brain|🎧|Earworm|The only infinite loop with a chorus.
Earworm|Time|🧠|Brainrot
Music|Code|🎸|Vibe Coding
Music|Developer|🎧|Locked In
Music|AI|🎶|Suno
Music|Team|🎸|Band|The merge conflicts are now about tempo.
Band|Computer|🎹|GarageBand
Band|Startup|🦄|Delulu
App|Productivity|⏱️|Pomodoro
App|On Call|📟|Pager
App|Roadmap|🗺️|Maps
App|Battery|📱|Phone|A pocket-sized reason to check your pocket.
Phone|Human|🤳|Selfie|One photo. Seventeen attempts.
Selfie|Internet|📸|Instagram
Phone|Internet|📶|Mobile Data|Unlimited until the third video.
Mobile Data|Time|🪫|Low Battery
Phone|Time|🌀|Doomscroll
Phone|Developer|🧑‍💻|Mobile Dev|The button works on every phone except the client's.
Mobile Dev|Code|📱|App
Phone|Food|🍕|Food Delivery
Phone|Game|🕹️|Microtransactions
Phone|Love|💘|Tinder
Phone|Music|🎧|Spotify
Phone|Voice|📞|Call|Could have been a text.
Call|Team|📹|Zoom
Phone|Cat|🐈|Pet Cam
Phone|Money|🏦|Mobile Banking
Phone|Car|🚘|CarPlay
Phone|Power|🔋|Battery
Phone|Sleep|⏰|Alarm
Phone|AI|🤖|Voice Assistant|Sorry, I didn't get that. Playing jazz.
Voice Assistant|Time|⏰|Alarm
Phone|Coffee|🧱|Brick|Wireless charging does not mean waterproof.
Brick|Brick|🏠|Home
Computer|Productivity|⌨️|Keyboard
Computer|Analytics|📊|Spreadsheet
Computer|Art|🍎|macOS
Computer|Offline|🖥️|Localhost
Computer|Music|🎹|GarageBand
Computer|Sleep|🛌|Hibernate
Computer|Alarm|⏰|Timer
Developer|Timer|🍅|Pomodoro
Developer|Battery|⚡|Energy Drink
Idea|Grass|🌱|Plant Tracker
Idea|Caffeine|🔥|Hustle
Idea|Bubble|🦄|Delulu
Idea|Prompt|🎸|Vibe Coding
Human|User|🎧|Customer Support|Yes, the little blue box. No, the other blue box.
Customer Support|AI|🤖|Chatbot
Customer Support|Bug|🎫|Ticket
Customer Support|Time|🫠|Burnout
Electricity|Alarm|⏰|Clock
Electricity|Keyboard|🎵|Music
Coffee|Meditation|🍵|Matcha
Coffee|Happy Hour|🍸|Espresso Martini|Your body has received conflicting instructions.
Espresso Martini|Time|😳|Insomnia
Cat|Cloud|🐈|Pet Cam
Food|Time|🍕|Cold Pizza
Food|Internet|🍕|Food Delivery
Food|Startup|🥡|DoorDash
Food|Developer|🍕|Pizza
Food|Heat|🍳|Cooked
Heat|Water|🫧|Steam
Music|Rain|🎧|Lo-fi|Beats to rebase and regret to.
Lo-fi|Developer|🔒|Locked In
Lo-fi|Time|😴|Nap
Brain|Alarm|😳|Panic
Brain|Loading|🫠|Brain Fog
Brain|Grass|🧘|Touch Grass
Calendar|Calendar|📆|Calendar Tetris|The only winning move is to decline.
Calendar Tetris|Manager|📅|Meeting
Slack|Coffee|🟢|Always Online|The status dot has become a performance metric.
Always Online|Time|💀|Burnout
Slack|Friday|🫥|Away Message|See you Monday. This is legally binding.
Away Message|Time|🏖️|Vacation
Vim|Keyboard|🔒|Escape Room|We hid the key in a colon.
Escape Room|Logic|🚪|Escape
Spotify|Time|🎁|Wrapped
GitHub|Grass|🟩|Green Squares
Excel|Time|📅|Date Conversion
YouTube|Time|📺|Unskippable Ad
Zoom|Coffee|🔇|Mute
Maps|Bug|↪️|Wrong Turn
Tinder|Git|💥|Merge Conflict
Tinder|Time|👻|Ghosting
GitHub|Tinder|💘|Pull Romance|Two approvals required before you can move in.
Pull Romance|Time|💔|Heartbreak
GitHub|LinkedIn|🎭|LARP
LinkedIn|Spotify|🎙️|Podcast
Reddit|Time|🕳️|Rabbit Hole
Netflix|Sleep|🛌|Still Watching
Slack|Discord|📢|Notification War|Both apps are pinging about the same meeting.
Notification War|Time|🔇|Mute
Notification War|Human|😤|Crashout
Gmail|Time|📢|Spam
Google|Chrome|🧠|RAM Feast
AWS|Money|🧾|Surprise Invoice
AWS|Startup|🆓|Free Tier
Docker|Time|💽|Disk Full
Reddit|LinkedIn|🎭|Corporate Cosplay
Notion|Time|🫠|Template Spiral
ChatGPT|Book|📚|Imaginary Citation
GitHub|AI Expert|🎸|Vibe Coding
Uber|Rain|📈|Surge Pricing
Duolingo|Time|🦉|Owl Threat
AI|GPU|🧾|Token Bill
AI|Loading|💭|Thinking|The spinner costs money now.
Thinking|Time|💭|Overthinking
Thinking|AI|🪙|Tokens
Thinking|Logic|💡|Idea
AI|Corporate Cosplay|🤖|Note Taker
AI|Architecture|🧠|Neural Net
AI|Hustle|🏭|Slop Factory
AI|Meditation|🧠|Amnesia
AI|Timezone|🤖|Always Online
AI|Merger|📉|Layoffs
AI|Battery|🟩|GPU
AI|Deploy|🚑|Hotfix
AI|Storm|🫧|Bubble
AI|Rain|🔮|Prediction
AI|Low Battery|🪫|Offline
AI|Portfolio|🧠|AI Expert
AI|Estimate|🦄|Hallucination
AI|Profit|🤑|Tokenmaxxing
Startup|Grass|🐐|Goat Farmer
Coffee|Grass|🍵|Matcha
AI|Photo|🖼️|Image Generator
Weather|Clock|🌦️|Forecast
Travel|Engine|🚗|Car|A laptop with a steering wheel.
Music|Time|🥁|Beat|Now the clock has rhythm.
Beat|Music|🎵|Song|The algorithm will decide whether it's good.
Song|Internet|🎧|Spotify
Song|AI|🎶|Suno
Voice|Time|🎙️|Podcast
Voice|Internet|💬|Chat
Earbuds|Time|🪫|Low Battery
Human|Keyboard|🧑‍💻|Developer
Human|Alarm|😴|Snooze
Developer|Rubber Duck|💡|Breakthrough|The duck did not sign the NDA.
Breakthrough|Startup|🦄|Unicorn
Breakthrough|Code|🩹|Fix
Breakthrough|Meeting|🪦|Backlog
Developer|Productivity|🔒|Locked In
Developer|Loading|☕|Coffee
Developer|Timezone|🌎|Remote Work
Developer|Low Battery|🪫|Burnout
Developer|Hustle|🦸|Indie Hacker
Developer|Resignation|🐐|Goat Farmer
Human|Prompt|🎭|AI Expert
Automation|Email|📢|Spam
Automation|Grass|🧹|Robot Vacuum
AI|Grass|🌱|Virtual Grass
AI|On Call|📟|Alert Fatigue|The bot can now wake you up in 42 languages.
Alert Fatigue|Time|💀|Burnout
AI|Bill|🧾|Token Bill
AI|Miracle|✅|Passed
AI|Reboot|🫥|Amnesia
AI|Lie|🦄|Hallucination
AI|Bubble|💸|Tokenmaxxing
AI|Alarm|🦉|Duolingo
AI|Fan|🍩|Glazing
AI|Productivity|🤖|Copilot
Coffee|Low Battery|⚡|Caffeine
Coffee|Deploy|🌙|Overtime
Coffee|Alarm|🌅|Morning
Coffee|On Call|😳|Insomnia
Coffee|Layoffs|🍵|Matcha
Coffee|Spreadsheet|💸|Budget App
Coffee|Caffeine|☕|Double Shot|Your hands have enabled haptic feedback.
Double Shot|Developer|🦸|10x Developer
Double Shot|Sleep|😳|Insomnia
Double Shot|Time|💥|Crash
Code|Email|📧|Newsletter
Code|Grass|🐛|Bug
Code|Weekend|🛠️|Side Project
Code|Offline|💻|Works Locally
Code|Productivity|🧼|Clean Code
Code|Vacation|🪦|Abandonware
Code|Rubber Duck|🩹|Fix
Code|Deploy|🚢|Production
Code|Runtime|🐛|Runtime Error|All tests passed. Then you ran it.
Runtime Error|Developer|📚|Stack Overflow
Runtime Error|Time|⌛|Timeout
Runtime Error|Friday|🚨|Outage
Human|Loading|😰|Stress
Human|Low Battery|🛌|Sleep
Human|Enterprise|👔|Manager
Human|Bureaucracy|✉️|Resignation
Human|Bill|💵|Salary
Human|Layoffs|💼|Job Hunt
Human|Email|📥|Inbox|Made for messages. Filled with receipts.
Inbox|Time|📢|Spam
Inbox|Spam|📧|Gmail
Inbox|Logic|🧘|Inbox Zero|Either you answered them all or the filter is broken.
Inbox Zero|Time|📥|Inbox
Inbox Zero|Manager|📆|Meeting
Human|Productivity|🔒|Locked In
Human|All Hands|🎭|Corporate Cosplay
Energy Drink|Energy Drink|💓|Tachycardia|The keyboard is typing itself.
Double Shot|Double Shot|💓|Tachycardia
Tachycardia|Time|🧋|Decaf
Docs|Backup|📖|Sources
Developer|On Call|📟|Pager|The first wearable that made you less healthy.
Pager|Sleep|😳|Insomnia
Pager|Time|📟|Alert Fatigue
Pager|Weekend|😭|Ruined Weekend
Weekend|Internet|🌀|Doomscroll
Friday|Internet|🎮|Multiplayer
Internet|Cloud|🌧️|AWS
Internet|Backup|☁️|Cloud
Internet|Caffeine|📡|WiFi
Internet|Stress|🌀|Doomscroll
Internet|Burnout|👻|Ghosting
Internet|Data|🔍|Search
Internet|Team|💬|Chat
Internet|Calculator|🧮|Wolfram
Internet|Brainstorm|👽|Reddit
Internet|Prompt|💬|ChatGPT
Internet|Loading|⌛|Timeout
Internet|Statistics|📊|Analytics
Startup|Productivity|📊|Dashboard
Startup|Overtime|🛌|996
Startup|Bubble|🦄|Delulu
Startup|Merger|📉|Layoffs
Startup|Resignation|📉|Attrition
Startup|Miracle|🤑|Profit
Startup|MVP|🚀|Launch Day|Your mom has upvoted. Now what?
Launch Day|Bug|🚨|Outage
Launch Day|Internet|😶|Crickets|One visitor. It was the uptime monitor.
Crickets|Startup|🔥|Pivot
Crickets|Time|🪦|Abandonware
Launch Day|Time|📊|Analytics
Launch Day|Coffee|🌙|Overtime
Launch Day|Team|🍕|Pizza
Launch Day|Post|📣|Ad|Reaching everyone who already works here.
Ad|Money|📈|Engagement
Ad|Internet|📢|Spam
Launch Day|Human|⭐|Rating|Five stars, love you honey.
Rating|Time|👀|Review
Bug|Mirror|🫵|Blame
Keyboard|Brain|🎹|Music
Keyboard|Automation|🤖|Bot
Keyboard|Bug|⌨️|Sticky Keys
Keyboard|Idea|💻|VS Code
Keyboard|Time|🩹|Carpal Tunnel
Cat|Power|👑|CEO
Cat|Electricity|⚡|Static|The only thing that scales with fluff.
Static|Computer|💥|Crash
Cat|Coffee|🫗|Sticky Keys
Cat|Internet|🖼️|Cat Meme|The original unit of internet bandwidth.
Cat Meme|Human|🧠|Brainrot
Cat Meme|Money|🖼️|NFT
Cat Meme|AI|🐱|CatGPT
Cat Meme|Time|📚|Lore
Cat|Stress|🐾|Emotional Support Cat|Provides comfort on a completely undocumented schedule.
Emotional Support Cat|Developer|🧘|Touch Grass
Deadline|Cat|📦|Keyboard Occupation|Your code now ends in kkkkkkkkkkkkkk.
Keyboard Occupation|Time|😴|Nap
Human|Pulse|❤️|Health
Heart|Time|💓|Pulse
Love|Human|💗|Heart
Health|Time|⌚|Fitbit
Paint|Human|🖌️|Art
Idea|Photo|🎨|Paint
Art|Code|🖼️|UI
User|Question|📩|Request
Docs|Wisdom|📔|Handbook
Handbook|Developer|📚|Docs
Weather|Time|🌦️|Forecast
Book|Time|📚|Library
Library|Developer|📦|Package`;
for (const line of bridges.split("\n")) {
  let [a, b, emoji, n, joke] = line.split("|");
  add(a, b, n, emoji, joke);
}
expand({ art, book, add, jokes, key });
connectMissing({ art, book, add, key });
export { contextFor };
export function combine(a, b) {
  return book[key(a, b)] || productResult(a, b);
}
import { punchlines } from "./punchlines.mjs";
for (const [n, joke] of Object.entries(punchlines)) jokes[n] ??= joke;
for (const [a, b, c] of [
  ["Copy Paste", "AI", "Vibe Coding"],
  ["Copy Paste", "Code", "Spaghetti"],
  ["Copy Paste", "Test", "Passed"],
  ["HTTP", "Bug", "404"],
  ["HTTP", "Server", "Website"],
  ["HTTP", "Time", "Timeout"],
  ["Cookie", "Data", "Tracking"],
  ["Cookie", "Browser", "History"],
  ["Cookie", "Money", "Ad"],
  ["Blockchain", "Money", "Crypto"],
  ["Blockchain", "Art", "NFT"],
  ["Blockchain", "Startup", "Bubble"],
  ["Blockchain", "AI", "Pitch Deck"],
  ["NFT", "Money", "Bubble"],
  ["NFT", "Cat", "CryptoKitties"],
  ["NFT", "Internet", "Cringe"],
  ["Betrayal", "Love", "Heartbreak"],
  ["Betrayal", "Time", "Villain Origin"],
  ["Mute", "Zoom", "You're Muted"],
  ["Mute", "Notification", "Silence"],
  ["Mute", "Developer", "Focus"],
  ["node modules", "Computer", "Disk Full"],
  ["node modules", "Git", "Review Queue"],
  ["node modules", "Bug", "Dependency Hell"],
  ["Force Install", "Bug", "Dependency Hell"],
  ["Force Install", "Git", "Lockfile"],
  ["Force Install", "Developer", "YOLO"],
  ["!important", "CSS", "Specificity War"],
  ["!important", "Developer", "Shortcut"],
  ["!important", "Deadline", "Hotfix"],
  ["Matrix", "Math", "NumPy"],
  ["Matrix", "Electricity", "GPU"],
  ["Matrix", "AI", "Neural Net"],
  ["Dead Internet", "Bot", "Echo Chamber"],
  ["Dead Internet", "Time", "Graveyard"],
  ["Dead Internet", "AI", "Slop Factory"],
  ["Pomodoro", "Developer", "Focus"],
  ["Pomodoro", "Time", "Timer"],
  ["Pomodoro", "Coffee", "Productivity"],
  ["Cutlery", "Pizza", "Debate"],
  ["Cutlery", "Human", "Food"],
  ["Cutlery", "Developer", "Fork"],
  ["Force Push", "Friday", "Ruined Weekend"],
  ["Force Push", "Git", "Git Crisis"],
  ["Force Push", "Senior", "Revert"],
  ["Rejected", "Time", "Comeback Arc"],
  ["Rejected", "Job Hunt", "Grinding"],
  ["Rejected", "Tinder", "Ghosting"],
  ["Retry", "Bug", "Flaky Test"],
  ["Retry", "Time", "Timeout"],
  ["Retry", "Cloud", "Bill"],
  ["Forgot Password", "Time", "Timeout"],
  ["Forgot Password", "Human", "Amnesia"],
  ["Password123", "Review", "Rejected"],
  ["Password123", "Time", "Password History"],
  ["Reset", "Computer", "Reboot"],
  ["Reset", "Time", "Clock"],
  ["Reset", "Code", "Revert"],
  ["Password History", "Time", "Amnesia"],
  ["Password History", "Email", "Forgot Password"],
  ["Password History", "Password123", "Rejected"],
  ["NPC", "Code", "Bot"],
  ["NPC", "Manager", "Standup"],
  ["NPC", "Internet", "Clanker"],
  ["RNG", "Interview", "Rejected"],
  ["RNG", "AI", "Hallucination"],
  ["RNG", "Developer", "Flaky Test"],
  ["RNG", "Time", "Estimate"],
  ["Laptop", "Coffee", "Sticky Keys"],
  ["Laptop", "Cat", "Warm Laptop"],
  ["Laptop", "Power", "Battery"],
  ["Trap", "Bug", "Heisenbug"],
  ["Trap", "Time", "Deadline"],
  ["Trap", "Money", "Subscription"],
  ["Ghost", "Tinder", "Ghosting"],
  ["Ghost", "Time", "Lore"],
  ["Ghost", "Code", "Vanished"],
  ["Double Cap", "LinkedIn", "LARP"],
  ["Double Cap", "Job Hunt", "Rejected"],
  ["Double Cap", "Human", "Lie"],
  ["Commit History", "Git", "Git Blame"],
  ["Commit History", "Time", "Lore"],
  ["Commit History", "Manager", "Receipts"],
  ["Ego Clash", "Meeting", "Debate"],
  ["Ego Clash", "Time", "Resignation"],
  ["Ego Clash", "CEO", "Layoffs"],
  ["Solulu", "Startup", "Unicorn"],
  ["Solulu", "Time", "Miracle"],
  ["Solulu", "Developer", "Fix"],
  ["Echo Chamber", "Internet", "Tech Twitter"],
  ["Echo Chamber", "Time", "Brainrot"],
  ["Echo Chamber", "AI", "AI Slop"],
  ["Engagement", "Internet", "Ragebait"],
  ["Engagement", "Time", "Doomscroll"],
  ["Monetization", "Video", "Ad"],
  ["Monetization", "App", "Subscription"],
  ["Monetization", "Time", "MRR"],
  ["Amnesia", "Git", "Commit History"],
  ["Amnesia", "Password", "Forgot Password"],
  ["Amnesia", "Time", "Missing"],
  ["Compaction", "Time", "Amnesia"],
  ["Compaction", "Tokens", "Context Window"],
  ["Deep Lore", "Code", "Legacy"],
  ["Deep Lore", "Git", "History"],
  ["Deep Lore", "Internet", "Rabbit Hole"],
  ["Slay", "Interview", "Offer"],
  ["Deep Fried", "Food", "Pizza"],
  ["Deep Fried", "AI", "AI Slop"],
  ["Deep Fried", "Photo", "Cat Meme"],
  ["Rage Quit", "Developer", "Resignation"],
  ["Rage Quit", "Startup", "Failed Startup"],
  ["Rage Quit", "Game", "Offline"],
  ["Sycophancy", "Manager", "Promotion"],
  ["Sycophancy", "LinkedIn", "Humbled"],
  ["Gossip", "Meeting", "Tea"],
  ["Gossip", "Internet", "Post"],
  ["Earbuds", "Developer", "Focus"],
  ["Earbuds", "Music", "Spotify"],
  ["Paper", "Code", "Pseudocode"],
  ["Paper", "Idea", "Plan"],
  ["Paper", "Deadline", "Estimate"],
  ["Weather", "Cloud", "Rain"],
  ["Weather", "AI", "Prediction"],
  ["Weather", "Electricity", "Storm"],
  ["Beat", "Voice", "Song"],
  ["Beat", "Computer", "GarageBand"],
  ["Beat", "Developer", "Lo-fi"],
  ["Earworm", "Internet", "TikTok"],
  ["Earworm", "Sleep", "Insomnia"],
  ["Earworm", "Code", "Infinite Loop"],
  ["Selfie", "AI", "Cat Filter"],
  ["Selfie", "Love", "Tinder"],
  ["Selfie", "Social Media", "Instagram"],
  ["Mobile Data", "Video", "Bill"],
  ["Mobile Data", "Internet", "Phone"],
  ["Mobile Dev", "Bug", "Crash"],
  ["Mobile Dev", "Phone", "App"],
  ["Mobile Dev", "Company", "App Store"],
  ["Call", "Internet", "Zoom"],
  ["Call", "Developer", "On Call"],
  ["Call", "Manager", "Meeting"],
  ["Voice Assistant", "AI", "Chatbot"],
  ["Voice Assistant", "Home", "Smart Home"],
  ["Voice Assistant", "Bug", "Robot Accent"],
  ["Brick", "Phone", "Failed"],
  ["Brick", "Time", "Graveyard"],
  ["Brick", "Developer", "Reboot"],
  ["Escape Room", "Developer", "Vim"],
  ["Escape Room", "Team", "Puzzle"],
  ["Escape Room", "Time", "Countdown"],
  ["Pull Romance", "Team", "Pair Programming"],
  ["Pull Romance", "Git", "Merge"],
  ["Pull Romance", "Tinder", "Love"],
  ["Always Online", "Sleep", "Insomnia"],
  ["Always Online", "Team", "Slack"],
  ["Always Online", "Human", "Remote Work"],
  ["Car", "Human", "Pilot"],
  ["Car", "AI", "Autopilot"],
  ["Tachycardia", "Deadline", "Panic"],
  ["Tachycardia", "Developer", "Stress"],
  ["Tachycardia", "Coffee", "Crash"],
  ["Sources", "Question", "Receipts"],
  ["Sources", "Code", "Docs"],
  ["Static", "Cat", "Heat"],
  ["Static", "Music", "Robot Accent"],
  ["Static", "Electricity", "Power"],
  ["Emotional Support Cat", "Keyboard", "Keyboard Occupation"],
  ["Emotional Support Cat", "Time", "Nap"],
  ["Emotional Support Cat", "Human", "Servant"],
  ["Keyboard Occupation", "Laptop", "Warm Laptop"],
  ["Keyboard Occupation", "Developer", "Stress"],
  ["Keyboard Occupation", "Cat", "Sticky Keys"],
  ["Heart", "Human", "Love"],
  ["Heart", "Bug", "Heartbreak"],
  ["Paint", "Computer", "Photoshop"],
  ["Paint", "Time", "Loading"],
  ["Paint", "Idea", "Design"],
  ["Request", "Time", "Timeout"],
  ["Request", "User", "Ticket"],
  ["Diploma", "Job Hunt", "Interview"],
  ["Diploma", "Time", "Experience"],
  ["Diploma", "Internet", "Certificate"],
  ["Graduate", "Time", "Experience"],
  ["Graduate", "Internet", "LinkedIn"],
  ["Graduate", "Company", "Intern"],
  ["Espresso Martini", "Deadline", "YOLO"],
  ["Espresso Martini", "Developer", "Vibe Coding"],
  ["Espresso Martini", "Meeting", "Happy Hour"],
  ["Away Message", "Email", "Auto Reply"],
  ["Away Message", "Manager", "Denied"],
  ["Calendar Tetris", "Time", "Overtime"],
  ["Calendar Tetris", "Meeting", "Calendar Collision"],
  ["Calendar Tetris", "AI", "Calendly"],
  ["Pulse", "Developer", "Stress"],
  ["Pulse", "Deadline", "Panic"],
  ["Health", "Developer", "Touch Grass"],
  ["Health", "App", "Fitbit"],
  ["996", "Friday", "Overtime"],
  ["996", "Human", "Resignation"],
  ["LGTM", "Production", "Outage"],
  ["LGTM", "Time", "Merge"],
  ["Tree", "Developer", "Binary Tree"],
  ["Tree", "Git", "Branch"],
  ["Protocol", "Time", "Timeout"],
  ["Protocol", "Internet", "HTTP"],
  ["Shorts", "Video", "YouTube"],
  ["Shorts", "Human", "Doomscroll"],
  ["Profit", "Time", "MRR"],
  ["Profit", "Team", "Salary"],
  ["Decaf", "Sleep", "Nap"],
  ["Decaf", "Manager", "Layoffs"],
  ["Refactor", "Deadline", "Tech Debt"],
  ["Refactor", "Developer", "Clean Code"],
  ["Git Blame", "Time", "History"],
  ["Git Blame", "Team", "Debate"],
  ["Bounty", "Human", "Money"],
  ["Bounty", "Code", "Hotfix"],
  ["Mechanical Keyboard", "Developer", "Productivity"],
  ["Mechanical Keyboard", "Coffee", "Sticky Keys"],
  ["Black Hole", "Data", "Data Loss"],
  ["Black Hole", "Computer", "Disk Full"],
  ["Center", "Design", "UI"],
  ["Red Pill", "AI", "Matrix"],
  ["Red Pill", "Time", "Comeback Arc"],
  ["Captcha", "AI", "Passed"],
  ["Captcha", "Time", "Timeout"],
  ["Hackathon", "Time", "MVP"],
  ["Hackathon", "Pizza", "Overtime"],
  ["Thread", "Time", "Deadlock"],
  ["Thread", "Internet", "Post"],
  ["Vanished", "Human", "Ghost"],
  ["Vanished", "Developer", "Offline"],
  ["Rewrite", "Deadline", "Panic"],
  ["Rewrite", "Code", "Refactor"],
  ["Storm", "Internet", "Offline"],
  ["Storm", "Time", "Rain"],
  ["WiFi", "Bug", "DNS"],
  ["WiFi", "Power Cut", "Offline"],
  ["Microtransactions", "Money", "Profit"],
  ["Microtransactions", "Time", "Bankruptcy"],
  ["Zoned Out", "Meeting", "Silence"],
  ["Zoned Out", "Brain", "Brain Fog"],
  ["Villain Origin", "Internet", "Ragebait"],
  ["Opportunity Cost", "Meeting", "Bill"],
  ["Opportunity Cost", "Startup", "Runway"],
  ["Missing", "Human", "Ghost"],
  ["Missing", "Internet", "404"],
  ["Architecture Board", "Code", "Review"],
  ["Runway", "Money", "VC"],
  ["Runway", "Startup", "Pitch Deck"],
  ["Runway", "CEO", "Panic"],
  ["Failed Startup", "Time", "Lore"],
  ["Failed Startup", "Money", "Pivot"],
  ["Attrition", "Team", "Job Hunt"],
  ["Attrition", "Company", "Layoffs"],
  ["If Else", "Bug", "Fix"],
  ["If Else", "Logic", "Boolean"],
  ["Countdown", "Deadline", "Panic"],
  ["Candle", "Electricity", "Lightbulb"],
  ["Toggle", "Logic", "Boolean"],
  ["Toggle", "Developer", "Feature"],
  ["Sunglasses", "Human", "Aura"],
  ["Sunglasses", "Internet", "Rizz"],
  ["Date", "Tinder", "Love"],
  ["Counteroffer", "Salary", "Negotiation"],
  ["Counteroffer", "Developer", "Resignation"],
  ["Snooze", "Human", "Sleep"],
  ["Snooze", "Manager", "Meeting"],
  ["Trash", "Time", "Data Loss"],
  ["Contribution Art", "GitHub", "Green Squares"],
  ["Contribution Art", "Human", "Aura Farming"],
  ["Matcha", "Human", "Performative Male"],
  ["No Cap", "GitHub", "Receipts"],
  ["No Cap", "Meeting", "Silence"],
  ["Manifesting", "Time", "Delulu"],
  ["Manifesting", "Code", "Vibe Coding"],
  ["Opinion", "Team", "Debate"],
  ["Opinion", "Time", "Hot Take"],
  ["Ghosting", "Interview", "Rejected"],
  ["Ghosting", "Time", "Heartbreak"],
  ["MRR", "Time", "Profit"],
  ["MRR", "Money", "Subscription"],
  ["Slop Factory", "LinkedIn", "Post"],
  ["Slop Factory", "Time", "Dead Internet"],
  ["Context Window", "AI", "Tokens"],
  ["Context Window", "Data", "Compaction"],
  ["Cringe", "Human", "Aura Loss"],
  ["Side Quest", "Game", "Easter Egg"],
  ["Side Quest", "Team", "Hackathon"],
  ["Flow State", "Time", "Productivity"],
  ["Flow State", "Coffee", "Locked In"],
  ["Promotion", "Salary", "Money"],
  ["Promotion", "Time", "Director"],
  ["Performative Male", "LinkedIn", "LARP"],
  ["Performative Male", "Book", "Matcha"],
  ["Tea", "Developer", "Matcha"],
  ["Tea", "Time", "Gossip"],
  ["Song", "Social Media", "TikTok"],
  ["Song", "Human", "Voice"],
  ["Band", "Internet", "SoundCloud"],
  ["Band", "Time", "Song"],
  ["Lo-fi", "Music", "Beat"],
  ["Lo-fi", "Brain", "Focus"],
  ["Alert Fatigue", "Developer", "Mute"],
  ["Alert Fatigue", "Sleep", "Insomnia"],
  ["Inbox Zero", "Vacation", "Away Message"],
  ["Inbox Zero", "Developer", "Focus"],
  ["Crickets", "Code", "Silence"],
  ["Crickets", "Internet", "Offline"],
  ["Taxes", "Developer", "Stress"],
  ["Notification War", "Developer", "Mute"],
  ["LAN Party", "Developer", "Game"],
  ["LAN Party", "Internet", "Multiplayer"],
])
  add(a, b, c, art[c]);
// Shortcuts from early discoveries into developer lore.
export const oneLiners = {};
for (const [a, b, c, line] of [
  ["Electricity", "Low Battery", "Battery"],
  [
    "Electricity",
    "Bill",
    "Bankruptcy",
    "Turns out the GPU cluster was on the residential plan.",
  ],
  ["Electricity", "Grass", "Virtual Grass"],
  ["Electricity", "Crash", "Blackout"],
  ["Electricity", "Factory", "Automation"],
  ["Electricity", "Toggle", "Power"],
  ["Electricity", "Infinite Loop", "Heat"],
  ["Electricity", "On Call", "Pager"],
  ["Electricity", "Dark Mode", "Light Mode"],
  ["Electricity", "Light Mode", "Sunglasses"],
  ["Logic", "Rubber Duck", "Fix"],
  ["Logic", "Estimate", "Math"],
  ["Logic", "Bill", "Calculator"],
  ["Logic", "Analytics", "Statistics"],
  ["Logic", "Backlog", "Roadmap"],
  ["Logic", "Low Battery", "Sleep"],
  [
    "Logic",
    "Bureaucracy",
    "Deadlock",
    "Both forms need the other form signed first.",
  ],
  ["Logic", "Machine Learning", "Neural Net"],
  ["Human", "LARP", "Corporate Cosplay"],
  [
    "Human",
    "Pair Programming",
    "Meeting",
    "Three people. One keyboard. Somehow a calendar invite.",
  ],
  ["Human", "Backlog", "Overtime"],
  ["Human", "Deploy", "Panic", "Why is the green button still spinning?"],
  ["Human", "On Call", "Insomnia"],
  ["Human", "Estimate", "Lie", "“Should take ten minutes.”"],
  ["Human", "Hustle", "Burnout"],
  ["Human", "Resignation", "Job Hunt"],
  ["Human", "Corporate Cosplay", "LinkedIn"],
  ["Human", "Reboot", "Nap", "Installing updates. Leave a blanket connected."],
  ["Human", "CEO", "All Hands"],
  ["Human", "Timezone", "Remote Work"],
  ["Human", "Profit", "Salary"],
  ["Time", "Bill", "Subscription"],
  ["Time", "Meditation", "Focus"],
  ["Time", "Deploy", "Downtime"],
  [
    "Time",
    "Lie",
    "Lore",
    "We no longer know who said it. Now it’s in the onboarding docs.",
  ],
  ["Time", "Alarm", "Snooze"],
  ["Time", "Low Battery", "Offline"],
  [
    "Time",
    "Architecture",
    "Legacy",
    "The visionary who built this has left the company.",
  ],
  ["Time", "Reboot", "Loading"],
  ["Time", "Ruined Weekend", "Burnout"],
  ["Developer", "Overthinking", "Overengineering"],
  ["Developer", "Alarm", "Snooze"],
  ["Developer", "Reboot", "Coffee", "Please insert grounds to continue."],
  ["Developer", "Data", "Scientist"],
  ["Developer", "GPU", "Game Dev"],
  ["Developer", "Analytics", "Dashboard"],
  [
    "Developer",
    "Binary Tree",
    "Interview",
    "We sell socks online. Please invert this tree.",
  ],
  ["AI", "Agent", "Swarm"],
  ["AI", "Resignation", "Layoffs"],
  ["AI", "Architecture Board", "Overengineering"],
  ["Code", "Pair Programming", "Code Review"],
  ["Code", "Agile", "Sprint"],
  ["Code", "Bureaucracy", "Enterprise"],
  ["Code", "Eternity", "Infinite Loop"],
  ["Code", "On Call", "Hotfix"],
  ["Code", "Machine Learning", "Python"],
  ["Code", "Timezone", "DST"],
  ["Code", "Profit", "SaaS"],
  [
    "Code",
    "LARP",
    "Vibe Coding",
    "I reviewed the diff by feeling the energy in the room.",
  ],
  ["Code", "Toggle", "Feature"],
  [
    "Coffee",
    "Backup",
    "Double Shot",
    "Redundancy in case the first espresso fails.",
  ],
  ["Coffee", "Replica", "Double Shot"],
  ["Coffee", "Timezone", "Insomnia"],
  ["Coffee", "Hustle", "Overtime"],
  ["Coffee", "Productivity", "Locked In"],
  [
    "Coffee",
    "Dark Mode",
    "Cold Brew",
    "Brewed overnight, like the best pull requests.",
  ],
  ["Coffee", "Light Mode", "Latte", "A splash of milk fixed the contrast."],
  ["Coffee", "Reboot", "Morning"],
  ["Coffee", "Bill", "Bankruptcy"],
  ["Coffee", "Architecture", "Java", "One Grande AbstractBeanFactory, please."],
  ["Bug", "On Call", "Incident"],
  ["Bug", "Loading", "Timeout"],
  ["Bug", "Productivity", "Stress"],
  ["Bug", "Alarm", "Alert Fatigue"],
  ["Bug", "Toggle", "Regression"],
  ["Bug", "Merger", "Merge Conflict"],
  [
    "Bug",
    "LARP",
    "Feature",
    "The bug put on a tiny tie and joined the roadmap.",
  ],
  ["Bug", "Ruined Weekend", "Resignation"],
  [
    "LARP",
    "Machine Learning",
    "AI Expert",
    "Watched half a video. Now accepting keynote invitations.",
  ],
  ["LARP", "Neural Net", "AI Expert"],
  ["LARP", "Prompt", "AI Expert"],
  ["LARP", "Overtime", "Hustle"],
  ["LARP", "Work", "Corporate Cosplay"],
  [
    "LARP",
    "Productivity",
    "Aura Farming",
    "Opened six terminals and angled the screen toward the café.",
  ],
  ["LARP", "Roadmap", "Pitch Deck"],
  ["LARP", "Profit", "MRR", "Monthly Recurring Revenue, assuming Mum renews."],
  ["LARP", "Lie", "Double Cap"],
  [
    "LARP",
    "MVP",
    "Pitch Deck",
    "The demo works if you click the slides fast enough.",
  ],
  ["LARP", "Architecture Board", "Overengineering"],
  ["LARP", "Hustle", "Founder Mode", "Posted the 5 a.m. routine at 2 p.m."],
  ["LARP", "Mentor", "Influencer"],
  ["LARP", "Dream", "Delulu"],
  ["Brain", "Panic", "Crashout"],
  ["Brain", "Low Battery", "Brain Fog"],
  ["Brain", "Work", "Focus"],
  ["Brain", "All Hands", "Zoned Out"],
  ["Brain", "Productivity", "Flow State"],
  ["Brain", "LARP", "Impostor Syndrome"],
  ["Startup", "Sleep", "Dream"],
  ["Startup", "All Hands", "Layoffs"],
  ["Startup", "User", "Feedback"],
  ["Startup", "Abandonware", "Failed Startup"],
  ["Startup", "Deploy", "Launch Day"],
  ["Startup", "Test", "MVP"],
  [
    "Startup",
    "Reboot",
    "Pivot",
    "Same code, different customer, brand new domain.",
  ],
  [
    "Startup",
    "Lie",
    "Pitch Deck",
    "That hockey stick is a projection. The projector is real.",
  ],
  ["Startup", "Hustle", "Founder Mode"],
  [
    "Startup",
    "Low Battery",
    "Runway",
    "We have six percent left and a call with investors.",
  ],
  ["Startup", "Corporate Cosplay", "LinkedIn"],
  ["Team", "Weekend", "Hackathon", "The pizza is free. So is your labor."],
  ["Team", "Test", "QA"],
  ["Team", "Analytics", "KPI"],
  ["Team", "Corporate Cosplay", "All Hands"],
  ["Team", "Timezone", "Remote Work"],
  ["Team", "LARP", "Corporate Cosplay"],
  ["Team", "Bill", "Splitwise"],
  ["Team", "Overthinking", "Meeting"],
  ["Team", "Resignation", "Attrition"],
  ["Deadline", "Loading", "Panic"],
  ["Deadline", "Backlog", "Sprint"],
  ["Deadline", "Miracle", "Launch Day"],
  ["Deadline", "Lie", "Estimate", "Let’s put Friday and see what happens."],
  ["Deadline", "Alarm", "Panic"],
  [
    "Deadline",
    "Timezone",
    "Ruined Weekend",
    "Friday in San Francisco. Saturday in Bengaluru.",
  ],
  ["Deadline", "Meditation", "Locked In"],
]) {
  add(a, b, c, art[c]);
  if (line) oneLiners[key(a, b)] = line;
}
add(
  "Regression",
  "Test",
  "Regression Testing",
  "🧪",
  "Fixed the login bug. Checking if the shopping cart still exists.",
);
for (const [other, result] of [
  ["Automation", "CI/CD"],
  ["Deadline", "Skipped"],
  ["Bug", "Regression"],
  ["Time", "Test Suite"],
  ["Developer", "QA"],
  ["Friday", "Ruined Weekend"],
  ["Retry", "Flaky Test"],
  ["Fix", "Passed"],
  ["Production", "YOLO"],
])
  add("Regression Testing", other, result, art[result]);

export const recipes = Object.entries(book).map(([k, c]) => [
  ...k.split("|"),
  c,
]);
export const goals =
  "Code Coffee Bug Meeting AI GitHub Internet React Unicorn Burnout JavaScript Stack_Overflow Outage Goat_Farmer Merge_Conflict Tech_Debt Rubber_Duck LinkedIn QuackGPT ChatGPT Kubernetes Escape Profit Rust Full_Stack Humbled Tutorial_Hell Touch_Grass Container_Dating This_Game LARP Aura_Farming AI_Slop Tokenmaxxing Brainrot 67 Founder_Mode Crashout No_Cap Comeback_Arc Locked_In Clanker"
    .split(" ")
    .map((x) => x.replaceAll("_", " "));
export function paths() {
  let p = Object.fromEntries(base.map((x) => [x, []]));
  for (let i = 0; i < 20; i++) {
    let changes = 0;
    for (const [a, b, c] of recipes)
      if (
        p[a] &&
        p[b] &&
        (!p[c] || p[c].length > Math.max(p[a].length, p[b].length) + 1)
      ) {
        const r = [...new Set([...p[a], ...p[b], key(a, b)])];
        if (!p[c] || p[c].length > r.length) {
          p[c] = r;
          changes++;
        }
      }
    if (!changes) break;
  }
  return p;
}
