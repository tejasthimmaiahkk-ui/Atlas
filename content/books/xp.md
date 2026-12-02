# kind: book

@ xp
title: Extreme Programming Explained
author: Kent Beck, with Cynthia Andres
year: 1999
edition: Second edition, Embrace Change, 2004
pitch: The book that introduced Extreme Programming, a way of building software around short cycles, constant feedback and a small set of values. The second edition is the one to read. It is more reflective, explaining why the practices exist, and it presents XP as a path of continuous improvement open to teams of any size instead of a fixed recipe.

It is short and written as an argument. You will find thirteen primary practices, a further set of corollary practices, fourteen principles and five values, but the spirit matters more than the list.
why: XP is the ancestor of nearly everything that makes AI-assisted development workable: tests first, small steps, continuous integration and feedback at every time scale. Agents amplify whatever process they are placed in, so a team with fast feedback and small changes gets faster, while a team without them gets a larger pile of unreviewed code.

It is also a reminder that the hard parts are about people: communication, courage and respect, which is why the human edge track begins where it does.
brief: Kent Beck describes Extreme Programming as a way of working that turns good practice up as far as it will go: if reviews help, review all the time, if tests help, test all the time, and if short cycles help, make them very short. The second edition steps back from the first edition's list of rules to explain why. Practices serve values, values need principles to turn them into decisions, and any team can improve by looking at what hurts and choosing a practice that eases it.

The book has three layers. Chapter 1 introduces the idea, then Part I, Exploring XP (chapters 2 to 16), sets out the five values, the fourteen principles and the practices, thirteen primary and eleven corollary, along with the roles on a team and the thinking behind planning, testing, design and scaling. Part II, Philosophy of XP (chapters 17 to 25), steps back: where XP came from, why it rejects Taylorism, what it borrowed from Toyota, how to start, whether it can be done purely, and what community means.

Start with chapters 3 to 7, where the values, principles and primary practices live. The cheat sheet at the bottom lists all of them in one place.
idea: Five values guide the practices :: Communication, simplicity, feedback, courage and respect. When a practice does not fit your situation, go back to the values and choose a practice that serves them. :: extreme-programming, embrace-change
idea: Principles connect values to practices :: Fourteen principles, including humanity, economics, flow, redundancy, failure, quality and baby steps, help you decide what to do in a situation the practices do not cover. :: embrace-change, small-releases
idea: Feedback at every time scale :: Pair programming gives feedback in seconds, tests in seconds to minutes, continuous integration in minutes and the weekly and quarterly cycles in weeks and months. Each shortens the time between a decision and learning whether it was right. :: feedback-loop, continuous-integration, pair-programming
idea: Test-first programming :: Writing the test before the code makes you decide what done means, and gives you a safety net for change. It is the practice that later grew into test-driven development. :: test-driven-development, red-green-refactor
idea: Incremental design :: Invest in design a little every day, in proportion to the need, instead of designing everything up front or never. Keep it simple and refactor as you learn. :: simple-design, yagni, refactoring
idea: Small steps and small releases :: Baby steps lower the cost of being wrong. Releasing often and in small increments gives real feedback and keeps risk low. :: small-releases, parallel-change
idea: Sustainable pace and slack :: Energized work means working only as many hours as you can do well, and slack in the plan means you can keep promises when something goes wrong. :: embrace-change
idea: Whole team and shared code :: Everyone needed for the result sits together and shares responsibility for the code. This is the antidote to silos and to code that only one person understands. :: pair-programming, comprehension-debt
idea: Plan by managing scope :: Fix time and quality and let scope flex. Plan in short cycles and let the work teach you what to do next. :: embrace-change, small-releases
chapter: 1 | What is XP? | Introduces XP as a style of development built on values, principles and practices, with a focus on how people work together.
- XP is about doing software development well as a team: good technical practice, clear communication and a close working relationship with the people the software serves.
- It is extreme in the sense of turning the dial on good practices all the way up, and it is also a way of embracing change instead of resisting it.
- The second edition frames it as a path of continuous improvement that any team can start on from where it is.
chapter: 2 | Learning to drive | A story about learning to steer, used as a metaphor for development.
- A beginner tries to point the car and hold it still. A good driver makes many small corrections and looks well ahead.
- Software projects are the same: constant small adjustments beat a plan that is fixed once and then followed.
- The chapter sets the tone for the book: expect change, watch where you are headed and correct early.
chapter: 3 | Values, principles and practices | How the three layers fit together and why you need all of them.
- Values say what matters, practices say what to do tomorrow, and principles are the bridge, guides that connect the two in a particular domain.
- Practices without values turn into empty rituals. Values without practices stay vague.
- If a practice does not suit your context, return to the values and look for a practice that serves them.
chapter: 4 | Values | The five values and how they support each other.
- Communication: many problems come from things people did not tell each other, so practices such as sitting together, pairing and stories keep information flowing.
- Simplicity: do what is needed today, not what might be needed. The constant question is what the simplest thing is that could work, and it is easier to answer with good communication.
- Feedback: learn quickly whether you are right, in seconds with tests, in days with deployments and in weeks with real users.
- Courage: act well in the face of fear. That means telling the truth about progress, throwing away code that does not work and trying something new.
- Respect: care about your teammates and about the work. Without it the other values fail. The book notes that other values, such as safety, can be added to the list.
chapter: 5 | Principles | Fourteen guides that connect values to decisions.
- Humanity: software is made by people, who have needs for safety, belonging and growth.
- Economics: work has to pay for itself, and money and options have a time value.
- Mutual benefit: prefer actions that benefit everyone involved, including the future maintainers.
- Self-similarity: a pattern that works at one scale is worth trying at others.
- Improvement and reflection: do the best you can today while aiming to get better, and think about how you worked.
- Diversity, opportunity and failure: teams need different views, problems are chances to learn, and failure is information if you learn from it.
- Flow, redundancy, quality, baby steps and accepted responsibility: keep value moving steadily, back up critical safeguards, do not trade quality away for speed, take small steps and accept ownership instead of having it assigned.
- Use the principles when no practice covers your situation.
chapter: 6 | Practices | What a practice is, and how to treat them.
- A practice is something you can start doing tomorrow and see the effect of.
- Practices support each other. Some are safe on their own and some become risky until others are in place.
- Judge a practice by whether it serves the values for your team, and adapt it when it does not.
chapter: 7 | Primary practices | The thirteen practices to start with, each safe to try on its own.
- People: sit together, whole team, informative workspace, energized work and pair programming.
- Planning: stories describe work in customer terms, a weekly cycle and a quarterly cycle set the rhythm, and slack lets you keep promises.
- Building: a ten-minute build, continuous integration, test-first programming and incremental design.
- Each is described in a few paragraphs on what it looks like and why it works. The full list is in the cheat sheet below.
chapter: 8 | Getting started | You already develop software, so you have already started.
- Find your team's biggest problem, pick a practice that addresses it, and keep at it until another problem becomes the biggest.
- Change is gradual and best led from within the team, with a coach, by showing results instead of giving a talk.
- There is no right order. The right first step is the one aimed at your real pain.
chapter: 9 | Corollary practices | Practices that are harder, or risky, without a base of primary ones.
- Real customer involvement, incremental deployment, team continuity, shrinking teams and root-cause analysis.
- Shared code, code and tests as the only permanent artifacts, a single code base, daily deployment, negotiated scope contracts and pay-per-use.
- Try them once the primary practices are working, since some depend on a high level of trust or discipline.
chapter: 10 | The whole XP team | Everyone needed to deliver the result is part of the team.
- Roles covered include testers, interaction designers, architects, project managers, product managers, executives, technical writers, users, programmers and human resources.
- Each role contributes inside the team instead of handing work over a wall. Testers help define done, architects work through the code alongside others and managers keep the team in touch with the rest of the organization.
- XP rewards generalists who are willing to learn, and treats a role as something a person does, not who they are.
chapter: 11 | The theory of constraints | Improvement comes from relieving the one factor that limits flow.
- In any system the limiting step controls the pace. Speeding up the other steps only builds a queue in front of it.
- Find the constraint, make the most of it, make everything else support it, and then look for the next one.
- On software teams the constraint can move between requirements, development, testing and deployment, so look at where work waits.
chapter: 12 | Planning: managing scope | Fix time and quality, and plan by choosing what to build.
- Scope is the dial you adjust, so decide in order of value and be ready to drop the least valuable items.
- Developers estimate cost and the business decides priority, and both sides revisit their numbers as they learn.
- Plan in short cycles and watch what actually gets done, so your plans improve.
chapter: 13 | Testing: early, often and automated | Why testing happens up front and continuously.
- The longer a defect lives before it is found, the more it costs, so test as soon as the code exists.
- Automated tests give quick, repeatable feedback and make change safe.
- Programmers write tests as they go, which also improves design, since code that is easy to test tends to be loosely coupled and cohesive.
chapter: 14 | Designing: the value of time | Design is an economic question about when to invest.
- A design should fit what is needed now, and effort spent on flexibility only pays if the flexibility gets used.
- Money and options are worth more sooner, so it often wins to delay a decision and keep the design as simple as the code allows.
- Invest in design a little every day, and keep the structure clean so that tomorrow's change stays cheap.
chapter: 15 | Scaling XP | Adapting the approach to bigger or riskier work.
- The chapter looks at growth along several dimensions: number of people, investment, size of the organization, time, complexity of the problem and of the solution, and consequences of failure.
- You scale by understanding the principles behind the practices and applying them at the larger level, instead of copying the small-team recipe.
- Self-similarity helps, since patterns that work for a team often work for a team of teams.
chapter: 16 | Interview | The author answers common questions about XP.
- A question-and-answer conversation that takes up misunderstandings and objections.
- It is a quick way to hear how the author thinks the ideas apply in awkward situations.
chapter: 17 | Creation story | How XP came about.
- The story of a payroll project at a car maker, where a small team tried out the practices and found that they worked together.
- It shows that XP came out of practice, from trying things and keeping what worked, rather than from a theory.
chapter: 18 | Taylorism and software | The old model of work that XP argues against.
- Scientific management separated thinking from doing and treated workers as interchangeable parts following a set procedure.
- Software is knowledge work with constant change, so separating planners from builders, and design from coding, produces delay and loses information.
- XP puts decisions close to the people who have the information.
chapter: 19 | Toyota Production System | Lessons from lean manufacturing.
- Small batches, pull instead of push and a steady flow reduce waste and expose problems early.
- Stopping to fix a problem at its source beats shipping defects downstream.
- The parallels with XP are strong: small releases, continuous integration and tests that stop the line when something breaks.
chapter: 20 | Applying XP | Practical advice on adoption.
- Choosing a coach: look for someone who helps the team learn instead of someone who tells them what to do.
- When you should not use XP: situations where people will not be honest, will not cooperate or are not free to change how they work.
- Start where you are and keep the values in view.
chapter: 21 | Purity | XP does not have to be done perfectly.
- Doing every practice exactly as written is not the point, and a team can get good results with some of them.
- Be wary of purity tests and of using XP as a badge, and do not rely on certification to prove you do it well.
- What counts is that the values show up in your daily work.
chapter: 22 | Offshore development | XP's reliance on closeness meets distance.
- Time zones and distance make communication and feedback harder, and those are the things XP depends on most.
- Ways to cope include shortening cycles, investing in the relationship between sites and bringing people together at key moments.
chapter: 23 | The timeless way of programming | The influence of pattern thinking from architecture.
- Christopher Alexander's ideas about building, where good form grows out of use and small repeated adjustments, shaped software patterns and XP's incremental design.
- Quality in code is something people can feel, and craft is how you get it.
chapter: 24 | Community and XP | XP spreads and survives through people sharing.
- A practice is learned from other practitioners, so find local groups and mentors.
- The community debates and improves the ideas, and the second edition itself is a product of that.
chapter: 25 | Conclusion | A closing call to improve.
- XP is a way to build better software with the people you work with, and it is a path of small changes rather than a one-time switch.
- Start with your next real problem and one practice. The book ends by asking you to begin.
apply: Adopt three practices, not thirteen :: For a solo game project, start with test-first programming, a ten-minute build and a weekly cycle. Add the others only when you feel the pain they address.
apply: Make the build and the tests fast :: Time your full test run and your build from a clean checkout. If either takes longer than ten minutes, make speeding it up your next task, because agents depend on that loop as much as people do.
apply: Pair with the agent :: Treat a session as pair programming. You navigate by saying what and why while the agent drives, then swap by writing the next failing test yourself and letting it make the test pass.
apply: Run a weekly cycle :: Every week choose a few stories, write what done looks like for each, and finish with a short review of what you learned. It pairs well with the slicing exercise in the agentic track.
sheettitle: Values and practices at a glance
sheetintro: Everything the book names, in one list. Start from the values, pick the one practice that eases your biggest current pain, and add more only when that one is working.
sheet: Communication :: Make sure the people who need to know actually know, and talk about problems early.
sheet: Simplicity :: Do what is needed now and no more. Ask for the simplest thing that could work.
sheet: Feedback :: Shorten the time between a decision and learning whether it was right.
sheet: Courage :: Act well despite fear: tell the truth, drop what is not working, try the new thing.
sheet: Respect :: Care for your teammates and the work, since the other values rest on it.
sheet: Sit together :: Put the team in one space so that conversation is cheap.
sheet: Whole team :: Everyone needed to deliver is on the team and feels they belong to it.
sheet: Informative workspace :: The room shows the state of the project at a glance.
sheet: Energized work :: Work only the hours you can do well, so that you stay sharp and sustainable.
sheet: Pair programming :: Two people at one machine give continuous review and shared knowledge.
sheet: Stories :: Plan with small descriptions of value the customer can see.
sheet: Weekly cycle :: Plan and review one week at a time.
sheet: Quarterly cycle :: Step back each quarter for themes, the big picture and team reflection.
sheet: Slack :: Put minor tasks in every plan so that you can drop them and keep your promises.
sheet: Ten-minute build :: Build everything and run all the tests automatically in about ten minutes.
sheet: Continuous integration :: Merge and test changes within a few hours, so that integrations stay small.
sheet: Test-first programming :: Write a failing automated test before the code.
sheet: Incremental design :: Invest a little in design every day, in proportion to the need.
sheet: The fourteen principles :: Humanity, economics, mutual benefit, self-similarity, improvement, diversity, reflection, flow, opportunity, redundancy, failure, quality, baby steps, accepted responsibility.
sheet: The eleven corollary practices :: Real customer involvement, incremental deployment, team continuity, shrinking teams, root-cause analysis, shared code, code and tests, single code base, daily deployment, negotiated scope contract, pay-per-use.
lessons: d-xp, d-tdd, d-migrations, a-vertical-slices
read: url:Table of contents (publisher)=https://www.informit.com/store/extreme-programming-explained-embrace-change-9780134051987
