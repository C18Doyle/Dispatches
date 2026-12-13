  italy: {
    id: "italy",
    seal: "COMANDO SUPREMO",
    name: "Italian High Command",
    dates: "1939–1945",
    brief: "Direct Italy's war from the declaration of non-belligerence to the armistice split.",
    accent: "#2e4a6b",
    dynamic: true,
    start: "nonBelligerence39",
    resolveNode(id, flags, meters) {
      const nodes = {
        // The prelude (September 1939 to June 1940). The campaign used to open at the declaration of war; these four reports are the decisions before it
        // that the record leaves a command to make: whether to stay out when Germany goes to war, where the coal is to come from, what to promise Hitler at
        // the Brenner, and what to answer the Duce's memorandum of 31 March. What the player chooses is carried as flags (nb39, coal40, brenner40, memo40)
        // that the declaration report mentions in a sentence and that move the meters; none of it is a hidden bonus. Dates are checked against Wikipedia
        // (Pact of Steel; Italy in World War II; Brenner Pass meetings) and the rest are drafted from the secondary literature
        // (claims/allied-italian-prelude.json), with the memorandum and the appointments marked as not reopened against a primary source.
        get nonBelligerence39() {
          return {
          date: "SEPTEMBER 1939",
          title: "The Word for Waiting",
          historicalRecord: true,
          situation:
            "Germany invaded Poland on 1 September, and Britain and France declared war on 3 September. Italy signed the Pact of Steel with Germany in May, an alliance that binds each to the other's side in a war, and the Duce has been told by his own staff that the army and the navy will not be ready for a war before 1942. Hitler did not warn Rome of the date. In the last days of August the Italian side sent a list of what it would need to fight, so long that the Germans said they could not supply it, and Berlin has let it be understood that it does not ask Italy for troops in the first months. Britain and France would sooner have Italy out of the war than in it. Mussolini has to give the word for what Italy is. It can be an ally, a neutral, or something that has not yet been named." +
            (flags.hardMode ? " Whatever word is chosen will be read in Berlin as a verdict on the alliance." : ""),
          choices: [
            {
              label: "Declare non-belligerence: stand by the alliance in word and stay out of the fighting while the army is rearmed",
              advisor: { name: "Badoglio", position: "The army cannot fight a modern war until it has the guns, the vehicles and the stocks, and an alliance that does not require it to fight yet is an alliance that has not yet been tested." },
              historical: true,
              setFlags: { nb39: "wait" },
              impact: { manpower: 1, fuel: 1, initiative: -1 },
              next: "coal40",
              outcome:
                "What happened. The Council of Ministers declared Italy's non-belligerence on 1 September. The word was chosen so as not to be neutrality, which the Duce would not accept, and it left Italy free to enter on Germany's side at a later time. The country had the winter to rearm in, and the Allies had a reason to keep trading with it. Mussolini, who disliked being left out of a war, never stopped looking for the moment to leave it.",
            },
            {
              label: "Declare neutrality outright: set the Pact of Steel aside and trade with both sides",
              advisor: { name: "Ciano", position: "Italy has no quarrel with Poland, the Pact of Steel was never meant to be called on this soon, and a country that is not ready for war owes an alliance nothing." },
              setFlags: { nb39: "neutral" },
              impact: { manpower: 1, fuel: 1, initiative: -2 },
              next: "coal40",
              uncertain: [
                {
                  weight: modWeight(45, meters.initiative),
                  title: "A neutral's trade",
                  setFlags: { nb39: "neutral" },
                  impact: { manpower: 1, fuel: 1, initiative: -1 },
                  outcome:
                    "Speculative. London and Paris welcome the word, and the ships that bring coal and oil to Italian ports are not stopped. The factories run through the winter and the stocks are better than they would have been. Berlin reads it as a desertion and says so, and the Duce, who has been told that he is now the leader of a country that is not at war, has to find his place in a Europe that has not asked for him.",
                },
                {
                  weight: 100 - modWeight(45, meters.initiative),
                  title: "Berlin does not forgive it",
                  setFlags: { nb39: "neutral" },
                  impact: { manpower: 0, fuel: 0, initiative: -2 },
                  outcome:
                    "Speculative. The German ministries slow the steel and the coal that were promised, and the German press says what it thinks of the friends of the Axis. The Allies, who do not trust a government that signed the Pact in May, give less than was hoped. Italy has a neutrality that nobody respects and nobody rewards.",
                },
              ],
            },
          ],
          };
        },

        get coal40() {
          return {
          date: "FEBRUARY – MARCH 1940",
          title: "Coal",
          historicalRecord: true,
          situation:
            "Italy has hardly any coal of its own, and what it burns comes by sea. Before the war most of it came from Britain and Poland, and since the autumn the British have been making the passage harder with contraband control, and Italy's own ships have been stopped and searched in the Mediterranean. In February the Germans offered coal by rail through the Brenner, to be paid for in Italian goods, and from 1 March the Royal Navy has stopped German coal going to Italy by sea. The Italian staff knows what it means. The country can have its coal from the ally that is at war with Britain, or it can seek an arrangement with the power that controls the sea. The railway is open. The harbours are not. The navy needs oil more than coal, and the oil also comes by sea." +
            (flags.nb39 === "wait" ? " The war has so far cost the country nothing it did not choose to spend, and the autumn's stocks are lower than the staff had hoped." : "") +
            (flags.nb39 === "neutral" ? " The country has declared itself neutral, and both sets of ships have been asked to respect the word." : "") +
            (flags.hardMode ? " The Duce reads the coal figures himself, and does not like the sum." : ""),
          choices: [
            {
              label: "Take the German coal by rail over the Brenner and pay for it in goods: the alliance is the one supplier that cannot be stopped at sea",
              advisor: { name: "Ciano", position: "The coal will come from the north, and the north will have the right to ask for what it pleases in return, so every ton bought is a ton of dependence." },
              historical: true,
              setFlags: { coal40: "german" },
              impact: { manpower: 0, fuel: 1, initiative: 0 },
              next: "brenner40",
              outcome:
                "What happened. German coal began to arrive by rail through the Brenner in the spring, and the Italian economy came to depend on it. The British stopped coal reaching Italy by sea from 1 March, a measure the Italian press called an act of hostility. Coal had been an argument for friendship with London in 1939. By the summer it was an argument for the Axis, and was said so in Rome.",
            },
            {
              label: "Seek a trade bargain with London and Paris: coal, oil and credit in return for keeping out of the war",
              advisor: { name: "Badoglio", position: "A country that cannot fuel its fleet cannot choose its enemy, and the only supplier with a navy is the one that is at war with Germany." },
              setFlags: { coal40: "london" },
              impact: { manpower: 0, fuel: -1, initiative: -1 },
              next: "brenner40",
              uncertain: [
                {
                  weight: modWeight(40, meters.initiative),
                  title: "A bargain, for now",
                  setFlags: { coal40: "london" },
                  impact: { manpower: 0, fuel: 1, initiative: -1 },
                  outcome:
                    "Speculative. London lets the coal through in return for a promise, and the Italian ships sail under British inspection. The deal is explained to Berlin as a matter of necessity. It is understood in Berlin as the opposite, and nobody in Rome, least of all the Duce, believes that it can last once the armies in the west are moving.",
                },
                {
                  weight: 100 - modWeight(40, meters.initiative),
                  title: "Not at that price",
                  setFlags: { coal40: "london" },
                  impact: { manpower: 0, fuel: -2, initiative: -1 },
                  outcome:
                    "Speculative. The talks stall on the terms. London asks for guarantees that Rome will not give, and the Germans, learning of the approach, make the coal from the north slower in coming. For a month the country has neither supplier, and the railway through the Brenner is the only one that will open again.",
                },
              ],
            },
          ],
          };
        },

        get brenner40() {
          return {
          date: "MARCH 1940",
          title: "The Brenner",
          historicalRecord: true,
          situation:
            "Ribbentrop has been in Rome, and Hitler has asked to see the Duce. The two men meet in a train at the Brenner Pass on 18 March, on the frontier that their countries share since the Anschluss. Hitler talks for most of the meeting and Mussolini, who has not been told of the German plans for Norway or of the date of the attack in the west, listens. Italy has been out of the war for seven months. The Duce has said more than once that Italy cannot stay out for ever. Hitler wants to know where Italy will stand, and would be glad to have British and French forces tied down in the Mediterranean. The question that the Comando Supremo will have to answer afterwards is what, if anything, the Duce said at the Brenner that the army will have to keep." +
            (flags.coal40 === "german" ? " The coal now coming through the pass will be discussed, along with what it will cost." : "") +
            (flags.coal40 === "london" ? " The approach to London is known in Berlin, and Hitler is not a man who forgets who was asked for what." : "") +
            (flags.hardMode ? " The Duce will be judged by his people on whether he came back from the Brenner as an ally or as a client." : ""),
          choices: [
            {
              label: "Tell Hitler that Italy will enter the war, but at a time of its own choosing, and ask for arms and coal",
              advisor: { name: "Mussolini", position: "Italy will go in, and it will go in as a partner and not as a satellite, which means on a day it chooses and with its own aims." },
              historical: true,
              setFlags: { brenner40: "promise" },
              impact: { manpower: 0, fuel: 0, initiative: 1 },
              next: "memo40",
              outcome:
                "What happened. At the Brenner on 18 March Mussolini told Hitler that Italy would enter the war on Germany's side, and gave no date. Hitler told him nothing about the plans for the attack in the west, which would begin less than two months later. The commitment was a general one and the army was not consulted on it. Ciano's diary is the usual source for the meeting.",
            },
            {
              label: "Give no commitment: thank Hitler, say that Italy's position is unchanged, and ask what Germany can do for the army first",
              advisor: { name: "Ciano", position: "A promise given at the Brenner will be quoted back in Rome in the summer, and Italy's interest is better served by asking for what it needs than by promising what it will do." },
              setFlags: { brenner40: "vague" },
              impact: { manpower: 1, fuel: 1, initiative: -1 },
              next: "memo40",
              uncertain: [
                {
                  weight: modWeight(45, meters.initiative),
                  title: "Hitler accepts it",
                  setFlags: { brenner40: "vague" },
                  impact: { manpower: 1, fuel: 1, initiative: 0 },
                  outcome:
                    "Speculative. Hitler hears the answer without comment, and the meeting ends on a better footing than either side expected. Berlin takes it as a sign that the Duce is waiting for a victory. The Italian side keeps its freedom of action for another two months, and the coal goes on arriving.",
                },
                {
                  weight: 100 - modWeight(45, meters.initiative),
                  title: "A cooler Berlin",
                  setFlags: { brenner40: "vague" },
                  impact: { manpower: 0, fuel: -1, initiative: -1 },
                  outcome:
                    "Speculative. The German side notes that the Duce has made no promise, and the ministries in Berlin do not hurry with the arms and the coal. The Duce, who dislikes being treated as an ally who must be asked, takes the slowness as an insult and begins to look for a way to make the point.",
                },
              ],
            },
          ],
          };
        },

        get memo40() {
          return {
          date: "31 MARCH 1940",
          title: "The Memorandum",
          historicalRecord: true,
          situation:
            "Mussolini has written a memorandum to the King, to Ciano and to the chiefs of the armed forces, dated 31 March. It says that Italy cannot stay out of the war to the end without giving up its place as a great power. And it describes the war Italy is to fight, a war of its own in the Mediterranean and in Africa, parallel to Germany's, with the army on the defensive in the Alps. It does not give a date. The Comando Supremo has to answer it. Badoglio has the estimates of the service chiefs on his desk, and they are those of a country that has had a winter to prepare and is not much readier than it was. The Duce is not asking whether Italy should fight. He is asking what he is to be told when the day comes." +
            (flags.brenner40 === "promise" ? " The promise made at the Brenner a fortnight ago is on the record, and Berlin will expect it to be kept." : "") +
            (flags.brenner40 === "vague" ? " Nothing was promised at the Brenner, and the memorandum is the first statement in writing that Italy will fight." : "") +
            (flags.hardMode ? " An answer that sounds like a refusal will be read in the Palazzo Venezia as one." : ""),
          choices: [
            {
              label: "Plan the parallel war: a defence in the Alps, an offensive in Libya and East Africa, and the fleet in the Mediterranean",
              advisor: { name: "Badoglio", position: "If there is to be a war, it should be fought where Italy can reach, in the Mediterranean and in Africa, and with the defensive on every other front." },
              historical: true,
              setFlags: { memo40: "parallel" },
              impact: { manpower: 0, fuel: -1, initiative: 1 },
              next: "nonBelligerence40",
              outcome:
                "What happened. The memorandum set the pattern the war was fought on, a guerra parallela, with Italy fighting Britain in the Mediterranean and Africa for aims of its own and holding the Alps on the defensive. It did not say how the army that lacked guns, vehicles and fuel was to take Egypt, or how the fleet was to command a sea that the British could close at both ends. The Comando Supremo wrote its plans to the order and the Duce chose the day.",
            },
            {
              label: "Answer that the armed forces cannot fight before 1942 and ask for a longer horizon",
              advisor: { name: "Cavagnari", position: "The fleet's stock of fuel oil is the limit on how long it can fight, and the oil comes by sea, so the navy cannot be asked for a long war on a guess." },
              setFlags: { memo40: "later" },
              impact: { manpower: 1, fuel: 1, initiative: -2 },
              next: "nonBelligerence40",
              uncertain: [
                {
                  weight: modWeight(35, meters.initiative),
                  title: "The Duce accepts a delay",
                  setFlags: { memo40: "later" },
                  impact: { manpower: 1, fuel: 1, initiative: -1 },
                  outcome:
                    "Speculative. The Duce reads the answer and puts the memorandum away, and the staff has the summer for the stocks it has asked for. The pressure to act does not go. It waits for the news from the west, and when the news comes it is the news that decides.",
                },
                {
                  weight: 100 - modWeight(35, meters.initiative),
                  title: "A command that cannot be trusted",
                  setFlags: { memo40: "later" },
                  impact: { manpower: 0, fuel: 0, initiative: -2 },
                  outcome:
                    "Speculative. The Duce takes the answer as a refusal and says so, and the chiefs of staff learn that their estimates will be argued with by a man who has never read them. The Comando Supremo is not consulted on the next decisions of the spring, and the plans that are drawn up afterwards are drawn up without it.",
                },
              ],
            },
          ],
          };
        },

        get nonBelligerence40() {
          return {
          date: "JUNE 1940",
          title: "The Parallel War",
          historicalRecord: true,
          situation:
            "France is collapsing faster than anyone in Rome expected, and Mussolini has a decision that was supposed to have more time attached to it. Italy declared 'non-belligerence' (not neutrality, a deliberately temporary word) in September 1939, and the standing plan always assumed a longer war would eventually force a choice. It hasn't come to that. Germany looks likely to win outright within weeks, and the fear driving every argument in the Palazzo Venezia today is not that Italy might lose a war it joins now, but that it might win nothing at all from a war it sat out entirely. Badoglio, running the armed forces day to day, has a blunter number for the meeting. The army is short something like a third of the rifles and most of the reserve artillery its own mobilisation tables call for, and none of that gets fixed by a declaration of war." +
            (flags.nb39 === "neutral" ? " Italy has been called neutral since September, a word the Duce has never liked, and the choice he now faces is the more serious for it." : "") +
            (flags.coal40 === "german" ? " The coal that keeps the factories open comes through the Brenner, and the people who send it know what it is worth." : "") +
            (flags.coal40 === "london" ? " The approach to London over coal is remembered in Berlin, and it is remembered here." : "") +
            (flags.brenner40 === "promise" ? " The Duce told Hitler at the Brenner that Italy would come in, and Berlin has not forgotten the words." : "") +
            (flags.brenner40 === "vague" ? " The Duce gave Hitler no promise at the Brenner, and Berlin has noticed." : "") +
            (flags.memo40 === "parallel" ? " The plans of the Comando Supremo are drawn to the memorandum of 31 March, a defence in the Alps and a war of Italy's own elsewhere." : "") +
            (flags.memo40 === "later" ? " The chiefs of staff told the Duce on 31 March that the armed forces could not be ready before 1942, and he has not forgotten that either." : "") +
            (flags.hardMode ? " Nobody at the meeting can say what the Duce has already decided." : ""),
          choices: [
            {
              label: "Declare war now: France is already beaten, and the peace table seats only belligerents",
              advisor: { name: "Mussolini", position: "A few thousand dead are needed to sit at the peace table as a belligerent, which costs little now and would cost everything to arrive after the terms are written." },
              historical: true,
              setFlags: { italyEntry: "declare" },
              impact: { manpower: 0, fuel: 0, initiative: 1 },
              next: "alpsFront40",
              outcome:
                "What happened. Italy declared war on France and Britain on 10 June 1940, four days before Paris fell. The seat at the peace table it bought turned out to be worth less than advertised. Berlin dictated almost all of France's armistice terms, and Italy's own war, launched to share in a victory already mostly won, still had to be fought from where the army's readiness really stood, not where the timing suggested.",
            },
            {
              label: "Hold non-belligerence a while longer: rebuild stocks before committing to a shooting war",
              advisor: { name: "Badoglio", position: "An army with a third of its rifle stocks unfilled does not become ready by being told the war has started but by having the rifles, and arriving late to a war that can be fought is better than on time to one that cannot." },
              setFlags: { italyEntry: "wait" },
              favor: 1,
              impact: { manpower: 1, fuel: 0, initiative: -1 },
              next: "extendedHoldout40",
              outcome:
                "Mussolini himself never seriously considered this road, whatever his generals privately wished. France is collapsing whatever Rome's timetable, and the peace conference forming in its wake will seat whoever is a belligerent when it meets. Holding out a few more weeks costs the one asset the 'parallel war' concept was built on, being present at the finish, in exchange for readiness numbers the standing mobilisation plan says the army still needs.",
            },
          ],
        };
        },
        // Round 19: a real delayed/avoided-entry fork off the "wait" choice above, which
        // previously only set a flavor flag before funneling into the same alpsFront40 node
        // "declare" used — no actual delay. This chain gives "wait" somewhere real to lead:
        // a genuine late-declaration branch, and — if the player keeps pushing it — a deep,
        // explicitly speculative non-belligerence arc with its own distinct ending states,
        // built to the same standard as the backMussolini branch below (historicalRecord: false
        // throughout, speculative: true from enduringNeutrality40 onward, marked plainly as
        // departing from the documented record, wired into positionLabel/projectedEnd/epilogue/
        // oneYearLater/mapOverrides/NODE_HIGHLIGHT_REGIONS).
        get extendedHoldout40() {
          return {
          date: "LATE JUNE 1940",
          title: "The Window Closes Without Rome",
          historicalRecord: false,
          situation:
            "The extra weeks this command argued for have arrived at their actual cost. Germany and France are finalising armistice terms this week at Compiègne, a negotiation Italy has no seat at because Italy has not yet declared war on anyone. The 'parallel war' doctrine's entire premise, being present as a belligerent when the peace table forms, is about to expire with France still fighting nobody but Germany. Badoglio's readiness numbers have improved only marginally in a month; Mussolini's patience for improving them further has not.",
          choices: [
            {
              label: "Declare now, even at the eleventh hour: a late entry is still an entry",
              advisor: { name: "Mussolini", position: "Late is not absent, and it is better to be recorded as the belligerent who arrived at the last possible hour than the one who never arrived at all." },
              historical: false,
              setFlags: { italyEntry: "lateDeclare" },
              impact: { manpower: 0, fuel: 0, initiative: 0 },
              next: "alpsFront40",
              outcome:
                "Rome declares war days before Compiègne settles the matter. Italy is technically a belligerent when France's armistice is signed, though with even less fighting behind the claim than the real declaration of 10 June managed. The peace-table logic the whole doctrine was built on survives in name only, as presence without participation.",
            },
            {
              label: "Let the window close: France settles its own armistice without Italy ever entering against it",
              advisor: { name: "Badoglio", position: "There is no dishonour in an army that waited to be ready, and there may be real dishonour in entering a war a week before the enemy stops fighting anyone at all, so let the window close." },
              setFlags: { italyEntry: "missedFrance" },
              favor: 1,
              impact: { manpower: 1, fuel: 0, initiative: -1 },
              next: "britainAloneQuestion40",
              outcome:
                "For the first time since Mussolini began arguing for a 'parallel war' a decade of doctrine assumed would always be there to join, Rome watches a European power's collapse happen entirely without Italian participation. France signs its armistice with Germany as a belligerent Italy is not, forfeiting whatever claim on French territory or colonies the peace table might otherwise have allowed. With France out of it, the questions still open are narrower and stranger. Is there still a war worth entering at all?",
            },
          ],
        };
        },
        get britainAloneQuestion40() {
          return {
          date: "JULY 1940",
          title: "A War Only Half Joined",
          historicalRecord: false,
          situation:
            "France is out, and Italy sat out its fall. No later diplomacy can undo that, whatever the peace conference in Paris finally looks like. Britain, alone now among the major powers still fighting Germany, has refused every overture towards a negotiated peace and is bracing for whatever comes out of the air campaign already building over the Channel. The Mediterranean ambitions this staff has argued over for years (Malta, Egypt, Suez) were never contingent on France; they are a British problem, not a French one. What is different this month is that entering the war now would mean entering it against Britain alone, for reasons that would have to stand on their own rather than ride the peace-table logic that justified the historical June declaration.",
          choices: [
            {
              label: "Declare war on Britain alone: the Mediterranean fight was always a British one, not a French one",
              advisor: { name: "Ciano", position: "Malta and Suez were never France's to contest, and if the government still wants Mare Nostrum it can want it without a peace table that no longer exists." },
              historical: false,
              setFlags: { italyEntry: "britainOnly" },
              impact: { manpower: 0, fuel: -1, initiative: 1 },
              next: "medStrategy40",
              outcome:
                "This declaration rests on a different idea from the real one. It is not a rush for a seat at a peace conference that no longer needs filling, but a direct bid for the Mediterranean prize itself. Italy enters a war it never fought in the Alps and never fought against France at all, funnelling straight into the Malta and Egypt argument that was always the more consequential theatre regardless of how the war started.",
            },
            {
              label: "Hold non-belligerence indefinitely: Rome stays out of the wider war entirely",
              advisor: { name: "Badoglio", position: "No doctrine requires this country to fight, only a decade of one man's rhetoric that assumed it always would, and he recommends the rhetoric be proven wrong." },
              setFlags: { italyEntry: "neutral" },
              favor: 1,
              impact: { manpower: 1, fuel: 1, initiative: -1 },
              next: "enduringNeutrality40",
              outcome:
                "No Italian government under Mussolini ever seriously considered this road beyond a planning paper, and it is treated as what it is, a counterfactual played forward on its own terms and not folded back into the war that happened. Rome stays out, not neutral in the legal sense the regime always insisted was different from non-belligerence, but functionally the same thing the word was invented to avoid admitting.",
            },
          ],
        };
        },
        get enduringNeutrality40() {
          return {
          date: "AUTUMN 1940",
          title: "The Cost of Staying Out",
          historicalRecord: false,
          speculative: true,
          situation:
            "Speculative. No Italian government under Mussolini pursued this policy beyond the margins of a planning paper, and from here it is played forward on its own terms, without being folded back into what actually happened. Lasting non-belligerence is a stranger position for this regime than it sounds. The whole domestic case for Fascism rested on martial prestige, and a government that sits out a war Germany seems to be winning hands its opponents, what few survive, the one argument they never had before. Berlin has said nothing formal yet. Hitler's attention is elsewhere this autumn, but nobody here expects Berlin to leave an Axis partnership with no Italian war to show for it unexamined for ever.",
          choices: [
            {
              label: "Hold firm publicly: declare non-belligerence a settled, permanent state policy",
              advisor: { name: "Mussolini", position: "He would rather rest the government's legitimacy on having judged the war correctly than on having joined it, since joining is rewarded far less often than his generals assume." },
              checkLabel: "Initiative",
              disabledReason: (meters.initiative || 0) >= -3 ? undefined : "too little standing left in the regime's own propaganda apparatus to sell indefinite non-belligerence as strength rather than weakness",
              setFlags: { neutralItaly40: "declared" },
              impact: { manpower: 1, fuel: 1, initiative: -1 },
              next: "germanPressure41",
              outcome:
                "This is a public, formal commitment. The regime's propaganda presents non-belligerence as a judgment and not an absence, which is harder to sell at home than a declaration of war would have been, but it is still a commitment. What it does not settle, and cannot settle unilaterally, is what Berlin eventually decides to do about an ally that never fought.",
            },
            {
              label: "Stay non-belligerent but quietly hedge: maintain contingency plans in case Berlin's patience runs out",
              advisor: { name: "Badoglio", position: "Say what the propaganda ministry needs said, but the army's readiness is not staked on Berlin's goodwill lasting indefinitely, whatever gets announced on the radio." },
              setFlags: { neutralItaly40: "hedge" },
              favor: 1,
              impact: { manpower: 0, fuel: 0, initiative: 0 },
              next: "germanPressure41",
              outcome:
                "A more careful stance. Italy is non-belligerent in public and plans for contingencies in private, in case the regime has misjudged Berlin's patience. It costs nothing today and buys, at most, a head start on a crisis this command hopes never arrives.",
            },
          ],
        };
        },
        get germanPressure41() {
          return {
          date: "1941",
          title: "Berlin's Patience, Tested",
          historicalRecord: false,
          speculative: true,
          situation:
            "A year into a European war Italy has still not entered on either side, Berlin's attention through most of 1941 is consumed by a campaign in the Soviet Union that dwarfs anything the Mediterranean could offer, which has, so far, worked in Rome's favour more than any Italian diplomacy has. But an ally that contributes nothing militarily while occupying strategically significant territory on Germany's southern flank is not a standing arrangement Berlin's own planners are likely to leave unexamined forever, particularly once the Eastern campaign's own demands make every spare division and every secure supply route worth having elsewhere. What this command controls is not whether the question gets asked, only how it answers when it does." +
            (flags.neutralItaly40 === "hedge"
              ? " The contingency planning kept quiet since last autumn has not gone entirely unnoticed. German liaison officers have asked more questions about Italian mobilisation readiness than a purely neutral posture would explain."
              : ""),
          choices: [
            {
              label: "Offer economic concessions short of alliance (raw materials, basing rights, transit access) to keep Berlin tolerant of the arrangement",
              advisor: { name: "Ciano", position: "Berlin does not have to be given a war, only enough of what a war would have provided that the difference stops mattering to them." },
              checkLabel: "Matériel",
              disabledReason: (meters.fuel || 0) >= -2 ? undefined : "too little left in reserve to offer German transit and resource access without visibly straining the arrangement it's meant to protect",
              setFlags: { neutralItalyResponse41: "concede" },
              impact: { manpower: 0, fuel: -2, initiative: 0 },
              next: "neutralItalyEnd45",
              uncertain: [
                {
                  weight: modWeight(55, meters.initiative),
                  title: "The concessions hold Berlin's patience, for the duration",
                  setFlags: { neutralItalyPressure: "tolerated" },
                  impact: { manpower: 1, fuel: 0, initiative: 1 },
                  outcome:
                    "The Eastern Front goes on absorbing everything Berlin can spare for the rest of the war, and a non-belligerent Italy that pays its way in raw materials and transit rights turns out to cost Germany less attention than forcing it into line would. The arrangement holds, uneasily but completely, for the duration. Italy spends the whole European war neither fighting nor fully sovereign, and never once fires a shot in it.",
                },
                {
                  weight: 100 - modWeight(55, meters.initiative),
                  title: "The concessions buy time, not tolerance",
                  setFlags: { neutralItalyPressure: "coerced" },
                  impact: { manpower: -1, fuel: -1, initiative: -1 },
                  next: "neutralItalyOccupied42",
                  outcome:
                    "What the concessions bought turns out to be measured in months, not years. It was useful cover while Berlin was busy elsewhere, not a lasting settlement. By late 1942, with the strategic picture shifting and Rome's usefulness as a compliant-but-uncommitted neighbour no longer outweighing the risk of leaving it that way, Berlin moves.",
                },
              ],
            },
            {
              label: "Refuse all concessions: stake this government's remaining legitimacy on unconditional independence",
              advisor: { name: "Mussolini", position: "A neutrality that pays tribute to be tolerated is not neutrality, and he would rather find out directly what the alliance was worth to Berlin than spend it slowly, concession by concession, finding out the same thing." },
              setFlags: { neutralItalyResponse41: "refuse" },
              impact: { manpower: 0, fuel: 1, initiative: 1 },
              next: "neutralItalyEnd45",
              uncertain: [
                {
                  weight: modWeight(35, meters.initiative),
                  title: "Berlin lets it stand: the Eastern campaign has no attention left to spare",
                  setFlags: { neutralItalyPressure: "tolerated" },
                  impact: { manpower: 1, fuel: 1, initiative: 2 },
                  outcome:
                    "Against the odds this staff gave it, the policy holds. Whatever irritation Rome's refusal causes in Berlin never turns into action, because the forces needed to compel Italy are forces the Eastern Front will not release for the rest of the war. Italy stays an independent non-belligerent, on no one's conditions, to the end of a European war it never entered. Mussolini staked his government's standing on that, and he is proved right.",
                },
                {
                  weight: 100 - modWeight(35, meters.initiative),
                  title: "Berlin answers the refusal directly",
                  setFlags: { neutralItalyPressure: "coerced" },
                  impact: { manpower: -2, fuel: -1, initiative: -1 },
                  next: "neutralItalyOccupied42",
                  outcome:
                    "The refusal does not go unanswered. German formations already stationed in southern France and the Balkans begin moving towards the Italian frontier within weeks, a much blunter form of pressure than the slow squeeze of the concessions path. Whatever independence this policy rested on is about to be tested directly instead of merely asserted.",
                },
              ],
            },
          ],
        };
        },
        get neutralItalyOccupied42() {
          return {
          date: "LATE 1942",
          title: "The Ultimatum",
          historicalRecord: false,
          speculative: true,
          situation:
            "What arrives is not an invasion in the usual sense. Berlin has neither the divisions to spare nor, this deep into the Eastern campaign, the appetite for conquering a nominal ally outright. It is closer to what Germany imposed on Vichy France's unoccupied zone the same season, when Allied landings in North Africa made a neutral southern France an intolerable risk. German formations move to occupy strategic points, the ports, the airfields and the Alpine passes, while offering Rome a choice dressed up as a formality. Accept German 'protection' and effective occupation without further resistance, or refuse it and find out directly what a German military response to an ally's refusal looks like.",
          choices: [
            {
              label: "Submit: accept German terms rather than resist a war this command spent two years avoiding",
              advisor: { name: "Cavallero", position: "An entire policy was built around not fighting this war, and the men it saved will not be spent proving a point about sovereignty at the last possible moment." },
              historical: false,
              setFlags: { neutralItalyEnd: "submit" },
              impact: { manpower: 1, fuel: -1, initiative: -1 },
              next: "END",
              outcome:
                "What Mussolini's regime spent two years and much of its credibility at home avoiding arrives anyway, only later and by a quieter road than the war it sidestepped would have taken. There are German garrisons at the ports and passes, an occupation in all but name dressed in whatever language the propaganda ministry can still manage, and a country that never fired a shot in this war ends up dominated by the same power its non-belligerence was meant to keep at arm's length.",
            },
            {
              label: "Resist: refuse the ultimatum and find out what a German response to an ally's defiance costs",
              advisor: { name: "Ciano", position: "Italy refused to fight for Berlin for two years, and he would like the government's last act to be another refusal, not simply being absorbed without a shot fired." },
              checkLabel: "Manpower",
              disabledReason: (meters.manpower || 0) >= -3 ? undefined : "too depleted a standing army left to make a refusal credible rather than merely symbolic",
              setFlags: { neutralItalyEnd: "resist" },
              impact: { manpower: -2, fuel: -1, initiative: 1 },
              next: "END",
              uncertain: [
                {
                  weight: modWeight(30, meters.initiative),
                  title: "The refusal holds: Berlin doesn't press further",
                  setFlags: { neutralItalyResistResult: "held" },
                  impact: { manpower: -1, fuel: 0, initiative: 1 },
                  outcome:
                    "Against most of this staff's private expectations, the refusal is not tested further for now. An occupation Berlin cannot fully resource on top of the Eastern Front's demands turns out to be a threat with less behind it than the ultimatum implied. Italy ends the year still formally independent, at a cost measured in reserves spent readying for a fight that, for now, doesn't come.",
                },
                {
                  weight: 100 - modWeight(30, meters.initiative),
                  title: "Berlin presses the point directly",
                  setFlags: { neutralItalyResistResult: "fought" },
                  impact: { manpower: -2, fuel: -1, initiative: -1 },
                  outcome:
                    "The country that spent two years engineering a way to avoid fighting this war ends up fighting a version of it after all, not alongside Germany and not, in any organised sense, against the Allies either, but directly against the ally its entire policy was built to placate. A stranger, smaller war than the one it avoided, against an opponent this army was never built or postured to face.",
                },
              ],
            },
          ],
        };
        },
        get neutralItalyEnd45() {
          return {
          date: "1945",
          title: "The War That Passed Rome By",
          historicalRecord: false,
          speculative: true,
          situation:
            "The war in Europe ends without this command ever having fought it. There was no declaration against France, no desert campaign, no Greek winter, and no armistice splitting the country between two rival governments. What the documented record's own Italy paid in casualties, occupied territory, and a fractured post-war reckoning between north and south, this Italy simply never billed. Nor does it have a place at whatever peace conference now assembles. A country that stayed out for six years is not a power anyone there is likely to consult about redrawing Europe.",
          choices: [
            {
              label: "Treat the outcome as vindication: the regime judged the war correctly, and history should say so",
              advisor: { name: "Mussolini", position: "Let the history books record what they will about courage, since he would rather be remembered as the government that judged a catastrophe correctly than the one that shared in it heroically." },
              setFlags: { neutralItalyRetrospect: "vindicated" },
              impact: { manpower: 0, fuel: 0, initiative: 1 },
              next: "END",
              outcome:
                "A verdict this command is, in fairness, better positioned to argue than almost any other in this war. The army is intact, the cities are unbombed, and the casualty lists of the real war don't exist here. What it costs is harder to put a number on. Italy gave up a seat where the post-war order gets decided the moment this government chose not to fight on either side.",
            },
            {
              label: "Acknowledge the cost plainly: surviving a catastrophe is not the same as having answered for it",
              advisor: { name: "Badoglio", position: "Italy is alive and the army intact, which is not a small thing after what the continent has done to itself in six years, but the country did not answer for anything, it only avoided being asked." },
              favor: 1,
              setFlags: { neutralItalyRetrospect: "unresolved" },
              impact: { manpower: 0, fuel: 0, initiative: 0 },
              next: "END",
              outcome:
                "That leaves a country that spent six years neither fighting fascism's war nor answering for having built the regime that might have joined one. In a Europe it had no hand in remaking, it must decide for itself what, if anything, that avoidance cost it.",
            },
          ],
        };
        },
        get alpsFront40() {
          return {
          date: "JUNE 1940",
          title: "The Alps Offensive",
          historicalRecord: true,
          situation:
            "France's collapse in the north leaves a strange, almost beside-the-point front open in the Alps. The French Army of the Alps is heavily outnumbered and already ordered to prepare a withdrawal. But it is dug into permanent fortifications that the Italian army's prewar planning never expected to assault this soon, with this little time to prepare. Army Group West's staff work was rushed together in days, not the months a mountain offensive against fortified positions would normally get." +
            (flags.italyEntry === "declare"
              ? " This is the gap in readiness Badoglio warned the declaration would expose, a shortage of rifles and a rushed staff plan, arriving on schedule."
              : flags.italyEntry === "wait"
              ? " The extra weeks this command spent arguing for before declaring bought a marginally less threadbare mobilisation than the historical timetable had, though not enough to turn a rushed mountain offensive into a properly planned one."
              : flags.italyEntry === "lateDeclare"
              ? " This command held out almost until the armistice before declaring. The gap in readiness Badoglio warned about is smaller than in the real war, but the window to use it against a French army already collapsing is smaller still."
              : "") +
            " The armistice clock is also running, France and Germany are already talking terms, which means whatever ground gets taken has to get taken fast to count for anything at the table at all.",
          choices: [
            {
              label: "Push hard for maximum territorial gains before the armistice closes the window",
              advisor: { name: "Graziani", position: "Whatever is held when the guns stop is what is held, and this week's casualties are better spent buying ground than the peace conference spent explaining why there is none to show." },
              historical: true,
              setFlags: { alpsFront40: "push" },
              impact: { manpower: -1, fuel: 0, initiative: 1 },
              next: "medStrategy40",
              // Round 21 (2026-10-05, Craig: the second Italian Order of Battle, the Alps
              // offensive, picked over the Epirus winter). Unlike Sedan, Moscow and Battle of
              // Britain Day, the historical result here is the unlucky one, so the minority
              // outcome comes first and the text that used to be this choice's own outcome is the
              // second: the player's plan can beat the odds the history gives it, not just match
              // them. Facts verified 2026-10-05 (Wikipedia, Italian invasion of France; Alfredo
              // Guzzoni): Army Group West under Crown Prince Umberto, with Graziani the de facto
              // commander, about 300,000 men in 18 infantry and 4 Alpine divisions with some 3,000
              // guns against about 85,000 French at the front; a directive of 7 June ordered an
              // "absolute defensive behaviour" and the offensive began on 21 June; the main attack
              // was by the 4th Army (Guzzoni) through the Little St Bernard Pass on a 34-40 km
              // front, with a secondary advance along the coast; the French had blown the bridges
              // on the Little St Bernard road and held the Redoute Ruinée with seventy men and the
              // advance post at Seloge; many Italian guns were Austro-Hungarian pieces captured in
              // 1918; the Italian fort on Mont Chaberton lost six of eight turrets to 57 shots from
              // French 280-mm mortars; the offensive "penetrated a few kilometres into French
              // territory" and Menton was the most significant conquest; Italian losses were
              // about 640 killed, 2,631 wounded and 2,151 frostbitten, French about 40 killed.
              keyBattleSubgame: {
                id: "alps40",
                title: "Order of Battle: The Little St Bernard",
                flavor:
                  "The directive of 7 June said to stay on the defensive; the order of the third week of June says attack. Army Group West has some three hundred thousand men facing perhaps eighty-five thousand French in prepared positions, on passes that are still snowed in near the top. The French have blown the bridges on the Little St Bernard road and hold the old Redoute Ruinée above it, and a good part of the Italian artillery is Austro-Hungarian, captured in 1918. The Fourth Army's main thrust has to be weighted between the Alpini and infantry who have to climb, the guns that must range across the valleys, the aircraft that Italian staffs cannot easily call on, and the mule trails and the road that carry everything the army uses.",
                categories: [
                  { id: "assault", name: "Alpini & Infantry Assault", meter: "manpower" },
                  { id: "artillery", name: "Corps Artillery", meter: "fuel", strand: "ammo" },
                  { id: "air", name: "Regia Aeronautica", meter: "fuel", strand: "oil" },
                  { id: "supply", name: "Mules & Mountain Roads", meter: "fuel", strand: "ship" },
                ],
                // Assault highest — the Alpini and the line infantry are the army's best arm, and
                // the offensive turned on whether they could climb; Artillery second — a lot of
                // guns, many of them old; Air third — a large bomber fleet that could hardly be
                // directed from the ground, since orders forbade direct contact between the
                // services; Supply lowest, deliberately — one road with its bridges down and a
                // handful of mule trails are this battle's own ceiling, the same design choice as
                // Monte Marrone's mule trail.
                effectiveness: { assault: 2.3, artillery: 1.8, air: 1.7, supply: 1.6 },
                orderOfBattle: {
                  assault: {
                    units: [
                      "Fourth Army (Guzzoni), whose Alpine Army Corps made the main attack through the Little St Bernard Pass",
                      "First Army (Pintor) on the southern front",
                      "About 300,000 men in all: 18 infantry divisions and 4 Alpine divisions",
                    ],
                    real: "The offensive of 21 June penetrated a few kilometres into France and stalled, with Menton its most significant conquest. Italian losses were about 640 killed, 2,631 wounded and 2,151 cases of frostbite.",
                  },
                  artillery: {
                    units: [
                      "About 3,000 guns in Army Group West, many of them Austro-Hungarian pieces captured in 1918",
                      "The fortress guns of the Alpine Wall, including the fort on Mont Chaberton",
                    ],
                    real: "French 280-mm mortars silenced six of Chaberton's eight armoured turrets in 57 shots.",
                  },
                  air: {
                    units: [
                      "The 1a Squadra Aerea in northern Italy, with SM.79 and BR.20 bombers and CR.42 fighters",
                      "Against about 70 French fighters, 40 bombers and 20 reconnaissance aircraft in the Alps zone",
                    ],
                    real: "The services were forbidden to communicate directly, which made co-operation between the air force and the army almost impossible.",
                  },
                  supply: {
                    units: [
                      "Five practicable roads over the passes: the Little St Bernard, Mont Cenis, Montgenèvre, the Maddalena and the Col de Tende",
                      "Mule trains and the Alpini's own pack transport",
                    ],
                    real: "The French destroyed the bridges on the Little St Bernard road, which would have been the easiest route.",
                  },
                },
                // Round 23: orders from above in the campaign's hard mode (modeled, not documented).
                hardRule: { text: "Mussolini's order stands. The attack goes in along the whole front at once.", lockApproach: "wholeFront" },
                // Round 22. Verified 2026-10-05 (Wikipedia, Italian invasion of France): the offensive cost the
                // Italian army 2,151 frostbite casualties in four days, and the passes (the Little St Bernard is
                // above 2,000 metres) were still under snow.
                conditions: "The high passes are still under snow in late June, and the nights are cold enough that frostbite cost the Italian army 2,151 men in four days of fighting. The mountains and the weather make air support hard to direct.",
                terrainModifiers: { supply: 0.85, air: 0.9 },
                terrainNotes: { supply: "snow on the road and trails", air: "cloud over the passes" },
                attrition: [
                  { category: "assault", atLeast: 3, meter: "manpower", delta: -1, reason: "Frostbite on the heights" },
                ],
                // Field decision. Facts (Wikipedia, same article): the French blew the bridges on the Little St
                // Bernard road, held the Redoute Ruinee and the post at Seloge, and had 86 platoons of ski scouts;
                // on 21 June French 280-mm mortars silenced the Chaberton fort. The three answers are the real
                // options of the day; their payoff against each French posture is modeled.
                decisions: [
                  {
                    id: "roadOrHighGround",
                    time: "1100",
                    title: "The road or the high ground",
                    prompt: "The French have blown the bridges on the road and hold the old posts above it. Fighting up the road means mending it under fire. The Alpini could go over the high cols instead, through the snow, and come down behind the posts.",
                    options: [
                      {
                        id: "overCols",
                        name: "Send the Alpini over the high cols, around the French posts",
                        note: "Fast if no one is watching the cols, and costly if they are.",
                        bonus: 0,
                        bonusByPosture: { bridgesDown: 4, fortressGuns: 1, skiScreen: -3 },
                        reportLine: "The Alpini leave the road and climb towards the high cols, in single file through the snow.",
                      },
                      {
                        id: "mendRoad",
                        name: "Mend the road and bring the guns up behind the infantry",
                        note: "Slow, and it costs Matériel, but the guns can answer the forts.",
                        bonus: 0,
                        bonusByPosture: { bridgesDown: 1, fortressGuns: 4, skiScreen: 1 },
                        meters: { fuel: -1 },
                        costReason: "Engineers and guns committed to the road",
                        reportLine: "Engineers go to work on the broken bridges, and the guns wait on the road behind the infantry.",
                      },
                      {
                        id: "standFast",
                        name: "Stand on the ground already held and let the armistice talks decide the rest",
                        note: "No further risk, and nothing more gained.",
                        bonus: 0,
                        bonusByPosture: { skiScreen: 3 },
                        reportLine: "The army stops where it is and waits to hear what the armistice talks will give it.",
                      },
                    ],
                  },
                ],
                categoryContext: {
                  assault:
                    "The Alpini and the line infantry are the arm that climbs, and the passes are steep and still deep in snow. Each commitment here puts more men onto the slope in the first push.",
                  artillery:
                    "Many of the guns are old, and the French forts have the passes ranged. Each commitment here puts more of the corps artillery onto the fortified posts that block the way.",
                  air:
                    "The Italian bomber fleet is large, but the orders forbid the services to speak to each other directly. Each commitment here asks for a mission over the French posts and hopes it can be coordinated with the ground.",
                  supply:
                    "The French have blown the bridges on the Little St Bernard road, and beyond them there are only mule trails. Each commitment here puts engineers on the road and more mules on the trails.",
                },
                flashups: {
                  assault: [
                    "An Alpini battalion starts up the pass in single file, ice axes in their hands.",
                    "A line infantry company goes forward over the snow behind the Alpini.",
                    "A platoon reaches the first French post and finds it empty.",
                    "A company is pinned on an open slope by machine-gun fire from the ruins of the old fort.",
                    "The Alpini reach a ridge above the road and dig in at four in the morning.",
                  ],
                  artillery: [
                    "A battery of old Austro-Hungarian howitzers fires on a French post at the top of the pass.",
                    "The corps artillery shifts fire to a fort that has been shelling the approaches.",
                    "A French gun answers, and a shell lands among the mules.",
                    "A forward observer reports the guns are firing short at the limit of their range.",
                    "The guns fall silent for lack of shells on the right trail.",
                  ],
                  air: [
                    "A formation of Italian bombers goes over the pass, high above the cloud.",
                    "A bomber crew drops on a French post, and the observers on the ground cannot say where.",
                    "A flight of fighters patrols the valley, with nothing to fight.",
                    "A reconnaissance aircraft reports French guns moved to a new position above the road.",
                    "The air attack is cancelled for weather, and the ground troops are told after they have started.",
                  ],
                  supply: [
                    "Engineers begin to bridge the gap where the French blew the road.",
                    "A mule train struggles up the trail through the snow with the next day's rations.",
                    "A supply column halts behind a blown bridge and waits for the engineers.",
                    "A company that came up without winter clothing reports its first cases of frostbite.",
                    "Ammunition is carried the last miles to the front line on men's backs.",
                  ],
                },
                reportTimes: { open: "0400", contact: "0700", cats: ["0830", "1100", "1400", "1700"], reserve: "1930", counter: "2100" },
                idleLines: {
                  assault: [
                    "No extra men go up the slope. The attack goes in with what was on the start line.",
                    "The Alpini hold at the foot of the pass, and the road stays closed.",
                  ],
                  artillery: [
                    "No extra guns are brought to bear. The batteries fire on their plan and nothing more.",
                    "The corps artillery is given no new targets. The French posts above the road are left alone.",
                  ],
                  air: [
                    "No air mission is requested, and the bombers stay at their fields.",
                    "Nothing is asked of the air force, and the ground troops fight without it.",
                  ],
                  supply: [
                    "No extra effort goes into the road or the trails. The army carries what it has.",
                    "The engineers are left to the bridge, and the mule trains go up when they can.",
                  ],
                },
                verdicts: ["The Pass Is Forced", "The Mountain Holds"],
                verdictGrades: {
                  clean: "The Alpini climbed, the guns ranged on the posts, the road was mended, and the pass was forced before the French could make a stand.",
                  costly: "The pass is forced, but the army that did it is worn down by the snow and the road, and each arm paid for it.",
                  marginal: "The attack gets onto the pass but not through it. The French hold the high ground and the road stays closed.",
                  total: "The attack comes to a stop in the snow, with the road behind it still cut and the French still on the heights.",
                },
                counterattack: {
                  category: "assault",
                  severity: { skiScreen: 2, fortressGuns: 1, bridgesDown: 1 },
                  warn: {
                    1: "French posts on the heights are counterattacking along the line.",
                    2: "French ski patrols and mountain troops are massing for a counterattack on the flank of the advance.",
                  },
                  results: {
                    repulsed: "The French counterattack is thrown back and the line stays where it is.",
                    heldAtCost: "The line holds against the French, but the companies that held it are badly cut up.",
                    broke: "The French break into the line, and the fight goes on at close range in the snow.",
                    gaveGround: "The line falls back off the high ground rather than fight the French out where they struck.",
                  },
                },
              },
              uncertain: [
                {
                  weight: modWeight(25, meters.initiative),
                  title: "The pass is forced before the armistice",
                  setFlags: { alps40Result: "forced" },
                  impact: { manpower: 0, fuel: 0, initiative: 1 },
                  outcome:
                    "This is the less likely result, which the plan allowed for and the mountain gave almost no one. The road is mended, the Alpini climb above the French posts and the attack on the Little St Bernard gets over the pass before the armistice stops it. It is still a few valleys and a coastal town, nowhere near Nice or Savoy, but enough that Rome argues for its claims from a map and not from a wish.",
                },
                {
                  weight: 100 - modWeight(25, meters.initiative),
                  title: "The mountain holds",
                  setFlags: { alps40Result: "stalled" },
                  impact: { manpower: -1, fuel: 0, initiative: 1 },
                  outcome:
                    "The rushed offensive gains almost nothing. French fortified positions at Mont Cenis and along the frontier hold through the last week of the war in France against an attack put together too fast to be properly supported, and casualties run into the low thousands for a few villages' worth of ground. Mussolini's own later verdict on this episode was blunter than any staff assessment. He called the campaign an embarrassment he would rather not have fought at all. The territory claimed at the armistice table comes from the negotiation, not from what the offensive seized.",
                },
              ],
            },
            {
              label: "Limited, symbolic advance only: hold the line, let diplomacy do the work",
              advisor: { name: "Badoglio", position: "The negotiators in Munich will decide what Italy gets, and an offensive this rushed spends men to influence a decision that is not being made on this front." },
              setFlags: { alpsFront40: "limited" },
              favor: 1,
              impact: { manpower: 1, fuel: 0, initiative: -1 },
              next: "medStrategy40",
              outcome:
                "The historical judgment on the offensive that was launched applies here too, just without the casualties spent proving it. This front was never going to decide anything the armistice terms didn't already decide first. Restraint costs nothing tangible and saves several thousand men a rushed, under-prepared assault would otherwise have spent on fortified ground for symbolic returns, but it also leaves nothing on the record for the propaganda ministry to point to, in a war whose entire premise was arriving at the table with something to show.",
            },
          ],
        };
        },
        get medStrategy40() {
          return {
          date: "JULY 1940",
          title: "The Mediterranean Question",
          historicalRecord: false,
          situation:
            "With France out of the war, the Mediterranean question that Italian naval and colonial planners have argued over for years is suddenly real. Britain's presence in the sea Italian doctrine calls 'Mare Nostrum' now rests on two pillars, Malta and Egypt, and a serious attempt on either would need resources that the standing plans for both were never given. Malta sits astride every convoy route to Libya, weakly garrisoned in the war's opening weeks and, by the fleet staff's own admission, vulnerable to a properly resourced invasion before British reinforcement catches up. Egypt and the Suez Canal are the larger prize, defended by a British force in the desert next door that the Italians outnumber in men and in little else. Rome has never had to choose between these two objectives for real, because until this month there was always a war in France absorbing the argument instead." +
            // Round 21 (Alps echo): only when the player ordered the push and fought the battle.
            (flags.alpsFront40 === "push"
              ? (flags.alps40Result === "forced" ? " The army that forced the Little St Bernard is in better spirits than the staff expected." : "") + keyBattleEcho("alps40", flags)
              : ""),
          choices: [
            {
              label: "Move on Malta first: invade now, while the garrison is still weak",
              advisor: { name: "Cavagnari", position: "Every ship lost to Malta's air and submarines this year is one the Libya campaign needed and will not have, so take the island now while it can be taken, or spend the whole war paying its toll." },
              setFlags: { medStrategy: "malta" },
              impact: { manpower: -1, fuel: -1, initiative: 1 },
              next: "greeceDecision40",
              outcome:
                "The fleet staff argued for this invasion and the real Comando Supremo never ordered it. Here it is tried in earnest, this early, against a garrison that is still being reinforced and defences still being built, not the hardened position a later assault would meet. The risk is real and so is the opportunity, and every assessment this staff has says Malta will not stay this vulnerable for long.",
              uncertain: [
                {
                  weight: modWeight(45, meters.initiative),
                  title: "The window holds: Malta falls",
                  setFlags: { malta40: "fell", herculesResult: "fell" },
                  impact: { manpower: -1, fuel: 0, initiative: 1 },
                  outcome:
                    "The invasion the real Comando Supremo never risked succeeds. An amphibious and airborne assault, mounted while Malta's garrison is still a fraction of what British reinforcement will make it, takes the island within days, instead of the long siege a later assault on a hardened island would need. The convoy war to Libya is rewritten from this point forward. There is no year-long argument left to have about an Operation Hercules, because there is no island left across the shipping lanes to invade. What this early a commitment costs is Egypt's own timetable, spent on a target the record says really was there for the taking.",
                },
                {
                  weight: 100 - modWeight(45, meters.initiative),
                  title: "The garrison holds longer than estimated",
                  setFlags: { malta40: "held" },
                  impact: { manpower: -2, fuel: -1, initiative: -1 },
                  outcome:
                    "The general staff's optimism about a still-reinforcing garrison turns out to have been optimism and nothing more precise than that. The assault stalls against defences thinner than they will become but not thin enough, and the attempt is called off at a real cost in landing craft and paratroopers Italy cannot easily replace. Malta survives to harden, and the argument this choice was meant to end for good is instead still there to have again in a year, on worse terms.",
                },
              ],
            },
            {
              label: "Push into Egypt immediately: Suez is the prize that decides the theatre",
              advisor: { name: "Mussolini", position: "The war was not entered to besiege an island. Egypt is where the empire is decided, and the Tenth Army outnumbers Wavell's whole command on paper, so send them forward." },
              historical: true,
              setFlags: { medStrategy: "egypt" },
              impact: { manpower: 0, fuel: 0, initiative: 1 },
              next: "greeceDecision40",
              outcome:
                "What happened, late and with hesitation. The Tenth Army's advance into Egypt did not begin until September, and even then it stopped at Sidi Barrani, sixty miles short of the nearest serious British position, and dug in instead of pressing on. The paper numbers Mussolini cites were real; what they didn't capture was a logistics train built for colonial policing, not a mechanised desert offensive, and a British Western Desert Force that would spend the intervening months training for the counterattack this hesitation buys it time to prepare.",
            },
            {
              label: "Reach past both: press Berlin and Madrid for an Italian seat in closing Gibraltar",
              advisor: { name: "Ciano", position: "Malta and Egypt are the doors of the sea and Gibraltar is the lock on the whole house, and if it is opened without Rome at the table, the rest of the war will be spent being handed small change while Berlin and Madrid divide the estate." },
              setFlags: { medStrategy: "gibraltar" },
              impact: { manpower: 0, fuel: -1, initiative: 1 },
              next: "gibraltarGambit40",
              outcome:
                "This is the boldest answer to the Mediterranean question, and the real Ciano might well have argued for it, given the chance. He was vain, ambitious, and privately contemptuous of how little Rome was consulted on anything Berlin considered its own diplomacy. Instead of contesting the sea's two inner doors, Italy presses for a part in closing its western mouth altogether. Rome has never had a real seat at this particular table; whether pulling one up changes anything is a question this command is now committed to finding out.",
            },
          ],
        };
        },
        get gibraltarGambit40() {
          return {
          date: "SEPTEMBER 1940",
          title: "A Third Claimant at the Table",
          historicalRecord: false,
          situation:
            "Ciano's overture to Madrid runs at once into the same problem of supply that will, in the real war, sink Franco and Hitler's own meeting at Hendaye in October without Rome's help. Franco's price for entering the war is not applause, it is territory (French Morocco, the Oran district, weapons and grain Spain cannot feed itself without) and every acre of French North Africa promised to Madrid is an acre a rival claimant government in Rome has its own long-standing designs on. Italian colonial planning has eyed Tunisia, bordering Spanish-administered Morocco, for years; a Spain rewarded generously enough to move against Gibraltar is a Spain whose new North African border sits closer to Italian ambitions than Comando Supremo has ever had to plan around. The choice in front of Ciano is not whether Franco's price is real, the historical record already answers that, it is whether Rome is willing to grease that price with its own claims to get a result Berlin alone never quite bought.",
          choices: [
            {
              label: "Back Franco's price in full, in exchange for German guarantees on Italy's own claims elsewhere",
              advisor: { name: "Ciano", position: "Let Madrid have Oran if Oran unlocks Gibraltar for good, since a French department never going to be held is a fair trade for a written guarantee on Tunisia and Nice, a debt Berlin can be made to remember." },
              setFlags: { gibraltarGambit: "backFranco" },
              impact: { manpower: 0, fuel: -1, initiative: 1 },
              next: "gibraltarResolution40",
              outcome:
                "This is a real diplomatic risk, and an uncomfortable one for a government with its own list of French territory it wants at the peace table. Sweetening Franco's price with Italian consent, and not just Italian silence, is the one lever the real meeting at Hendaye never had. What it gains, if anything, is untried. Nothing in the record says Franco's caution was only ever about the price on offer.",
            },
            {
              label: "Hold back: let Madrid name its price to Berlin alone, and keep Rome's own claims out of the bargaining",
              advisor: { name: "Ciano", position: "There is a version in which Rome is remembered as the government that helped open Gibraltar and a version in which it gave away Tunisia's borders to buy a door Franco was never going to open, and he knows which one he will not risk his name on." },
              setFlags: { gibraltarGambit: "abstain" },
              impact: { manpower: 0, fuel: 0, initiative: -1 },
              next: "greeceDecision40",
              outcome:
                "Very much in keeping with the real Ciano's private view of Spanish and German diplomacy that he thought overreached and did not trust. Rome steps back from a negotiation whose terms it never controlled, and gives up whatever this attempt might have won. Hendaye happens or does not happen without an Italian hand in it, exactly as the record has it and for the reasons the record gives.",
            },
          ],
        };
        },
        get gibraltarResolution40() {
          return {
          date: "OCTOBER 23, 1940",
          title: "Hendaye, With Rome in the Room",
          historicalRecord: false,
          situation:
            "The meeting the record describes still takes place. Hitler's train halts at the border town of Hendaye, and nine hours of negotiation end with Franco's price unmet and Spain still out of the war. This time an Italian delegation is present, with Rome's guarantees offered alongside Berlin's. That changes the shape of the argument without touching its hardest limit. Franco's Spain, three years out of its own civil war, cannot feed itself without grain that only Germany and Italy could realistically promise, and cannot fight without weapons neither power can spare from fronts already open. Rome's guarantees on Tunisia and Nice sweeten Franco's offer without touching the real bottleneck, the food and equipment that would have to come out of this command's own fuel and manpower, on top of everything already committed to Libya and Greece.",
          choices: [
            {
              label: "Commit real Italian grain and fuel shipments to Spain: make the price affordable, not just politically sweeter",
              advisor: { name: "Cavallero", position: "Written guarantees cost this command nothing and bought nothing at Hendaye, while ships full of grain cost a great deal and might buy something, so spend the fuel and find out instead of keeping the promise cheap and watching it fail the same way." },
              checkLabel: "Matériel",
              disabledReason: meters.fuel <= -3 ? "no fuel reserve left to commit to shipments Spain would need to move" : undefined,
              setFlags: { gibraltarCommitment: "shipments" },
              impact: { manpower: 0, fuel: -2, initiative: 1 },
              next: "greeceDecision40",
              outcome:
                "The meeting at Hendaye in the real war never tested one thing, matériel and not just guarantees, set against Franco's stated price. Whether it was ever enough is still argued in every serious post-war account of the negotiation. Franco's caution ran deeper than any single shipment. His Spain had just spent three years destroying itself and had no illusions left about what a second war would cost a country that had not finished burying the dead of the first.",
              uncertain: [
                {
                  weight: modWeight(30, meters.initiative),
                  title: "Against the historical outcome, Franco moves",
                  setFlags: { gibraltarTaken: "success" },
                  impact: { manpower: -1, fuel: -1, initiative: 2 },
                  outcome:
                    "The failure at Hendaye turns out not to have been inevitable after all. A properly resourced offer, backed by Italian shipments that Berlin alone never put forward, gives Franco's war cabinet the material argument its more cautious members were missing. Spanish and German forces move on Gibraltar in early 1941, and the western mouth of the Mediterranean closes. Force H, the Gibraltar squadron that has spent a year raiding Italian convoys and escorting everything bound for Malta, no longer has a home port to sail from. Every convoy calculation this command has made since June 1940 is due for revision.",
                },
                {
                  weight: 100 - modWeight(30, meters.initiative),
                  title: "Franco's caution holds regardless",
                  setFlags: { gibraltarTaken: "failed" },
                  impact: { manpower: 0, fuel: -1, initiative: -1 },
                  outcome:
                    "Close to what happened, and on the evidence the likelier answer, though the costlier one. Franco's reluctance was never only a price to be met, and a Spain still counting the dead of its civil war declines a second war whatever Rome adds to Berlin's offer. The shipments are spent, the guarantees on Tunisia and Nice stand unused for now, and Gibraltar remains the British fortress it has always been. The real history reasserts itself despite a materially different attempt to bend it.",
                },
              ],
            },
            {
              label: "Guarantees only: Rome's claims are worth putting in writing, but not worth spending its own fuel reserve on Spain's war",
              advisor: { name: "Ciano", position: "He did not come to Hendaye to hand Franco Italy's fuel reserve on the strength of a hope, and Berlin can spend what Berlin is willing to spend, since his signature costs nothing the command cannot afford to lose." },
              setFlags: { gibraltarCommitment: "guaranteesOnly" },
              impact: { manpower: 0, fuel: 0, initiative: 0 },
              next: "greeceDecision40",
              outcome:
                "The safer version. Rome's territorial guarantees are offered but nothing material backs them, which is close enough to the real meeting at Hendaye that the result follows the record. Franco stays out and Gibraltar stays British. The only difference from history is a promise on Tunisia and Nice that has now been made twice, to two different governments, and will one day have to be squared.",
            },
          ],
        };
        },
        get greeceDecision40() {
          return {
          date: "OCTOBER 1940",
          title: "The Greek Question",
          historicalRecord: true,
          situation:
            "Hitler occupied Romania's oilfields in early October without so much as a courtesy cable to Rome, and Mussolini is furious at being treated as a junior partner told afterwards instead of consulted beforehand. His answer, now forming, is to treat Berlin the same way. Italy will invade Greece on its own initiative, on a timetable that nobody outside a small circle has been told. The plan is thin. It has had barely two weeks of preparation, and the army in Albania is the size of a garrison, not an invasion force. The timetable falls in the rainy season, and the general staff's own commander in Albania has warned privately that this is close to the worst month to attack across mountains with no roads to support it." +
            (flags.italyEntry === "declare"
              ? " Four months into a war entered on a peace-table deadline rather than a readiness one, the rifle and artillery shortfall Badoglio warned about in June has never closed. It has simply moved theatres, from the Alps to Albania."
              : flags.italyEntry === "wait"
              ? " Whatever the extra weeks bought in June, they bought nothing here. The army in Albania was a garrison, never going to be an invasion force on two weeks' notice, however the war started."
              : flags.italyEntry === "lateDeclare"
              ? " A declaration made days before France's own armistice ended the matter is, four months on, still finding out what it bought. Albania's garrison-scale army was never an invasion force on short notice, whenever the war it belongs to happened to start."
              : flags.italyEntry === "britainOnly"
              ? " This command entered a war against Britain alone, never against France. Even so, Albania's thin garrison inherits an invasion timetable set by Mussolini's anger at Berlin's moves in the Balkans, with an army built for defence and not attack in either version of this war."
              : "") +
            (flags.forkGreeceResistance
              ? " One report complicates the timetable further. Greek frontier units are said to be standing firmer than any pre-war assessment expected, even before the invasion has crossed the border in strength."
              : "") +
            " The case for delay is entirely military. The case against delay is that Mussolini has already decided, and has said so to people who are not in this room.",
          choices: [
            {
              label: "Proceed on the planned date: the political timing matters more than the readiness gap",
              advisor: { name: "Mussolini", position: "Hitler will find out from the papers that Italy has occupied Greece, and this time the balance will be re-established." },
              attested: { by: "Mussolini", text: "He will find out from the papers that I have occupied Greece.", source: "Mussolini to Ciano, 12 October 1940, in Ciano's Diary 1939-1943" },
              historical: true,
              setFlags: { greeceDecision: "proceed", trust: (flags.trust || 0) + (-1) },
              trustDelta: -1,
              impact: { manpower: 0, fuel: 0, initiative: 1 },
              next: "tarantoDoctrine40",
              outcome:
                "What happened. The invasion was launched from Albania on 28 October 1940, into weather every plan had assumed would not come, with an army about a third the size that later staff studies said the terrain and the Greek resistance required. It would be Comando Supremo's clearest unforced disaster of the war's early years, and everything that follows this decision (the winter reversal, the humiliating request for German rescue, Badoglio's resignation) traces back to this single date being chosen for reasons that had nothing to do with military readiness.",
            },
            {
              label: "Argue for delay: build the Albania force properly before committing to an invasion",
              advisor: { name: "Badoglio", position: "Two weeks is not a plan but a date with a plan's shape drawn around it, and given the spring and the roads it needs the Albania command might make this campaign work the way it is being described to the Duce." },
              setFlags: { greeceDecision: "delay", trust: (flags.trust || 0) + (1) },
              trustDelta: 1,
              favor: 1,
              impact: { manpower: 1, fuel: 0, initiative: -1 },
              next: "tarantoDoctrine40",
              outcome:
                "Most post-war accounts of the campaign say this argument should have won, and at the real meeting in October 1940 it did not. A properly supplied force in Albania, given time to build roads and a start in the dry season, removes most of what made the real invasion a rolling catastrophe. What it doesn't address is the political motive driving the date in the first place, Mussolini's need to answer Romania quickly rather than well, which this command spends outright rather than satisfies.",
            },
          ],
        };
        },
        get tarantoDoctrine40() {
          return {
          date: "NOVEMBER 1940",
          title: "The Taranto Shock",
          historicalRecord: true,
          situation:
            "Twenty-one ageing Fairey Swordfish biplanes, launched from a single British carrier on the night of 11 November, have done in one attack what years of naval planning assumed would take a battleship action. Torpedo nets that were budgeted, ordered and never delivered to Taranto's harbour matter more than any decision made that night. Three of the six battleships anchored there are sunk or crippled at their moorings, for the loss of two attacking aircraft. Half the Regia Marina's battle line is out of the war in a single evening none of the fleet's own doctrine had modelled as a live threat. Cavagnari, who signed off on Taranto's air defences without the nets those defences assumed, is finished as naval chief within weeks regardless of what happens next. The question that survives him is what doctrine the surviving fleet fights under from here." +
            (flags.forkFleetFast
              ? " One piece of unusually good news reaches the naval yards ahead of the argument over doctrine. Work on the damaged battleships is running ahead of the engineers' own first estimates, though nobody in Rome is yet willing to say in public when the ships will rejoin the battle line."
              : ""),
          choices: [
            {
              label: "Preserve the fleet: a 'fleet in being' doctrine, risked only when the odds are clearly favourable",
              advisor: { name: "Cavagnari", position: "No argument for boldness can be made after tonight, and what is left of the fleet is worth more sitting where the British have to plan around it than sunk proving a point." },
              historical: true,
              setFlags: { tarantoDoctrine: "preserve" },
              impact: { manpower: 0, fuel: 1, initiative: 0 },
              next: "greeceWinter40",
              outcome:
                "Largely what happened. After Taranto the battle line puts to sea rarely and cautiously, tying down a Royal Navy squadron in the Mediterranean that has to plan around it, without the fleet itself risking the encounters that could settle anything. Critics, then and since, call this a navy that spent the war as a threat instead of a weapon. Its defenders point out that a threat the enemy has to respect is not nothing, and that Taranto had just shown what happens when the fleet is caught unprepared.",
            },
            {
              label: "Commit to aggressive convoy escort: the Libya supply line needs the fleet exposed, not preserved",
              advisor: { name: "Iachino", position: "Every convoy the fleet does not escort to Libya is one the submarines and the RAF get uncontested, and caution over the harbour is a lesson about harbours and not about convoys." },
              setFlags: { tarantoDoctrine: "escort" },
              impact: { manpower: 0, fuel: -1, initiative: 1 },
              next: "greeceWinter40",
              outcome:
                "This is the course not taken in the real war, at least not on this scale. Putting the reduced battle fleet to work protecting convoys, instead of keeping it cautiously in harbour, gets more supply through to Africa, at the cost of surface actions that the weakened fleet, still without the ships lost at Taranto, is not expected to win outright. What this buys North Africa in fuel and equipment, it risks against a Royal Navy Mediterranean squadron that outnumbers what Taranto left standing, in the kind of open-water encounter the preservation doctrine was built to avoid.",
            },
          ],
        };
        },
        get greeceWinter40() {
          return {
          date: "NOVEMBER 1940 – MARCH 1941",
          title: "The Epirus Front",
          historicalRecord: true,
          situation:
            "The invasion that was supposed to be over before Athens noticed has overturned every planning assumption. The Greek army mobilised faster and fought harder than any prewar estimate allowed, and within two weeks it is the Italian force that is retreating back across the Albanian frontier it started from. Winter in the Pindus mountains is arriving on schedule, whatever the general staff wanted. The chance of winning closed in November. The choice in front of Comando Supremo now is how much further the line may give before reinforcement and a defensible position stop the bleeding." +
            (flags.forkGreeceResistance
              ? " The frontier report from October was not noise after all. The firmness the command in Albania flagged before a shot was fired has held for four months now, longer and more completely than the general staff's worst pre-war case ever allowed for."
              : ""),
          choices: [
            {
              label: "Commit the strategic reserve immediately: stabilise the line at any cost before it collapses further",
              advisor: { name: "Cavallero", position: "He takes personal command in Albania because no one is left in Rome to blame this on, and every division held back now answers for the front lost without it." },
              historical: true,
              setFlags: { greeceWinter: "reserve" },
              impact: { manpower: -1, fuel: 0, initiative: 0 },
              next: "compass40",
              keyBattleSubgame: {
                id: "epirus40",
                title: "Order of Battle: The Pindus Winter",
                flavor: "The Greek army has crossed the frontier and taken Korçë, and Comando Supremo answers with the reserve. Every division that can be shipped across the Adriatic to Valona and Durazzo is to be thrown into a front that has almost no roads and a winter coming. Cavallero has taken personal command in Albania, the Alpini of the Julia Division are in the Pindus, and the ports behind them cannot land all that the front needs. The reserve is shared between the divisions arriving from Italy, the Alpini and mountain troops who know this ground, the air force flying from Albanian fields, and the ports and mountain tracks that feed all of them.",
                categories: [
                  { id: "reserves", name: "Reserve Divisions from Italy", meter: "manpower" },
                  { id: "alpini", name: "Alpini & Mountain Troops", meter: "manpower" },
                  { id: "air", name: "Regia Aeronautica in Albania", meter: "fuel", strand: "oil" },
                  { id: "ports", name: "Ports & Mountain Tracks", meter: "fuel", strand: "ship" },
                ],
                effectiveness: { reserves: 2.2, alpini: 2.5, air: 1.6, ports: 1.5 },
                conditions: "Winter in the Pindus: snow, rain and mud on mountain tracks, with no roads in much of the front, and everything arriving through the two small ports of Valona and Durazzo.",
                terrainModifiers: { ports: 0.85, air: 0.9 },
                terrainNotes: { ports: "mud, snow and mountain tracks", air: "cloud and snow over the passes" },
                attrition: [
                  { category: "alpini", atLeast: 3, meter: "manpower", delta: -1, reason: "Exposure in the winter mountains" },
                ],
                categoryContext: {
                  reserves: "Divisions are arriving from Italy by sea, and the Greek front needs every one of them. Each commitment here puts more of them into the line as soon as they land.",
                  alpini: "The Alpini know the mountains and fight best in them, but their Julia Division has already been mauled in the first weeks. Each commitment here holds the heights with more of them.",
                  air: "The Regia Aeronautica flies from fields in Albania, over mountains and cloud, against a Greek army that is hard to see. Each commitment here puts more missions over the passes.",
                  ports: "Everything arrives through Valona and Durazzo and goes up the mountain tracks on mules and trucks, and the tracks are mud. Each commitment here puts more labour and transport on the ports and the tracks.",
                },
                flashups: {
                  reserves: [
                    "A division newly landed at Valona marches up towards the front.",
                    "A reserve regiment goes into the line at night, with orders it has not had time to read.",
                    "Fresh troops reach the front still in the uniforms they wore in Italy.",
                    "A battalion is fed into a gap on the line and holds it for a day.",
                    "A division arrives short of its guns, which are still on the quay.",
                  ],
                  alpini: [
                    "An Alpini battalion holds a ridge above the road, in the snow.",
                    "The Julia's survivors dig in on a spur they know.",
                    "A mountain company moves along a track no one else is using.",
                    "The Alpini pack their mules in the dark and move off.",
                    "A mountain battalion takes a height back at dawn.",
                  ],
                  air: [
                    "A bomber formation goes over the passes, high above the cloud.",
                    "A flight of fighters patrols the front, with no enemy in sight.",
                    "A reconnaissance aircraft reports Greek columns on the mountain track.",
                    "The air attack is cancelled for weather, and the ground troops are told afterwards.",
                    "A bomber crew drops on a village, and no one on the ground can say what it hit.",
                  ],
                  ports: [
                    "A transport unloads at Valona under a grey sky.",
                    "A column of mules goes up the mountain track in the rain.",
                    "A truck slides off the road into the mud and is left where it lies.",
                    "The quays at Durazzo are crowded with stores that cannot be moved.",
                    "Labourers carry ammunition the last miles on their backs.",
                  ],
                },
                reportTimes: {
                  open: "0600",
                  contact: "0800",
                  cats: ["1000", "1200", "1400", "1600"],
                  reserve: "1800",
                  counter: "2000",
                },
                idleLines: {
                  reserves: [
                    "The reserve divisions stay at the ports. The line is held by what was already on it.",
                    "No fresh troops are committed, and the line thins as the days go by.",
                  ],
                  alpini: [
                    "The Alpini are left where they are. The heights above the road are held by no one.",
                    "No mountain troops are sent to the high ground, and the tracks are left open.",
                  ],
                  air: [
                    "No missions are flown over the passes. The Greeks move in daylight unmolested.",
                    "The air force is held at its fields, and the front is left without it.",
                  ],
                  ports: [
                    "No extra effort goes to the ports or the tracks. The front gets what trickles up.",
                    "The quays are left to clog, and the stores stay where they were landed.",
                  ],
                },
                verdicts: ["The Line Is Stabilised", "The Line Gives Way"],
                verdictGrades: {
                  clean: "The reserve, the Alpini, the air force and the ports all pulled together, and the front stopped moving.",
                  costly: "The line is held, but every arm of the army paid more than the winter could spare.",
                  marginal: "The front slows but does not stop, and the Greeks keep the ground they have taken.",
                  total: "The reserve is fed in piecemeal and the line keeps going back, with nothing to show for what was spent.",
                },
                counterattack: {
                  category: "alpini",
                  severity: { greekCounteroffensive: 2, numbersInTheHills: 1, replacementsRunShort: 1 },
                  warn: {
                    "1": "Greek infantry are attacking the heights above the road, in small numbers.",
                    "2": "The Greeks are attacking the Alpini positions in strength, at night, over the snow.",
                  },
                  results: {
                    repulsed: "The Greek attack on the heights is thrown back, and the line stays where it was.",
                    heldAtCost: "The Alpini hold the heights against the Greeks, but the battalions that held them are badly cut up.",
                    broke: "The Greeks break onto the heights, and the fighting goes on for hours in the dark.",
                    gaveGround: "The line falls back off the heights rather than fight the attack out where it struck.",
                  },
                },
                orderOfBattle: {
                  reserves: {
                    units: [
                      "25 or more divisions in Albania by January 1941, up from 6 at the start",
                      "XXV Corps in Epirus and XXVI Corps around Korçë",
                    ],
                    real: "The Greek counteroffensive began on 14 November and Korçë fell on 22 November. Badoglio resigned on 4 December and Cavallero took command from December.",
                  },
                  alpini: {
                    units: [
                      "The 3rd Alpine Division Julia, in the Pindus",
                      "The Centauro Armoured Division, with 163 light tanks that were of little use in the mountains",
                    ],
                    real: "Greek divisions, triangular and about half as large again as the Italian binary ones, took the initiative in the mountains.",
                  },
                  air: {
                    units: ["Regia Aeronautica units based in Albania"],
                    real: "The air force flew against Greek resistance, but could not turn the campaign.",
                  },
                  ports: {
                    units: [
                      "The ports of Valona and Durazzo",
                      "The mountain tracks and the mule trains that carried supplies to the front",
                    ],
                    real: "The supply lines through Valona and Durazzo proved inadequate.",
                  },
                },
                hardRule: { text: "Rome's order is that no more ground is to be given in Albania. The line may not fall back.", noGiveGround: true },
                decisions: [
                  {
                    id: "theSpringOffensive",
                    time: "1700",
                    title: "The spring offensive",
                    prompt: "It is March, and Mussolini has come to Albania to see a great offensive before the Germans arrive in the Balkans. Both armies are worn. The day can go to a narrow attack behind a heavy bombardment, a patient defence of the line, or a withdrawal to the shorter line behind the passes.",
                    options: [
                      {
                        id: "narrowAttack",
                        name: "Attack on a narrow front behind a heavy bombardment",
                        note: "The offensive Rome wants, and it fires a great deal of ammunition.",
                        bonus: 0,
                        bonusByPosture: { greekCounteroffensive: 4, numbersInTheHills: 0, replacementsRunShort: -3 },
                        meters: { fuel: -1 },
                        costReason: "Ammunition fired in the bombardment",
                        reportLine: "A heavy bombardment opens on a narrow front, and the infantry go forward behind it.",
                      },
                      {
                        id: "holdAndWait",
                        name: "Hold the line and let the Greeks wear themselves out",
                        note: "No offensive, and the Greeks have fewer men to replace their losses.",
                        bonus: 0,
                        bonusByPosture: { replacementsRunShort: 4, greekCounteroffensive: -3, numbersInTheHills: -1 },
                        reportLine: "The line is held where it stands, and the army waits for the Greeks to come on.",
                      },
                      {
                        id: "shorterLine",
                        name: "Draw back to the shorter line behind the passes",
                        note: "Costs Initiative, and gives up ground Rome will not want to give.",
                        bonus: 0,
                        bonusByPosture: { numbersInTheHills: 4, replacementsRunShort: -2 },
                        meters: { initiative: -1 },
                        costReason: "Ground given up in a withdrawal",
                        reportLine: "The army draws back to the shorter line behind the passes.",
                      },
                    ],
                  },
                ],
              },
              uncertain: [
                {
                  weight: modWeight(50, meters.manpower),
                  title: "The line holds, barely, on ground that isn't Albania's border",
                  setFlags: { greeceWinterResult: "held" },
                  impact: { manpower: -1, fuel: 0, initiative: 0 },
                  outcome:
                    "The reserves Cavallero commits and commands himself do what the real ones did. They stop the retreat somewhere inside Albania instead of at the frontier, at a cost in casualties that the mountain fighting takes from both sides in roughly equal, brutal measure through the winter. It is not a victory by any definition Rome would like printed, but it is a front that no longer moves, which by December 1940's standard counts as one.",
                },
                {
                  weight: 100 - modWeight(50, meters.manpower),
                  title: "The reserve arrives late, and the line keeps giving ground",
                  setFlags: { greeceWinterResult: "worse" },
                  impact: { manpower: -1, fuel: 0, initiative: -1 },
                  outcome:
                    "This time it goes worse than in the real war. Reinforcements that should have steadied the front arrive piecemeal into a collapse already past helping, and the Greek counter-offensive pushes further into Albania than the real campaign ever allowed. The German rescue that is coming will have a deeper hole to climb out of when it comes.",
                },
              ],
            },
            {
              label: "Trade space for time: fall back to a shorter, more defensible line rather than feed the front piecemeal",
              advisor: { name: "Badoglio", position: "He resigned rather than keep defending a plan that was broken before it launched, and whoever holds this command now should at least stop paying for that plan's mistakes one division at a time." },
              setFlags: { greeceWinter: "withdraw" },
              favor: 1,
              impact: { manpower: 1, fuel: 0, initiative: -1 },
              next: "compass40",
              outcome:
                "In the real war Badoglio resigned on 4 December 1940 instead of presiding over this front any longer. It was a genuine act, even if it changed nothing for the men still fighting there. A deliberate, organised withdrawal to shorter interior lines costs less blood per mile given up than feeding in reserves did in the real war, and leaves a more defensible position by the time winter sets in. The price is ground that a propaganda ministry already struggling to explain this campaign cannot present as anything but retreat.",
            },
          ],
        };
        },
        get compass40() {
          return {
          date: "DECEMBER 1940",
          title: "Operation Compass",
          historicalRecord: true,
          situation:
            "While Albania absorbs every headline, a British Western Desert Force roughly a third the size of the Tenth Army it is about to attack launches what its own planners initially conceived as a five-day raid against the string of fortified camps Graziani's advance stopped at back in September. There has been no serious effort to link those camps into a continuous defensive line, and the gap between them is wide enough for an armoured force to drive through and roll the whole position up from behind rather than through the front anyone fortified." +
            (flags.forkDesertGap
              ? " Conflicting reports complicate the picture further. Engineers attached to the western camps claim real if incomplete progress in narrowing that gap, but Rome's own intelligence has already dismissed this as a five-day raid not worth the reserve, and has no interest in revising its estimate on the strength of an engineer's unchecked claim."
              : "") +
            (flags.greeceWinter === "reserve" ? keyBattleEcho("epirus40", flags) : ""),
          choices: [
            {
              label: "Order an immediate general withdrawal to a shorter line before the flanking attack lands",
              advisor: { name: "Graziani", position: "Every hour the camps are held as arranged is an hour daring an armoured force to do what it is built to do, and it is better to give up ground on his own terms than lose the army defending a line that was never a line." },
              setFlags: { compass40: "withdraw" },
              favor: 1,
              impact: { manpower: 1, fuel: 0, initiative: -1 },
              next: "germanRescue41",
              outcome:
                "In the real war Graziani never ordered this retreat in time. His hesitation, waiting for a clearer picture before accepting the humiliation of giving up ground claimed only in September, is a documented part of why the real collapse was so complete. An earlier, deliberate withdrawal here costs fewer prisoners and less equipment than the real rout, though it still gives up almost everything Compass was launched to take, because the true scale of the operation proved every Italian assumption about British strength wrong.",
            },
            {
              label: "Hold the fortified camps and trust the line to absorb what is assumed to be a limited raid",
              advisor: { name: "Cavallero", position: "Rome's own intelligence calls this a reconnaissance in force and not an offensive, so the reserve will not be moved for a five-day raid the estimates say will exhaust itself against the wire." },
              historical: true,
              setFlags: { compass40: "hold" },
              impact: { manpower: -1, fuel: -1, initiative: -1 },
              next: "germanRescue41",
              outcome:
                "What happened. The 'five-day raid' becomes a two-month rout that destroys the Tenth Army as a fighting force and takes some 130,000 Italian prisoners, for fewer than 2,000 British and Commonwealth casualties. It advances 500 miles into Libya before outrunning its own supply line near El Agheila. Nothing about the intelligence estimate that called this a limited raid survives contact with what it was.",
            },
          ],
        };
        },
        get germanRescue41() {
          return {
          date: "JANUARY 1941",
          title: "Asking Berlin",
          historicalRecord: true,
          situation:
            "Two fronts are collapsing at once, and neither collapse can be solved with what Comando Supremo has left to send. Greece has stabilised, barely, but only by pulling in everything the reserve could spare; Libya's western desert has no reserve left at all after Compass, and the road to Tripoli itself is now fully open if the British pursuit doesn't stop on its own. The request Rome has spent months avoiding, asking the ally it went to war partly to avoid looking dependent on for direct military rescue, is now the only option left that isn't losing both colonies and the Balkans campaign inside the same winter." +
            (flags.forkDesertGap
              ? " The engineers' claim about the gap west of Sidi Barrani, whatever it was worth, is academic now. The position it described is gone along with the army that held it, and no amount of partial linkage would have mattered against a defeat this total."
              : ""),
          choices: [
            {
              label: "Request German intervention in both theatres: Libya and Greece, whatever the political cost",
              advisor: { name: "Mussolini", position: "He would rather owe Hitler an army than owe history the loss of Libya, so the request goes, since pride is a luxury item he cannot afford this month." },
              historical: true,
              setFlags: { germanRescue: "both", trust: (flags.trust || 0) + (1) },
              trustDelta: 1,
              impact: { manpower: 1, fuel: 0, initiative: -1 },
              next: "matapan41",
              outcome:
                "What happened. A German expeditionary force under Erwin Rommel begins landing at Tripoli in February 1941, and the Twelfth Army moves into Greece and Yugoslavia in April to finish what the Italian invasion could not. Both interventions work as military operations. Rommel's Afrika Korps retakes most of Cyrenaica within weeks, and the Balkan campaign is over in three weeks once German mechanised forces are committed. What they cost is any pretence that this remains an independent Italian war rather than a theatre increasingly run at Berlin's convenience, on Berlin's timetable, with Italian formations answering to it.",
            },
            {
              label: "Request Libya rescue only: hold Greece with what remains of the Italian reserve alone",
              advisor: { name: "Cavallero", position: "Asking for everything brings German terms attached to everything, while asking for Libya only leaves Greece a campaign Italy can still say it finished itself, if the line he is holding finishes it." },
              setFlags: { germanRescue: "libyaOnly", trust: (flags.trust || 0) + (-1) },
              trustDelta: -1,
              favor: 1,
              impact: { manpower: 0, fuel: 0, initiative: 0 },
              next: "matapan41",
              outcome:
                "A narrower request preserves more of the fiction that this is still Italy's own war in at least one theatre, but it leaves the Epirus front's stability resting entirely on a reserve already stretched thin, holding the line the winter's fighting left. Libya recovers on roughly the same German timetable whatever is decided. What changes is whether Greece is still an Italian-run campaign when Yugoslavia's collapse in April makes the point moot anyway.",
            },
          ],
        };
        },
        get matapan41() {
          return {
          date: "MARCH 1941",
          title: "Cape Matapan",
          historicalRecord: true,
          situation:
            "A sortie meant to intercept British convoys running troops to Greece has instead run straight into a Royal Navy force that, unknown to the fleet staff, is reading Italian naval codes and knows the sortie's course before it sails. By the time contact is made, the battleship Vittorio Veneto has already taken a torpedo from carrier aircraft and the fleet is turning for home. The rest is decided in minutes, in a night action that one side's radar and gunnery doctrine are built for and the other's are not.",
          choices: [
            {
              label: "Break off and run for home the moment Vittorio Veneto is hit: preserve what's left of the sortie force",
              advisor: { name: "Iachino", position: "The flagship is damaged and the enemy has a night-fighting advantage the doctrine was never built to match, and the rest of the fleet will not be spent finding that out in the dark." },
              historical: true,
              setFlags: { matapan41: "withdraw" },
              impact: { manpower: 1, fuel: -1, initiative: -1 },
              next: "yugoslaviaBalkans41",
              keyBattleSubgame: {
                id: "matapan41",
                title: "Order of Battle: Cape Matapan",
                flavor: "The fleet is at sea without radar and with little help from the air, and the British are reading its signals. The first battle is fought from the air, by carrier aircraft that will attack through the day; the second will come in the dark, if the fleet can be brought home without it. The sortie's strength is weighed between the battle fleet and Vittorio Veneto, the cruiser divisions that screen it, the air cover and reconnaissance the fleet can get, and the signals and night-fighting practice that a navy which never planned to fight in the dark has never had.",
                categories: [
                  { id: "battle", name: "The Battle Fleet", meter: "fuel", strand: "oil" },
                  { id: "cruisers", name: "The Cruiser Divisions", meter: "manpower" },
                  { id: "air", name: "Air Cover & Reconnaissance", meter: "fuel", strand: "oil" },
                  { id: "signals", name: "Signals & Night Action", meter: "initiative" },
                ],
                effectiveness: { battle: 2.4, cruisers: 2.2, air: 1.7, signals: 1.6 },
                phases: ["The air attacks of the day", "The night action"],
                counterScale: 1.5,
                conditions: "The fleet sails without radar, with little help from the air, and with a doctrine that did not plan for night action.",
                terrainModifiers: { signals: 0.8, air: 0.9 },
                terrainNotes: { signals: "no radar and no practice at night action", air: "little help from the air" },
                categoryContext: {
                  battle: "The battleship and her screen are the strength of the fleet, and they are short of fuel for a long chase. Each commitment here keeps more of the battle fleet concentrated and ready to fight.",
                  cruisers: "The heavy cruiser divisions are fast and well armed, and they are the fleet's screen. Each commitment here puts more of them in the line and under better control.",
                  air: "The fleet has little air cover and few reconnaissance aircraft, and the enemy has a carrier. Each commitment here asks for more of both and hopes they come.",
                  signals: "The Regia Marina has no radar and has not practised night action, and its signals are being read. Each commitment here puts more effort into the signals and the practice of fighting in the dark.",
                },
                flashups: {
                  battle: [
                    "Vittorio Veneto steams at the head of the fleet, her guns trained to port.",
                    "The battle fleet's destroyers take station on her screen.",
                    "The fleet increases speed as the enemy aircraft are sighted.",
                    "A damaged battleship slows and the fleet slows with her.",
                    "Fuel gauges are watched as the fleet turns for home.",
                  ],
                  cruisers: [
                    "The cruisers of the 1st Division steam in line ahead on the flank.",
                    "A cruiser division is ordered to close on a ship that is signalling for help.",
                    "The cruisers' main batteries are loaded with armour-piercing shell for a surface fight.",
                    "A cruiser turns away from the enemy's shell splashes at long range.",
                    "The 3rd Division keeps station on the battle fleet.",
                  ],
                  air: [
                    "A reconnaissance aircraft reports the enemy battleships at sea.",
                    "Italian fighters appear over the fleet and then go home, short of fuel.",
                    "Carrier aircraft are sighted low on the horizon, and the fleet turns to meet them.",
                    "No aircraft appears over the fleet all afternoon.",
                    "A German reconnaissance plane reports the British carrier's position.",
                  ],
                  signals: [
                    "A signal is passed to the cruisers, and they are slow to answer it.",
                    "The watch on a cruiser sees ships ahead and reports them as friendly.",
                    "A radio message is sent in clear, and the British monitor it.",
                    "The gunnery officers of a heavy cruiser rehearse a night action they have never fired.",
                    "A flag signal is mistaken for another across the dark water.",
                  ],
                },
                reportTimes: {
                  open: "0800",
                  contact: "0930",
                  cats: ["1100", "1300", "1500", "1700"],
                  contact2: "2000",
                  reserve: "2130",
                  counter: "2220",
                },
                idleLines: {
                  battle: [
                    "The battle fleet is left as it is, spread out and slow. No extra effort goes into its station.",
                    "Nothing extra is done for the fleet, and the battleship steams on alone.",
                  ],
                  cruisers: [
                    "The cruiser divisions are given no special orders. They steam on as they were.",
                    "No extra effort goes into the cruisers, and they keep station as best they can.",
                  ],
                  air: [
                    "No extra air cover is requested. The fleet has what it had.",
                    "No reconnaissance is asked for, and the fleet steams on without it.",
                  ],
                  signals: [
                    "No special attention goes to signals or night action. The fleet fights the way it was trained.",
                    "The ships are given no drill for the dark, and the watch is as it was.",
                  ],
                },
                verdicts: ["The Fleet Brings Its Cruisers Home", "The Night Costs the Fleet Its Cruisers"],
                verdictGrades: {
                  clean: "The battle fleet, the cruisers, the air cover and the signals all held together, and the fleet came home whole.",
                  costly: "The fleet comes home, but every arm of it paid more than it could afford.",
                  marginal: "The fleet is badly hurt, but its main force reaches port, and the loss could have been worse.",
                  total: "The night action catches the fleet unready, and its cruisers are lost with their crews in minutes.",
                },
                counterattack: {
                  category: "signals",
                  severity: { britishClose: 2, mistakenForFriends: 1, britishFarAstern: 1, carrierStrikes: 1, cruisersInContact: 1 },
                  warn: {
                    "1": "British cruisers and destroyers are closing on the fleet from astern.",
                    "2": "British battleships are closing at speed in the dark, with radar guiding every gun.",
                  },
                  results: {
                    repulsed: "The ships act as one and the attack is driven off before it can do any harm.",
                    heldAtCost: "The fleet gets away, but the ships that covered it are badly hit.",
                    broke: "The British guns find the cruisers at point-blank range, and the ships are lost in minutes.",
                    gaveGround: "The fleet turns away from the fight and leaves a part of itself behind.",
                  },
                },
                orderOfBattle: {
                  battle: {
                    units: [
                      "The battleship Vittorio Veneto, with her destroyers",
                      "Admiral Angelo Iachino commanding the fleet",
                    ],
                    real: "A torpedo from an Albacore of HMS Formidable struck Vittorio Veneto's outer port propeller at about 15:09, and about 4,000 tons of water came in.",
                  },
                  cruisers: {
                    units: [
                      "The 1st Cruiser Division (Cattaneo): Zara, Fiume and Pola",
                      "The 3rd Cruiser Division: Trento, Trieste and Bolzano",
                      "Two light cruisers and thirteen destroyers in all",
                    ],
                    real: "Pola was crippled by a torpedo at about 19:30, and Iachino sent the 1st Cruiser Division back to help her. Zara, Fiume and Pola were sunk in the night action, and about 2,300 Italian sailors died.",
                  },
                  air: {
                    units: [
                      "Italian air units, which gave the fleet little cover",
                      "Luftwaffe reconnaissance aircraft working with the Italians",
                    ],
                    real: "Albacores from Formidable attacked three times on 28 March, at 09:38, at about 15:09, and between 19:36 and 19:50.",
                  },
                  signals: {
                    units: [
                      "The Regia Marina's signals and code security, which British codebreakers had broken",
                      "Night-action doctrine and gunnery practice, of which the fleet had little",
                    ],
                    real: "Cunningham staged a showy departure from Alexandria to hide that he knew the Italian plan. The Regia Marina had no radar, and its doctrine did not envisage night actions.",
                  },
                },
                hardRule: {
                  text: "The German naval liaison presses Supermarina to keep the fleet at sea and fighting, with no breaking off for home.",
                  noGiveGround: true,
                },
                decisions: [
                  {
                    id: "thePolaDecision",
                    time: "2200",
                    title: "The crippled Pola",
                    prompt: "Pola has been torpedoed and cannot move, and the fleet is steaming west with the night coming on. Iachino can send the 1st Cruiser Division back to stand by her, run for home and leave her to the destroyers, or send only destroyers to take off her crew. No one knows where the British are.",
                    options: [
                      {
                        id: "cruisersBack",
                        name: "Send the 1st Cruiser Division back to stand by Pola",
                        note: "Saves the ship if the sea is empty, and risks three cruisers if it is not.",
                        bonus: 0,
                        bonusByPosture: { britishClose: -5, britishFarAstern: 4, mistakenForFriends: -3 },
                        reportLine: "The 1st Cruiser Division is turned back towards Pola, in the dark.",
                      },
                      {
                        id: "runForHome",
                        name: "Run for home and leave Pola to the destroyers",
                        note: "Costs Initiative, and leaves a cruiser behind.",
                        bonus: 0,
                        bonusByPosture: { britishClose: 3, britishFarAstern: -2, mistakenForFriends: 1 },
                        meters: { initiative: -1 },
                        costReason: "A crippled cruiser left behind",
                        reportLine: "The fleet holds its course for home and leaves Pola to the destroyers.",
                      },
                      {
                        id: "destroyersOnly",
                        name: "Send two destroyers only, to take off her crew",
                        note: "Costs Matériel, and risks two destroyers instead of three cruisers.",
                        bonus: 0,
                        bonusByPosture: { mistakenForFriends: 3, britishClose: 1 },
                        meters: { fuel: -1 },
                        costReason: "Destroyers detached to rescue Pola's crew",
                        reportLine: "Two destroyers are detached to take Pola's crew off.",
                      },
                    ],
                  },
                ],
              },
              uncertain: [
                {
                  weight: modWeight(25, meters.initiative),
                  title: "The cruisers get home",
                  setFlags: { matapan41Result: "home" },
                  impact: { manpower: 0, fuel: -1, initiative: 0 },
                  outcome:
                    "The less likely result, which the sea allowed more easily than the night did. Pola's crew is taken off and the cruisers are kept with the fleet, and the night passes without a gun being fired at the Italian ships. The fleet reaches Taranto with its damaged battleship and its cruisers whole, and Matapan becomes the story of a sortie that failed to find a convoy and cost nothing else.",
                },
                {
                  weight: 100 - modWeight(25, meters.initiative),
                  title: "The night finds the cruisers",
                  setFlags: { matapan41Result: "night" },
                  impact: { manpower: 0, fuel: -1, initiative: -1 },
                  outcome:
                    "What happened, and a disaster despite the caution. The heavy cruiser Pola, crippled by an air torpedo, and the cruisers and destroyers sent back to stand by her are caught in the dark by British ships using radar, a technology Italian doctrine hadn't trained against. Three heavy cruisers and two destroyers are sunk in under an hour, with the loss of over 2,300 sailors. The battle fleet itself survives to fight again, but Matapan effectively ends major Italian surface operations against the Royal Navy's battle line for the rest of the war.",
                },
              ],
            },
            {
              label: "Press the sortie's original objective: the convoy interception mission still stands",
              advisor: { name: "Iachino", position: "The fleet came out to find that convoy and not to nurse a damaged battleship home at the first setback, and abandoning the mission now wastes the exposure already accepted for nothing." },
              setFlags: { matapan41: "press" },
              impact: { manpower: -1, fuel: 0, initiative: 0 },
              next: "yugoslaviaBalkans41",
              outcome:
                "Pressing on with a damaged flagship, and a weakness at night fighting the fleet does not yet know it has, invites a worse version of the same night action. The cruisers that went back in the dark to stand by the crippled Pola in the real war are here still screening an active sortie when the British force, with its radar, finds them, and the losses run higher than the real night's already severe toll. The convoy the sortie was launched to intercept is never found.",
            },
          ],
        };
        },
        get yugoslaviaBalkans41() {
          return {
          date: "APRIL 1941",
          title: "The Balkans, Divided",
          historicalRecord: true,
          situation:
            "German mechanised divisions do in eleven days what the Italian army alone could not do to Greece in five months. Yugoslavia is overrun and Greece's mainland army surrenders by the end of April, and Italy's own contribution to a campaign it originally started is now a supporting role in someone else's rapid, overwhelming victory. Rome no longer decides whether the Balkans fall, since German timetables have settled that. It decides how large a share of the occupied and annexed territory Italy claims for itself." +
            (flags.matapan41 === "withdraw"
              ? (flags.matapan41Result === "home" ? " The fleet's cruisers came home from Matapan, which is more than anyone in Rome had expected." : "") + keyBattleEcho("matapan41", flags)
              : ""),
          choices: [
            {
              label: "Claim the maximum annexation: Dalmatia, Montenegro, and a large Greek occupation zone",
              advisor: { name: "Ciano", position: "Berlin is drawing this map quickly, and whatever is not claimed this month will not be offered again, so ask for everything defensible and let the argument happen at the table and not after it." },
              historical: true,
              setFlags: { balkansAnnex: "maximum", trust: (flags.trust || 0) + (-1) },
              trustDelta: -1,
              impact: { manpower: 0, fuel: 0, initiative: 1 },
              next: "eastAfrica41",
              outcome:
                "Roughly what happened. Italy annexes Dalmatia outright, sets up a protectorate over Montenegro, and takes on the occupation of a large part of mainland Greece and the Ionian Islands. The territory looks impressive on the propaganda ministry's maps. Within months it is a garrison commitment against a Yugoslav resistance movement that will tie down more divisions than the annexation was ever worth, an early taste of the struggle between occupiers and partisans that the whole war keeps coming back to.",
            },
            {
              label: "Claim a smaller, more defensible zone: fewer garrison obligations, less occupied territory to hold",
              advisor: { name: "Bastico", position: "Every kilometre of occupied coastline needs a garrison the North African front does not have spare, and it is better to hold less and hold it." },
              setFlags: { balkansAnnex: "limited", trust: (flags.trust || 0) + (1) },
              trustDelta: 1,
              favor: 1,
              impact: { manpower: 1, fuel: 0, initiative: -1 },
              next: "eastAfrica41",
              outcome:
                "A smaller occupation costs Rome standing in the division. Ciano's reading of how these things get shared out when Berlin sets the pace turns out to be right, and part of what Italy would have annexed goes to German or Ustaše administration instead. What it buys is fewer divisions tied down chasing an insurgency across mountainous coastline over the following two years, freeing at least some of that manpower for the theatre that will need it.",
            },
          ],
        };
        },
        get eastAfrica41() {
          return {
          date: "MAY 1941",
          title: "The Fall of Italian East Africa",
          historicalRecord: true,
          situation:
            "Italian East Africa has been cut off from resupply since Italy entered the war, and is outnumbered several times over by Commonwealth forces advancing from Kenya, Sudan and British Somaliland at once. Five years after the conquest that made Mussolini's imperial name, Ethiopia, Eritrea and Italian Somaliland have been shrinking for months towards their last defensible position. It is Amba Alagi, a mountain fortress the Duke of Aosta's remaining garrison has held past the point any relief could reach it. The question left is not whether the empire falls, every supply line to it has been severed since June 1940, but on what terms the men holding out at Amba Alagi surrender, and what, if anything, is worth doing with the guerrilla option some officers are proposing instead." +
            (flags.forkEastAfricaSlow
              ? " By every report reaching this desk, the converging Commonwealth columns are behind their own schedule. It seems to be supply trouble across Kenya and the Sudan, though nobody here can confirm why. Amba Alagi's position hasn't changed. What might be worth doing with the extra time is a genuinely open question."
              : ""),
          choices: [
            {
              label: "Surrender Amba Alagi on honourable terms once the position is untenable",
              advisor: { name: "Cavallero", position: "The Duke of Aosta has held longer than anyone in Rome had a right to expect from a garrison this cut off, and there is no dishonour left to spend holding out further, only men." },
              historical: true,
              setFlags: { eastAfrica: "surrender" },
              impact: { manpower: -1, fuel: 0, initiative: 0 },
              next: "convoyWarMalta41",
              outcome:
                "What happened. Amba Alagi surrenders on 19 May 1941, after a defence the British commander accepting it publicly praised, and the Duke of Aosta is granted the formal honours of war, allowed to keep his sword, in recognition of a stand that outlasted every reasonable estimate of how long it could hold. Italy's colonial empire, conquered in 1936, is entirely gone within a year of the wider war reaching it, and the Duke himself dies in British captivity in Kenya the following March, of tuberculosis and exhaustion.",
            },
            {
              label: "Order remaining forces to scatter and fight on as guerrillas rather than surrender the position",
              advisor: { name: "Graziani", position: "A garrison that surrenders is accounted for by the enemy and moved past, while one that scatters into the highlands is a problem the enemy must keep solving for years." },
              checkLabel: "Manpower",
              disabledReason: meters.manpower <= -3 ? "too few men left in the theatre to disperse into a sustained highland campaign rather than simply be hunted down piecemeal" : undefined,
              setFlags: { eastAfrica: "guerrilla" },
              impact: { manpower: -2, fuel: 0, initiative: 0 },
              next: "convoyWarMalta41",
              uncertain: [
                {
                  // Historical Divergence Mode: the forkEastAfricaSlow fork doesn't force this
                  // outcome, it makes the existing "traction" path meaningfully more likely — a
                  // slower Commonwealth advance gives a scattered holdout more room to organize.
                  // See positionLabel's dedicated title, gated on this SAME outcome plus the fork.
                  weight: modWeight(35, meters.initiative) + (flags.forkEastAfricaSlow ? 20 : 0),
                  title: "The highlands hold a real, if minor, campaign",
                  setFlags: { eastAfricaGuerrilla: "traction" },
                  impact: { manpower: -2, fuel: 0, initiative: 1 },
                  outcome:
                    "This is close to the small-scale resistance some Italian officers really did attempt, but organised and not left to isolated initiative. Scattered units link up into a real holdout campaign in the Ethiopian highlands, tying down a Commonwealth garrison big enough for London to notice, though never big enough to matter to North Africa or Europe.",
                },
                {
                  weight: 100 - (modWeight(35, meters.initiative) + (flags.forkEastAfricaSlow ? 20 : 0)),
                  title: "Scattered rather than organised: the highlands absorb men, not divisions",
                  setFlags: { eastAfricaGuerrilla: "fizzle" },
                  impact: { manpower: -2, fuel: 0, initiative: 0 },
                  outcome:
                    "Without the coordination a real guerrilla campaign needs, the order produces isolated bands, hunted down one by one over the following months. This course was meant to avoid a formal surrender, and it pays the cost in men anyway, in smaller instalments and without even the honours of war that the real garrison of Amba Alagi received. The theatre Britain would need to reinforce to answer a real threat here is one it can spare troops in far more easily than North Africa or Europe regardless of how this played out.",
                },
              ],
            },
          ],
        };
        },
        get convoyWarMalta41() {
          return {
          date: "SUMMER – FALL 1941",
          title: "The Supply Line to Africa",
          historicalRecord: true,
          situation:
            (flags.malta40 === "fell"
              ? "Malta itself is not this planning season's question. The island fell to the 1940 invasion and has been an Italian garrison and forward base for a year now. Every division Rommel and the Italian formations alongside him need in Libya crosses a sea that base, not a hostile one, now sits astride, and the convoy losses that once ran as high as a third of everything shipped have fallen with it. What is still live is what a year of holding a captured island, rather than merely reducing one, is for."
              : "Every division Rommel and the Italian formations alongside him need in Libya has to cross a sea Malta sits in the middle of, within easy range of British air and submarine forces the island keeps supplied and rearmed specifically to interdict that traffic. Convoy losses are running so high that in some months barely half the fuel and equipment shipped reaches North Africa. Comando Supremo's planners have to decide where to spend the escorts and aircraft they have. They can protect the convoys directly, or invade Malta and remove the problem at its source with Operation Hercules, which has been in the plans since 1940 and never yet ordered.") +
            (flags.malta40 === "held"
              ? " This staff had the same argument in 1940. The invasion attempted that autumn was thrown back, and the year the island has had to dig in since is the price of an attempt that failed."
              : flags.medStrategy === "egypt"
              ? " Egypt was named the priority in 1940, ahead of this same island, and this month's convoy losses are the running bill for that choice."
              : "") +
            (flags.eastAfrica === "guerrilla" ? (flags.eastAfricaGuerrilla === "traction" ? " Italian East Africa's last defenders are still tying down a Commonwealth garrison commitment in the highlands, a fact this planning has to account for even if only at the margins." : " Italian East Africa's last defenders scattered into the highlands rather than surrender outright, a decision this planning doesn't need to account for one way or the other.") : " Italian East Africa's last defenders have already surrendered on terms, the empire entirely gone before this season's Mediterranean planning even begins.") +
            (flags.forkMaltaWeak
              ? " Convoy losses this month are running below every recent estimate. Escort commanders report unusually light interference from the island's aircraft and submarines, though the naval staff are not yet ready to call it lasting."
              : "") +
            (flags.forkFleetFast
              ? " The battle line Taranto crippled is back in service faster than the historical repair schedule ever managed, and the extra hulls available for escort duty are one more reason this quarter's convoy numbers look better than the historical record."
              : "") +
            (flags.gibraltarTaken === "success"
              ? " One change outweighs everything else in this quarter's convoy report. With Gibraltar closed and Force H gone altogether, the western Mediterranean is no longer a sea the British patrol at all, and losses on the Libya run are a fraction of what any pre-war staff estimate expected this war to cost."
              : ""),
          choices: [
            {
              label: flags.malta40 === "fell"
                ? "Route the freed-up escort resources into the Libya convoys directly: press the advantage"
                : "Commit air and naval resources to direct convoy escort rather than the Malta invasion",
              advisor: flags.malta40 === "fell"
                ? { name: "Iachino", position: "A fleet was spent taking that island, and spending nothing on what it bought would be the stranger decision." }
                : { name: "Iachino", position: "Hercules is a plan on paper that has needed German paratroopers and landing craft not fully under Italian control for over a year, while the convoys are a problem that can be dealt with this month." },
              historical: flags.malta40 !== "fell",
              setFlags: { maltaQuestion: "escort" },
              impact: { manpower: 0, fuel: 1, initiative: 0 },
              next: flags.malta40 === "fell" ? "maltaRetake41" : "rommelAdvance41",
              outcome: flags.malta40 === "fell"
                ? "With Malta already Italian, the convoys simply collect what the 1940 invasion bought. A year ago escort losses ran as high as a third of everything shipped. With the island's aircraft and submarines no longer fighting for the route, they are a fraction of that, and Rommel's army fights this season better supplied than at any point in the real campaign."
                : "In the real war this choice was made by default. Hercules was planned, argued over, and repeatedly deferred until the strategic moment for it had passed, while escort commitments absorbed whatever resources were available. Convoy losses stay severe but Libya-bound tonnage improves somewhat over the campaign's worst months, at the cost of Malta remaining the persistent, self-renewing problem this choice was meant to manage rather than solve.",
            },
            {
              label: flags.malta40 === "fell"
                ? "Garrison and fortify Malta against a British attempt to retake it, instead of relying on the convoy gains alone"
                : "Push to finally execute the Malta invasion: remove the base rather than keep escorting around it",
              advisor: flags.malta40 === "fell"
                ? { name: "Cavallero", position: "Malta is held because it was taken when weak, the Royal Navy has spent a year deciding whether taking it back is worth the fleet action, and it is better not to be unready when it decides." }
                : { name: "Cavallero", position: "Hercules has been planned for a year and nothing executed, every month of delay strengthens the island's air defences and raises the cost, and if it is ever to work it must be now." },
              setFlags: { maltaQuestion: flags.malta40 === "fell" ? "garrison" : "invade" },
              impact: { manpower: -2, fuel: -2, initiative: 1 },
              next: flags.malta40 === "fell" ? "maltaRetake41" : "herculesExecution41",
              outcome: flags.malta40 === "fell"
                ? "A real commitment of manpower and material to a garrison and fortification effort the historical war never had reason to build, because the historical war never held the island this long. What it buys is insurance against the one thing that could undo the 1940 invasion a year later, a Royal Navy and RAF effort to take the island back outright instead of merely raiding round it."
                : "Historians have argued about this operation ever since. Hercules needed German airborne forces, landing craft and air cover that Italy could not provide alone, and post-war studies of the plan divide on whether it would have succeeded even with all of that, given Malta's defences and a British fleet still able to contest the crossing. Attempting it here draws resources directly away from Rommel's own offensive timetable in the same season, a trade the North African front will notice regardless of how the invasion itself turns out.",
            },
          ],
        };
        },
        get herculesExecution41() {
          return {
          date: "FALL 1941",
          title: "The Plan Without the Parts It Needs",
          historicalRecord: false,
          situation:
            "Authorisation is not an army. Comando Supremo's planning staff, ordered to turn Hercules from a paper option into a landing date, meets at once the problem the operation has never solved. An assault on Malta needs a much bigger lift of paratroops and gliders than the Regia Aeronautica can provide on its own, landing craft the navy has never built in the numbers needed, and air cover to suppress a garrison that has spent a year preparing for exactly this. Berlin's airborne troops and transport aircraft, the pieces that would make the plan workable, are all committed this autumn to an eastern campaign that has just reached the gates of Moscow. There is nothing to spare for a Mediterranean island, whatever Rome has authorised on its own initiative." +
            (flags.forkMaltaWeak
              ? " Whatever eased the convoy losses a season ago has changed none of this. Hercules still needs an army it does not have, whatever the shipping figures looked like at the time."
              : ""),
          choices: [
            {
              label: "Launch with Italian assets alone: a scaled-down assault rather than no assault at all",
              advisor: { name: "Cavallero", position: "Authorisation was asked for and received, and he will not return to the Palazzo Venezia to explain that authorisation without German transport aircraft was never a plan, so scale it to what exists and go." },
              checkLabel: "Matériel",
              disabledReason: (meters.fuel || 0) <= -3 ? "insufficient fuel and shipping left to mount an amphibious-airborne assault of any size this season" : undefined,
              setFlags: { herculesExecution41: "launch" },
              impact: { manpower: -2, fuel: -2, initiative: 0 },
              next: "rommelAdvance41",
              outcome:
                "A scaled-down Hercules, run without the German lift the original plan assumed, comes close to the worst case of the pessimists. An undersized airborne force goes in against a garrison hardened for exactly this, and the naval escort is exposed to a Royal Navy that has kept Malta supplied all year. What was attempted here at real cost in men and shipping was, in the real planning record, the very version that Italian staff officers argued against. This run gets to find out firsthand rather than read the post-war verdict.",
              uncertain: [
                {
                  weight: modWeight(25, meters.fuel),
                  title: "Against every reasonable estimate, the island falls",
                  setFlags: { herculesResult: "fell" },
                  impact: { manpower: -2, fuel: 1, initiative: 1 },
                  next: "maltaRetake41",
                  outcome:
                    "The pessimism of the war games is not fate. The lift is too small, but the garrison is spread thinner than a year of preparation suggested, and the result is one that most post-war analysts of the scenario did not allow for. Malta falls to an assault force half the size of the minimum the real Herkules plan called for. The convoy war to Libya changes overnight, though the losses in paratroops and landing craft fall much harder on this smaller force than they would have on the joint German and Italian one.",
                },
                {
                  weight: 100 - modWeight(25, meters.fuel),
                  title: "The estimate holds: the island doesn't fall",
                  setFlags: { herculesResult: "held" },
                  impact: { manpower: -2, fuel: -2, initiative: -1 },
                  outcome:
                    "On the numbers alone, this was always the likelier outcome. An undersized airborne force with no real prospect of overwhelming a garrison hardened for exactly this is thrown back, at a cost in men and shipping that buys nothing. Malta's garrison spends the aftermath as it spent every other reprieve this war gave it, digging in further and costing the convoys to Africa everything the escort-first choice was always going to cost them.",
                },
              ],
            },
            {
              label: "Stand the operation down again: wait on German assets that Barbarossa's winter may never release",
              advisor: { name: "Bastico", position: "An authorisation from Rome does not conjure transport aircraft needed this month at a front the whole war may turn on, and he would rather admit the operation is not yet real than spend men proving it." },
              setFlags: { herculesExecution41: "stand down" },
              favor: 1,
              impact: { manpower: 1, fuel: 0, initiative: -1 },
              next: "rommelAdvance41",
              outcome:
                "Hercules is stood down a second time, for the same reason as the first. Italy could never carry out the plan alone, and the ally whose transport aircraft and gliders it depends on is using every one of them this autumn in its own, larger war. Malta's garrison uses the reprieve as it has used every other one this war gave it. It digs in further, and it keeps costing the convoys to Africa what the escort-first choice was always going to cost them.",
            },
          ],
        };
        },
        get maltaRetake41() {
          return {
          date: "WINTER 1941 – 1942",
          title: "The Island Britain Won't Write Off",
          historicalRecord: false,
          situation:
            "This command's intelligence staff keep coming back to what Britain spent in the real war just to keep Malta supplied, let alone to hold it. Relief convoys on the scale of Pedestal were run at appalling cost, whole submarine flotillas and fighter squadrons were committed to one island, and its people were awarded the George Cross for enduring a siege the Admiralty never seriously thought of giving up. That was the response to a Malta merely being starved. A Malta lost is, by every reading this staff can produce, a different order of British problem entirely, and Force H, the Mediterranean Fleet, and whatever carrier air power London can free up are the obvious instruments of getting it back." +
            (flags.maltaQuestion === "garrison"
              ? " A year of deliberate fortification, the choice made when this staff first took the island, means the defences being tested now are not the ones Britain's own planners would have assumed when they last held it."
              : flags.maltaQuestion === "escort"
              ? " The defences now being tested are close to whatever was captured intact in 1940. This command spent the year since on the convoy war instead of the garrison, and that choice is about to be paid for."
              : "") +
            " Whether Britain will try is not in doubt. It is how much of this command's own fleet and air strength gets committed to making sure the attempt fails.",
          choices: [
            {
              label: "Reinforce the garrison and air defences now, at the fleet's continued expense: hold what was taken",
              advisor: { name: "Iachino", position: "A fleet was spent taking that island once already, and spending less than everything to keep it would make the first expenditure the pointless one." },
              setFlags: { maltaDefense41: "reinforce" },
              impact: { manpower: -1, fuel: -2, initiative: 1 },
              next: "rommelAdvance41",
              outcome:
                "It is a continuing commitment, not a one-off cost. Fighter squadrons, coastal artillery and the shipping to keep both supplied are held back from the desert war to meet a British effort this staff is sure is coming, whatever that costs Rommel's timetable in the meantime.",
              uncertain: [
                {
                  weight: modWeight(
                    68 + (flags.maltaQuestion === "garrison" ? 10 : flags.maltaQuestion === "escort" ? -10 : 0) + (flags.malta40 === "fell" ? 5 : 0),
                    meters.initiative
                  ),
                  title: "The defence holds: Malta stays Italian",
                  setFlags: { maltaRetaken: false },
                  impact: { manpower: -1, fuel: -1, initiative: 1 },
                  outcome:
                    "Whatever Britain commits to this, and the documented pattern of effort spent on a Malta it never even lost suggests it is substantial, the reinforced defences hold. The convoy war to Libya stays in Rome's favour, and this command has now done twice what the real war never once asked of it, taking the island and then keeping it.",
                },
                {
                  weight: 100 - modWeight(
                    68 + (flags.maltaQuestion === "garrison" ? 10 : flags.maltaQuestion === "escort" ? -10 : 0) + (flags.malta40 === "fell" ? 5 : 0),
                    meters.initiative
                  ),
                  title: "Britain takes it back",
                  setFlags: { maltaRetaken: true },
                  impact: { manpower: -2, fuel: -2, initiative: -1 },
                  outcome:
                    "The real war showed how much Britain would spend to hold this island, and it shows again. A combined operation by Force H and the Mediterranean Fleet, with carrier aircraft that this command's reinforcements cannot match, retakes Malta in a hard amphibious and naval campaign. Everything the 1940 invasion gained is spent and lost again. The convoy war to Libya goes back to the same harassment by submarines and aircraft that the real campaign never escaped, on a supply line now strained further by whatever the defence cost.",
                },
              ],
            },
            {
              label: "Hold the line with what's already there: the desert war needs the fleet and air assets more than Malta does",
              advisor: { name: "Bastico", position: "Every squadron kept over Malta is one not covering Rommel's convoys, and he would rather risk the island than guarantee the desert front starves waiting for a British attack that may not come this season." },
              setFlags: { maltaDefense41: "minimal" },
              impact: { manpower: 1, fuel: 0, initiative: -1 },
              next: "rommelAdvance41",
              outcome:
                "It is the cheaper choice, and the more exposed one. Whatever garrison and air strength is already on the island meets the British effort, with nothing more diverted from the desert war to reinforce it. What this saves Rommel's own supply picture this season, it risks on the island itself.",
              uncertain: [
                {
                  weight: modWeight(
                    38 + (flags.maltaQuestion === "garrison" ? 10 : flags.maltaQuestion === "escort" ? -10 : 0) + (flags.malta40 === "fell" ? 5 : 0),
                    meters.initiative
                  ),
                  title: "The existing defences hold, barely",
                  setFlags: { maltaRetaken: false },
                  impact: { manpower: -1, fuel: 0, initiative: 0 },
                  outcome:
                    "The minimal commitment works, against a real risk this staff knew it was running. Whatever was already on the island in 1940 or 1941 proves enough, this time, to see off a British effort that, by every reading of how much London historically spent chasing far smaller Mediterranean objectives, was unlikely to be a token one.",
                },
                {
                  weight: 100 - modWeight(
                    38 + (flags.maltaQuestion === "garrison" ? 10 : flags.maltaQuestion === "escort" ? -10 : 0) + (flags.malta40 === "fell" ? 5 : 0),
                    meters.initiative
                  ),
                  title: "Britain takes it back",
                  setFlags: { maltaRetaken: true },
                  impact: { manpower: -1, fuel: -1, initiative: -1 },
                  outcome:
                    "The cheaper choice fails as the odds always said it might. A garrison never reinforced beyond what was left there in 1940 or 1941 gives a determined operation by Force H and the Mediterranean Fleet the opening that Britain's real commitment to the island suggests it would take. Malta goes back to Britain, and the convoys to the desert go back to their old losses. The ships and fuel saved by not reinforcing the island turn out to have been saved for nothing this command can still use.",
                },
              ],
            },
          ],
        };
        },
        get rommelAdvance41() {
          return {
          date: "NOVEMBER 1941 – JANUARY 1942",
          title: "Command in the Desert",
          historicalRecord: true,
          situation:
            "The British Crusader offensive in November pushed Rommel's German-Italian force out of Cyrenaica as decisively as Compass did a year earlier. Just as quickly, a resupplied and reorganised Axis force under Rommel has counter-attacked in January and retaken most of the same ground. The seesaw has now swung twice in thirteen months. Under the back-and-forth over ground lies a command relationship that has never been cleanly settled. Rommel, formally subordinate to the Italian theatre command under Bastico, makes operational decisions on his own and more often tells Rome or Bastico's headquarters afterwards than before." +
            (flags.forkEastAfricaSlow
              ? " One quiet side effect of East Africa's longer holdout is on this desk too. The Commonwealth divisions it kept occupied through the autumn are, by every order-of-battle estimate Comando Supremo can get its hands on, still not among the reinforcements this front has had to face this round."
              : ""),
          choices: [
            {
              label: "Assert Italian operational authority: require Rommel to clear major offensives through Comando Supremo first",
              advisor: { name: "Bastico", position: "He is the theatre commander of record and learned of this counterattack's exact date from Rommel's dispatches and not by being consulted, and that arrangement ends or his command here is a formality." },
              setFlags: { desertCommand: "assert", trust: (flags.trust || 0) + (-1) },
              trustDelta: -1,
              favor: 1,
              impact: { manpower: 0, fuel: 0, initiative: -1 },
              next: "tobruk42",
              outcome:
                "Holding Rommel to the formal chain of command slows the quick decisions that produced both his biggest gains and his worst overreaches, and in return operations at least formally answer to Rome and not to a German field marshal's own reading of the map. Whether that makes a more sustainable campaign, or only a slower one that still runs out of fuel just as fast, will be settled by the supply line, not the chain of command.",
            },
            {
              label: "Accept the de facto arrangement: Rommel's operational initiative has produced results Italian command alone hadn't",
              advisor: { name: "Cavallero", position: "However irregular the arrangement looks, Rommel has retaken Cyrenaica twice as fast as the staff planned, and a method that works will not be interrupted to enforce a formality." },
              historical: true,
              setFlags: { desertCommand: "defer", trust: (flags.trust || 0) + (1) },
              trustDelta: 1,
              impact: { manpower: 0, fuel: 0, initiative: 1 },
              next: "tobruk42",
              outcome:
                "More or less what happened. Bastico's authority over Rommel was formal and only now and then used. Historians of the campaign keep coming back to it as the case of an alliance that won battles without ever settling who was in charge of winning them. The desert campaign stays fast. The cost of that speed, in fuel this theatre's supply line can never quite deliver, keeps mounting under every gain either army marks on the map.",
            },
          ],
        };
        },
        get tobruk42() {
          return {
          date: "JUNE 1942",
          title: "The Fall of Tobruk",
          historicalRecord: true,
          situation:
            "Tobruk withstood an eight-month siege in 1941 and became, in the process, something close to a symbol of Commonwealth resistance in the desert war. This time the garrison (mostly South African, reinforced hastily) falls in a single day's assault, 21 June 1942, yielding over 30,000 prisoners and, more consequentially for the Axis supply picture, enormous captured stocks of fuel and vehicles the desert campaign has never once had enough of. Rommel, newly promoted to Field Marshal on the strength of this single battle, wants to press the advantage immediately into Egypt rather than pause at the Libyan frontier the original campaign plan called a stopping point." +
            (flags.herculesResult === "fell" && !flags.maltaRetaken
              ? " Whatever this pursuit spends, it spends with a supply line no longer bled by Malta, and the convoys behind Tobruk are the fullest this desert war has seen."
              : flags.maltaRetaken
              ? " Whatever this pursuit spends, it spends against a supply line bled by Malta all over again. The island Rome once held and then lost back to Britain is as much of a problem for this desert war as it was before the invasion of 1940, on top of everything spent taking it and losing it."
              : ""),
          choices: [
            {
              label: "Press on towards Egypt immediately, using Tobruk's captured supplies to fuel the pursuit",
              advisor: { name: "Rommel", position: "The gate to Egypt has never stood this open and will not stand open long, and every day paused to plan is a day the British use to rebuild the line just broken." },
              historical: true,
              setFlags: { tobrukAftermath: "pursue" },
              impact: { manpower: 0, fuel: 1, initiative: 1 },
              next: "alamein42",
              uncertain: [
                {
                  weight: modWeight(55, meters.fuel),
                  title: "Tobruk's stocks stretch exactly as far as they need to",
                  setFlags: { tobrukPursuitResult: "reached" },
                  impact: { manpower: 0, fuel: 1, initiative: 1 },
                  outcome:
                    "What happened. Rommel pressed on past the planned stopping point, over the Egyptian frontier, and reached El Alamein in early July, the deepest Axis advance of the North African campaign. It was also where his supply lines, stretched a thousand miles from the nearest working port, ran out of the margin that the stocks captured at Tobruk had hidden for a while.",
                },
                {
                  weight: 100 - modWeight(55, meters.fuel),
                  title: "The captured stocks run out before the frontier does",
                  setFlags: { tobrukPursuitResult: "stalled" },
                  impact: { manpower: -1, fuel: -1, initiative: 0 },
                  outcome:
                    "Captured fuel does not cover the distance this time. The spearhead outruns what Tobruk's stocks and the thousand-mile supply line behind them can deliver, well short of the historical high-water mark. A hurried, partial consolidation short of Alamein costs momentum without buying the deeper advance the momentum was spent chasing.",
                },
              ],
            },
            {
              label: "Halt at the Libya-Egypt frontier and consolidate before any further advance",
              advisor: { name: "Bastico", position: "The agreed plan called this the stopping point for a reason that has not changed just because Tobruk fell faster than expected, so consolidate the supply line before spending the momentum on a deeper and riskier advance." },
              setFlags: { tobrukAftermath: "consolidate" },
              favor: 1,
              impact: { manpower: 1, fuel: 0, initiative: -1 },
              next: "alamein42",
              outcome:
                "The cautious option Rommel's own superiors argued for and were overruled on, historically. Consolidating on the original planned line keeps more of the supplies captured at Tobruk for a later offensive instead of burning them on an immediate pursuit. The cost is the momentum that, however unsustainably, carried the real advance to within seventy miles of Alexandria before it stalled on its own exhausted supply lines anyway.",
            },
          ],
        };
        },
        get alamein42() {
          return {
          date: "OCTOBER – NOVEMBER 1942",
          title: "El Alamein",
          historicalRecord: true,
          situation:
            "The Axis advance stopped for good in July in a gap some sixty kilometres wide between the Mediterranean coast and the impassable Qattara Depression. It is the one stretch of desert too narrow for the open-flank manoeuvre both sides have relied on through two years of seesaw campaigning. Montgomery's Eighth Army has spent three months building a materiel advantage in tanks, aircraft, and above all fuel that Rommel's own supply line" +
            (flags.herculesResult === "fell" && !flags.maltaRetaken
              ? ", running a thousand miles from the nearest working port but no longer bled by a Malta this command neutralised a year ago,"
              : flags.maltaRetaken
              ? ", running a thousand miles from the nearest working port and bled again by a Malta that Britain fought hard to take back, the gains of the 1940 invasion spent almost as soon as they were won,"
              : ", still running the same thousand-mile gauntlet past Malta's aircraft and submarines,") +
            " has no way to match. Neither theatre command has much room left to shape the battle about to be fought here. The supply position of each side has very largely decided it already." +
            (flags.tobrukAftermath === "pursue" ? (flags.tobrukPursuitResult === "stalled" ? " This is the army whose pursuit past Tobruk ran out of captured fuel before reaching this line. It arrives here already thinner for it." : " This is the same army that spent Tobruk's captured fuel chasing this frontier back in June.") : " This is the army that chose to consolidate rather than chase Tobruk's momentum back in June."),
          choices: [
            {
              label: "Fight the defensive battle as planned: trust the Alamein line's fortifications to absorb the assault",
              advisor: { name: "Rommel", position: "There is not the fuel to fight this battle the way he would prefer, so the line held is the line held, and Montgomery will pay by the yard for what he takes." },
              historical: true,
              setFlags: { alamein42: "hold" },
              impact: { manpower: -1, fuel: -1, initiative: 0 },
              next: "torchTunisia42",
              outcome:
                "What happened. Twelve days of attrition break the Axis line by early November. A headlong retreat of 1,500 miles follows, across Libya and into Tunisia. It is the beginning of the end in North Africa, decided as much by the fuel convoys that never arrived as by the fighting.",
            },
            {
              label: "Order a fighting withdrawal before the line is fully committed: preserve the army rather than the ground",
              advisor: { name: "Bastico", position: "Rommel would rather lose this army defending a line than retreat and be blamed for giving up Egypt's approaches, while he would rather have an army left to defend Tunisia with." },
              setFlags: { alamein42: "withdraw" },
              favor: 1,
              impact: { manpower: 0, fuel: 0, initiative: -1 },
              next: "torchTunisia42",
              outcome:
                "A deliberate early withdrawal gives up the same ground the real battle lost anyway, without first spending twelve days of casualties defending a line that the fuel position never gave a real chance of holding. What it keeps is a somewhat more intact force reaching Tunisia. The real retreat ended there too, but this one gets there having burned fewer men and less equipment proving the line could not be held.",
            },
          ],
        };
        },
        get torchTunisia42() {
          return {
          date: "NOVEMBER 1942",
          title: "Torch and the Race for Tunisia",
          historicalRecord: true,
          situation:
            "Anglo-American landings across French North Africa on 8 November have opened a whole new front behind the retreating Axis army just when it can least afford one. Vichy French forces in Algeria and Morocco largely stop resisting within days, and the picture in the Mediterranean has turned over. Rommel's army is no longer retreating towards safety. It is squeezed between Montgomery's pursuit from the east and a fresh Allied army landing to the west, and only Tunisia's mountains offer a pocket that might be defended." +
            (flags.herculesResult === "fell" && !flags.maltaRetaken
              ? " This crossing has one thing the real run across the Sicilian Strait never had. Malta lies right across the shortest route to Tunisia, and it is this command's own base, not a British one, so every convoy makes the passage without the air and submarine attacks that made this crossing so costly in the real war."
              : flags.maltaRetaken
              ? " The crossing of the Sicilian Strait runs past a Malta this command once held and then lost back to Britain. Attacks from the island are, if anything, sharper than in the real war, since the garrison there has personal cause to make this war expensive."
              : "") +
            // Round 15 (battle #4 echo): the Alam Halfa key battle's own detail, not a fork —
            // this node's own framing (a retreating army squeezed from both sides) is the fixed
            // outcome either way, since the ridge falling in September doesn't survive Second
            // Alamein in October and November on the historical timeline this campaign's later
            // nodes are built on. keyBattleEcho() is a no-op ("") when the flag isn't set, which
            // covers both shipped builds and a player who chose not to push at Alam Halfa at all.
            (flags.alameinPush ? keyBattleEcho("elAlamein", flags) : ""),
          choices: [
            {
              label: "Rush every available reinforcement into Tunisia to build a defensible bridgehead before the Allies close the trap",
              advisor: { name: "Kesselring", position: "Tunisia is the only ground left where terrain favours the Axis, and every division flown or shipped in before the Allies consolidate buys the rest of the front more time." },
              historical: true,
              setFlags: { tunisiaBuildup: "reinforce" },
              impact: { manpower: 1, fuel: -1, initiative: 0 },
              next: "tunisiaCollapse43",
              uncertain: [
                {
                  weight: modWeight(flags.herculesResult === "fell" && !flags.maltaRetaken ? 80 : 60, meters.fuel),
                  title: "The crossing holds up: reinforcement arrives close to intact",
                  setFlags: { tunisiaCrossing: "held" },
                  impact: { manpower: 1, fuel: -1, initiative: 0 },
                  outcome: flags.herculesResult === "fell" && !flags.maltaRetaken
                    ? "An Italian-held Malta makes the difference the real crossing never had. With no air or submarine forces on the island to contest the Strait, the reinforcements, Messe's newly formed First Italian Army among them, arrive nearly complete and build a defensive position in Tunisia's mountains much stronger than the real build-up managed on a route it never controlled at both ends."
                    : "What happened. A large Axis reinforcement, including Messe's newly formed First Italian Army, does hold a real defensive position in the Tunisian mountains through the winter, and lasts much longer than Rome and Berlin expected in their panic just after Torch. What this build-up does not do is change where the campaign ends, since every division shipped into Tunisia is a division that will also be captured there when the position finally collapses, as it must.",
                },
                {
                  weight: 100 - modWeight(flags.herculesResult === "fell" && !flags.maltaRetaken ? 80 : 60, meters.fuel),
                  title: "Allied air and submarine interdiction across the Strait cuts deeper than planned",
                  setFlags: { tunisiaCrossing: "mauled" },
                  impact: { manpower: -1, fuel: -1, initiative: -1 },
                  outcome: flags.maltaRetaken
                    ? "Even an Italian-held Malta once, and a bitterly recaptured British one now, doesn't spare this crossing, if anything a garrison that fought to retake the island interdicts this convoy run harder than the historical baseline ever did, and the bridgehead gets built at a heavier toll than the historical buildup paid for it."
                    : "The bridgehead gets built, at a heavier toll than the historical buildup paid. Convoys running the narrow Sicilian Strait lose a larger share of their men and matériel to an interdiction that has only grown more effective as the campaign wears on. The mountain position this reinforcement was meant to make defensible holds for a shorter, thinner winter than the real six-month defence. The collapse comes all the same, with less to show for the men spent reaching it.",
                },
              ],
            },
            {
              label: "Limit the Tunisia commitment and prioritise evacuating experienced units back to Italy instead",
              advisor: { name: "Messe", position: "A defence is being built in a pocket with the sea at its back and no realistic relief, and he would rather save the veteran cadres than spend them on a delay whose ending is not in doubt." },
              setFlags: { tunisiaBuildup: "evacuate" },
              favor: 1,
              impact: { manpower: 1, fuel: 0, initiative: 0 },
              next: "tunisiaCollapse43",
              outcome:
                "It is a colder, clearer view of a position the real build-up never escaped. Reinforcing Tunisia bought about six months of delay at the cost of the men and equipment that paid for it, all of which were lost anyway when the position collapsed. Limiting the commitment and prioritising evacuation trades some of that delay for veteran units preserved to defend Italy itself, when the war's geography turns to face it directly within the year.",
            },
          ],
        };
        },
        get tunisiaCollapse43() {
          return {
          date: "MAY 1943",
          title: "Surrender in Tunisia",
          historicalRecord: true,
          situation:
            "Six months of defence in Tunisia's mountains, longer than Berlin or Rome expected the position to hold after Torch, end in a total collapse. Tunis and Bizerte fall within days of each other. The pocket's remaining defenders are cut off from any evacuation across a strait the Allied navies and air forces now control, and have nothing left to decide but the terms of surrender." +
            (flags.tunisiaBuildup === "reinforce" ? (flags.tunisiaCrossing === "mauled" ? " These are the men left after a reinforcement convoy that took heavy losses crossing the Strait, spent now on a defence that was always going to end here." : " These are the six months the fuller winter buildup bought, spent now on a defence that was always going to end here.") : " This is the leaner defence the evacuation-first choice after Torch left holding the pocket."),
          choices: [
            {
              label: "Order a fighting surrender only after every position is untenable",
              advisor: { name: "Messe", position: "He will not order the army to lay down its arms while it can still fight for one more hour of dignity, however little that hour changes the outcome." },
              historical: true,
              setFlags: { tunisiaCollapse: "fight" },
              impact: { manpower: -1, fuel: 0, initiative: 0 },
              next: "homeFrontBombing43",
              outcome:
                "What happened. The last organised Axis resistance in Tunisia surrenders on 13 May 1943. Hours before, Messe, the last Axis commander still fighting, is promoted to Field Marshal by radio, largely so that he need not surrender at a rank junior to the German commander beside him. Some 275,000 Axis troops go into captivity, a loss in prisoners alone that rivals Stalingrad's, and North Africa is entirely lost.",
            },
            {
              label: "Negotiate surrender terms as soon as the position is clearly hopeless, to reduce further casualties",
              advisor: { name: "Ambrosio", position: "No version of the next week keeps this army in the field, and every additional day of resistance before terms are settled is a day's casualties spent confirming a conclusion not in question." },
              setFlags: { tunisiaCollapse: "negotiate" },
              favor: 1,
              impact: { manpower: 0, fuel: 0, initiative: 0 },
              next: "homeFrontBombing43",
              outcome:
                "An earlier surrender spares some of the last week's casualties without changing the result of the campaign in any way that matters strategically. The same 275,000 or so men go into Allied captivity, only days earlier. What it does preserve, marginally, is a slightly larger share of those men returning home able-bodied whenever their captivity eventually ends.",
            },
          ],
        };
        },
        get homeFrontBombing43() {
          return {
          date: "JUNE – JULY 1943",
          title: "The Home Front Under the Bombs",
          historicalRecord: true,
          situation:
            "With North Africa lost and an Allied invasion of Sicily or the mainland plainly next, the Allied bombing of Italian cities has sharply escalated. Naples, Palermo and the industrial centres of the north are being hit with a regularity and weight that the Italian air defences, thin after three years of war and stretched further by defending the convoy routes, cannot seriously contest. Public morale, already strained by years of rationing and casualty lists, is fraying in ways the propaganda ministry's usual instruments (controlled news, patriotic radio programming) are visibly struggling to manage." +
            (flags.italyEntry === "declare"
              ? " Three years ago this war was sold as a few thousand dead in exchange for a seat at a peace table already mostly decided. The gap between that promise and what the home front is living through under these raids is what the ministry's controlled news has to keep papering over."
              : flags.italyEntry === "wait"
              ? " Even the more reluctant version of this war's opening, a declaration argued for on readiness rather than opportunity, bought nothing the propaganda ministry can point to now; three years on, the bombs don't distinguish why the war started."
              : flags.italyEntry === "lateDeclare"
              ? " A declaration made in the last days before France's armistice has bought this command no advantage in readiness worth mentioning by now. Three years on, the bombs do not distinguish a late entry from an early one."
              : flags.italyEntry === "britainOnly"
              ? " This war was never sold on a peace-table deadline at all, it was fought for Malta and Egypt from its first declared day, and three years of raids have made that distinction no easier to explain to a home front under the same bombs regardless."
              : "") +
            " What faces Comando Supremo is less a military matter than a political one. What, if anything, should change in how the war is presented and resourced at home, now that an invasion of Italian soil is a matter of when and not if?",
          choices: [
            {
              label: "Prioritise air defence reinforcement for the home cities over further North African-adjacent commitments",
              advisor: { name: "Ambrosio", position: "No colonial front is left to defend, and every fighter squadron and anti-aircraft battery that can still be fielded belongs over Naples and Palermo now, not where the war has already moved past." },
              checkLabel: "Matériel",
              disabledReason: meters.fuel <= -3 ? "not enough fuel left to keep a reinforced fighter screen flying over the home cities in strength" : undefined,
              setFlags: { homeFront43: "airDefense" },
              favor: 1,
              impact: { manpower: 0, fuel: 0, initiative: 0 },
              next: "sicilyHusky43",
              outcome:
                "Concentrating the depleted air defences over the home cities reduces bombing losses somewhat in the weeks before the invasion lands, a real if partial mercy for the civilians under the raids, without changing the strategic picture in any way that matters. The fighters and guns pulled home are not defending whatever beach the Allies choose next, and that choice is coming wherever the air defences stand.",
              uncertain: [
                {
                  weight: modWeight(55, meters.fuel),
                  title: "The reinforced screen actually holds a raid or two off",
                  setFlags: { homeFront43Result: "held" },
                  impact: { manpower: 0, fuel: 0, initiative: 0 },
                  outcome:
                    "A handful of times, the concentrated squadrons manage what the thin, scattered network never could, turning a raid back short of its target instead of just counting the damage afterwards. It's a small mercy, and Rome notices it exists at all.",
                },
                {
                  weight: 100 - modWeight(55, meters.fuel),
                  title: "The numbers were never there to begin with",
                  setFlags: { homeFront43Result: "overwhelmed" },
                  impact: { manpower: 0, fuel: -1, initiative: 0 },
                  outcome:
                    "Concentration helps at the margins and not where it counts. The raids keep coming in a weight that, after three years of attrition, no Italian air defence can contest, wherever the remaining squadrons happen to be.",
                },
              ],
            },
            {
              label: "Maintain the existing dispersal of forces and let civil defence authorities manage morale as best they can",
              advisor: { name: "Mussolini", position: "Panic over a bombing campaign is a domestic problem and the regime has instruments for domestic problems, since the war is decided at the front and not in how bravely Naples takes an air raid." },
              historical: true,
              setFlags: { homeFront43: "maintain" },
              impact: { manpower: 0, fuel: 0, initiative: 0 },
              next: "sicilyHusky43",
              outcome:
                "Roughly what happened. Home air defence stayed thin and scattered through the summer of 1943, and civilian deaths from Allied bombing went on climbing with little answer. Whatever Mussolini made of the problem, the regime's propaganda could not manage the growing gap between what the official story of the war promised and what people watching their cities burn could plainly see. Within weeks that gap would matter directly.",
            },
          ],
        };
        },
        get sicilyHusky43() {
          return {
          date: "JULY 1943",
          title: "The Invasion of Sicily",
          historicalRecord: true,
          situation:
            "The largest amphibious invasion of the war to date lands on Sicily's southern coast on 9 July-10, and the island's defence, a mix of static Italian coastal divisions of uneven quality and two mobile German divisions held in reserve, is overwhelmed within days rather than weeks. For the first time in the war, an Allied army is fighting on Italian soil, and the political shock in Rome is arriving faster than the military one. The Fascist Grand Council, dormant since 1939, is about to be convened, and everyone in Comando Supremo can read what that probably means." +
            (flags.homeFront43Result === "held"
              ? " Whatever mercy the reinforced air defence bought the home cities last month, it bought nothing here. The beaches of Sicily gained nothing from squadrons kept over the cities of Naples and Palermo."
              : ""),
          choices: [
            {
              label: "Concentrate the defence on denying the Strait of Messina: a fighting withdrawal off the island, not a last stand on it",
              advisor: { name: "Ambrosio", position: "Sicily cannot be held with what is left, and what can be saved is the army evacuating across the Strait and not captured on the beaches defending ground already lost." },
              historical: true,
              setFlags: { sicily43: "withdraw" },
              favor: 1,
              impact: { manpower: 1, fuel: 0, initiative: 0 },
              next: "mussoliniCoup43",
              outcome:
                "Close to what happened. About 100,000 Axis troops and much of their heavy equipment cross the Strait of Messina in the first half of August, largely unhindered by an Allied pursuit more intent on the race to Messina than on closing the strait. From the Allied side it is one of the costlier missed chances of the Mediterranean campaign; from the Italian side, a real if modest mercy.",
            },
            {
              label: "Order the garrison to hold Sicily as long as possible: a defence-in-place rather than an early withdrawal",
              advisor: { name: "Mussolini", position: "He will not authorise what reads in every newspaper in the world as abandoning Italian soil in a matter of days, so hold the island." },
              checkLabel: "Manpower",
              disabledReason: meters.manpower <= -3 ? "too depleted a garrison left on the island to sustain an extended defence-in-place" : undefined,
              setFlags: { sicily43: "hold" },
              impact: { manpower: -2, fuel: 0, initiative: 0 },
              next: "mussoliniCoup43",
              uncertain: [
                {
                  weight: modWeight(30, meters.initiative),
                  title: "The extra weeks buy something real for the mainland's defences",
                  setFlags: { sicilyHoldResult: "delay" },
                  impact: { manpower: -2, fuel: 0, initiative: 1 },
                  outcome:
                    "This is a rarer result than the garrison's own commanders expected going in. The longer stand costs the men and equipment it was always going to cost, but this time it buys a real, if modest, stretch of extra weeks, which the defences on the mainland put to good use before the Allied army that finally clears Sicily can turn north.",
                },
                {
                  weight: 100 - modWeight(30, meters.initiative),
                  title: "The delay is real on the calendar and worth nothing on the map",
                  setFlags: { sicilyHoldResult: "wasted" },
                  impact: { manpower: -2, fuel: 0, initiative: 0 },
                  outcome:
                    "Holding on longer costs more men and equipment against an Allied force with complete command of the air and sea round the island. Sicily is lost just the same, with fewer veterans left to defend the mainland afterwards. There is a political cost as well. To a Grand Council already preparing its case, a defeat that comes more slowly is no less of a defeat.",
                },
              ],
            },
          ],
        };
        },
        get mussoliniCoup43() {
          return {
          date: "JULY 25, 1943",
          title: "The Grand Council",
          historicalRecord: true,
          situation:
            "The Fascist Grand Council meets for the first time since the war began, summoned by Mussolini himself to reassert his authority by having the regime's own institutions endorse it. It is a risk that misjudges how far confidence in him has collapsed among the very men he has called together. After a session running past two in the morning, the Council votes 19 to 7 to restore full constitutional authority to King Victor Emmanuel III, effectively a vote of no confidence dressed in procedural language. Mussolini treats the vote as advisory, not binding, and goes to the Palazzo the next afternoon expecting to continue governing regardless. He is wrong about that, in a way the Council's vote does not decide. The King, not the Council, holds the only power that matters here, and he has already decided on his own to act." +
            (flags.sicily43 === "hold" ? (flags.sicilyHoldResult === "delay" ? " The officer corps gathering for this vote just finished an island defence that, unusually, bought real time for the mainland rather than nothing at all." : " The officer corps gathering for this vote just finished bleeding for an island defended in place rather than evacuated.") : " The officer corps gathering for this vote just finished pulling Sicily's garrison back across the Strait rather than losing it on the beaches."),
          choices: [
            {
              label: "Comando Supremo recognises the King's constitutional authority once he acts",
              advisor: { name: "Victor Emmanuel III", position: "Marshal Badoglio is the last man in Italy who can be sent to lead the government, and the war continues but it will not be left in the hands that brought the country here." },
              historical: true,
              setFlags: { coupResponse: "recognizeKing", trust: (flags.trust || 0) + (-1) },
              trustDelta: -1,
              impact: { manpower: 0, fuel: 0, initiative: 0 },
              next: "armisticeNegotiation43",
              outcome:
                "What happened. After their audience on 25 July the King told Mussolini that he was dismissed and that Badoglio would form a new government. Mussolini was arrested by Carabinieri in the courtyard on the way to his car, and the news was announced by radio that evening to a country that reacted with more relief than shock. Comando Supremo came through the change almost untouched. The same officer corps now reported to Badoglio instead of Mussolini, and what to do about the war itself was still entirely undecided.",
            },
            {
              label: "Comando Supremo's officer corps rallies to Mussolini against the King's move: a speculative counterfactual",
              advisor: { name: "Graziani", position: "The Grand Council's vote is advisory, and the King's constitutional authority over the armed forces has never been tested against a Duce who refuses to accept it, until perhaps now." },
              setFlags: { coupResponse: "backMussolini", trust: (flags.trust || 0) + (1) },
              trustDelta: 1,
              impact: { manpower: -1, fuel: 0, initiative: 1 },
              next: "romeStandoff43",
              outcome:
                "Almost nobody took this road. In the real July 1943 the officer corps proved more loyal to the constitutional monarchy than to Mussolini himself, and the change of government met no real resistance from the military. From here the story follows a counterfactual with almost no footing in the record, and it is played forward on its own terms, not folded back into what actually happened.",
            },
          ],
        };
        },
        get romeStandoff43() {
          return {
          date: "JULY 26, 1943",
          title: "A Palace Under Two Claims",
          historicalRecord: false,
          speculative: true,
          situation:
            "Almost nobody in the real July 1943 took the road that follows, and it is treated here as the counterfactual it is. In the hours after Mussolini's audience with the King, word reaches the small circle of officers whose loyalty is to the man and not the constitution, and instead of accepting the dismissal they act. The Carabinieri units already posted round the Quirinale and the main ministries answer to the Crown by training and by oath. Whatever 'loyalist' divisions exist answer to a Duce whose authority to command them this afternoon is a question the Italian constitution has never had to answer, because in the real war nobody asked it.",
          choices: [
            {
              label: "Order loyalist divisions to move on the Quirinale and secure the ministries outright",
              advisor: { name: "Graziani", position: "The King's authority over this army was never tested because no one tested it, and he proposes testing it this afternoon, before Badoglio's government has a chance to become a fact and not a rumour." },
              checkLabel: "Initiative",
              disabledReason: (meters.initiative || 0) >= 1 ? undefined : "insufficient momentum among loyalist units to attempt seizing the capital's institutions outright",
              setFlags: { romeStandoff43: "seize" },
              impact: { manpower: -1, fuel: 0, initiative: 1 },
              next: "factionSplit43",
              outcome:
                "A direct move on the Quirinale is the boldest form of something the real war never came close to producing. The Carabinieri posted around the palace that afternoon were there because the King and Badoglio had expected this and prepared for it, as the loyalist officers now find out the hard way, in a standoff that is more confusion and shouted orders than the clean coup the plan assumed.",
            },
            {
              label: "Seek a negotiated, face-saving arrangement rather than open confrontation in the capital",
              advisor: { name: "Cavallero", position: "With no command left to order anyone into anything, he says that whatever loyalty is owed the Duce personally is not worth Italian soldiers firing on other Italian soldiers outside the palace gates, so find a formula that avoids it, even an ugly one." },
              setFlags: { romeStandoff43: "negotiate" },
              favor: 1,
              impact: { manpower: 0, fuel: 0, initiative: -1 },
              next: "factionSplit43",
              outcome:
                "This is a gentler first move, an attempt to extract some formal concession from the King's new government (a delayed handover, a role kept for Mussolini, anything short of the clean dismissal that happened) without first forcing the issue at gunpoint. It buys a few days of ambiguity rather than an immediate crisis, at the cost of the momentum a direct move might have carried, however briefly, into the vacuum left the moment the King's own intentions became public.",
            },
          ],
        };
        },
        get factionSplit43() {
          return {
          date: "LATE JULY – AUGUST 1943",
          title: "An Army That No Longer Agrees With Itself",
          historicalRecord: false,
          speculative: true,
          situation:
            "This is still speculation beyond anything the record supports, and the historians' baseline governs the odds here as it did at the palace gates. In the real war the officer corps was loyal enough to the monarchy that no military faction of any size ever rallied to Mussolini against it. What is being tested now is the minority argument, that a determined push by well-placed men in the first hours of the crisis could have found enough personal loyalists to split that unity instead of failing against it. The answer is not encouraging for the loyalists. Most garrisons and field commands, reached by radio and rumour instead of clear orders from either side, are declaring for the King within days. Mussolini's remaining backers are a shrinking island of committed units, not the army the coup needed.",
          choices: [
            {
              label: "Move against wavering and defecting commanders: treat the split as a discipline problem to be enforced",
              advisor: { name: "Graziani", position: "Every commander who declares for the King today is one the movement cannot afford to lose tomorrow, and he would rather arrest the wavering ones now than watch the army dissolve by the end of the week." },
              setFlags: { factionSplit43: "enforce" },
              impact: { manpower: -2, fuel: 0, initiative: 1 },
              next: "germanExploitation43",
              outcome:
                "Enforcing loyalty at gunpoint against an officer corps whose actual, documented sympathies ran overwhelmingly the other way produces the kind of internal violence the real transition of July 1943 (bloodless, and by most accounts almost anticlimactic) never had to absorb. What it buys the loyalist faction is a smaller, more tightly committed core; what it costs is any remaining claim that this movement represents more than a fraction of an army that has, in the documented history this war has now fully departed from, already decided where its loyalty lies.",
            },
            {
              label: "Accept the fracture rather than force it: avoid a Fascist-on-Fascist civil war inside the army itself",
              advisor: { name: "Cavallero", position: "An army that arrests its own wavering commanders spends its last cohesion on itself and not on anyone opposing it, so let those who want to leave, leave, and what is left will at least answer to someone." },
              favor: 1,
              setFlags: { factionSplit43: "tolerate" },
              impact: { manpower: -1, fuel: 0, initiative: -1 },
              next: "germanExploitation43",
              outcome:
                "Tolerating the split rather than punishing it costs the loyalist faction most of the army within weeks, the same underlying loyalty to the Crown that made the historical transition bloodless simply reasserts itself once nobody is being arrested for declaring it openly, but it spares this counterfactual branch the specific horror of Italian units fighting each other in the capital over a question the documented history never had to force.",
            },
          ],
        };
        },
        get germanExploitation43() {
          return {
          date: "AUGUST 1943",
          title: "Berlin Reads the Confusion",
          historicalRecord: false,
          speculative: true,
          situation:
            "One fact carries over unchanged from the real war. Hitler's headquarters had distrusted Rome for months, and its plans for occupying Italy were drawn up well before the real armistice made them necessary. In the war that happened, those plans, Achse and Alarich, went into effect in September against a government that had already negotiated terms with the Allies in secret. Here they go into effect a month earlier, against a country plainly fighting itself, and German formations already moving south through the Brenner Pass arrive with a pretext the real war never gave them so early. The word they use is 'stabilisation', of an ally that can no longer stabilise itself.",
          choices: [
            {
              label: "Refuse German reinforcement of Rome: insist this remains an internal Italian question",
              advisor: { name: "Graziani", position: "The day the movement needs German divisions to hold the capital against other Italians is the day it has lost whatever it thought it was fighting for, and he will not send that invitation." },
              checkLabel: "Manpower",
              disabledReason: (meters.manpower || 0) >= -2 && (meters.fuel || 0) >= -1 ? undefined : "insufficient independent strength left to refuse German 'assistance' and still hold the capital",
              setFlags: { germanExploitation43: "refuse" },
              impact: { manpower: -1, fuel: 0, initiative: 1 },
              next: "civilConflictEnd43",
              outcome:
                "Refusing the German offer keeps, for whatever it is still worth, the claim that this is still an Italian argument and not a German occupation dressed as one. That distinction matters far more to the men making it than to Berlin, which has wanted direct control of the peninsula's defence since Sicily fell, whichever Italian faction happens to hold Rome this month.",
            },
            {
              label: "Accept German troops into Rome to help suppress the King's loyalists",
              advisor: { name: "Kesselring", position: "Formations can be at the capital within days, and he does not ask what this costs the movement's independence but tells what it costs the alternative, which is losing the capital to the King's Carabinieri by the end of the week." },
              historical: false,
              setFlags: { germanExploitation43: "accept" },
              favor: 1,
              impact: { manpower: 1, fuel: 0, initiative: -1 },
              next: "civilConflictEnd43",
              outcome:
                "Accepting German troops settles the immediate military question, and a month earlier than the occupation the real armistice set off, it produces the fact the real Republic of Salò spent twenty months unable to escape. The government survives in the capital only because a German garrison, not its own army, holds it.",
            },
          ],
        };
        },
        get civilConflictEnd43() {
          return {
          date: "SEPTEMBER 1943",
          title: "Rome, Spent on Itself",
          historicalRecord: false,
          speculative: true,
          situation:
            "This is the last page of a road that almost nobody took in the real July and August of 1943, and it ends where it was always likely to end. Under every hour of this crisis lay a war being lost, a country that had wanted out of it since Compass, and an army whose documented loyalty never moved from the Crown. No struggle inside Italy could settle that, whichever faction held the Quirinale at the end. A transfer of power that history settled in an afternoon has instead taken six weeks of fighting over a question the war itself had already answered.",
          choices: [
            {
              label: "Let the loyalist movement dissolve rather than spend more of the army proving a point already lost",
              advisor: { name: "Graziani", position: "A career in this army was not spent to end it arguing with the rest of the army over a Duce the war has already defeated, and whatever comes next is not worth one more Italian division spent on this argument." },
              setFlags: { loyalistEnd: "collapse" },
              impact: { manpower: 0, fuel: 0, initiative: 0 },
              next: "END",
              outcome:
                "The loyalist faction dissolves through the same exhaustion that decides everything else, not through defeat in the field. A losing war does not become winnable because the argument over who runs it changes shape. By the autumn this war closes on, what is left looks less like a restored Fascist state than like the King's government reached anyway, six bloodier weeks and several thousand more Italian casualties later, after spending an army the real transition never had to spend.",
            },
            {
              label: "Formalise the arrangement with Berlin: a client relationship, however this movement chooses to describe it",
              advisor: { name: "Kesselring", position: "Call it whatever the propaganda ministry likes, since what it is has been settled. Rome answers to German command now, a month earlier and more openly than it otherwise would have." },
              setFlags: { loyalistEnd: "absorbed" },
              impact: { manpower: 0, fuel: -1, initiative: 0 },
              next: "END",
              outcome:
                "Stripped of whichever banner it started under, this counterfactual ends in much the same client-state arrangement that the real Republic of Salò settled into two months later, and far more visibly. A government exists in the capital because a German garrison allows it to, fighting a war it was never going to win under a flag that was never what this war's internal argument was about.",
            },
          ],
        };
        },
        get armisticeNegotiation43() {
          return {
          date: "AUGUST 1943",
          title: "Secret Talks",
          historicalRecord: true,
          situation:
            "Badoglio's new government, installed three weeks ago when Comando Supremo recognised the King's constitutional authority instead of contesting it, has publicly declared 'the war continues alongside our German ally,' a line almost nobody in Comando Supremo's senior ranks believes. Meanwhile General Castellano is sent under deep cover to Lisbon, and then to Sicily, to negotiate surrender terms with the Allies. The talks are fraught on both sides. The Allies want unconditional surrender and are suspicious, not without reason, that Rome is stalling for time to prepare its own defences; Rome wants Allied airborne forces to help secure the capital against the German garrison already reinforcing in and around it before any armistice is announced publicly, a request the Allies, burned by how little military value they now place on Italian cooperation, are unwilling to fully commit to.",
          choices: [
            {
              label: "Press for firm Allied guarantees on defending Rome before agreeing to any armistice terms",
              advisor: { name: "Castellano", position: "An armistice announced without a plan to hold Rome is not a surrender but an invitation for the German garrison already there to take the city, and he will not sign until Rome's defence is part of the terms." },
              historical: true,
              setFlags: { armisticeTerms: "pressRome" },
              favor: 1,
              impact: { manpower: 0, fuel: 0, initiative: 0 },
              next: "armisticeAnnounce43",
              outcome:
                "Historically, Castellano's negotiating position did push for this, and the Allies did tentatively agree to an airborne operation, Giant II, to help secure Rome's airfields ahead of the announcement. What the negotiating table could promise and what arrived were two different things. The operation was cancelled at the last moment, once Allied planners concluded that German strength around Rome had grown too great for a lightly armed airborne force to secure the city, whatever the terms said.",
            },
            {
              label: "Accept the Allied terms without conditions, to avoid losing the diplomatic opening entirely",
              advisor: { name: "Ambrosio", position: "Every week spent negotiating the fine print is a week the German garrison in Rome spends getting stronger, and an armistice with imperfect guarantees is better than none at all." },
              setFlags: { armisticeTerms: "acceptUnconditional" },
              impact: { manpower: 0, fuel: 0, initiative: 1 },
              next: "armisticeAnnounce43",
              outcome:
                "Accepting terms faster secures the armistice agreement itself with less risk of the whole opening collapsing under Allied suspicion of stalling, but it also means Rome's defence arrangements, whatever they turn out to be, are settled with even less specific Allied commitment behind them than the historical negotiation managed to extract, for whatever that commitment proved worth in the event.",
            },
          ],
        };
        },
        get armisticeAnnounce43() {
          return {
          date: "SEPTEMBER 8, 1943",
          title: "The Announcement",
          historicalRecord: true,
          situation:
            "Eisenhower announces the armistice on Allied radio at 6.30 in the evening, and Badoglio's government has to confirm it the same night, earlier than Rome wanted and before its own forces have been given clear, prepared instructions. The next seventy-two hours are chaos, caused as much by Italian failures as by the Germans. Comando Supremo issues no clear general order to the 1.5 million or so Italian troops spread across Italy, the Balkans and France. Each unit commander has to decide alone whether to resist the German forces that begin disarming them within hours, under Operation Achse, a contingency plan that Berlin, unlike Rome, had finished writing.",
          choices: [
            {
              label: "Execute the armistice as planned: evacuate the government south, leave garrison orders to local commanders",
              advisor: { name: "Badoglio", position: "There is no coherent order ready to send, only a government that must survive to represent Italy past tonight, and that comes first, whatever it costs the units that cannot be reached in time." },
              historical: true,
              setFlags: { armisticeExecution: "evacuate" },
              impact: { manpower: -1, fuel: 0, initiative: -1 },
              next: "twoItalies43",
              outcome:
                "What happened. The King and Badoglio's government flee Rome for Allied-held Brindisi in the early hours of 9 September, most of the fleet escapes to Allied ports under the armistice terms, and the army, without orders, falls apart almost everywhere at once. Some units resist Operation Achse's disarmament attempts (the garrison on Cephalonia fights for days before its survivors are massacred after surrendering); most simply hand over their weapons; roughly 600,000 Italian soldiers are deported to Germany as forced labour in the weeks that follow. Rome itself is left almost undefended and falls under German control within days.",
            },
            {
              label: "Delay the public announcement and attempt to concentrate scattered units around Rome first",
              advisor: { name: "Ambrosio", position: "If the announcement can be held two more days and the divisions ringing Rome pulled into a coordinated defence, the German garrison does not have the strength to walk in unopposed." },
              setFlags: { armisticeExecution: "delay" },
              favor: 1,
              impact: { manpower: -1, fuel: 0, initiative: 0 },
              next: "twoItalies43",
              // Hidden-information choice: whether German intelligence reads the delay as a stall
              // in time to reinforce is exactly what Ambrosio's gamble couldn't know in the room —
              // concealRoll withholds the odds until the OutcomeScreen's post-hoc reveal.
              concealRoll: true,
              uncertain: [
                {
                  weight: modWeight(40, meters.manpower),
                  title: "The delay buys a defended, if brief, stand around Rome",
                  setFlags: { romeDefenseResult: "stood" },
                  impact: { manpower: -1, fuel: 0, initiative: 1 },
                  outcome:
                    "In the narrow military sense it works. Given two more days to concentrate and coordinate, the Italian divisions round Rome defend the approaches to the city before German reinforcements arrive in overwhelming strength, a stand the real, unplanned scattering never managed. Eisenhower's broadcast cannot be held back for Rome's sake for long, and the city falls within the week all the same, but not before a fight that the real chaos never gave its defenders the chance to make.",
                },
                {
                  weight: 100 - modWeight(40, meters.manpower),
                  title: "The delay is used by Berlin, not Rome",
                  setFlags: { romeDefenseResult: "worse" },
                  impact: { manpower: -2, fuel: 0, initiative: -1 },
                  outcome:
                    "The dice go against the delay. German intelligence, already suspicious of the silence from Rome, uses the extra days to reinforce the garrison round Rome faster than Italian units can concentrate, and Operation Achse is carried out even more completely than it was historically. The delay gains nothing but two more days before a German occupation that is just as complete.",
                },
              ],
            },
          ],
        };
        },
        get twoItalies43() {
          return {
          date: "SEPTEMBER – OCTOBER 1943",
          title: "Two Italies",
          historicalRecord: true,
          situation:
            "Within weeks of the armistice, Italy is no longer one country fighting one war. It is two, each claiming to be the legitimate Italian state, each commanding a fraction of the officer corps and army that existed a month earlier. German commandos free Mussolini from his mountaintop prison at Gran Sasso on 12 September and install him as head of a new Italian Social Republic, the Republic of Salò, governing the German-occupied north as a client state in every respect but name. In the south, the King and Badoglio's government, protected by Allied lines, declares war on Germany on 13 October and is recognised by the Allies as a 'co-belligerent,' a status short of full alliance but a formal break with the Axis all the same. Every officer, every unit, every remaining piece of what used to be Comando Supremo's single chain of command now has to decide, individually, which of the two Italys it answers to, and the rest of the war follows that choice to its end. The government in the south exists to be followed at all only because this desk recognised the King's authority over Mussolini's back in July; that choice didn't decide which Italy wins this argument, but it decided which one gets to make the case.",
          choices: [
            {
              label: "Follow the King south: recognise Badoglio's government and fight on as an Allied co-belligerent",
              advisor: { name: "Victor Emmanuel III", position: "The crown's legitimacy did not go north with the men who freed a prisoner from a mountain. It is here, with the government that broke with Berlin openly and answered for it." },
              historical: true,
              setFlags: { italyPath: "coBelligerent" },
              impact: { manpower: 0, fuel: 0, initiative: 0 },
              next: "salernoAvalanche43",
              outcome:
                "The choice roughly three-quarters of the surviving regular officer corps made in fact. The monarchy's continuity was compromised by three years of losing war and by the King's long silence about Fascism's excesses. It still commanded more loyalty than a republic installed by German paratroopers around a leader whom his own system had just deposed. From here the war is fought as a junior partner in someone else's coalition, on Italian soil, against other Italians.",
            },
            {
              label: "Answer Mussolini's recall: serve the Italian Social Republic in the German-occupied north",
              advisor: { name: "Pavolini", position: "The King fled and the Duce did not, and whatever this republic is short on, it is not short on knowing which of the two governments stayed and fought." },
              setFlags: { italyPath: "rsi" },
              impact: { manpower: 0, fuel: -1, initiative: 0 },
              next: "saloRepublic43",
              outcome:
                "A real minority made this choice. Over the last nineteen months of the war the RSI raised some 25 divisions' worth of military manpower, from genuine Fascist conviction, from units simply caught in the north when the armistice broke, and from conscription the Republic enforced with a brutality that is well documented. This command answers to a government that is by any measure a German client state, fighting the last phase of the war on the losing side. No amount of the Republic's propaganda ever hid that from the people living under it.",
            },
          ],
        };
        },
        get salernoAvalanche43() {
          return {
          date: "SEPTEMBER 1943",
          title: "Salerno, and What the Co-Belligerent Army Actually Is",
          historicalRecord: true,
          situation:
            "Allied forces land at Salerno in the week the armistice is announced. The invasion of the mainland meets a German defence that very nearly throws the landing back into the sea before reinforcements secure the beachhead. What is left of the Italian regular army under Badoglio's government is the part of the old Comando Supremo that chose co-belligerence over Salò when Italy split in two. In these first weeks Allied planners see it more as a question than an asset. It has been disarmed in many sectors in the chaos of the armistice, it is distrusted after three years as an enemy, and for now it is offered much less than a full partnership. That means labour units, garrison duties and one small combat formation built from the units that did not scatter. The southern remnant of Comando Supremo must decide how hard to push for a larger fighting role instead of the auxiliary status the Allies' early caution has given it.",
          choices: [
            {
              label: "Push hard for an expanded combat role: offer whatever intact formations remain for the front line",
              advisor: { name: "Ambrosio", position: "A larger role will not be won by asking politely from the rear, so put the divisions that remain in front of Allied command and let them see what is left is worth using." },
              setFlags: { coBelligerentRole: "expand" },
              favor: 1,
              impact: { manpower: -1, fuel: 0, initiative: 1 },
              next: "imiCrisis43",
              outcome:
                "Close to the more ambitious end of what happened. The Italian Co-Belligerent Army grows over the following months from a handful of scratch units into a force of several divisions serving alongside Allied formations, though Allied command stays wary of committing it to the heaviest fighting for most of the campaign. Pressing the case early accelerates that trust-building process, at the cost of committing scarce, still-reorganising formations to combat sooner than a more patient approach would.",
            },
            {
              label: "Accept the auxiliary role for now: rebuild strength and credibility gradually",
              advisor: { name: "Badoglio", position: "An army that was fighting for the other side three weeks ago does not earn a front-line role by asking for one but by being visibly, patiently reliable in whatever role it is given first." },
              historical: true,
              setFlags: { coBelligerentRole: "gradual" },
              impact: { manpower: 0, fuel: 0, initiative: -1 },
              next: "imiCrisis43",
              outcome:
                "Largely what happened. The Co-Belligerent Army grew slowly and cautiously on both sides, with Allied command slow to extend real trust in combat and Rome mostly accepting that caution instead of fighting it. The relationship this builds is a more durable one, but it also means the army's first opportunities to demonstrate what it can do arrive later and smaller than the more assertive approach would have produced.",
            },
          ],
        };
        },
        get imiCrisis43() {
          return {
          date: "OCTOBER – DECEMBER 1943",
          title: "Six Hundred Thousand Men Germany Won't Call Prisoners",
          historicalRecord: true,
          situation:
            "Of the roughly 600,000 Italian soldiers disarmed across Italy, the Balkans, and France in the days after the armistice and shipped to Germany, almost none are treated as prisoners of war, not because Berlin disputes that they were soldiers, but because Hitler has personally ordered otherwise. A new classification, invented for the purpose, calls them 'Italian Military Internees'. The status has no standing under the Geneva Convention, which means no guaranteed Red Cross inspections, no protected mail, and no legal floor under how they can be worked or fed. Most are put to forced labour in German factories, mines, and farms. The new government in Brindisi is recognised by the Allies but has no standing to negotiate with Berlin and almost no leverage over any of it. Co-belligerence bought Allied recognition, not a hearing in Berlin. Nobody on Comando Supremo's diplomatic staff believes these men can be freed. The question in front of them is whether anything at all is worth attempting on their behalf.",
          choices: [
            {
              label: "Press the Allies to raise IMI treatment directly with Germany through neutral channels",
              advisor: { name: "Badoglio", position: "There is no seat at any table Berlin still recognises, but there is an Allied government that does, and a moral claim on six hundred thousand men that costs nothing further to keep making, loudly, until someone with leverage listens." },
              historical: true,
              setFlags: { imiCrisis43: "press" },
              favor: 1,
              impact: { manpower: 0, fuel: 0, initiative: 0 },
              next: "monteLungo43",
              outcome:
                "Roughly what the Badoglio government attempted. It made repeated appeals through the Allies and neutral intermediaries, none of which Berlin was obliged to answer, and it answered few of them. The IMI status was never rescinded for the great majority of the men held under it. What these appeals mostly achieved was to keep the issue visible. Given the leverage available, the record suggests that was close to the most that could be achieved at all.",
            },
            {
              label: "Concentrate the government's limited diplomatic capital on the war effort instead: the IMI question has no near-term leverage regardless",
              advisor: { name: "Ambrosio", position: "He says it plainly though not without cost. Italy has almost nothing Berlin wants on this question, and spending what little standing it has chasing it leaves none for anything the war still requires." },
              setFlags: { imiCrisis43: "deprioritize" },
              impact: { manpower: 0, fuel: 0, initiative: 1 },
              next: "monteLungo43",
              outcome:
                "It is a colder view of a plainly weak hand. This government's real leverage over how Germany treats the men it holds was close to nothing, and this choice simply says so instead of spending effort on appeals unlikely to move Berlin. What it does not change is what those men are living through in the meantime, which this choice does nothing to improve and does not claim to.",
            },
          ],
        };
        },
        get vaticanChannel44() {
          return {
          date: "JANUARY 1944",
          title: "What Rome's Other Government Can Still Do",
          historicalRecord: true,
          situation:
            "The Vatican, formally neutral and sitting inside German-occupied Rome, is one of very few channels that can reach German-run camps at all. Even it is hobbled by the legal invention that hobbles everyone else. The International Red Cross may inspect camps holding prisoners of war, and Berlin's 'Military Internee' classification was built to sit outside that mandate. What limited relief does reach the IMI camps (some food parcels, some correspondence, a handful of documented interventions on behalf of individual men) moves through informal Vatican and Red Cross channels willing to work around, rather than through, the legal gap Germany built for this purpose.",
          choices: [
            {
              label: "Formally request the Vatican's intercession and back it with whatever documentation on individual cases can be gathered",
              advisor: { name: "Badoglio", position: "The Holy See can open doors this government cannot, and he would rather hand it every name and camp location the intelligence service can still produce than assume the request alone is enough." },
              historical: true,
              setFlags: { vaticanChannel44: "request" },
              impact: { manpower: 0, fuel: 0, initiative: 0 },
              next: "imiOutcome44",
              outcome:
                "Close to what happened. Vatican channels, working from inside German-occupied Rome, managed some informal relief for individual internees. It was done outside any recognised inspection mandate, because Germany's 'Military Internee' category was designed to keep the International Red Cross from the access it normally had to prisoners of war. What that channel could not do, however hard it worked, was change the legal status that kept roughly six hundred thousand men outside Geneva's protection. That status was a deliberate German policy, and no Vatican diplomacy could reverse a decision Berlin had no intention of revisiting.",
            },
            {
              label: "Rely on informal contacts rather than a formal request that German authorities might read as provocation",
              advisor: { name: "Ambrosio", position: "A formal request through Vatican channels is also a public one, and it is doubtful a public request improves conditions for men Berlin has already decided sit outside every protection that would normally apply." },
              setFlags: { vaticanChannel44: "informal" },
              favor: 1,
              impact: { manpower: 0, fuel: 0, initiative: -1 },
              next: "imiOutcome44",
              outcome:
                "A quieter approach avoids handing the German authorities a public grievance to react against, at the cost of the little extra pressure a formal request might have applied. The difference is one of method more than result, since informal Vatican channels were, by most accounts, already working near the limits of what Berlin's policy allowed, however loudly Rome asked.",
            },
          ],
        };
        },
        get imiOutcome44() {
          return {
          date: "EARLY 1944",
          title: "What Six Hundred Thousand Men Were Actually Offered",
          historicalRecord: true,
          situation:
            "Germany's own answer to the IMI question, when one finally comes, is not clemency. It is an offer. Men willing to renounce their internee status and either join the Republic of Salò's rebuilding military or 'volunteer' for German war industry as free civilian labour are promised better food, better pay, and an end to the legal limbo built specifically to deny them those things in the first place. A significant majority, the documented estimate runs above eighty per cent, refuse, choosing to remain classified as internees under objectively worse material conditions rather than put on a German or RSI uniform, or its civilian-labour equivalent, in exchange for relief the Reich itself is dangling as leverage rather than offering unconditionally.",
          choices: [
            {
              label: "Publicly honour the men who refused the offer, regardless of the cost that refusal is still costing them",
              advisor: { name: "Badoglio", position: "Six hundred thousand men were offered an easier war in exchange for putting on another uniform, and the great majority said no, though nobody could promise them anything for it. That refusal deserves to be named, whatever else this government can do about their conditions." },
              historical: true,
              setFlags: { imiOutcome44: "honor" },
              favor: 1,
              impact: { manpower: 0, fuel: 0, initiative: 1 },
              next: "monteCassino44",
              outcome:
                "This is what the post-war Italian state eventually did, if much later than this choice attempts it. It recognised the IMIs' collective refusal as a quiet, widespread act of resistance. Men with no weapons, no chain of command and no promise of rescue chose worse conditions over collaboration, roughly eight times in ten, on their own judgment. The men still in the camps themselves see none of the practical benefit of that recognition before the war ends.",
            },
            {
              label: "Keep the government's public messaging focused on the war effort rather than a story it cannot yet resolve",
              advisor: { name: "Ambrosio", position: "A government that publicises a hardship it is powerless to end risks looking like it trades on other men's suffering for its own legitimacy, and he would rather stay quiet until there is something concrete to say." },
              setFlags: { imiOutcome44: "quiet" },
              impact: { manpower: 0, fuel: 0, initiative: 0 },
              next: "monteCassino44",
              outcome:
                "The same facts can be read more cautiously. The refusal happened whether or not Rome publicised it, and staying silent denies the men who made that choice some of the recognition a louder course would give them, without changing anything material about the camps they are refusing to leave on better terms.",
            },
          ],
        };
        },
        get monteCassino44() {
          return {
          date: "JANUARY – MAY 1944",
          title: "The Gustav Line",
          historicalRecord: true,
          situation:
            "The Allied advance up the peninsula has been stalled for months at Monte Cassino, the anchor of the Gustav Line, under a medieval abbey on commanding high ground. Four successive offensives, American, British, New Zealand and Indian, and Polish, will be needed to break it, at a combined cost of more than 50,000 Allied casualties before it falls in May. The Co-Belligerent Army's combat formations are still small, and still earning the trust that Salerno's aftermath left in question. They are offered a part in the supporting operations, not the assault on the abbey itself. The decision is partly about readiness and partly about how far Allied command trusts a very recent enemy with a battle this costly." +
            (flags.monteLungoResult === "firstTry"
              ? " The Group that took Monte Lungo on the first morning in December, without needing a second attempt, is the one being offered the supporting role."
              : flags.monteLungo43 === "attack"
              ? " The Group that went up Monte Lungo twice in December, failing the first time and not the second, is the one being offered the supporting role."
              : flags.monteLungoResult === "prepared"
              ? " The Group that took Monte Lungo in December on its second attempt, with a week's rehearsal behind it, is the one being offered the supporting role."
              : flags.monteLungoResult === "sidelined"
              ? " The Group that was put in reserve at Monte Lungo in December, and has been trying to earn its place back since, is being offered the supporting role."
              : flags.monteLungo43 === "decline"
              ? " The Group that was kept out of Monte Lungo in December has not yet fought a German in a prepared position, which is why a supporting role is what it is offered."
              : "") +
            // Round 25 (Monte Lungo echo): only when the Group actually fought the first attack.
            (flags.monteLungo43 === "attack" ? keyBattleEcho("monteLungo43", flags) : ""),
          choices: [
            {
              label: "Accept the supporting role and use it to build a combat record methodically",
              advisor: { name: "Ambrosio", position: "A supporting role executed well is still a combat record, and the abbey assault itself is not needed to prove this army can be relied on, only reliability in whatever role it is given." },
              historical: true,
              setFlags: { cassino44: "support" },
              favor: 1,
              impact: { manpower: 0, fuel: 0, initiative: 0 },
              next: "romeLiberation44",
              outcome:
                "Roughly what happened. Italian Co-Belligerent formations serve in supporting and flank operations as the Gustav Line collapses, not in the main assault on the abbey. The role costs fewer casualties than the direct assaults did, but it also builds trust more slowly than a larger role would have. By the time Rome falls, the army's combat record is real but modest. It is a foundation that later, larger commitments in the northern campaign can be built on, not a single dramatic moment that changes Allied minds outright.",
            },
            {
              label: "Push for direct participation in the main assault, whatever the cost, to force the trust question",
              advisor: { name: "Utili", position: "The Poles who finally take that hill will be remembered for it for a hundred years, and he would rather this army earn a share of that record now than a safer, smaller one nobody remembers by name." },
              checkLabel: "Manpower",
              disabledReason: meters.manpower <= -3 ? "too few reserves left in the Co-Belligerent Army's ranks to commit to an assault this costly" : undefined,
              setFlags: { cassino44: "direct" },
              impact: { manpower: -2, fuel: 0, initiative: 1 },
              next: "romeLiberation44",
              // Key Battle Subgame, battle #5 (round 15). Same unconditional-add pattern as
              // Kursk (uncertain[] already existed on this choice before the subgame, so
              // keyBattleSubgame is added directly rather than spread behind
              // KEY_BATTLE_SUBGAME_ENABLED — shipped builds never read keyBattleSubgame at all,
              // and check-battle-balance.js/check-reachability.js both evaluate with the flag
              // false, so the shipped graph is unaffected either way).
              //
              // Bespoke categories, not the default Divisions/Armour/Air/Supply set the other
              // land battles reuse: the actual Co-Belligerent combat action this choice's own
              // text describes ("the abbey assault's main effort") was never realistic at this
              // army's size, and what it fought instead — the Battle of Monte Marrone, 31 March
              // - 28 April 1944, the actual engagement that "forces the trust question" this
              // choice is about — was a mountain infantry action with no Italian armor in it at
              // all. Forcing tanks into an order of battle that didn't have them would be
              // inventing a unit, not modeling one, so this uses the real four arms instead. All
              // facts verified 2026-09-25 (Wikipedia: Battle of Monte Marrone, Italian
              // Co-belligerent Army): Piemonte Alpine Battalion took the 1,805m peak by night
              // surprise attack on 31 March; German counterattacks came on 2 April (an
              // exploratory push stopped 800m out), 3 April (a strong dawn attack repelled by
              // fire and mines), and 10 April (three Gebirgsjäger — German mountain — battalions,
              // one of which broke in for hand-to-hand trench fighting before Italian
              // reinforcements and artillery sealed it off); the force numbered 4,933 Italians
              // against roughly 3,000 Germans, with Anglo-Polish artillery attached; the
              // advance reached Picinisco on 28 April. General Vincenzo Dapino commanded the 1st
              // Motorized Group (the CIL's own predecessor formation — it wasn't reorganized and
              // renamed the Corpo Italiano di Liberazione under Utili until 18 April, after most
              // of this specific fighting) — which is why Dapino, not Utili, is this subgame's
              // one commander pick.
              concealRoll: true,
              keyBattleSubgame: {
                id: "monteCassino44",
                title: "Order of Battle: Monte Marrone",
                flavor:
                  "This army's share of the Cassino winter is not the abbey but a mountain fifteen miles east of it, 1,805 metres up in the Mainarde range, held by German troops who do not yet know an attack is coming. The plan is to take it by surprise, at night and on foot. Holding it afterwards against whatever comes up the mountain, with Anglo-Polish guns as the only support that can reach this ground, will decide whether anyone outside this army remembers that it did either. The order sets how much of the assault force leads the climb, how much of the elite Nembo paratroop element goes in beside it, what the attached artillery ranges on, and how much is held back on the mule trails that are the mountain's only supply line.",
                categories: [
                  { id: "assault", name: "Alpine & Bersaglieri Assault", meter: "manpower" },
                  { id: "paratroops", name: "Nembo Paratroops", meter: "manpower" },
                  { id: "artillery", name: "Anglo-Polish Artillery", meter: "fuel", strand: "ammo" },
                  { id: "supply", name: "Mule-Train Supply", meter: "fuel", strand: "ship" },
                ],
                // Paratroops highest (a small, elite, all-volunteer force); assault second
                // (Piemonte + the two Bersaglieri battalions, the numerical bulk of the force);
                // artillery third (real, but it's attached support, not this army's own guns);
                // supply lowest, deliberately — a mule trail up a 1,805m mountain is this
                // battle's own well-documented logistics ceiling, the same design choice as
                // Kursk's mud or Alam Halfa's fuel arithmetic.
                effectiveness: { assault: 2.2, paratroops: 2.6, artillery: 2.0, supply: 1.6 },
                orderOfBattle: {
                  assault: {
                    units: [
                      "The Piemonte Alpine Battalion and two Bersaglieri battalions of the 1st Motorised Group",
                      "About 4,933 Italians against roughly 3,000 Germans",
                    ],
                    real: "The Piemonte battalion took the 1,805-metre peak by a night surprise attack on 31 March 1944.",
                  },
                  paratroops: {
                    units: [
                      "The Nembo paratroopers, the 185th's Arditi paratroop element",
                    ],
                    real: "German counterattacks came on 2 April, 3 April and 10 April. On the 10th three Gebirgsjäger battalions broke in for hand-to-hand fighting before Italian reinforcements and artillery sealed it off.",
                  },
                  artillery: {
                    units: [
                      "The Anglo-Polish artillery attached to the Italian force",
                    ],
                    real: "The attached artillery helped seal off the German break-in of 10 April.",
                  },
                  supply: {
                    units: [
                      "Mule trains up the mountain's trails: no road reached the peak",
                    ],
                    real: "The advance reached Picinisco on 28 April.",
                  },
                },
                // Round 23: orders from above in the campaign's hard mode (modeled, not documented).
                hardRule: { text: "The Allied command orders the artillery fire plan registered first, as it does for every attack in its sector.", lockApproach: "gunsForward" },
                // Round 22. The cold and altitude are real (this battle's own notes: a 1,805 m peak held through
                // German counterattacks on 2, 3 and 10 April); the attrition rule charges them to a heavy assault.
                conditions: "Snow and bitter cold above 1,800 metres, with no road, only mule trails, against German mountain troops who know the ground.",
                attrition: [
                  { category: "assault", atLeast: 3, meter: "manpower", delta: -1, reason: "Exposure on the peak" },
                ],
                decisions: [
                  {
                    id: "holdTheSummit",
                    time: "1230",
                    title: "The summit under counterattack",
                    prompt: "German mountain troops are forming up below the peak. The position taken by night is exposed on its forward slope, and the reverse slope is steep and open to the cold. The commander has to decide how the line meets what is coming.",
                    options: [
                      {
                        id: "holdSummit",
                        name: "Hold the summit where it stands",
                        note: "Keeps the ground, and keeps every man exposed on it.",
                        bonus: 0,
                        bonusByPosture: {thinInitialLine: 2, gebirgsjagerReserve: -3},
                        reportLine: "The line holds the summit where it is, with every man on the forward slope.",
                      },
                      {
                        id: "reverseSlope",
                        name: "Pull back to the reverse slope and let the guns work",
                        note: "The Anglo-Polish guns can range the summit, if the men are off it.",
                        bonus: 0,
                        bonusByPosture: {gebirgsjagerReserve: 4, thinInitialLine: -2, highAltitudeCold: 2},
                        reportLine: "The line falls back behind the crest, and the attached guns range on the summit it left.",
                      },
                      {
                        id: "counterAtOnce",
                        name: "Counterattack before the Germans finish forming up",
                        note: "Costs men, and may catch them off balance.",
                        bonus: 0,
                        bonusByPosture: {thinInitialLine: 4, gebirgsjagerReserve: -2, highAltitudeCold: -2},
                        meters: {manpower: -1},
                        costReason: "A counterattack made on the exposed slope",
                        reportLine: "The Italians go down at the Germans before they have formed up, in the snow.",
                      },
                    ],
                  },
                ],
                categoryContext: {
                  assault:
                    "The Piemonte battalion and both Bersaglieri battalions form the assault force, roughly five thousand men against perhaps three thousand Germans dug in on the peak. Dapino notes that surprise and night attack favour the numbers more than daylight calculations suggest.",
                  paratroops:
                    "The 185th's Arditi paratroopers are smaller in number but the most aggressive troops in the force. Placed beside the assault battalions instead of held in reserve, they're the difference between taking a position and taking it quickly.",
                  artillery:
                    "The Anglo-Polish guns are the only heavy support this force brings with it. Everything else is carried up the mountain on foot. Ranged in ahead of time, they're what stops a German counterattack before it reaches the line.",
                  supply:
                    "There is no road to that peak, only mule trails. Every round and ration this force uses has to go up them. What isn't stockpiled before the attack becomes a shortage discovered during it.",
                },
                flashups: {
                  assault: [
                    "The Piemonte battalion moves up the last stretch of trail in silence.",
                    "A Bersaglieri company reaches the ridge line ahead of schedule.",
                    "Rifle fire opens somewhere along the peak's northern shoulder.",
                    "A forward platoon signals the summit position is in Italian hands.",
                    "The assault line digs in on ground it didn't hold an hour ago.",
                  ],
                  paratroops: [
                    "The Nembo company moves ahead of the main line, quiet, looking for the gap.",
                    "A paratroop section clears a forward outpost before it can raise the alarm.",
                    "The Arditi element pushes past the first line rather than stopping to consolidate it.",
                    "A Nembo patrol reports the ground ahead clear, for now.",
                    "The paratroop company holds the most exposed stretch of the new line.",
                  ],
                  artillery: [
                    "The Anglo-Polish battery fires a ranging round onto the approach the maps say the Germans would use.",
                    "A fire mission breaks up a German column before it reaches the line.",
                    "The guns fall silent for an hour, waiting on a target worth the ammunition.",
                    "Observers on the peak correct a battery's fire onto a reported assembly area.",
                    "A German patrol turns back under artillery fire well short of the line.",
                  ],
                  supply: [
                    "A mule train switchbacks up the trail with the next load of ammunition.",
                    "A supply party reports the trail iced over on the mountain's shaded face.",
                    "Rations are split smaller to stretch what's already up the mountain.",
                    "A mule goes down on the trail and its load is redistributed by hand.",
                    "The forward dressing station reports it's short of morphine again.",
                  ],
                },
                reportTimes: { open: "2200", contact: "0130", cats: ["0230", "0500", "0800", "1100"], reserve: "1400", counter: "1600" },
                idleLines: {
                  assault: [
                    "The assault battalions stay on the start line. Nobody is climbing yet.",
                    "No infantry moves up the trail. The peak stays whose it already was.",
                  ],
                  paratroops: [
                    "The Nembo company stays in reserve, unused. Whatever's ahead, the line finds it alone.",
                    "No paratroop element goes forward. The assault has nothing screening its point.",
                  ],
                  artillery: [
                    "The guns stay laid on their registered points, unfired. Nothing is asked of them yet.",
                    "No fire mission goes up. Whatever the line runs into, it runs into without support.",
                  ],
                  supply: [
                    "Nothing extra goes up the mule trail before the attack. The force carries what it already has.",
                    "The forward dump stays where it is, untouched, at the bottom of the mountain.",
                  ],
                },
                verdicts: ["Monte Marrone Falls by Surprise", "The Peak Costs More Than It's Worth"],
                verdictGrades: {
                  clean: "Every arm moved together, and the peak fell before its garrison could make the fight even.",
                  costly: "The peak falls, but holding it after cost more than the plan allowed for.",
                  marginal: "The assault stalls short of the summit. The plan held together; the mountain didn't give it up.",
                  total: "The assault doesn't stall so much as come apart on the mountain's own ground.",
                },
                counterattack: {
                  category: "assault",
                  severity: { gebirgsjagerReserve: 2, thinInitialLine: 1, highAltitudeCold: 1 },
                  warn: {
                    1: "German mountain troops are probing the new line's flank.",
                    2: "German Gebirgsjäger (mountain specialists, not the garrison troops expected) are massing for a real counterattack on the line.",
                  },
                  results: {
                    repulsed: "The Gebirgsjäger attack is thrown back and the line holds without giving an inch.",
                    heldAtCost: "The line holds, and the company that held it is badly cut up doing it.",
                    broke: "The Gebirgsjäger break into the line and it comes to hand-to-hand fighting in the trenches.",
                    gaveGround: "The line falls back off the most exposed ground rather than fight the counterattack out where it lands.",
                  },
                },
              },
              uncertain: [
                {
                  weight: modWeight(45, meters.initiative),
                  title: "The gambit lands: the record this army wanted is a record it gets",
                  setFlags: { cassinoDirectResult: "recognized" },
                  favor: 1,
                  impact: { manpower: -2, fuel: 0, initiative: 1 },
                  outcome:
                    "The riskier course works much as Utili argued it would. Monte Marrone falls to a surprise attack at night and holds against the Gebirgsjäger counter-attack that follows, and it answers the question of trust left open after Salerno faster and more visibly, at a cost in casualties that the Co-Belligerent Army, still rebuilding, feels but survives. The historical fourth and final assault on the abbey itself fell to Polish forces specifically, at a cost their own government spent decades ensuring was remembered; here, a documented Italian victory next door earns enough of a share of that same recognition to matter to how Allied command treats this army afterwards.",
                },
                {
                  weight: 100 - modWeight(45, meters.initiative),
                  title: "The cost lands; the recognition mostly doesn't",
                  setFlags: { cassinoDirectResult: "unrecognized" },
                  impact: { manpower: -3, fuel: 0, initiative: 0 },
                  outcome:
                    "The casualties this attack risked come in full, and the question of trust it was meant to settle stays open. A mountain is taken and held at real cost, fifteen miles from a battle already being fought by Polish, British, American, Indian and New Zealand formations on a scale that makes it hard to pick out from outside. It never reaches the people it needed to reach. Utili had counted on a clear moment that would be remembered, and this is not it.",
                },
              ],
            },
          ],
        };
        },
        get romeLiberation44() {
          return {
          date: "JUNE 1944",
          title: "Rome, Open and Then Free",
          historicalRecord: true,
          situation:
            "Rome falls to the Allies on 4 June 1944. Two days later the Normandy landings turn it into a footnote in most of the world's newspapers. The timing irritates Clark's Fifth Army command, whose costly campaigns at Anzio and on the Gustav Line to reach the capital are about to be all but eclipsed by an invasion elsewhere. The government now moving north from Brindisi to reoccupy the capital descends from the choice Comando Supremo made nearly a year ago, for the King's authority over Mussolini's. Its question now is political. What kind of state is rebuilt in the city the war has just returned to Italian civil administration." +
            (flags.cassino44 === "direct" ? (flags.cassinoDirectResult === "recognized" ? " The army marching in with this government spent the Gustav Line proving a point at the abbey's foothills, and this time, the point landed." : " The army marching in with this government spent the Gustav Line proving a point at the abbey's foothills that mostly went unnoticed.") : " The army marching in with this government built its Gustav Line record the patient way, in the supporting line rather than the headline assault.") +
            // Round 15 (battle #5 echo): Monte Marrone's own detail, not a fork — the recognized/
            // unrecognized split above already carries the branch this node's text turns on.
            (flags.cassino44 === "direct" ? keyBattleEcho("monteCassino44", flags) : ""),
          choices: [
            {
              label: "Move quickly to a broader, more representative government beyond the monarchy's own circle",
              advisor: { name: "Badoglio", position: "He has been a wartime administrator and not a peacetime government, and Rome deserves a government that the resistance parties who fought the Germans in the city itself can recognise as theirs." },
              historical: true,
              setFlags: { romeGovernment: "broaden" },
              favor: 1,
              impact: { manpower: 0, fuel: 0, initiative: 0 },
              next: "adriaticRoad44",
              outcome:
                "What happened. Badoglio resigns as prime minister within days of the liberation of Rome, and a new government takes office under Ivanoe Bonomi, drawn from the anti-Fascist parties of the Committee of National Liberation. It widens the government's base beyond the monarchy's wartime circle, and lays down some of the legitimacy the post-war republic will build on.",
            },
            {
              label: "Maintain continuity under the existing wartime government rather than reorganise during an active campaign",
              advisor: { name: "Victor Emmanuel III", position: "There will be time to rebuild the government's politics once the Germans are out of Italy entirely, and he would rather not change commanders in the middle of the only battle that matters now." },
              setFlags: { romeGovernment: "maintain" },
              impact: { manpower: 0, fuel: 0, initiative: 1 },
              next: "adriaticRoad44",
              outcome:
                "Continuity keeps the wartime administration running without the disruption a reorganised government brings in the middle of a campaign. The cost is a wider question of legitimacy left open for longer, which the peace and the 1946 referendum on the monarchy will still have to answer, however long this course puts it off.",
            },
          ],
        };
        },
        get clnLiaison44() {
          return {
          date: "JULY 1944",
          title: "The War the South Can Only Fund, Not Fight",
          historicalRecord: true,
          situation:
            "North of the Gothic Line, the Committee of National Liberation for Northern Italy, the CLNAI, brings together Communist, Socialist, Catholic, Liberal and Action Party resistance groups that agree on almost nothing except their opposition to the German occupation and the Salò Republic. It has grown from scattered bands into an irregular army that ties down German and RSI garrisons across the mountains and the industrial cities alike. The government now re-formed in Rome has no soldiers to offer it, because the stalemate on the Gothic Line leaves none to spare. It can offer money, arms sent by secret routes, and formal recognition of a resistance that the south did nothing to organise and can do little to direct." +
            // Round 25 (Filottrano echo): only when the Corps actually fought for the town.
            (flags.adriaticRoad44 === "lead" ? keyBattleEcho("adriaticRoad44", flags) : ""),
          choices: [
            {
              label: "Commit arms shipments and gold to the CLNAI, whatever the front-line resources it costs",
              advisor: { name: "Ambrosio", position: "Every rifle that reaches the mountains north of this line pins down a German soldier who is not facing the Allied advance this week, and that trade is worth making even at real cost to the little matériel that can be spared." },
              historical: true,
              setFlags: { clnLiaison44: "arm" },
              impact: { manpower: 0, fuel: -1, initiative: 1 },
              next: "gothicLine44",
              outcome:
                "Closer to the more assertive end of what Allied and Italian channels managed through 1944. Clandestine arms drops and gold shipments did reach CLNAI formations in useful, if never sufficient, quantities. They helped the northern resistance grow into the force that liberated Milan and Turin largely on its own initiative in April 1945.",
            },
            {
              label: "Offer political recognition without significant material commitment: the front line's own supply needs come first",
              advisor: { name: "Badoglio", position: "He does not doubt what the partisans are accomplishing, but doubts this government's standing to spend scarce matériel on a front it cannot see or coordinate while the front it can see still needs everything." },
              favor: 1,
              setFlags: { clnLiaison44: "recognize" },
              impact: { manpower: 0, fuel: 0, initiative: -1 },
              next: "gothicLine44",
              outcome:
                "It is a cautious choice, given how thin the supplies are. Formal recognition costs the government nothing it does not already have to give, and material support is left mostly to Allied channels that work independently of Rome's priorities. The CLNAI grows and fights regardless, largely on its own organisational strength, with or without this government's own gold behind it.",
            },
          ],
        };
        },
        get gothicLine44() {
          return {
          date: "AUGUST – DECEMBER 1944",
          title: "The Gothic Line",
          historicalRecord: true,
          situation:
            "Kesselring's last major defensive position in Italy runs along the northern Apennines. The Allied offensive against it through the autumn of 1944 has far less than an earlier, faster campaign might have had, because divisions and landing craft have been withdrawn for the landings in southern France and for other theatres judged more urgent. It grinds to a halt short of the Po valley as winter closes the mountain passes. The Co-Belligerent Army, much larger and more proven than it was at Salerno fourteen months ago, is offered a front-line sector for the first time. It is the clearest test yet of whether the trust built since 1943 has produced a force Allied command will rely on, and not merely tolerate.",
          choices: [
            {
              label: "Commit the Co-Belligerent Army's combat groups to the main Gothic Line offensive in full",
              advisor: { name: "Utili", position: "This is the sector where the answer to what this army is gets written down and not argued about, so commit everything that can fight." },
              historical: true,
              setFlags: { gothicLine44: "commit" },
              impact: { manpower: 0, fuel: 0, initiative: 1 },
              next: "combatGroups44",
              outcome:
                "The fuller commitment follows the real expansion of the Italian combat groups into the Gothic Line fighting through late 1944. By the final phase of the campaign they are built into Allied corps as front-line units, not auxiliary support. The offensive still stalls for the winter regardless of how committed any single army's sector is, since the halt is a resourcing and weather problem the whole Allied front shares, not a question any one formation's effort could individually solve.",
            },
            {
              label: "Commit more cautiously: preserve the army's strength for the final spring offensive rather than the winter grind",
              advisor: { name: "Ambrosio", position: "The line will stall for the winter regardless of what any single division does, and he would rather have this army intact and rested for spring than spent proving a point in a season everyone expects to end in stalemate." },
              setFlags: { gothicLine44: "conserve" },
              favor: 1,
              impact: { manpower: 0, fuel: 0, initiative: -1 },
              next: "combatGroups44",
              outcome:
                "A more cautious commitment through the winter stalemate keeps the Co-Belligerent Army's strength for the spring offensive of 1945 that will finally break the Gothic Line and end the Italian campaign. The cost is a slightly thinner combat record from the fighting of 1944, a trade between what this army is seen to have done and what it still has left when the decisive push comes.",
            },
          ],
        };
        },
        // Round 24 (Craig: "the Italian campaign should be expanded to fight the Germans if you choose that
        // path"). The co-belligerent path had one battle and a great deal of diplomacy, and the army that
        // fought the Germans from October 1943 had almost no decisions of its own. monteLungo43,
        // adriaticRoad44, combatGroups44, partisanWinter44, groupsCommand45 and springOffensive45 put its
        // own war on the page, in order, and what is chosen in them is read later (the odds of the spring
        // offensive, the ending). Facts checked 2026-10-06 against Wikipedia (Italian Co-belligerent Army,
        // Italian Liberation Corps, Battle of Ancona, Battle of Montecarotto, 184th Infantry Division
        // "Nembo", Umberto Utili, Giovanni Messe, Raffaele Cadorna, Spring 1945 offensive in Italy,
        // Motorized Brigade "Cremona", 15th Panzergrenadier Division) and liberationroute.com for Monte
        // Lungo's first attack (47 dead, 102 wounded; written here as "about fifty dead and more than a
        // hundred wounded", since Italian sources give higher figures). The Rome Protocols and Alexander's
        // proclamation are from the National WWII Museum timeline and the CLNAI article.
        get monteLungo43() {
          return {
          date: "DECEMBER 1943",
          title: "The First Italian Attack",
          historicalRecord: true,
          situation:
            "Eight weeks after the declaration of war on Germany, the Co-Belligerent Army has one formation it can put in the line. The 1st Motorised Group is about 5,000 men under General Dapino, built around the 67th Infantry Regiment, a battalion of Bersaglieri cadets and the 11th Artillery Regiment, and put together in Puglia that autumn from what survived the armistice. General Clark's Fifth Army is working up the Mignano gap towards the Gustav Line through the German Bernhardt Line, whose anchors are the hills of Monte Lungo and Monte Sammucro, held by the 15th Panzergrenadier Division. II Corps offers the Group a place in its attack on Monte Lungo on 8 December, in the morning mist, beside American infantry. For Brindisi it is the first chance to show the Allies, and the Italian army itself, that a unit that wore the other uniform in September will fight in this one. The Group has not trained with the guns that will support it, and none of its men has seen a German prepared position." +
            (flags.coBelligerentRole === "expand"
              ? " The larger combat role pressed for after Salerno is being tested here, on the first hill it is offered."
              : " The auxiliary role accepted after Salerno has bought the Group a quiet autumn, and the first hill it is offered is not a quiet one."),
          choices: [
            {
              label: "Accept the American plan: attack on 8 December, in the morning mist, beside II Corps",
              advisor: { name: "Messe", position: "An army that is never seen fighting is never equipped to fight, and the Group goes in on the day it is asked to, with the guns it is given." },
              historical: true,
              setFlags: { monteLungo43: "attack" },
              impact: { manpower: -1, fuel: 0, initiative: 1 },
              next: "vaticanChannel44",
              // Round 25 (Craig's item 9: Orders of Battle for the actions added in rounds 24-25). The first Italian
              // attack on Monte Lungo, 8 December 1943. Facts checked 2026-10-08 (Italian Wikipedia, Battaglia di
              // Montelungo; Liberation Route Europe, Battle of Monte Lungo; Wikipedia, 15th Panzergrenadier Division,
              // Battle of San Pietro Infine, Italian Co-belligerent Army): the 1st Motorized Group, General Vincenzo
              // Dapino, about 5,000 men built around the 67th Infantry Regiment "Legnano", the 51st Bersaglieri
              // Battalion of officer cadets and the 11th Artillery Regiment; it attacked beside U.S. II Corps (General
              // Geoffrey Keyes) on 8 December "under cover of the morning mist", and as soon as the mist cleared the
              // advancing soldiers were exposed; the attack failed with 47 dead and 102 wounded. Italian accounts give
              // as causes the German positions being stronger than expected, the failure of the 143rd Infantry
              // Regiment's attack on San Pietro Infine the same day, artillery less effective than planned, and
              // co-ordination lost with the visibility. Two battalions of the 15th Panzergrenadier Division held San
              // Pietro Infine and Monte Lungo on 7 December (other accounts name the 29th Panzergrenadier Division in
              // the gap), under XIV Panzer Corps. On 16 December, after a careful bombardment with 81 mm mortars and a
              // 75/18 artillery group, the Group took the hill with 6 dead and 30 wounded.
              keyBattleSubgame: {
                id: "monteLungo43",
                title: "Order of Battle: Monte Lungo",
                flavor:
                  "The first hill the army has been asked to take. Monte Lungo is the low ridge beside San Pietro Infine in the Mignano gap, held by German Panzergrenadiers on the Bernhardt Line, and II Corps wants it taken on the morning its own 36th Division attacks the village. The Group goes up in the mist at first light, on a plan made in haste, behind guns it has not trained with and against an enemy none of its men has fought in a prepared position. The Group's effort has to be placed between the infantry of the 67th Regiment, the Bersaglieri cadets, the guns and mortars that have to suppress a line nobody has seen, and the patrols and observers who have until the mist lifts to find it.",
                categories: [
                  { id: "infantry", name: "67th Infantry Regiment", meter: "manpower" },
                  { id: "bersaglieri", name: "Bersaglieri Cadets", meter: "manpower" },
                  { id: "guns", name: "Guns & Mortars", meter: "fuel", strand: "ammo" },
                  { id: "recon", name: "Patrols & Observers", meter: "initiative" },
                ],
                // The infantry regiment is the weight of the Group; the guns come next, since the second attack
                // was won by fire; the cadets are a single battalion; patrol work is lowest, a thin arm in a
                // Group that had been put together that autumn.
                effectiveness: { infantry: 2.4, bersaglieri: 2.1, guns: 2.3, recon: 1.8 },
                orderOfBattle: {
                  infantry: {
                    units: [
                      "The 67th Infantry Regiment \"Legnano\", the main body of the 1st Motorised Group",
                      "The Group as a whole: about 5,000 men under General Vincenzo Dapino, put together in Puglia that autumn from units that survived the armistice",
                    ],
                    real: "The regiment went up the hill on 8 December under the morning mist. When the mist lifted it was on open ground under fire, and the attack was thrown back.",
                  },
                  bersaglieri: {
                    units: [
                      "The 51st Bersaglieri Battalion, made up of officer cadets",
                    ],
                    real: "The cadets attacked with the infantry. The Italians lost 47 dead and 102 wounded on 8 December.",
                  },
                  guns: {
                    units: [
                      "The 11th Artillery Regiment, with the Group's mortars",
                      "The guns of the American II Corps, which the Group had not trained with",
                    ],
                    real: "The artillery proved less effective than expected on the 8th. Before the second attack, on 16 December, a careful bombardment by 81 mm mortars and a 75/18 artillery group went in first.",
                  },
                  recon: {
                    units: [
                      "The Group's patrols and artillery observers",
                      "The 36th Infantry Division beside it, attacking San Pietro Infine the same morning",
                    ],
                    real: "The German positions proved stronger than the plan had assumed, and the 143rd Infantry Regiment's attack on San Pietro Infine, beside the Italians, failed the same day.",
                  },
                },
                // Round 23: orders from above in the campaign's hard mode (modeled, not documented).
                hardRule: { text: "II Corps has fixed the plan. The Group goes in at first light, in the mist, beside the American attack on San Pietro, and the Italian staff may not delay it.", lockApproach: "underTheMist" },
                conditions: "Mist on the slopes at first light, thinning with the sun, over open ground that gives no cover once it lifts, in front of a Bernhardt Line position the Germans have had weeks to prepare.",
                terrainModifiers: { guns: 0.9, recon: 0.9 },
                terrainNotes: { guns: "fire called blind in the mist", recon: "no view of the slopes until the mist lifts" },
                attrition: [
                  { category: "infantry", atLeast: 3, meter: "manpower", delta: -1, reason: "An assault up open slopes under fire" },
                ],
                // Field decision: the moment the mist lifts. The three answers are the real options of a
                // company commander on an open slope; the payoff against each German setup is modeled.
                decisions: [
                  {
                    id: "whenTheMistLifts",
                    time: "0830",
                    title: "When the mist lifts",
                    prompt: "The mist is thinning and the first companies are on the slope. Above them a German line is opening fire as it clears, and the American attack on San Pietro beside the Group has not gone as planned. Dapino has to decide what the Group does with the open ground in front of it.",
                    options: [
                      {
                        id: "pressOn",
                        name: "Press on up the slope",
                        note: "Keeps the momentum if the line is thin, and leaves the men exposed if it is not.",
                        bonus: 0,
                        bonusByPosture: { thinLine: 4, mistHolds: 3, strongPositions: -4 },
                        reportLine: "The companies keep climbing as the mist thins, with the whole slope open behind them.",
                      },
                      {
                        id: "goToGround",
                        name: "Go to ground and call down the guns",
                        note: "Costs time and Initiative, and puts the weight on the artillery.",
                        bonus: 0,
                        bonusByPosture: { strongPositions: 4, thinLine: -2 },
                        meters: { initiative: -1 },
                        costReason: "A halt on open ground under fire",
                        reportLine: "The companies go to ground on the slope, and the observers call for fire on what has opened up on them.",
                      },
                      {
                        id: "backToStart",
                        name: "Fall back to the start line",
                        note: "Saves men if the position is strong, and gives the hill away if it is not.",
                        bonus: 0,
                        bonusByPosture: { strongPositions: 2, thinLine: -4, mistHolds: -2 },
                        reportLine: "The Group falls back across the ground it has just covered to the start line.",
                      },
                    ],
                  },
                ],
                categoryContext: {
                  infantry:
                    "The 67th Regiment is the weight of the Group and the men who will climb the hill. Nobody in it has seen a prepared German position. Each commitment here puts more of the regiment onto the slope at first light.",
                  bersaglieri:
                    "The cadets of the 51st Battalion are young, fit and quick on a hillside. Each commitment here puts more of them in beside the infantry, to carry the climb faster than the line above can be sighted.",
                  guns:
                    "The regiment's guns and mortars, and the American artillery the Group has not rehearsed with, are what can suppress a line nobody has located. Each commitment here asks more of them, and uses more of the shells there are.",
                  recon:
                    "Patrols and observers are the only way to learn where the German line is before the mist lifts. Each commitment here sends more of them out ahead of the infantry, and makes the guns better aimed when they fire.",
                },
                flashups: {
                  infantry: [
                    "The leading platoons start up the slope in file, in the mist.",
                    "A company of the 67th reaches the lower slope without a shot fired at it.",
                    "Machine guns open from somewhere up the hill, and a platoon goes to ground.",
                    "The regiment's second battalion moves up behind the first.",
                    "A section crosses a stretch of open ground at a run, and the mist is thinning behind it.",
                  ],
                  bersaglieri: [
                    "The cadets of the 51st Battalion move up the hillside in extended order.",
                    "A cadet company reaches a stone wall on the lower slope and halts behind it.",
                    "The young officers shout the order forward over the noise of the mortars.",
                    "A platoon of cadets works round a shoulder of the hill, out of sight of the road.",
                    "The battalion's second company comes up to join the first.",
                  ],
                  guns: [
                    "The guns of the 11th Regiment fire the first rounds of the preparation into the mist.",
                    "An American battery answers the Italian observers' call, and the shells land on the crest.",
                    "The mortar crews carry bombs forward over the broken ground.",
                    "A fire mission is delayed while two sets of observers work out whose map is right.",
                    "The artillery falls silent for an hour while it waits for a target.",
                  ],
                  recon: [
                    "A patrol returns and reports a wire fence across the lower slope.",
                    "An observer lies in a ditch with a map and tries to place the sound of a machine gun.",
                    "The two staffs, Italian and American, compare their maps of the hill.",
                    "A scout comes back and says the ground ahead is clear as far as he went.",
                    "The mist hides the crest, and the patrols can say only what the ground feels like.",
                  ],
                },
                reportTimes: { open: "0430", contact: "0600", cats: ["0630", "0700", "0730", "0800"], reserve: "0930", counter: "1100" },
                idleLines: {
                  infantry: [
                    "The regiment stays at the foot of the hill. Nobody is climbing yet.",
                    "No companies go up. The slope in front of the Group is as the mist found it.",
                  ],
                  bersaglieri: [
                    "The cadets are kept back in reserve, and the climb goes on without them.",
                    "The 51st Battalion waits at the start line with its packs on.",
                  ],
                  guns: [
                    "The guns stay laid on their registered points, unfired. Nothing is asked of them yet.",
                    "No fire mission goes up, and whatever is on the hill is not touched.",
                  ],
                  recon: [
                    "No patrols go out ahead of the infantry. The Group moves on its map alone.",
                    "The observers stay at the start line, and the hill is not looked at until the companies reach it.",
                  ],
                },
                verdicts: ["Monte Lungo Falls on the First Morning", "Back Down the Hill Under Fire"],
                verdictGrades: {
                  clean: "Every arm worked together, and the hill was taken before the Germans could settle their fire on the slopes.",
                  costly: "The hill is taken, but the open slopes cost the Group more than the plan allowed for.",
                  marginal: "The attack reaches the lower slope and stops there. The plan held together, and the hill stayed German.",
                  total: "The attack does not stall so much as come apart on the open ground below the German line.",
                },
                counterattack: {
                  category: "infantry",
                  severity: { strongPositions: 2, thinLine: 1, mistHolds: 0 },
                  warn: {
                    1: "German mortars are finding the slope as the mist thins.",
                    2: "German Panzergrenadiers are coming forward off the hill to meet the leading companies.",
                  },
                  results: {
                    repulsed: "The German counterattack is beaten back up the slope, and the leading companies keep their ground.",
                    heldAtCost: "The leading companies hold against the Germans, at a heavy cost in killed and wounded.",
                    broke: "The Germans drive into the leading companies on the open slope, and they are thrown back in confusion.",
                    gaveGround: "The leading companies fall back from the exposed slope rather than meet the counterattack on it.",
                  },
                },
              },
              uncertain: [
                {
                  weight: modWeight(30, meters.initiative),
                  title: "The hill falls on the first morning",
                  setFlags: { monteLungoResult: "firstTry" },
                  impact: { manpower: 0, fuel: 0, initiative: 2 },
                  outcome:
                    "Speculative. The mist holds a little longer, the patrols have found enough of the German line for the guns to keep it down, and the Group is on the crest of Monte Lungo before the Germans have settled their fire on the slope. It is the Royal Army's first battle on the Allied side, and it is won on the first morning, with fewer dead than the real attack cost on 8 December. The Allied staffs that had wondered whether the Italians would fight are told the same afternoon that they will. Nothing is lost that the Group would have wanted to keep, only the story of an attack that failed and went back up a week later.",
                },
                {
                  weight: 100 - modWeight(30, meters.initiative),
                  title: "Thrown back in the mist, and up again on the 16th",
                  setFlags: { monteLungoResult: "retaken" },
                  impact: { manpower: -1, fuel: 0, initiative: 1 },
                  outcome:
                    "What happened. On 8 December the Group went up Monte Lungo beside American infantry under the morning mist. When the mist lifted the Italians were on open slopes under fire from German positions the hurried plan had not found, and the attack failed, with about fifty dead and more than a hundred wounded. It was the first action of the Royal Army on the Allied side. It was repeated on 16 December with a heavy artillery preparation and American infantry beside it, and this time the hill was taken. General Clark wrote to congratulate the Group on its determination to free Italy from German domination. The Allies had watched the Italian army fight twice, and win the second time.",
                },
              ],
            },
            {
              label: "Ask II Corps for another week: rehearse the attack with the guns and the American infantry that will support it",
              advisor: { name: "Dapino", position: "A group that has been together a few weeks knows neither the guns beside it nor the hill in front of it, and a week to learn both is cheaper than the first attack." },
              setFlags: { monteLungo43: "delay" },
              impact: { manpower: -1, fuel: 0, initiative: 0 },
              next: "vaticanChannel44",
              concealRoll: true,
              uncertain: [
                {
                  weight: modWeight(60, meters.initiative),
                  title: "II Corps gives the week",
                  setFlags: { monteLungoResult: "prepared" },
                  impact: { manpower: -1, fuel: 0, initiative: 1 },
                  outcome:
                    "Speculative. Clark's staff agrees, and the Group spends a week in the valley rehearsing with the guns that will fire for it and the American infantry that will go up beside it. It attacks on 16 December with a full artillery preparation, as the real second attack did, and takes the hill without having paid for the first. The Italian army's first battle against the Germans is won with fewer dead than the real one cost it. What is lost is the story the Allies remembered, of a Group that failed on the 8th and went back up on the 16th.",
                },
                {
                  weight: 100 - modWeight(60, meters.initiative),
                  title: "II Corps will not wait",
                  setFlags: { monteLungoResult: "sidelined" },
                  impact: { manpower: 0, fuel: 0, initiative: -1 },
                  outcome:
                    "Speculative. The offensive has a timetable, and the Americans cannot hold an assault on a mountain for a week for a Group that has not yet fought. The Group is dropped from the attack of the 8th and put in reserve, takes part in the second attack only on the margin, and comes out of the battle with the status Allied planners had already given it, an Italian unit not yet ready. Asking for a week to prepare for a battle that was already being fought is remembered at II Corps longer than the week would have been.",
                },
              ],
            },
            {
              label: "Keep the Group out of the line until it is trained and equipped as a division",
              advisor: { name: "Ambrosio", position: "An army that has not fought can still be presumed reliable, while one that fails its first battle before an Allied audience cannot, so it is kept for a battle it can win." },
              setFlags: { monteLungo43: "decline" },
              impact: { manpower: 1, fuel: 0, initiative: -2 },
              next: "vaticanChannel44",
              outcome:
                "Speculative. The Group stays in the rear, drilling and guarding the lines of communication, and the Americans take Monte Lungo without it in the second half of December. No Italian blood is spilt on the hill and no Italian flag is planted on it. The army's first test is put off to the spring, and the Allied staff officers who had wondered whether the Italians would fight at all go on wondering, with more evidence.",
            },
          ],
        };
        },
        get adriaticRoad44() {
          return {
          date: "JUNE – JULY 1944",
          title: "The Adriatic Road",
          historicalRecord: true,
          situation:
            "From the middle of June the Eighth Army's weight is on the Adriatic side, and its objective is Ancona, a seaport closer to the fighting that will shorten supply lines which still run back to Pescara and Anzio. The task is given to General Anders's Polish II Corps, about 50,000 men. Under its command since 27 May is the Italian Liberation Corps that Utili has led since April. It is the old 1st Motorised Group, now some 16,000 men, joined on 26 May by about 6,000 paratroopers of the Nembo Division from Sardinia. The Germans, elements of the 71st Infantry Division and the 1st Parachute Division among them, are falling back by stages towards the Gothic Line, and the hill town of Filottrano, inland from Ancona, commands the road. What Comando Supremo has to settle is what part its best formation should play in a battle whose command, language and supplies are all someone else's." +
            (flags.monteLungoResult === "firstTry"
              ? " The Group that took Monte Lungo on the first morning has been believed since, and the Polish staff know the name."
              : flags.monteLungoResult === "prepared"
              ? " The Group that took Monte Lungo on its second attempt and lost fewer men doing it has been believed since, and the Polish staff know the name."
              : flags.monteLungoResult === "sidelined"
              ? " The Group that was put in reserve at Monte Lungo has had to earn its place twice since then, and the Poles have been told so."
              : flags.monteLungo43 === "attack"
              ? " The Group's veterans have been up Monte Lungo twice, once failing and once not, and the Poles have heard both halves of that."
              : flags.monteLungo43 === "decline"
              ? " The Group kept out of Monte Lungo has still not fought a German in a prepared position, and everyone in the Polish corps staff has noticed."
              : "") +
            (flags.cassino44 === "direct"
              ? " The corps also carries Monte Marrone, which the Eighth Army has not forgotten."
              : ""),
          choices: [
            {
              label: "Let the Nembo lead the hill fighting: Filottrano, with the Polish armour behind them",
              advisor: { name: "Utili", position: "The paratroopers were made for this ground, and a corps that leads at Ancona is a corps that is asked to lead afterwards." },
              historical: true,
              setFlags: { adriaticRoad44: "lead" },
              impact: { manpower: -1, fuel: 0, initiative: 1 },
              next: "clnLiaison44",
              // Round 25 (Craig's item 9). Filottrano, 1-9 July 1944, as part of the Battle of Ancona. Facts checked
              // 2026-10-08 (Italian Wikipedia, Battaglia di Filottrano; the Filottrano memorial museum's account
              // (all4shooters); Wikipedia, Italian Liberation Corps and Battle of Ancona): the battle lasted nine days,
              // from 1 to 9 July 1944, against a German line "from Cingoli, Filottrano, Osimo and Castelfidardo" held by
              // the 278th and 71st Infantry Divisions; the Italian Liberation Corps under General Umberto Utili
              // (two incomplete infantry divisions and two artillery regiments, including the Nembo with its 183rd and
              // 184th Regiments) was assigned to the Polish II Corps on 27 May; the Polish corps under General
              // Wladyslaw Anders had the 3rd Carpathian Rifle Division, the 5th Kresowa Infantry Division, the 2nd
              // Armoured Brigade (at least 200 tanks), three Uhlan regiments and five artillery regiments; Filottrano
              // was bombarded on 8 July, the Germans were ordered to withdraw at 22:30, and on the morning of 9 July
              // the Nembo entered the town; the 184th Nembo Regiment was given a War Cross for 8-9 July. The corps was
              // short of vehicles and made the advance on foot. The whole Battle of Ancona (16 June to 18 July) cost the
              // Allies 496 killed, 1,789 wounded and 139 missing, and the Germans about 800 killed and 2,500 captured.
              keyBattleSubgame: {
                id: "adriaticRoad44",
                title: "Order of Battle: Filottrano",
                flavor:
                  "The Germans have chosen to hold the road to Ancona along the ridges from Cingoli through Filottrano and Osimo to Castelfidardo, and the Polish corps wants the road open. The Italian Liberation Corps has come north behind the advance with fewer trucks than the Poles have tanks, and has been offered the town. The paratroopers of the Nembo are the best infantry the army has. The armour, the guns and most of the trucks are someone else's. The Corps has to divide its effort between the Nembo's assault on the hills, the Polish tanks that follow it, the corps artillery, and the trucks and pack trains that keep the paratroopers fed and supplied with ammunition on the way.",
                categories: [
                  { id: "nembo", name: "Nembo Paratroops", meter: "manpower" },
                  { id: "armour", name: "Polish Armour", meter: "fuel", strand: "steel" },
                  { id: "artillery", name: "Corps Artillery", meter: "fuel", strand: "ammo" },
                  { id: "supply", name: "Trucks & Pack Trains", meter: "fuel", strand: "ship" },
                ],
                // The paratroops are the best the Corps has and the reason it was offered the town; the Polish tanks
                // come second, the artillery third; supply lowest, a Corps without its own trucks.
                effectiveness: { nembo: 2.6, armour: 2.3, artillery: 2.1, supply: 1.6 },
                orderOfBattle: {
                  nembo: {
                    units: [
                      "The 184th Infantry Division \"Nembo\" of the Italian Liberation Corps: the 183rd and 184th \"Nembo\" Regiments",
                      "The Corps as a whole: two incomplete infantry divisions and two artillery regiments under General Umberto Utili, attached to the Polish II Corps since 27 May",
                    ],
                    real: "The Nembo fought for Filottrano from 1 to 9 July 1944. On the morning of 9 July, after the Germans had been ordered out in the night, it entered the town. The 184th Regiment was given a War Cross for the action of 8 and 9 July.",
                  },
                  armour: {
                    units: [
                      "The 2nd Armoured Brigade of the Polish II Corps, with at least 200 tanks in the corps",
                      "Three Polish Uhlan regiments, armoured and motorised",
                    ],
                    real: "The Poles fought on the same road, under General Anders. The Polish corps entered Ancona on 18 July.",
                  },
                  artillery: {
                    units: [
                      "Five Polish artillery regiments of every calibre",
                      "The Italian Liberation Corps' own two artillery regiments",
                    ],
                    real: "Filottrano was bombarded on 8 July. That night the Germans, from the 278th and 71st Infantry Divisions, were ordered to withdraw.",
                  },
                  supply: {
                    units: [
                      "The Italian Corps' own transport: few trucks, with the infantry marching",
                      "The Eighth Army's supply line, which still ran back to Pescara and Anzio",
                    ],
                    real: "The Corps was short of vehicles and went forward on foot. Ancona was wanted as a port to shorten the supply line.",
                  },
                },
                // Round 23: orders from above in the campaign's hard mode (modeled, not documented).
                hardRule: { text: "The Polish corps staff has fixed the order of the advance. The armour is held on the road until the hills are cleared, and the Italians go in first.", lockApproach: "nemboLeads" },
                conditions: "Hill country in high summer, with a German line running along the ridges from Cingoli to Castelfidardo and the road to Ancona below it.",
                terrainModifiers: { armour: 0.85 },
                terrainNotes: { armour: "tanks held to the roads between the ridges" },
                attrition: [
                  { category: "nembo", atLeast: 3, meter: "manpower", delta: -1, reason: "A town fought for hill by hill" },
                ],
                // Field decision: the town itself. The three answers are the real options of a division commander
                // facing a town on a ridge; the payoff against each German setup is modeled.
                decisions: [
                  {
                    id: "theTownItself",
                    time: "1700",
                    title: "The town on the ridge",
                    prompt: "The paratroopers are on the slopes below Filottrano and the town is held. The Polish guns can bombard it, the tanks cannot get up to it yet, and the Nembo's commander has to decide how his battalions take it.",
                    options: [
                      {
                        id: "assaultNow",
                        name: "Assault the town now",
                        note: "Quick, if the Germans are already leaving. Costly if they are not.",
                        bonus: 0,
                        bonusByPosture: { rearguardGiving: 4, roadsBlown: 2, hillsDugIn: -4 },
                        reportLine: "The battalions go into the first streets of the town without waiting for the bombardment.",
                      },
                      {
                        id: "waitForGuns",
                        name: "Wait for the corps artillery to bombard it",
                        note: "Costs Initiative and a day, and puts the weight on the guns.",
                        bonus: 0,
                        bonusByPosture: { hillsDugIn: 4, roadsBlown: 1, rearguardGiving: -2 },
                        meters: { initiative: -1 },
                        costReason: "A day's pause before the town",
                        reportLine: "The battalions wait on the slopes while the corps artillery bombards the town.",
                      },
                      {
                        id: "goRound",
                        name: "Go round the town and cut its road",
                        note: "Threatens to trap the garrison, and leaves the flank open to anyone behind it.",
                        bonus: 0,
                        bonusByPosture: { rearguardGiving: 3, hillsDugIn: 1, roadsBlown: -3 },
                        reportLine: "A battalion works round the ridge to cut the road behind the town.",
                      },
                    ],
                  },
                ],
                categoryContext: {
                  nembo:
                    "The Nembo's battalions are paratroops on foot, and the best infantry the army has. Each commitment here puts more of them into the hills in front of the town, where the Germans are holding the ridges.",
                  armour:
                    "The Polish tanks belong to Anders's corps and are lent to the attack along the roads. In hill country they cannot go where the paratroopers can. Each commitment here puts more of them behind the Nembo, and more of the corps' attention on the road.",
                  artillery:
                    "The Polish artillery and the Corps' own guns are the heaviest weight on the hill. Each commitment here asks more of them, and uses more of the shells that can be brought up.",
                  supply:
                    "The Italian Corps has few trucks, and the road is shared with a Polish corps of fifty thousand men. Each commitment here puts more of what there is into getting ammunition, water and rations up to the paratroopers.",
                },
                flashups: {
                  nembo: [
                    "A battalion of the Nembo climbs the ridge in extended order in the heat.",
                    "A paratroop company works along a sunken lane towards the first houses of the town.",
                    "Machine guns open from a farmhouse on the slope, and the leading platoon goes to ground.",
                    "A patrol of the Nembo comes back with prisoners from the German outposts.",
                    "The regiment's second battalion moves up on the road behind the first.",
                  ],
                  armour: [
                    "Polish tanks wait on the road below the ridge for the hills to be cleared.",
                    "A squadron of Uhlans waits behind the paratroopers in a farmyard.",
                    "A Polish tank commander studies the ridge through his glasses and says nothing.",
                    "The tanks move up a few hundred yards on the only road and stop again.",
                    "A tank crew helps to pull a paratroop company's mortars up the hill.",
                  ],
                  artillery: [
                    "A Polish medium battery fires on the ridge above the town.",
                    "The Italian artillery fires its first rounds on the German outposts.",
                    "A fire mission is called off when the observers see their own men on the slope.",
                    "Gun crews carry shells to the guns by hand when the lorries cannot get up.",
                    "A pall of dust hangs over the ridge after the barrage.",
                  ],
                  supply: [
                    "A column of mules climbs the track behind the leading battalion.",
                    "A lorry halts at a blown culvert and the load is carried forward on men's backs.",
                    "The paratroopers share a water cart with a Polish battery.",
                    "A supply officer counts the rounds that have reached the battalion since the morning.",
                    "A string of pack animals waits at the foot of the hill for dark.",
                  ],
                },
                reportTimes: { open: "0500", contact: "0700", cats: ["0900", "1100", "1300", "1600"], reserve: "1800", counter: "2000" },
                idleLines: {
                  nembo: [
                    "The paratroopers stay on the road. Nobody goes into the hills.",
                    "No battalion of the Nembo goes forward, and the town is as the Germans left it.",
                  ],
                  armour: [
                    "The Polish tanks stay where they are, and the Nembo goes forward without them.",
                    "No armour is asked for, and the road behind the paratroopers is empty.",
                  ],
                  artillery: [
                    "The guns stay silent. Whatever holds the town is not touched before the infantry reach it.",
                    "No fire mission goes up, and the ridge above the town is as quiet as it was the night before.",
                  ],
                  supply: [
                    "Nothing extra is sent up the road. The paratroopers carry what they brought.",
                    "The mule trains stay at the foot of the hill, and the battalions ration what they have.",
                  ],
                },
                verdicts: ["Filottrano Is Taken", "Stopped Below the Town"],
                verdictGrades: {
                  clean: "The paratroopers, the Polish tanks and the guns all worked together, and the town fell with the road to Ancona open behind it.",
                  costly: "The town is taken, but the hills cost the Nembo more than the plan allowed for.",
                  marginal: "The attack takes the slopes and stops below the town. The plan held, and the Germans kept Filottrano a day more.",
                  total: "The attack fails on the slopes below the town, and the Poles have to bring up their own guns and tanks to take it.",
                },
                counterattack: {
                  category: "nembo",
                  severity: { hillsDugIn: 2, rearguardGiving: 1, roadsBlown: 0 },
                  warn: {
                    1: "German infantry are probing the flank of the leading battalion.",
                    2: "German grenadiers are forming up behind the ridge to retake the slope.",
                  },
                  results: {
                    repulsed: "The German counterattack is beaten back, and the paratroopers keep the slope they took.",
                    heldAtCost: "The paratroopers hold the slope against the grenadiers, at a heavy cost to the battalion that held it.",
                    broke: "The Germans break into the battalion on the slope, and it comes to hand-to-hand fighting in the olive groves.",
                    gaveGround: "The battalion gives up the slope rather than meet the counterattack on it.",
                  },
                },
              },
              uncertain: [
                {
                  weight: Math.min(90, modWeight(72, meters.initiative)),
                  title: "Filottrano falls to the Nembo",
                  setFlags: { adriaticResult44: "taken" },
                  impact: { manpower: -1, fuel: 0, initiative: 1 },
                  outcome:
                    "What happened. The Nembo's paratroopers fought for Filottrano through the first days of July and the town was liberated on 9 July, opening the road to Ancona; two of the division's regiments were decorated for it. The Poles entered Ancona on 18 July at half past two in the afternoon, and the Eighth Army had its port. Allied losses across the whole battle, which began on 16 June, were about 500 killed, 1,800 wounded and 140 missing, against some 800 Germans killed and 2,500 taken. The Italian Liberation Corps came out of Ancona with a battle honour of its own, won on ground that was never going to be easy for anyone.",
                },
                {
                  weight: 100 - Math.min(90, modWeight(72, meters.initiative)),
                  title: "The first assault is thrown back",
                  setFlags: { adriaticResult44: "stopped" },
                  impact: { manpower: -1, fuel: 0, initiative: 0 },
                  outcome:
                    "Speculative. The first assault on Filottrano is stopped on the olive terraces at the edge of the town by paratroopers who are as good as the Italians and hold the better ground. The Polish armour and guns have to be brought up before the place falls, some days later than the Polish plan allowed. The Nembo's casualties are heavy, and the Polish staff, who had been told the Italians were the best formation on the Adriatic side, note in their reports that the paratroopers are brave and are not yet a corps.",
                },
              ],
            },
            {
              label: "Keep the Corps on the flank: screening and follow-up under the Poles, while their tanks and guns take the town",
              advisor: { name: "Messe", position: "The Corps is the one real formation the army has, and he would rather see it screen a flank than be spent on a hilltop that Polish guns can take." },
              setFlags: { adriaticRoad44: "flank" },
              impact: { manpower: 1, fuel: 0, initiative: -1 },
              next: "clnLiaison44",
              outcome:
                "Speculative. The Poles take Filottrano with their own armour and artillery, a day or two later than they might have with the Italian paratroopers in front, and Ancona falls on 18 July as it did. The Corps screens the flank and moves up behind the advance, losing few men and earning few lines in the communiqués. It comes out of the Adriatic summer intact, and still what it was before, a formation the Allies have used where it suited them, and not yet one they have asked for.",
            },
          ],
        };
        },
        get combatGroups44() {
          return {
          date: "SEPTEMBER – NOVEMBER 1944",
          title: "Six Groups, and Everyone Else",
          historicalRecord: true,
          situation:
            "On 24 September the Italian Liberation Corps is disbanded, and its men are used to raise the first of the Combat Groups. The Allied offer is specific. The Italian General Staff may set up two Groups at once, named for the Cremona and Friuli divisions, and four more a few weeks later, Folgore, Legnano, Piceno and Mantova. Each will have some 9,000 men, in British battledress and with British weapons (116 field guns, 170 mortars, over 500 light machine guns, nearly 1,300 vehicles) and will be attached to an Allied corps. Every other Italian formation south of the front, between 150,000 and 190,000 men, stays as auxiliary troops, the labourers, guards and supply men who keep the Allied armies moving. The case for a larger army is obvious. Six divisions are a token army, in a war the Italian army has spent a year trying to enter. The British position is that there is no equipment for more, and that Italian formations must prove themselves before they get it." +
            (flags.adriaticRoad44 === "lead" && flags.adriaticResult44 === "taken"
              ? " The Corps that has just been broken up to make the first Groups is the one that took Filottrano, and no one at Allied headquarters needs to be reminded of it."
              : flags.adriaticRoad44 === "lead"
              ? " The Corps that has just been broken up to make the first Groups went to Ancona to lead and was stopped at Filottrano, and Allied headquarters remembers that, too."
              : flags.adriaticRoad44 === "flank"
              ? " The Corps that has just been broken up to make the first Groups spent the Adriatic summer screening a flank, and Allied headquarters has drawn its own conclusion."
              : ""),
          choices: [
            {
              label: "Accept six fully equipped Groups, and keep the rest of the army working behind the line",
              advisor: { name: "Utili", position: "A division that is fully armed and fed is worth three that are not, and the six that exist will do more for the army's name than twenty that reach the line without guns." },
              historical: true,
              setFlags: { combatGroups44: "six" },
              impact: { manpower: 0, fuel: 0, initiative: 1 },
              next: "partisanWinter44",
              outcome:
                "What happened. Six Combat Groups were raised between the autumn of 1944 and the winter of 1945, equipped by the British, while the great mass of the army worked behind the line. By the war's end some 50,000 Italians served in the combat formations, against 150,000 to 190,000 auxiliary troops and another 66,000 on traffic control and the defence of installations. The Groups were small beside the Allied armies, and what they were given came from British stocks, but they were real. At the end the Co-Belligerent Army made up about an eighth of the fighting strength of the Allied 15th Army Group, and with its auxiliaries a quarter of its whole force.",
            },
            {
              label: "Press the Allies for a larger combat army: more Groups on a lighter scale, Italian rifles and mules, British guns only",
              advisor: { name: "Messe", position: "An army of twenty divisions on paper and six in the line is a labour corps with a flag, and he would rather field twice the infantry on half the guns." },
              setFlags: { combatGroups44: "wide" },
              impact: { manpower: -1, fuel: -1, initiative: 0 },
              next: "partisanWinter44",
              concealRoll: true,
              uncertain: [
                {
                  weight: modWeight(35, meters.initiative),
                  title: "Two more Groups, on a lighter scale",
                  setFlags: { combatGroupsExtra44: true },
                  impact: { manpower: 0, fuel: -1, initiative: 1 },
                  outcome:
                    "Speculative. The British agree to equip two more Groups beyond the six, on a lighter scale, with Italian small arms, mules for the heavy weapons and British artillery only. The Co-Belligerent Army puts more infantry in the line than it did historically, and spends part of the winter explaining to the Allied supply officers why its Groups do not fit their tables. The Allies' doubts about reliability do not go away; they are answered, for the moment, by numbers.",
                },
                {
                  weight: 100 - modWeight(35, meters.initiative),
                  title: "The Allies refuse",
                  impact: { manpower: -1, fuel: 0, initiative: -1 },
                  outcome:
                    "Speculative. The answer from the Allied staff is that British equipment is committed elsewhere, in the Far East and in northwest Europe, and that the case for six Groups has been made once and need not be made again. The six are raised as they were. The request is remembered as an army asking for a third more than it had been offered, in the week its first Group was still learning to use what it had.",
                },
              ],
            },
          ],
        };
        },
        get partisanWinter44() {
          return {
          date: "NOVEMBER – DECEMBER 1944",
          title: "The Stand-Down",
          historicalRecord: true,
          situation:
            "On 13 November General Alexander broadcasts to the partisans of the north over Radio Italia Combatte. The summer offensive is over; they are to lay down their arms, save their ammunition and wait for further orders. They had been told in the summer to rise and fight, and most accounts say the proclamation reached them with despair, with the winter coming and the German and Fascist sweeps of the autumn behind them. In Rome the Bonomi government, drawn from the same anti-Fascist parties as the committee in the north, wants the northern resistance under its authority, and since August General Raffaele Cadorna has been in Milan, sent north to command the Corps of Volunteers of Freedom. A CLNAI delegation is now in Rome to bargain with the Allied command, recognition and money in exchange for obedience. The Italian High Command has to say where it stands." +
            (flags.clnLiaison44 === "arm"
              ? " The arms and gold sent in the summer are in the mountains, and those who carry them will want to know whether they were sent for the winter or for the spring."
              : " What was sent in the summer was recognition, not rifles, and the men in the mountains are aware of the difference."),
          choices: [
            {
              label: "Follow the Allied line: tell the partisans to disperse and wait out the winter, and sign the Rome Protocols",
              advisor: { name: "Ambrosio", position: "A movement that takes Allied orders and Allied pay is a movement the Allies must arm in the spring, and the front is better served by a quiet north until then." },
              historical: true,
              setFlags: { partisanWinter44: "standDown" },
              impact: { manpower: 1, fuel: 0, initiative: -1 },
              next: "groupsCommand45",
              outcome:
                "What happened. The Rome Protocols were signed on 7 December. The CLNAI agreed to take its orders from the Allied command, to recognise the Bonomi government and to keep order in the north until an Allied occupation could be organised, and the Allies agreed to pay it 160 million lire a month. Alexander's proclamation had already told the partisans to wait; the winter that followed was the hardest the movement faced. By April the movement that rose in the northern cities was the one that had been recognised in December, and it did not need to be told when.",
            },
            {
              label: "Refuse to endorse the stand-down: press the Allies to keep arming and supplying the partisans through the winter",
              advisor: { name: "Cadorna", position: "A volunteer corps that is told to go home for the winter does not come back in the spring, so the drops and the pay must keep coming." },
              setFlags: { partisanWinter44: "keepFighting" },
              impact: { manpower: -1, fuel: -1, initiative: 1 },
              next: "groupsCommand45",
              concealRoll: true,
              uncertain: [
                {
                  weight: modWeight(30, meters.initiative),
                  title: "The drops keep coming",
                  setFlags: { partisanResult44: "supplied" },
                  impact: { manpower: 0, fuel: -1, initiative: 2 },
                  outcome:
                    "Speculative. Allied command, which had meant the proclamation as an economy of ammunition and not as a verdict on the partisans, accepts that the north cannot be left to the winter. The air drops continue through December and January, at a cost in aircraft the Allied air forces have other uses for. The bands that would have scattered stay in the hills and keep tying down garrisons that might otherwise have been sent to the front. The movement that rises in April is bigger and better armed than the one the proclamation would have left, and it knows who kept it supplied.",
                },
                {
                  weight: 100 - modWeight(30, meters.initiative),
                  title: "The Allies hold to the proclamation",
                  setFlags: { partisanResult44: "refused" },
                  impact: { manpower: -1, fuel: 0, initiative: -1 },
                  outcome:
                    "Speculative. A decision made at the level of the theatre is not changed by a request from Rome, and the signing of the protocols is delayed while the Italian side argues. The recognition and the money are held up; the CLNAI is split between the bands that follow the proclamation and the ones that follow Cadorna; and the winter, which was always going to be hard, is harder for a movement that has spent part of it arguing with its only source of supply.",
                },
              ],
            },
          ],
        };
        },
        get groupsCommand45() {
          return {
          date: "JANUARY – MARCH 1945",
          title: "Who Commands the Groups",
          historicalRecord: true,
          situation:
            "By January the first Combat Groups are ready, and where they fight is a political question as much as a military one. Cremona is the first into the line, on 12 January, with the British V Corps, on the stretch between the Ravenna–Alfonsine railway and the sea; each of the others will be attached to a different Allied corps, Friuli to X Corps and Folgore to XIII Corps. The Italian staff would rather they fought together under an Italian corps headquarters, as the army of a nation instead of as spare divisions of other men's corps. The Allies, who have the supplies, the artillery and the corps staffs, see no reason to build a new headquarters for four small divisions in the middle of a winter." +
            (flags.combatGroupsExtra44
              ? " Eight Groups are on the books on this timeline, not six, the last two on a lighter scale than the British will give the first, and an argument for a headquarters of their own is, for once, an argument about a corps."
              : "") +
            (flags.partisanWinter44 === "keepFighting" && flags.partisanResult44 === "supplied"
              ? " In the north, partisan bands that were kept supplied through the winter are asking Rome how the regular army means to meet them in the spring."
              : ""),
          choices: [
            {
              label: "Accept attachment to the Allied corps: each Group fights where the Eighth and Fifth Armies need it",
              advisor: { name: "Messe", position: "The guns, the shells and the trucks are with the Allied corps, and a Group that fights under one has them behind it, which is what wins a battle." },
              historical: true,
              setFlags: { groupsCommand45: "attached" },
              impact: { manpower: 0, fuel: 1, initiative: 0 },
              next: "springOffensive45",
              outcome:
                "What happened. Cremona entered the line on 12 January with the British V Corps, Friuli went to X Corps and Folgore to XIII Corps, and each fought where it was sent. Each was one more division in someone else's corps, supplied from someone else's stocks. It was not a national army, and it never had the chance to look like one. It did have the shells.",
            },
            {
              label: "Press for an Italian corps headquarters to command the Groups together: one army, one flag, one sector",
              advisor: { name: "Utili", position: "An army that fights as one body is remembered as an army, while a handful of divisions spread across other men's corps is remembered as reinforcements, so the Groups fight under their own headquarters." },
              setFlags: { groupsCommand45: "corps" },
              impact: { manpower: 0, fuel: -1, initiative: 0 },
              next: "springOffensive45",
              concealRoll: true,
              uncertain: [
                {
                  weight: modWeight(30, meters.initiative),
                  title: "The Allies accept a corps headquarters",
                  setFlags: { groupsCorps45: true },
                  impact: { manpower: 0, fuel: -1, initiative: 2 },
                  outcome:
                    "Speculative. Allied command, which has no great objection to a headquarters that will run the supplies it is given, agrees to an Italian corps for the spring. The staff is cobbled together from the Corps that was broken up in September and from the General Staff in the south, and it spends February working out how to do what the British corps staffs have done for years. By April it can put the Groups into the offensive as one body under Italian command, in a sector of its own.",
                },
                {
                  weight: 100 - modWeight(30, meters.initiative),
                  title: "The Allies decline",
                  impact: { manpower: 0, fuel: 0, initiative: -1 },
                  outcome:
                    "Speculative. The Allied answer is courteous and short. There are no headquarters to spare, and no time to train one before the spring. The Groups go to the corps they were always going to go to. What the request costs is a little goodwill at the corps staffs, which are asked to take on divisions whose own command would rather they were somewhere else.",
                },
              ],
            },
          ],
        };
        },
        get springOffensive45() {
          const lead = Math.min(
            90,
            modWeight(58, meters.manpower) +
              (flags.combatGroups44 === "six" ? 6 : 0) +
              (flags.combatGroupsExtra44 ? 4 : 0) +
              (flags.groupsCorps45 ? 8 : 0) +
              (flags.monteLungoResult === "prepared" || flags.monteLungoResult === "firstTry" ? 3 : 0) +
              (flags.partisanResult44 === "supplied" ? 4 : 0)
          );
          return {
          date: "APRIL 1945",
          title: "The Last Offensive",
          historicalRecord: true,
          situation:
            "On 6 April the Allied offensive in Italy opens. The Eighth Army attacks across the Senio on the 9th, the Fifth Army's Apennine attack follows, and the German armies in Italy, short of everything and told to hold, are about to be cut in two. Behind the German line the CLNAI has been told to prepare an insurrection in the northern cities, and the signal will come on 25 April. The Combat Groups are in the line, Cremona with V Corps facing the Senio at Alfonsine, and Friuli and Folgore in the hills in front of Bologna. What the Italian command has to decide is how much to ask for, and how much of its small army to spend on the last month of a war that is already decided." +
            (flags.partisanWinter44 === "standDown"
              ? " The partisans who were told to wait through the winter are ready, and have been told when."
              : flags.partisanWinter44 === "keepFighting" && flags.partisanResult44 === "supplied"
              ? " The partisans who were kept supplied through the winter are not waiting to be told."
              : flags.partisanWinter44 === "keepFighting"
              ? " The partisans, split by the winter's argument, rise less as one body than the Allies had planned for."
              : ""),
          choices: [
            {
              label: "Ask for the assault roles: Cremona across the Senio at Alfonsine, Friuli and Folgore on the road to Bologna",
              advisor: { name: "Utili", position: "A national army is remembered for the river it crossed and the city it entered, not for the line it held, so the Groups ask to be where the offensive will be won." },
              historical: true,
              setFlags: { springOffensive45: "lead" },
              impact: { manpower: -2, fuel: 0, initiative: 1 },
              next: "coBelligerentEnding45",
              // Round 25 (Craig's item 9). The Senio at Alfonsine, 9-10 April 1945. Facts checked 2026-10-08
              // (Wikipedia, Italian Co-belligerent Army and Spring 1945 offensive in Italy; the 2nd New Zealand Division's
              // official history for the German posts in the flood banks and the flame-throwers; Operation Buckland,
              // historyofwar.org; the Bassa Romagna local-history account of 10 April): the Cremona Combat Group
              // (Major General Clemente Primieri) was the 21st and 22nd Infantry Regiments, the 7th Artillery Regiment
              // and the CXLIV Engineer Battalion, equipped with British weapons and attached to British V Corps
              // (General Keightley); a Combat Group's established strength was 432 officers and 8,578 other ranks with
              // 116 field guns and 170 mortars; on 9 April 825 heavy bombers dropped fragmentation bombs behind the
              // Senio, five half-hour barrages were fired between 15:20 and 19:10, and 28 Churchill Crocodiles and 127
              // Wasp flame-throwers were deployed along the Eighth Army front; the German posts were dug into the
              // inner face of the stopbank, with tunnels through it; the flame-throwers were only partly effective
              // because the bombardment had wrecked the ramps prepared for them, but they broke the defenders' will;
              // the Cremona crossed at dawn on 10 April between Fusignano and Alfonsine, the 3rd Battalion of the 22nd
              // Regiment freed Fusignano around midday and the 21st and 22nd Regiments reached Alfonsine; by dawn on 11
              // April the Eighth Army had reached the Santerno, 5.6 km beyond.
              keyBattleSubgame: {
                id: "springOffensive45",
                title: "Order of Battle: The Senio at Alfonsine",
                flavor:
                  "The Senio is a small river between two high earth banks, and the Germans have spent the winter living in the one on their side. After four months of stalemate the Eighth Army is to cross it on the evening of the ninth behind a fire plan of heavy bombers and massed guns, and the Cremona Group, which has sat in the line since January with British guns and British uniforms, has asked to cross with it. The Group is about nine thousand men. The fire, the flame-throwers, the bridging stores and the timetable all belong to V Corps. The Group's own effort is split between its infantry, the flame-throwers and tanks V Corps will lend, the bombers and guns that go ahead of it, and the engineers who have to put a bridge across for the men who follow.",
                categories: [
                  { id: "assault", name: "Cremona Infantry", meter: "manpower" },
                  { id: "flame", name: "Flame-throwers & Tanks", meter: "fuel", strand: "steel" },
                  { id: "fire", name: "Bombers & Guns", meter: "fuel", strand: "ammo" },
                  { id: "bridging", name: "Engineers & Bridging", meter: "initiative", strand: "steel" },
                ],
                // The fire plan is what made the crossing possible, so the guns and bombers are the strongest
                // arm; the infantry come second, the flame-throwers third, the engineers last, a single battalion.
                effectiveness: { assault: 2.3, flame: 2.1, fire: 2.5, bridging: 1.8 },
                orderOfBattle: {
                  assault: {
                    units: [
                      "The 21st and 22nd Infantry Regiments of the Cremona Combat Group, attached to British V Corps (General Keightley)",
                      "A Combat Group's established strength: about 9,000 men, 116 field guns and 170 mortars, in British uniforms with British weapons",
                    ],
                    real: "The Cremona crossed the Senio at dawn on 10 April between Fusignano and Alfonsine. The 3rd Battalion of the 22nd Regiment freed Fusignano around midday, and the 21st and 22nd Regiments reached Alfonsine.",
                  },
                  flame: {
                    units: [
                      "The Churchill Crocodile and Wasp flame-throwers of the Eighth Army: 28 Crocodiles and 127 Wasps along the front",
                      "The tanks of V Corps, whose crossings the 8th Indian and 2nd New Zealand Divisions led",
                    ],
                    real: "The flame-throwers burned the German posts in the banks. They were only partly effective, since the bombardment had wrecked the ramps prepared for them, but the flames broke many of the defenders' will to resist.",
                  },
                  fire: {
                    units: [
                      "The Cremona's 7th Artillery Regiment, with British 25-pounders",
                      "V Corps' artillery and the Eighth Army's heavy and medium bombers",
                    ],
                    real: "On 9 April 825 heavy bombers dropped fragmentation bombs behind the Senio. Five half-hour barrages were fired between 15:20 and 19:10, with fighter-bombers between them.",
                  },
                  bridging: {
                    units: [
                      "The CXLIV Engineer Battalion of the Cremona Group",
                      "The engineers of V Corps, who bridged the Senio for the Indians and the New Zealanders",
                    ],
                    real: "By dawn on 11 April the Eighth Army had reached the Santerno, 5.6 km beyond the Senio.",
                  },
                },
                // Round 23: orders from above in the campaign's hard mode (modeled, not documented).
                hardRule: { text: "V Corps has fixed the fire plan. The Cremona crosses when the barrage lifts and not before, and its staff may not change the hour.", lockApproach: "barrageFirst" },
                conditions: "Dry spring weather over flat, ploughed country cut by flood banks. The Senio runs between two high earth banks, and the Germans hold the inner face of theirs in dug-in posts.",
                terrainModifiers: { assault: 0.9 },
                terrainNotes: { assault: "men crossing a river between high banks under fire" },
                attrition: [
                  { category: "assault", atLeast: 3, meter: "manpower", delta: -1, reason: "A river crossing under fire" },
                ],
                // Field decision: the far bank. The three answers are the real options of a battalion commander
                // on the near bank; the payoff against each German setup is modeled.
                decisions: [
                  {
                    id: "theFarBank",
                    time: "1000",
                    title: "The far bank",
                    prompt: "The leading companies are over the river and into the far bank. Some of the German posts in it have not been silenced, and the second wave is waiting on the near side. The Group's commander has to decide how the rest cross.",
                    options: [
                      {
                        id: "rushTheBank",
                        name: "Rush the bank behind the barrage",
                        note: "Quick, if the posts have been broken. Costly if they have not.",
                        bonus: 0,
                        bonusByPosture: { thinGarrison: 4, floodedMined: -2, bankDugouts: -4 },
                        reportLine: "The leading companies go over the near bank and down to the water while the shells are still falling beyond it.",
                      },
                      {
                        id: "flameFirst",
                        name: "Wait for the flame-throwers to burn out the posts",
                        note: "Costs Initiative and an hour, and puts the weight on the flame-throwers.",
                        bonus: 0,
                        bonusByPosture: { bankDugouts: 4, thinGarrison: -1 },
                        meters: { initiative: -1 },
                        costReason: "An hour on the near bank",
                        reportLine: "The companies lie under the near bank while the flame-throwers go forward along the water's edge.",
                      },
                      {
                        id: "waitForBridge",
                        name: "Hold on the near bank until the engineers have bridged it",
                        note: "Safe on the far side, and gives the Germans time on this one.",
                        bonus: 0,
                        bonusByPosture: { floodedMined: 4, thinGarrison: -3, bankDugouts: 1 },
                        reportLine: "The infantry wait while the engineers sweep the approaches and lay a bridge.",
                      },
                    ],
                  },
                ],
                categoryContext: {
                  assault:
                    "The Cremona's two regiments are the Group's own weight, and they are green. The Group has been in the line since January and has not yet attacked. Each commitment here puts more of them into the crossing at first light.",
                  flame:
                    "The Crocodiles and Wasps belong to the British, and a few are lent to the Group's front. They burn the dug-in posts that fire cannot reach. Each commitment here asks V Corps for more of them, and for tanks to go over behind the infantry.",
                  fire:
                    "The fire plan is the reason the Eighth Army thinks it can cross the Senio at all. Each commitment here puts more of the Group's request into the bombers' and the guns' targets, and into the rounds they will fire.",
                  bridging:
                    "The Senio is a small river, and the banks and mines, not the water, are the obstacle. Each commitment here puts more engineers to work on the approaches and the bridge, so that the men on the far side are not left alone.",
                },
                flashups: {
                  assault: [
                    "A company of the 21st climbs the near bank in the first light.",
                    "The leading platoons of the 22nd go down the bank to the water in file.",
                    "A machine gun opens from the far bank, and a platoon goes to ground.",
                    "Prisoners come across the river with their hands up and are marched to the rear.",
                    "A battalion of the 22nd wades the river and climbs the far bank.",
                  ],
                  flame: [
                    "A Crocodile goes forward along the foot of the bank, and a long tongue of flame reaches the posts.",
                    "A Wasp carrier burns a stretch of the bank, and the smoke drifts across the river.",
                    "The flame-throwers halt while the infantry catch up.",
                    "A tank commander reports the ramp he was told to use is a heap of broken earth.",
                    "The crews refuel their carriers behind the near bank in the half-light.",
                  ],
                  fire: [
                    "A battery of the 7th Regiment fires on the far bank at the order of its observers.",
                    "Aircraft go over high, and the bombs fall far behind the river.",
                    "The barrage lifts to the second line, and the infantry move.",
                    "A gun crew changes a barrel that has overheated.",
                    "The artillery switches to the road behind the river, where the Germans are bringing up reserves.",
                  ],
                  bridging: [
                    "Engineers clear the approach to the bank with detectors and probes.",
                    "A bridging lorry backs down to the water under the bank.",
                    "A bulldozer cuts a ramp through the near bank.",
                    "Sappers lay a tape across a minefield, and the first platoon follows it.",
                    "A bridge section is lowered into place at the crossing.",
                  ],
                },
                reportTimes: { open: "0200", contact: "0500", cats: ["0600", "0700", "0800", "0900"], reserve: "1200", counter: "1400" },
                idleLines: {
                  assault: [
                    "The Group's infantry stay on the near bank and wait for others to cross.",
                    "No battalion of the Cremona goes forward, and the Group watches the crossing from the bank.",
                  ],
                  flame: [
                    "No flame-throwers are asked for on the Group's front. The posts in the bank are left for the infantry to deal with.",
                    "The Crocodiles stay behind the line, and the bank in front of the Group is untouched.",
                  ],
                  fire: [
                    "The Group asks for no special fire. It goes over under the plan V Corps made for everyone.",
                    "The guns of the 7th Regiment fire only on their registered targets, and the rest of the front fires without the Group.",
                  ],
                  bridging: [
                    "No engineers go forward ahead of the infantry. The approaches are cleared as the men walk over them.",
                    "The bridging stores stay in their lorries, and the Group crosses on foot.",
                  ],
                },
                verdicts: ["Alfonsine Falls on the First Day", "Held at the Far Bank"],
                verdictGrades: {
                  clean: "The infantry, the fire, the flame-throwers and the engineers all worked together, and the Senio was crossed and the town taken in a day.",
                  costly: "The river is crossed and the town is taken, but the crossing cost the Group more than a small army could easily spare.",
                  marginal: "The Group gets a foothold across the river and no further. The plan held, and the Germans kept the town a day more.",
                  total: "The crossing fails at the far bank, and the Group is left behind the advance, following up what the other divisions have won.",
                },
                counterattack: {
                  category: "assault",
                  severity: { bankDugouts: 2, floodedMined: 1, thinGarrison: 0 },
                  warn: {
                    1: "German machine guns are firing along the river from the next bend.",
                    2: "German reserves are coming up to attack the bridgehead from the north.",
                  },
                  results: {
                    repulsed: "The German counterattack is beaten back, and the bridgehead keeps its ground.",
                    heldAtCost: "The bridgehead holds against the Germans, at a heavy cost to the battalion that held it.",
                    broke: "The Germans break into the bridgehead, and it comes to hand-to-hand fighting at the water's edge.",
                    gaveGround: "The bridgehead gives up its furthest ground rather than meet the counterattack on it.",
                  },
                },
              },
              uncertain: [
                {
                  weight: lead,
                  title: "The Groups take what they asked for",
                  setFlags: { springResult45: "decisive" },
                  impact: { manpower: 0, fuel: 0, initiative: 2 },
                  outcome:
                    "What happened. At dawn on 10 April Cremona crossed the Senio at Alfonsine and took the town that day, crossed the Santerno, and went north through Cavarzere, Chioggia and Mestre to Venice, which it reached at the end of the month. In the hills, Friuli and Folgore took Case Grizzano and Casalecchio de' Conti on 19 April, where the Nembo's second battalion drove off the German 1st Parachute Division five times in hand-to-hand fighting, and on the morning of 21 April Friuli entered Bologna beside the Polish 3rd Carpathian Division. The German armies in Italy surrendered at Caserta on 29 April, effective on 2 May. The Italian divisions had been in the line for three months, and for the last three weeks of the war some of them were at the front of it.",
                },
                {
                  weight: 100 - lead,
                  title: "The assault is paid for in full",
                  setFlags: { springResult45: "costly" },
                  impact: { manpower: -2, fuel: 0, initiative: 0 },
                  outcome:
                    "Speculative. The Groups' first assault on a prepared river line is stopped on the first day by an enemy who is short of everything and has been told not to give ground. What the Italian divisions take, they take two days late, at a price a small army can ill afford. The offensive goes on around them. The Allied armies break through in other sectors, and the Groups join the pursuit. They are in the line for the German collapse, and they have paid more than their share of the cost of it.",
                },
              ],
            },
            {
              label: "Keep the Groups to supporting roles (flanks, follow-up and the occupation) and hold them whole for the peace",
              advisor: { name: "Messe", position: "An army that comes out of the last month whole has something to bargain with at the peace, while one that has bled for a river crossing has a casualty list." },
              setFlags: { springOffensive45: "support" },
              impact: { manpower: 1, fuel: 0, initiative: -1 },
              next: "coBelligerentEnding45",
              outcome:
                "Speculative. The Groups cover flanks, take over ground the Allied armies have passed, and move up behind the breakthrough, entering Bologna and Venice as part of an occupation and not at the head of an attack. They come out of the war with few of their men lost and a good many of the Allied commanders who might have written about them unable to say what they did in April. The Co-Belligerent Army reaches the end intact and still what it was at the beginning, an army the Allies used and did not rely on.",
            },
          ],
        };
        },
        get coBelligerentEnding45() {
          return {
          date: "APRIL – MAY 1945",
          title: "The War's End, From the South",
          historicalRecord: true,
          situation:
            "The final Allied offensive breaks the Gothic Line in April 1945, and what is left of German Army Group C in Italy surrenders unconditionally on 2 May, less than a week before the war in Europe ends. It closes nineteen months in which what used to be a single Comando Supremo fought its final act as a junior partner in someone else's coalition, on its own soil, against Italians who had worn the same uniform a year and a half before. The reckoning this ending leaves behind is not primarily military. It is the question of what Italy's own war record, split as it was between two governments and an army that fought on both sides of the final line, amounts to when the guns finally stop." +
            " The army that fought on the Allied side put some 50,000 combat troops in the line by the end; the navy that sailed to Allied ports in September 1943 brought nine cruisers and thirty-three destroyers, and the air force flew more than 4,000 missions between September 1943 and May 1945." +
            (flags.springOffensive45 === "lead" && flags.springResult45 === "decisive"
              ? " The Combat Groups spent the last weeks of the war at the head of the Allied offensive, from the Senio to Bologna and Venice, and that is a fact the peace table will find easier to ignore than to dispute."
              : flags.springOffensive45 === "lead"
              ? " The Combat Groups spent the last weeks of the war at the head of the Allied offensive, and paid for it."
              : flags.springOffensive45 === "support"
              ? " The Combat Groups spent the last weeks of the war behind the advance, whole, with little to show for it that anyone outside the army will remember."
              : "") +
            // Round 25 (Senio echo): only when the Cremona actually crossed the river.
            (flags.springOffensive45 === "lead" ? keyBattleEcho("springOffensive45", flags) : ""),
          choices: [
            {
              label: "Press for full recognition of the Co-Belligerent Army's contribution in the post-war settlement",
              advisor: { name: "Ambrosio", position: "Nineteen months were fought on the correct side of the war's final chapter, and that record deserves to be argued for at whatever table decides Italy's post-war status and not simply assumed." },
              setFlags: { postwarRecognition: "press" },
              impact: { manpower: 0, fuel: 0, initiative: 1 },
              next: "END",
              outcome:
                "The real record gives a partial, disputed answer. The Co-Belligerent Army's combat record was real, but Italy's treatment at the peace conference, with the loss of its colonies, war reparations and territory given up to Yugoslavia, reflected its status as a defeated Axis power far more than its standing as a co-belligerent, whatever the last nineteen months of the campaign had cost in Italian lives spent fighting Germans. The distinction mattered less at the peace table than the men who fought this campaign's final year, on the correct side of it, might reasonably have hoped.",
            },
            {
              label: "Accept the settlement quietly and focus on the republic's own reconstruction instead",
              advisor: { name: "Badoglio", position: "Arguing over how the war is remembered is a project for the peacetime now starting, while what the country needs is to be rebuilt, and that argument feeds no one." },
              historical: true,
              setFlags: { postwarRecognition: "accept" },
              favor: 1,
              impact: { manpower: 0, fuel: 0, initiative: 0 },
              next: "END",
              outcome:
                "The course closer to how Italy's post-war politics unfolded, in substance if not always in tone. The peace treaty's harsh terms were accepted rather than fought at length, and the country's energy went overwhelmingly into reconstruction and, within a year, the referendum that abolished the monarchy. Victor Emmanuel III abdicated just before it. Comando Supremo, in any form resembling what it was in 1940, does not survive the end of the war. Its wartime institutions, and the monarchy some of them served, are replaced instead of restored.",
            },
          ],
        };
        },
        get saloRepublic43() {
          return {
          date: "SEPTEMBER – OCTOBER 1943",
          title: "Founding the Republic",
          historicalRecord: true,
          situation:
            "German commandos have freed Mussolini from his mountain-top prison and installed him at the head of a new Italian Social Republic governing the German-occupied north, the north this command chose to serve when Comando Supremo split instead of following the King south. To the men now serving under him he is plainly less a restored leader than a managed asset. The RSI's ministries sit in small towns round Lake Garda, not in Rome. Its army answers to German operational command whenever the two disagree, and its territory shrinks month by month as the Allied advance pushes north. The republic's founding proclamation promises a return to the movement's original and more radical programme of 1919. Pavolini and the party's hardliners push hard for it, hoping to recover some of Fascism's early energy instead of defending the compromises the regime made with the monarchy and industry over twenty years in power.",
          choices: [
            {
              label: "Build a genuine RSI military, conscripted and organised, to hold a real front line alongside the Wehrmacht",
              advisor: { name: "Graziani", position: "A republic without an army is a German administrative zone with an Italian flag on it, and he is not interested in that, so give him the conscription authority and he will give the government something resembling a real force." },
              historical: true,
              setFlags: { rsiMilitary: "build" },
              impact: { manpower: 0, fuel: -1, initiative: 0 },
              next: "alpenvorlandQuestion43",
              outcome:
                "This is what Graziani, as the RSI's Minister of Defence, attempted. A conscription law called up about 300,000 men, perhaps half of whom reported. Draft evasion into the mountains, often straight into the partisan bands the conscripts were meant to fight, undermined the programme from the start. What did come of it was several properly trained divisions, some formed and equipped in Germany itself, that fought in the line beside the Wehrmacht through the last phase of the campaign. It was a real army, but never the dependable mass levy its planners had counted on.",
            },
            {
              label: "Keep the RSI's military footprint deliberately small: rely on German forces for the front, Italian units for internal order only",
              advisor: { name: "Ambrosio", position: "Speaking from the government that was not chosen, he says plainly to anyone listening in the north that a smaller army conscripted from a population that increasingly does not want this war is a smaller number of Italians spent on a cause already lost." },
              setFlags: { rsiMilitary: "minimal" },
              favor: 1,
              impact: { manpower: 1, fuel: 0, initiative: -1 },
              next: "alpenvorlandQuestion43",
              outcome:
                "A minimal-conscription approach avoids feeding the draft-evasion pipeline that historically swelled partisan ranks with reluctant conscripts fleeing induction, and spares a meaningful number of young men from being spent, one way or another, on a war whose outcome by this point in the conflict is not seriously in doubt among the officers running it. It costs the Republic what Graziani's larger build-up was meant to provide, any real claim to be more than an administrative appendage of the German occupation, defended by someone else's army.",
            },
          ],
        };
        },
        get alpenvorlandQuestion43() {
          return {
          date: "SEPTEMBER – OCTOBER 1943",
          title: "The Provinces Salò Never Actually Governed",
          historicalRecord: true,
          situation:
            "Within days of the armistice a German decree takes two whole border regions out of whatever authority the new Republic claims. The Alpine provinces round Bolzano and Trento become the 'Operational Zone of the Alpine Foothills', under direct German civil administration, and the north-eastern provinces round Trieste and Udine become a matching 'Operational Zone of the Adriatic Littoral'. Both are run by German Gauleiters, and anyone who reads the papers can see they are a first step towards German claims on lands that once belonged to the Habsburg empire. The Republic's founding proclamation speaks of restoring Italian sovereignty in full. This decree, issued by the same patrons who freed Mussolini at Gran Sasso, takes a good part of that sovereignty away before the Republic has finished being founded.",
          choices: [
            {
              label: "Formally protest the annexation to Berlin: insist the operational zones are provisional, not permanent",
              advisor: { name: "Graziani", position: "Men are asked to fight and die for a Republic whose own government cannot say with a straight face where its northern border is this month, and he would rather lodge the protest and be told no than let the question go unasked." },
              checkLabel: "Initiative",
              disabledReason: (meters.initiative || 0) >= 1 ? undefined : "insufficient standing left to contest a German administrative decision inside the Republic's own claimed territory",
              setFlags: { alpenvorlandQuestion43: "protest" },
              impact: { manpower: 0, fuel: 0, initiative: 1 },
              next: "verona44",
              outcome:
                "The protest is heard and, for all practical purposes, ignored. Both operational zones stay under direct German civil administration for the rest of the war, run by their own Gauleiters answering to Berlin and not to any office in Salò, and the Republic's propaganda can find no way to describe this as anything other than what it plainly is.",
            },
            {
              label: "Accept the arrangement quietly: preserve the relationship with Berlin rather than contest a decision already made",
              advisor: { name: "Pavolini", position: "The Republic exists because Berlin decided it should, and the little goodwill that decision bought will not be spent arguing over provinces the Reich has already made up its mind about." },
              historical: true,
              setFlags: { alpenvorlandQuestion43: "accept" },
              favor: 1,
              impact: { manpower: 0, fuel: 0, initiative: 0 },
              next: "verona44",
              outcome:
                "Roughly what happened. In the twenty months it existed the Republic never seriously disputed the loss of either zone. Accepting it costs nothing more, and it changes nothing about a fact any officer in this chain of command can read on any map printed after October 1943. This Republic's sovereignty was conditional and partial, and from its first weeks someone else's decree set its limits.",
            },
          ],
        };
        },
        // Dispatches WW2 (round 24, tools/thin-paths.mjs): the Republic's war ran from its founding straight to the partisan war. The Verona
        // trial of January 1944 was its defining act and its army's first test. Claims: claims/thin-paths-round1.json.
        get verona44() {
          return {
          date: "JANUARY 1944",
          title: "The Verona Trial",
          historicalRecord: true,
          situation:
            "The Republic means to try the members of the Grand Council who voted against Mussolini on the night of 25 July. A special tribunal is to sit in the Castelvecchio at Verona. Six of the accused are in the Republic's hands, among them Galeazzo Ciano, Mussolini's son-in-law, and Emilio De Bono, a marshal of Italy and one of the four leaders of the March on Rome. The rest are tried in their absence.\n\n" +
            "Pavolini and the Party want the sentences carried out and seen to be carried out. The army that Graziani is trying to raise for the Republic is asked to say nothing, and some of its officers are asking what kind of state they have been called up to serve.",
          choices: [
            {
              label: "Leave the trial to the Party's tribunal: the army takes no position on the Grand Council",
              advisor: { name: "Pavolini", position: "The men who voted on 25 July opened the door to 8 September, and a Republic that does not judge them has no reason to exist." },
              historical: true,
              setFlags: { verona44: "silent" },
              impact: { manpower: 0, fuel: 0, initiative: 1 },
              next: "civilWarPartisans44",
              outcome:
                "What happened. The tribunal sits from 8 to 10 January. Of the six in the dock, five are sentenced to death, Ciano and De Bono among them, and Tullio Cianetti to thirty years. The petitions for clemency are kept from Mussolini, who does not ask for them, and on 11 January the five are shot at Forte San Procolo. The Republic has shown what it is, to its own officers as plainly as to anyone.",
            },
            {
              label: "Ask Mussolini, in the army's name, to commute the sentence on Marshal De Bono",
              advisor: { name: "Graziani", position: "The army did not sit on the Grand Council and should not be asked to applaud the Party settling its accounts, least of all with a marshal of Italy in the dock." },
              setFlags: { verona44: "petition" },
              impact: { manpower: 0, fuel: 0, initiative: -1 },
              next: "civilWarPartisans44",
              uncertain: [
                {
                  weight: modWeight(25, meters.initiative),
                  title: "De Bono's sentence is commuted",
                  setFlags: { verona44: "petition", verona44Result: "commuted" },
                  impact: { manpower: 1, fuel: 0, initiative: -1 },
                  outcome:
                    "Speculative. Mussolini, who never wanted the trial to be about the old marshal, commutes De Bono's sentence and lets the others stand. The Party resents the army's interference, and the officers who were wondering whether to report to the Republic's divisions have one reason fewer to stay away.",
                },
                {
                  weight: (() => { const w = modWeight(25, meters.initiative); return Math.max(5, 100 - w); })(),
                  title: "The petition is set aside",
                  setFlags: { verona44: "petition", verona44Result: "refused" },
                  impact: { manpower: 0, fuel: 0, initiative: -2 },
                  outcome:
                    "Speculative. The petition is held back from Mussolini by the men around him, as the petitions of the condemned were in the record, and the five are shot on 11 January. The army has put its name to a request that failed, and the Party remembers whose name it was.",
                },
              ],
              outcome:
                "Speculative. The army asks for the old marshal's life, and the Party and Mussolini have to answer.",
            },
          ],
        };
        },
        get civilWarPartisans44() {
          return {
          date: "1944",
          title: "The War Behind the Front",
          historicalRecord: true,
          situation:
            "Partisan resistance in the RSI-held north has grown from scattered, poorly armed bands into an irregular army. Tens of thousands of fighters, from Communists to Catholics to draft-dodgers with no politics at all, tie down German and RSI garrisons across the mountains and in the industrial cities alike. Pavolini's Black Brigades, the Republic's own paramilitary force against the partisans, are carrying out reprisals with a brutality that has, if anything, deepened the resistance instead of suppressing it. Every occupation in Europe in this war has produced the same pattern in some form, and what legitimacy the Republic has left is being spent on it, whatever the men running it privately believe." +
            (flags.verona44Result === "commuted"
              ? " The army asked for De Bono's life at Verona and got it, and some officers who had stayed away have reported to the Republic's divisions since."
              : flags.verona44Result === "refused"
              ? " The army asked for De Bono's life at Verona and was refused, and the Party has not let it forget the asking."
              : ""),
          choices: [
            {
              label: "Commit RSI forces fully to anti-partisan operations, including the reprisal tactics German command favours",
              advisor: { name: "Pavolini", position: "Every village that shelters partisans has chosen a side, and the Black Brigades will treat that choice with the seriousness it deserves." },
              historical: true,
              setFlags: { partisanWar44: "reprisal" },
              impact: { manpower: -1, fuel: 0, initiative: 1 },
              next: "gothicLineRSI44",
              outcome:
                "This is what happened across large parts of the RSI's territory. A campaign of mass reprisal killings, of which Marzabotto, where about 770 civilians were killed by German and RSI forces in a matter of days, is the worst but far from the only example, suppressed partisan activity in some areas for a time. It also fixed a hatred of the Republic and its forces that made any post-war reconciliation all but impossible for the men who carried out these operations themselves. The military effectiveness of the approach, measured strictly, is genuinely disputed by post-war historians; its political and moral cost is not.",
              uncertain: [
                {
                  weight: modWeight(35, meters.initiative),
                  title: "The suppression is real, locally, for a while",
                  setFlags: { partisanWar44Result: "suppressed" },
                  impact: { manpower: -1, fuel: 0, initiative: 1 },
                  outcome:
                    "In the districts hit hardest, partisan activity does drop for weeks afterwards. The military logic Pavolini argued for is not simply propaganda, in these specific sectors. What it buys the Republic in the same districts, in the longer term, is a hatred no garrison report dares put a number on.",
                },
                {
                  weight: 100 - modWeight(35, meters.initiative),
                  title: "The reprisals recruit for the other side faster than they deter",
                  setFlags: { partisanWar44Result: "backfired" },
                  impact: { manpower: -1, fuel: 0, initiative: -1 },
                  outcome:
                    "This is the likelier result, and most post-war studies of the tactic reach it. Every reprisal drives recruits into the partisan bands faster than it suppresses them, and the mountains fill up instead of emptying. The Black Brigades spend a whole season learning that a policy built on fear works only on people who had somewhere else to go.",
                },
              ],
            },
            {
              label: "Limit RSI forces to defensive garrison duty and leave the harshest anti-partisan operations to German units alone",
              advisor: { name: "Graziani", position: "He did not build this army to spend it burning villages, and whatever the government's survival requires from someone, it does not require that from the men he commands." },
              setFlags: { partisanWar44: "limited" },
              favor: 1,
              impact: { manpower: 0, fuel: 0, initiative: -1 },
              next: "gothicLineRSI44",
              outcome:
                "Some RSI officers did draw this real, if narrow, distinction. They declined to lead the harshest reprisals themselves while still serving a government whose German patrons carried them out anyway, with or without Italians. It spares RSI forces some of the direct authorship of the war's ugliest chapter in the north without meaningfully changing the campaign's outcome or sparing the civilians those German-led operations were still visited upon.",
            },
          ],
        };
        },
        get gothicLineRSI44() {
          return {
          date: "AUGUST – DECEMBER 1944",
          title: "The Republic's Front",
          historicalRecord: true,
          situation:
            "RSI divisions (the ones Graziani's conscription programme produced, several trained and equipped in Germany) hold sectors of the Gothic Line alongside Wehrmacht formations as the Allied autumn offensive grinds to a halt in the northern Apennines' winter weather, the same stalemate the campaign's southern, co-belligerent counterpart is experiencing on the other side of the same line. What is different here is what holding this front is for. It is not liberation, only the postponement of a defeat every officer in this chain of command can see as clearly as anyone in Rome." +
            (flags.partisanWar44Result === "backfired"
              ? " The mountains behind this line hold more armed partisans than they did a season ago, a direct result of the reprisal campaign, and every division on the Gothic Line now feels it has an enemy at its back as well as in front."
              : flags.partisanWar44Result === "suppressed"
              ? " For now, the rear areas behind this stretch of the line are quieter than the critics of the reprisal campaign predicted, and this command is careful not to mistake that for a verdict on the policy as a whole."
              : ""),
          choices: [
            {
              label: "Hold the line with full commitment: the republic's legitimacy depends on being seen to fight, not merely exist",
              advisor: { name: "Graziani", position: "Whatever this government becomes in the history books, it will not be recorded as one that did not fight, and that distinction is the only thing left entirely in its own hands." },
              historical: true,
              setFlags: { gothicLineRSI: "commit" },
              impact: { manpower: -1, fuel: 0, initiative: 0 },
              next: "rsiCollapse45",
              outcome:
                "The RSI's forces did fight with a determination that surprised some Allied assessments of how reliable a client-state army was likely to be. Several units held their sectors through the winter stalemate as capably as the German formations beside them. This commitment could not change where this front, and the government it serves, ends within months, however well any single winter's defence was fought, any more than the same commitment on the co-belligerent side of the line could reverse Germany's wider collapse.",
            },
            {
              label: "Preserve forces where possible, quietly deprioritising the hardest-held sectors",
              advisor: { name: "Ambrosio", position: "An army preserved can still choose, later, what its surrender looks like, while an army spent proving a point to history has no such choice left, and this is said to whoever in that chain of command is still listening to reason and not to Salò." },
              setFlags: { gothicLineRSI: "preserve" },
              favor: 1,
              impact: { manpower: 1, fuel: 0, initiative: -1 },
              next: "rsiCollapse45",
              outcome:
                "A quieter, more self-preserving posture through the winter's fighting costs the Republic whatever propaganda value a fuller commitment might have produced, and draws private German suspicion about Italian reliability in sectors where it's applied, but it does leave more RSI units intact and closer to their home communities when the final collapse comes in the spring, a difference that will matter considerably more to the men in those units, and to their families, than to the war's actual outcome.",
            },
          ],
        };
        },
        get rsiCollapse45() {
          return {
          date: "APRIL 1945",
          title: "The Republic's Last Address",
          historicalRecord: true,
          situation:
            "The Gothic Line finally breaks in April, and the Republic's territory, already reduced to a strip of the Po valley and the Alpine foothills, collapses within weeks. Mussolini, in Milan, has almost no choices left. A handful of loyalists still argue for a last, symbolic stand in the mountains of the Valtellina, which has no realistic military basis. Cardinal Schuster is trying to broker terms of surrender with the resistance in Milan even as the front dissolves. Or there is flight towards the Swiss border, with whichever RSI officials and family choose to go with him. Partisan forces, coordinated with the advancing Allied armies, are converging on every road out of the city.",
          choices: [
            {
              label: "Attempt to negotiate surrender terms through Cardinal Schuster's mediation before the city falls",
              advisor: { name: "Graziani", position: "No version of this week ends with the Republic intact, and whatever terms Schuster can broker for an orderly transfer should be taken, for the sake of the men under arms who did not choose to be here at the end." },
              setFlags: { rsiEnd: "negotiate" },
              impact: { manpower: 0, fuel: 0, initiative: 0 },
              next: "END",
              outcome:
                "This was Graziani's own instinct. He did favour negotiating through Cardinal Schuster, and on 29 April he surrendered the RSI's remaining forces directly to Allied command, a choice that spared him the summary execution that met Mussolini and many of the Republic's leaders. Mussolini himself never accepted this course. He walked out of the negotiations on 25 April and fled north the same night, and this choice does nothing to change that, since the negotiation was always Graziani's initiative and only Mussolini could reject it.",
            },
            {
              label: "Attempt to flee towards Switzerland with the government's remaining officials",
              advisor: { name: "Mussolini", position: "There is nothing left to negotiate and no one left who would honour terms given to him personally, and whatever is left of this government moves north tonight, or it does not move at all." },
              historical: true,
              setFlags: { rsiEnd: "flee" },
              impact: { manpower: 0, fuel: 0, initiative: 0 },
              next: "END",
              outcome:
                "What happened. Mussolini, trying to reach the Swiss border disguised among retreating German troops, is stopped by Communist partisans near the village of Dongo on 27 April. Recognised despite the disguise, he is shot the following day along with his mistress Clara Petacci and several other captured RSI officials, Pavolini among them, on partisan orders, without trial. Their bodies are transported to Milan and hung by the feet in the Piazzale Loreto the next morning, on the same square where partisan bodies had been displayed by Fascist authorities the previous August, a circularity the crowd gathering to see it does not need explained to them. The Republic of Salò ends here, twenty months after its founding at Gran Sasso, and this war ends with it, whichever of its two governments this chain of command ended up serving.",
            },
          ],
        };
        },
      };

      return nodes[id];
    },
    historicity(flags) {
      const HIST = {
        italyEntry: "declare",
        alpsFront40: "push",
        medStrategy: "egypt",
        greeceDecision: "proceed",
        tarantoDoctrine: "preserve",
        greeceWinter: "reserve",
        compass40: "hold",
        germanRescue: "both",
        matapan41: "withdraw",
        balkansAnnex: "maximum",
        eastAfrica: "surrender",
        maltaQuestion: "escort",
        desertCommand: "defer",
        tobrukAftermath: "pursue",
        alamein42: "hold",
        tunisiaBuildup: "reinforce",
        tunisiaCollapse: "fight",
        homeFront43: "maintain",
        sicily43: "withdraw",
        coupResponse: "recognizeKing",
        armisticeTerms: "pressRome",
        armisticeExecution: "evacuate",
        italyPath: "coBelligerent",
        coBelligerentRole: "gradual",
        imiCrisis43: "press",
        vaticanChannel44: "request",
        imiOutcome44: "honor",
        cassino44: "support",
        romeGovernment: "broaden",
        clnLiaison44: "arm",
        gothicLine44: "commit",
        monteLungo43: "attack",
        adriaticRoad44: "lead",
        combatGroups44: "six",
        partisanWinter44: "standDown",
        groupsCommand45: "attached",
        springOffensive45: "lead",
        postwarRecognition: "accept",
        rsiMilitary: "build",
        alpenvorlandQuestion43: "accept",
        partisanWar44: "reprisal",
        gothicLineRSI: "commit",
        rsiEnd: "flee",
      };
      let matched = 0,
        considered = 0;
      for (const k in HIST) {
        if (flags[k] !== undefined) {
          considered++;
          if (flags[k] === HIST[k]) matched++;
        }
      }
      return { matched, considered, ratio: considered ? matched / considered : 1 };
    },
    projectedEnd(flags, meters) {
      // Axis Mode's own hard-mode ceiling: German Trust running out ends the run outright,
      // pre-armistice, the same way flags.relieved/purged/dismissed end the other three
      // campaigns — checked first, ahead of even the backMussolini speculative branch, since
      // it can in principle interrupt that branch too.
      if (flags.superseded)
        return { stamp: "COMMAND SUPERSEDED", prose: "Berlin superseding this command's authority", exact: false };
      // Unlike OKW/STAVKA/SHAEF, this campaign's variability is which of two endings a run
      // reaches, not how far a sliding meter-driven date moves within a single continuous war —
      // the armistice fork genuinely splits the campaign into two different wars with their own
      // fixed historical close, so the dates below are stated outright rather than derived.
      // The backMussolini branch never reaches the armistice fork at all — it closes on its own,
      // entirely speculative, September 1943 terminal node, so it gets its own case here rather
      // than falling through to the "incomplete record" default meant for runs that stop early.
      if (flags.coupResponse === "backMussolini")
        return { stamp: "SEPTEMBER 1943 (SPECULATIVE)", prose: "September 1943", exact: false };
      // Round 19: the extended non-belligerence branch never reaches the armistice fork either —
      // it closes on its own dates, same reasoning as the backMussolini case immediately above.
      if (flags.italyEntry === "neutral" && flags.neutralItalyEnd)
        return { stamp: "LATE 1942 (SPECULATIVE)", prose: "late 1942", exact: false };
      if (flags.italyEntry === "neutral" && flags.neutralItalyPressure === "tolerated")
        return { stamp: "1945 (SPECULATIVE)", prose: "1945", exact: false };
      if (flags.italyPath === "rsi") {
        if (flags.rsiEnd === "flee")
          return { stamp: "APRIL 28, 1945", prose: "28 April 1945", exact: true };
        if (flags.rsiEnd === "negotiate")
          return { stamp: "APRIL 29, 1945", prose: "29 April 1945", exact: true };
        return { stamp: "APRIL 1945", prose: "April 1945", exact: false };
      }
      if (flags.italyPath === "coBelligerent")
        return { stamp: "MAY 2, 1945", prose: "2 May 1945", exact: true };
      return { stamp: "1943 (INCOMPLETE)", prose: "1943", exact: false };
    },
    positionLabel(flags, meters) {
      // First match wins, rarest/most-specific first — same convention as the other three
      // commands. The armistice fork (italyPath) dominates every title below it, since it is
      // this campaign's single most defining fact about any given run.
      if (flags.superseded) return "Rome Stops Being Consulted";
      // Historical Divergence Mode: only reachable when the eastAfricaSlow fork fired (the
      // Commonwealth advance into East Africa stalled) AND the highland guerrilla campaign
      // actually gained traction rather than fizzling. Placed high as the rarest combination.
      if (flags.forkEastAfricaSlow && flags.eastAfricaGuerrilla === "traction") return "The Highland War Rome Didn't Plan For";
      // Round 19: the extended non-belligerence branch (off nonBelligerence40's "wait" choice,
      // several steps deeper) is a second, deeper counterfactual than anything else in this
      // chain — checked here, ahead of even the manpower extremes, for the same "rarer and more
      // specific outranks a meter reading" reasoning documented at those checks below.
      if (flags.italyEntry === "neutral" && flags.neutralItalyEnd === "resist") return "The War Rome Refused, Then Fought Anyway";
      if (flags.italyEntry === "neutral" && flags.neutralItalyEnd === "submit") return "Occupied Without Ever Having Fought";
      if (flags.italyEntry === "neutral" && flags.neutralItalyPressure === "tolerated") return "The War That Passed Rome By";
      // Round 24: the thresholds were -6 and +6, and the Italian meters sat at the floor in nine runs in ten (random play
      // reached Salerno at -9), so one title took 97% of the co-belligerent endings and the rest could not be reached.
      // The pre-armistice costs are now rebalanced, "spent" is the meter's own Exhausted line (-8), and "lost the least"
      // starts at +3, which a careful command can reach. `npm run check-endings` prints how often each title occurs.
      if ((meters.manpower || 0) <= -8) return "An Army Spent Twice, on Both Sides of the Line";
      if ((meters.manpower || 0) >= 3) return "The Command That Lost the Least";
      if (flags.coupResponse === "backMussolini" && flags.loyalistEnd === "absorbed") return "A Republic Founded a Month Early";
      if (flags.coupResponse === "backMussolini") return "The Coup That Didn't Take";
      if (flags.italyPath === "rsi" && flags.rsiEnd === "negotiate") return "The Uniform Handed Over, Not Torn Off";
      if (flags.italyPath === "rsi" && flags.partisanWar44 === "reprisal") return "A Republic Remembered by Marzabotto";
      if (flags.italyPath === "rsi" && flags.rsiEnd === "flee") return "The Republic's Last Address";
      // "Twenty Months at Salò" (the italyPath==="rsi" catch-all with no rsiEnd/partisanWar44
      // condition) is DELETED here, along with its ENDINGS_GALLERY entry — Round 19 audit traced
      // it and found it permanently unreachable, not merely rare: rsiCollapse45, the RSI path's
      // only terminal node, has exactly two choices and BOTH set rsiEnd (to "negotiate" or
      // "flee"), both already claimed by the two checks immediately above. No run can reach this
      // point with italyPath==="rsi" and rsiEnd still unset. Same pattern check-reachability.js's
      // own header comment says has already been found and fixed at least four times elsewhere
      // in this file (20 Soviet ending titles, atomic45/finalStand nesting, iberianQuestion42
      // promoted twice, the darlanDeal42/battleOfBritain40 nesting fix).
      // Round 24: the co-belligerent path's own war. Narrow combinations only.
      if (flags.italyPath === "coBelligerent" && flags.groupsCorps45 && flags.springResult45 === "decisive") return "A Corps With Its Own Flag";
      if (flags.italyPath === "coBelligerent" && flags.combatGroupsExtra44 && flags.springOffensive45 === "lead") return "Eight Groups Where Six Were Offered";
      if (flags.italyPath === "coBelligerent" && flags.partisanWinter44 === "keepFighting" && flags.partisanResult44 === "supplied") return "The Winter Nobody Stood Down";
      // Round 25 review: a co-belligerent war fought on the record's orders is the historical ending, whatever the spring roll did.
      // The Gothic Line commitment and the assault roles are both on the record, so the two titles below took every such file.
      if (flags.italyPath === "coBelligerent" && CAMPAIGNS.italy.historicity(flags).ratio >= 0.75) return "The Co-Belligerent's Uncertain Honour";
      if (flags.italyPath === "coBelligerent" && flags.springOffensive45 === "lead" && flags.springResult45 === "costly") return "The Price of Leading";
      if (flags.italyPath === "coBelligerent" && flags.postwarRecognition === "press") return "A Record Argued For, Not Assumed";
      if (flags.italyPath === "coBelligerent" && flags.gothicLine44 === "commit") return "The Line Held on Its Own Front";
      if (flags.italyPath === "coBelligerent") return "The Co-Belligerent's Uncertain Honour";
      // Defensive-only fallback, not listed in ENDINGS_GALLERY. Every path that reaches END
      // without setting italyPath is now caught by one of the three neutral-branch checks above
      // (germanPressure41's uncertain roll always sets neutralItalyPressure; the coerced side
      // always resolves neutralItalyEnd before END). This line should be structurally
      // unreachable — kept only in case a future branch reaches END some other way, same
      // reasoning as any function needing an exhaustive fallback. The old label here ("Two
      // Italies, One File") was ALSO permanently unreachable before Round 19 for a different
      // reason (twoItalies43, the armistice-fork node, always sets italyPath — no run could
      // leave it unset either), so its ENDINGS_GALLERY entry was deleted rather than kept as a
      // stale reference to dead code.
      return "An Incomplete File";
    },
    epilogue(flags, meters) {
      if (flags.superseded) {
        return (
          "This campaign ends here, and not on any battlefield. Under Axis Mode, German Trust tracked every choice that read to Berlin as Rome acting on its own judgment rather than deferring to the senior partner's, and it has run out well before the September that brought the historical armistice. There is no dramatic arrest, no summons to the Palazzo Venezia. Case Achse, the contingency plan the Wehrmacht kept up to date for this situation all through the war and carried out within hours of the real armistice announcement in September 1943, is simply set off early, against a command Berlin has stopped trusting with the date. German formations already stationed on Italian soil for 'joint defence' move on their own authority to disarm the formations nominally still commanding them. Comando Supremo does not resign. It is no longer the office anyone in Berlin, or increasingly in Rome, is bothering to call. " +
          "What this command spent, choice by choice, was not manpower or fuel. It was German Trust, the one thing this junior partnership was always going to be measured by, and every act of independent judgement, every bolder and more Italian answer, drew it down without exception. The war goes on, and the decisions about it are made without you. It was never Rome's war to run alone, only Rome's war to be seen running."
        );
      }
      const end = this.projectedEnd(flags, meters);
      const h = this.historicity(flags);

      let dateClause;
      if (flags.coupResponse === "backMussolini") {
        dateClause =
          `This war closes in ${end.prose}, a speculative ending and not a date the real record knows. It cost six weeks of an Italian army fighting itself, which the real and bloodless change of government in July 1943 was spared.`;
      } else if (flags.italyPath === "rsi") {
        dateClause =
          `The Italian Social Republic ends ${end.exact ? "on" : "in"} ${end.prose}, twenty months after Mussolini's rescue from Gran Sasso installed it as a German client state in the occupied north.`;
      } else if (flags.italyPath === "coBelligerent") {
        dateClause =
          `Army Group C surrenders in Italy on ${end.prose}, less than a week before the war in Europe ends. It closes nineteen months of fighting as a junior Allied partner on Italian soil.`;
      } else if (flags.italyEntry === "neutral" && flags.neutralItalyEnd === "resist") {
        dateClause =
          `This war closes in ${end.prose} and is speculative throughout. A non-belligerent Italy held out for two years and then fought a war after all, against the ally its whole policy was built to accommodate instead of for it.`;
      } else if (flags.italyEntry === "neutral" && flags.neutralItalyEnd === "submit") {
        dateClause =
          `This war closes in ${end.prose} and is speculative throughout. A non-belligerent Italy ends up occupied without ever having fought a war on either side.`;
      } else if (flags.italyEntry === "neutral") {
        dateClause =
          `This war closes in ${end.prose} and is speculative throughout. The war in Europe ends with this command never having entered it on either side.`;
      } else {
        dateClause = "This command's record ends before the armistice that divides the rest of this campaign, so it is incomplete.";
      }

      let costClause;
      if (flags.italyEntry === "neutral" && flags.neutralItalyEnd === "resist") {
        costClause =
          " The human cost of this war is real, but not comparable to the nearly half a million Italian dead of the real war. It was a short, local conflict against a former ally, fought years into a war this command otherwise stayed out of altogether.";
      } else if (flags.italyEntry === "neutral" && flags.neutralItalyEnd === "submit") {
        costClause =
          " The human cost of this war is the lowest of any. An occupation was absorbed without armed resistance and paid for in sovereignty, not in the nearly half a million dead the real war cost Italy.";
      } else if (flags.italyEntry === "neutral") {
        costClause =
          " The human cost of this war is the lowest of any, because here alone the European war was never fought.";
      } else if ((meters.manpower || 0) >= 3) {
        costClause =
          " The forces under this command came through both the collapse in North Africa and the split at the armistice more intact than they did historically, with fewer of them spent proving points the war had already settled.";
      } else if ((meters.manpower || 0) <= -3) {
        costClause =
          " The human cost of this war runs higher than the real one at nearly every turning point. Italy's real wartime dead, nearly half a million soldiers and civilians, divided between two governments in a country fought over twice, were already a heavy toll.";
      } else {
        costClause =
          " The human cost of this war comes close to the real one. The war cost Italy its colonial empire, its monarchy within a year of the peace, and a divided memory of who fought whom in its last nineteen months.";
      }

      const notes = [];
      const add = (w, t) => notes.push({ w, t });
      if (flags.italyEntry === "wait")
        add(7, "Non-belligerence was kept beyond the real declaration of 10 June. The delay cost Italy the place at the peace table that Mussolini's real decision was meant to secure, and in return gave the standing mobilisation plan the readiness it still needed.");
      if (flags.italyEntry === "lateDeclare")
        add(8, "War was declared only in the last days before France's armistice. It was a real entry, but by then almost none of the peace-table logic behind the real declaration of 10 June was left.");
      if (flags.italyEntry === "britainOnly")
        add(9, "War was declared on Britain alone, months after France had settled its armistice without Italy. It was a different opening from the real one, fought for the Mediterranean prize itself instead of for a seat at a peace table that no longer existed.");
      if (flags.italyEntry === "neutral")
        add(10, "Non-belligerence was held past every deadline the historical 'parallel war' doctrine assumed would force a choice (France's fall, Britain's survival, Barbarossa's launch) a counterfactual with almost no footing in what any Italian government under this regime considered.");
      if (flags.neutralItalyResponse41 === "refuse")
        add(7, "Berlin's pressure in 1941 was met with a flat refusal to offer any concessions at all, a stand that rested on this government's remaining legitimacy and not on a negotiated accommodation.");
      if (flags.neutralItalyResponse41 === "concede")
        add(6, "Berlin's pressure in 1941 was answered with economic concessions short of alliance, raw materials and transit rights offered to keep the arrangement tolerable without joining the war.");
      if (flags.neutralItalyResistResult === "held")
        add(7, "The refusal to submit to Berlin's ultimatum of 1942 held. An occupation Germany could not fully resource on top of the Eastern Front never went beyond a threat.");
      else if (flags.neutralItalyResistResult === "fought")
        add(8, "The refusal to submit to Berlin's ultimatum of 1942 was pressed and answered directly, in a real if small and strange war against the ally this command had spent two years avoiding fighting for.");
      if (flags.neutralItalyRetrospect === "vindicated")
        add(6, "This command's closing verdict on six years of non-belligerence was that it had been proved right. It defended that judgement on the strength of an army that survived intact and cities that were never bombed, whatever it cost at a peace table where this government never had a seat.");
      else if (flags.neutralItalyRetrospect === "unresolved")
        add(6, "This command's closing verdict on six years of non-belligerence declined to claim it had been proved right. Survival, it argued, is not the same as having answered for the choice not to fight.");
      if (flags.malta40 === "fell" && flags.maltaRetaken)
        add(6, "Malta was taken in a real invasion in 1940, while the garrison was still weak, and lost again to a determined British effort over the following winter, Britain's documented commitment to the island asserting itself even against an early and successful Italian stroke.");
      else if (flags.malta40 === "fell")
        add(9, "In 1940 the Mediterranean question was answered with a real invasion of Malta, while the garrison was still weak. The real Comando Supremo only ever planned it, as Operation Hercules, too late, and here it was attempted, won, and then held against Britain's attempt to take the island back.");
      else if (flags.herculesResult === "fell" && flags.maltaRetaken)
        add(6, "Operation Hercules was finally executed and won in 1941, then lost back to Britain within a season, the historical Comando Supremo's own caution about the island's real cost vindicated even by a late and successful invasion.");
      else if (flags.medStrategy === "malta")
        add(7, "In 1940 the Mediterranean question was answered by making Malta the priority. An early invasion attempt was thrown back, and the base survived to become the same long argument over Operation Hercules that the real Comando Supremo also never resourced in time.");
      else if (flags.medStrategy === "gibraltar")
        add(
          flags.gibraltarTaken === "success" ? 10 : 7,
          flags.gibraltarTaken === "success"
            ? "Rome reached past Malta and Egypt for the lock on the western end of the sea. Italian shipments to Madrid succeeded where the real meeting between Hitler and Franco at Hendaye failed, and the fall of Gibraltar took Force H out of the fight, a reversal with no equal anywhere else in the Mediterranean war."
            : "Rome pressed Berlin and Madrid for a seat in the Gibraltar question instead of settling for Malta or Egypt alone. No record shows Italy ever trying this at the real meeting at Hendaye, and it was a diplomatic risk whatever came of it."
        );
      // Round 19: gibraltarGambit and gibraltarCommitment were flagged write-only by the audit —
      // set at gibraltarGambit40/gibraltarResolution40, but previously only ever read indirectly
      // through the derived gibraltarTaken flag above. These give the player's actual choice at
      // each of those two nodes its own narrative line, independent of how the roll landed.
      if (flags.gibraltarGambit === "backFranco")
        add(5, "Rome claimed its own seat in the Gibraltar negotiations instead of letting Berlin handle them alone, taking a real diplomatic stake even before the matter of fuel and shipments that followed was decided.");
      else if (flags.gibraltarGambit === "abstain")
        add(5, "Rome floated a seat at the Gibraltar question and then abandoned it, closer to the documented Hendaye meeting's actual absence of an Italian delegate than the alternative the same report offered.");
      if (flags.gibraltarCommitment === "guaranteesOnly")
        add(5, "Franco's price at Hendaye was met with paper guarantees on Tunisia and Nice, not real Italian shipments. This command chose not to go further, and Gibraltar stayed the fortress the real meeting also failed to close.");
      if (flags.maltaDefense41 === "reinforce")
        add(5, "Malta's garrison was reinforced from the fleet's own continuing allowance instead of being left with what was already there. It was a lasting commitment against a British effort this command judged certain to come, whatever it cost the desert war's timetable.");
      else if (flags.maltaDefense41 === "minimal")
        add(5, "Malta was defended with whatever was already on the island, with nothing more diverted from the desert war to reinforce it. It was the cheaper choice and the more exposed one, whichever way the British effort against it went.");
      if (flags.greeceDecision === "delay")
        add(8, "Mussolini's answer to Romania was delayed instead of rushed, the one change every serious account of the Greek campaign says should have been made, and in this war it was.");
      if (flags.tarantoDoctrine === "escort")
        add(6, "After Taranto the reduced battle fleet was committed to active convoy escort instead of being kept in harbour. More fuel and equipment reached Libya, at a risk the real doctrine of a 'fleet in being' was built to avoid.");
      if (flags.compass40 === "withdraw")
        add(8, "Graziani ordered the withdrawal from the fortified camps before Compass's flanking attack fell, instead of holding on as he did in the real war. It spared the Tenth Army the worst of a rout that in reality cost some 130,000 men taken prisoner.");
      if (flags.germanRescue === "libyaOnly")
        add(6, "The request to Berlin was narrowed to Libya alone, keeping up for one more season the fiction that Greece was still an Italian-run campaign, until Yugoslavia's collapse made the point moot anyway.");
      if (flags.balkansAnnex === "limited")
        add(6, "The annexation in the Balkans was kept deliberately small. Fewer divisions were tied down chasing a Yugoslav insurgency along the occupied coast over the following two years, at the cost of standing with Berlin.");
      if (flags.eastAfrica === "guerrilla")
        add(5, "East Africa's last garrison was ordered to scatter and fight on instead of surrendering at Amba Alagi. A handful of officers really did this on a small scale, and ordering it here cost men in the campaign's last week without buying any lasting diversion.");
      if (flags.maltaQuestion === "invade")
        add(7, "Operation Hercules was finally pushed to execution after a year of deferred planning. The invasion historians still argue would or wouldn't have worked, attempted here at direct cost to Rommel's own offensive timetable in the same season.");
      if (flags.desertCommand === "assert")
        add(6, "Italian theatre command's formal authority over Rommel was enforced instead of being left vague. It slowed the quick decisions of the desert war, and in return operations answered to Rome in practice as well as in name.");
      if (flags.tobrukAftermath === "consolidate")
        add(6, "After Tobruk fell, the advance halted at the planned line on the Egyptian frontier instead of pressing on towards Alamein. More of the captured supplies were kept for a later offensive, at the cost of the momentum the real pursuit spent instead.");
      if (flags.alamein42 === "withdraw")
        add(7, "A deliberate early withdrawal from the Alamein line concedes the same ground the historical twelve-day battle eventually lost anyway, without first spending the attritional casualties a fuel-starved defence was never favoured to hold.");
      if (flags.tunisiaBuildup === "evacuate")
        add(6, "The commitment to Tunisia was limited so that veteran cadres could be brought back to Italy. It gave up the six months or so of delay the real build-up bought, in exchange for units kept to defend the home front the war was about to reach.");
      if (flags.homeFront43 === "airDefense")
        add(5, "Air defence was concentrated over the home cities in the weeks before Sicily fell. It was a partial mercy for civilians under the bombing of summer 1943, though it changed nothing about which beach the Allies chose next.");
      if (flags.coupResponse === "backMussolini")
        add(9, "Speculative, with almost no footing in the real war. In July 1943 the officer corps' loyalty to the constitutional monarchy proved deeper than any loyalty to Mussolini himself. What happened here instead was a counterfactual crisis of legitimacy inside the regime's own institutions, and the losing war beneath it would have overtaken that crisis whoever signed the orders.");
      if (flags.romeStandoff43 === "seize")
        add(8, "The loyalist movement tried to seize the Quirinale and the ministries in the capital outright instead of negotiating. It was a direct test of an authority the King's Carabinieri were already in place to defend, as they were in the real war.");
      if (flags.factionSplit43 === "enforce")
        add(8, "Wavering commanders and those who changed sides were arrested instead of being allowed to declare for the King without a fuss, and Italian units turned on each other in a way the real, mostly bloodless change of government never required.");
      if (flags.germanExploitation43 === "accept")
        add(7, "German troops were invited into Rome to help put down the King's loyalists a full month before the real armistice gave Berlin a comparable opening. The client-state arrangement the real Republic of Salò reached in September was reached here in August.");
      if (flags.imiCrisis43 === "press")
        add(6, "The government pressed the Allies to raise the treatment of the roughly 600,000 Italian Military Internees directly with Berlin. That was close to what Badoglio's government attempted, against a German policy that no appeal was ever going to reverse.");
      if (flags.imiOutcome44 === "honor")
        add(6, "The government publicly honoured the majority of IMIs who refused Germany's offer of better conditions in exchange for a German or RSI uniform. The post-war Italian state did eventually give that recognition, though not in time to change what those men were living through.");
      if (flags.alpenvorlandQuestion43 === "protest")
        add(6, "The Republic formally protested Berlin's removal of the Alpine and Adriatic border provinces from its authority. In the real war the protest went nowhere, and both operational zones stayed under direct German civil administration for as long as the RSI existed.");
      if (flags.clnLiaison44 === "arm")
        add(6, "The government in the south committed arms and gold to the CLNAI partisans fighting north of the Gothic Line, at real cost to its own front-line supply. The resistance that helped liberate Milan and Turin in April 1945 partly depended on that support.");
      if (flags.herculesExecution41 === "launch")
        add(5, "Operation Hercules was attempted with Italian forces alone once German transport aircraft proved unavailable. It was a scaled-down version of the plan that Italian staff officers themselves argued against, run here instead of being shelved.");
      if (flags.armisticeExecution === "delay" && flags.romeDefenseResult === "stood")
        add(9, "The armistice announcement was delayed long enough to gather a real defence around Rome. The chaos of 8–9 September 1943 never gave the scattered garrison any chance to make such a stand in the real war, though here the city still fell within the week.");
      if (flags.armisticeExecution === "delay" && flags.romeDefenseResult === "worse")
        add(8, "The delay meant to buy Rome a coordinated defence instead gave the Germans two more days to reinforce, and Operation Achse was carried out even more completely than in the real war.");
      if (flags.greeceWinterResult === "worse")
        add(6, "The Epirus winter reserve arrived too late to stop the losses. The Greek counter-offensive pushed further into Albania than it did in the real campaign, and left the German rescue that followed a deeper hole to climb out of.");
      if (flags.greeceWinterResult === "held")
        add(5, "The Epirus front's winter reserve held the line inside Albania, roughly where the historical campaign's own costly stabilisation managed to hold it.");
      if (flags.italyPath === "coBelligerent" && flags.coBelligerentRole === "expand")
        add(6, "After Salerno the Co-Belligerent Army pushed hard and early for a larger combat role instead of accepting the auxiliary status that Allied caution first gave it. That sped up the building of trust that took more than a year in the real war.");
      if (flags.italyPath === "coBelligerent" && flags.cassino44 === "direct")
        add(6, "Italian formations pushed to take part in the Cassino assault itself instead of the supporting role they had in the real war. It answered the question of trust faster, at a cost the army, still rebuilding, could absorb less easily than the larger Allied formations around it.");
      if (flags.italyPath === "rsi" && flags.rsiMilitary === "minimal")
        add(6, "The Republic kept its conscription deliberately small. That spared a good number of young men the draft, which in the real war drove many of those called up straight into the partisan bands. The cost was any claim to be more than an administered zone defended by someone else's army.");
      if (flags.italyPath === "rsi" && flags.partisanWar44 === "limited")
        add(7, "RSI forces were kept to garrison duty instead of being committed to the reprisal operations German command favoured. Some officers drew the same line in the real war. It kept this command's own men out of the worst of what happened in the north, but did not change what German-led units still did to the same villages.");
      // Round 24: what the co-belligerent army's own war left behind.
      if (flags.italyPath === "coBelligerent" && flags.monteLungo43 === "attack" && flags.monteLungoResult !== "firstTry")
        add(6, "The first Italian attack on Monte Lungo went in on 8 December 1943, as the Americans had planned it, and failed; the second, on the 16th, did not. The Allies had watched the Italian army fight twice.");
      if (flags.italyPath === "coBelligerent" && flags.monteLungoResult === "firstTry")
        add(7, "Monte Lungo was taken on the first morning, 8 December 1943. The Royal Army's first battle on the Allied side was won at the first attempt, without the story of an attack that failed and went back up a week later.");
      if (flags.italyPath === "coBelligerent" && flags.monteLungoResult === "prepared")
        add(6, "Monte Lungo was taken on the second date, the 16th, after a week of rehearsal with the guns and without the first attack's dead. It was a first battle won, without the story of one that had been lost.");
      if (flags.italyPath === "coBelligerent" && flags.monteLungoResult === "sidelined")
        add(5, "The request for a week to prepare for Monte Lungo was refused and the Group was put in reserve for the first battle the Italian army was offered, a lost opportunity that took the rest of the year to recover.");
      if (flags.italyPath === "coBelligerent" && flags.monteLungo43 === "decline")
        add(5, "The 1st Motorised Group was kept out of Monte Lungo and its first test put off to the spring, and the Allied staffs that had wondered whether Italians would fight were given more time to wonder.");
      if (flags.italyPath === "coBelligerent" && flags.adriaticRoad44 === "lead" && flags.adriaticResult44 === "taken")
        add(7, "The Nembo paratroopers led at Filottrano, which fell on 9 July 1944, and two of the division's regiments were decorated for it. It was the battle honour the Italian Liberation Corps wanted, won under Polish command.");
      if (flags.italyPath === "coBelligerent" && flags.adriaticResult44 === "stopped")
        add(6, "The first assault on Filottrano was stopped, and the Polish armour had to be brought up to take the town. The best formation the army had was found to be brave, and not yet a corps.");
      if (flags.italyPath === "coBelligerent" && flags.adriaticRoad44 === "flank")
        add(5, "The Italian Liberation Corps screened a flank under the Poles at Ancona rather than leading at Filottrano, and came out of the Adriatic summer intact and unnoticed.");
      if (flags.italyPath === "coBelligerent" && flags.combatGroups44 === "six")
        add(5, "The Allied offer of six fully equipped Combat Groups was accepted and the rest of the army left behind the line, the choice the British would have made for it in any case.");
      if (flags.italyPath === "coBelligerent" && flags.combatGroups44 === "wide" && flags.combatGroupsExtra44)
        add(7, "The Allies agreed to equip two Groups beyond the six on a lighter scale, a larger combat army than the one the real record gave Italy, and a supply problem that went with it.");
      if (flags.italyPath === "coBelligerent" && flags.combatGroups44 === "wide" && !flags.combatGroupsExtra44)
        add(5, "A larger combat army on a lighter scale of equipment was asked for and refused. Six Groups were raised as offered, and the request was remembered.");
      if (flags.italyPath === "coBelligerent" && flags.partisanWinter44 === "standDown")
        add(6, "Alexander's proclamation of 13 November 1944 was backed and the Rome Protocols were signed on 7 December. The partisans waited out the winter on Allied orders, paid 160 million lire a month, and rose in April on the signal.");
      if (flags.italyPath === "coBelligerent" && flags.partisanResult44 === "supplied")
        add(8, "The air drops to the northern partisans were kept up through the winter of 1944 against the proclamation's advice, and the movement that rose in April was larger and better armed for it.");
      if (flags.italyPath === "coBelligerent" && flags.partisanResult44 === "refused")
        add(6, "The refusal to endorse the winter stand-down was overruled at theatre level, and the northern resistance spent part of the winter divided over whom to obey.");
      if (flags.italyPath === "coBelligerent" && flags.groupsCommand45 === "attached")
        add(5, "The Combat Groups fought under Allied corps, as they did in the real war, each one another division in someone else's corps. They were supplied from someone else's stocks, and they had the shells.");
      if (flags.italyPath === "coBelligerent" && flags.groupsCorps45)
        add(8, "An Italian corps headquarters was allowed to command the Combat Groups together in the spring of 1945, which the Allies never allowed in the real war. For once the army fought as one.");
      if (flags.italyPath === "coBelligerent" && flags.groupsCommand45 === "corps" && !flags.groupsCorps45)
        add(5, "A request for an Italian corps headquarters to command the Combat Groups was made and declined, and the Groups went to the corps they were always going to go to.");
      if (flags.italyPath === "coBelligerent" && flags.springOffensive45 === "lead" && flags.springResult45 === "decisive")
        add(8, "Cremona crossed the Senio at Alfonsine on 10 April 1945 and went on to Venice; Friuli entered Bologna on the 21st beside the Poles; the Nembo's second battalion drove off the German 1st Parachute Division five times at Case Grizzano.");
      if (flags.italyPath === "coBelligerent" && flags.springResult45 === "costly")
        add(7, "The Combat Groups asked for the assault roles in April 1945 and paid more than their share of the cost. A small army was in at the German collapse, with its casualties to show for it.");
      if (flags.italyPath === "coBelligerent" && flags.springOffensive45 === "support")
        add(6, "The Combat Groups were held to supporting roles in the last offensive and came out of the war whole, as an army the Allies had used and not relied on.");
      notes.sort((a, b) => b.w - a.w);
      const threadText = notes
        .slice(0, 3)
        .map((n) => n.t)
        .join(" ");

      return (
        dateClause +
        costClause +
        (threadText ? " " + threadText : "") +
        " " +
        [
          "Italy's defeat was never a variable this command's decisions controlled, only which of two governments it answered to when the choice was finally forced, and what that choice cost the men who made it with it.",
          "No version of this war avoids the armistice, and the war that follows it was already decided by a balance no single command, on either side of the line, could overturn.",
          "The record here is not about whether Italy's war was lost, which was settled well before September 1943, but about which of two answers to losing it this command chose to give.",
        ][Math.abs((meters.initiative || 0) + (meters.manpower || 0) + h.matched) % 3]
      );
    },
    // Second stage of the multi-stage ending — broad context roughly a year past the date named
    // in epilogue(). Individual fates belong to the "where they ended up" stage, drawn from
    // ADVISOR_DOSSIERS.fate for the officers this command actually leaned on. Bucketed first on
    // italyPath, same as positionLabel and epilogue — the armistice fork dominates everything
    // that follows it, including what "a year later" even means for this file.
    oneYearLater(flags, meters) {
      if (flags.superseded) {
        return "A year after this command was replaced, though it was never announced as such, Italy's war is still being fought. German formations fight it, using whatever Italian units did not disarm or scatter when Case Achse began, on a timetable this command no longer had any say in. When Badoglio's armistice comes, on whatever delayed timetable this war allows, it finds a country already divided in fact, if not yet in law, between an occupied north and a south the Allies are fighting their way up. Whoever signs that document, and whoever governs what is left of the Fascist state in the meantime, it is not this command. German Trust ran out before either question was this desk's to answer.";
      }
      if (flags.coupResponse === "backMussolini") {
        const aftermath =
          flags.loyalistEnd === "absorbed"
            ? "the loyalist movement formalised its dependence on Berlin barely a month after the crisis began, and reached in August the client-state arrangement that the real Republic of Salò reached in September, whichever banner flew over it"
            : "the loyalist movement dissolved under its own exhaustion rather than in battle, arriving by autumn at something close to the King's government anyway, several bloodier weeks and several thousand more Italian casualties later than the transition that happened";
        return `Speculative. A year after a crisis of legitimacy inside the regime's own institutions, in place of the real and quieter transfer of power to Badoglio, the losing war underneath runs on the same schedule whatever was chosen. Here ${aftermath}. Whatever the palace politics produced, they did not change the balance of a war Italy could no longer win.`;
      }
      if (flags.italyPath === "rsi") {
        const memory =
          flags.rsiEnd === "flee"
            ? "the Republic's last address ends with its own leadership caught and killed trying to reach it, and the year that follows is spent by a country trying to decide how much of its own recent history that image is allowed to stand for"
            : flags.rsiEnd === "negotiate"
            ? "the handover was negotiated rather than fled from, and the year that follows argues, more than most, over whether that distinction changed anything about what the Republic was"
            : "the Republic dissolves into occupied and then liberated territory, and the year that follows is Italy's first real reckoning with having fought a war against itself";
        return `A year after the Salò government's collapse, Italy holds a referendum, in June 1946, on whether to keep its monarchy at all. The monarchy does not survive the vote. The House of Savoy's wartime record counts against it, including the King who dismissed Mussolini in 1943 and then largely vanished from the war he had signed in 1940, and Italy becomes a republic about a year after this war's end. In the same year, partisan tribunals and formal courts are working through a list of cases that this command's RSI choices did a great deal to lengthen, covering reprisal operations, conscription policy, and who cooperated and how much. They are argued case by case in a country that fought itself for nineteen months and has not agreed, a year on, what that fight was about. And ${memory}.`;
      }
      if (flags.italyPath === "coBelligerent") {
        const standing =
          flags.postwarRecognition === "press"
            ? "the harder diplomatic push for recognised co-belligerent standing has, within the year, produced language in the peace negotiations that a purely passive record never would have earned, not equal treatment, but not the flattest possible defeated-power terms either"
            : "the more gradual, Allied-paced path to recognition means the peace negotiations opening within the year still treat Italy substantially as a defeated Axis power, whatever combat record the Co-Belligerent Army built";
        return `A year after Army Group C's surrender in Italy, the same referendum of June 1946 follows this war too, and the monarchy that declared war in 1940 does not survive a popular vote a year after the fighting stops. What differs in this war is the country's negotiating position going in. Here ${standing}. Whatever that position, the peace conference that opens within the year will cost Italy its colonial empire outright and leave the Trieste border in dispute, an argument this command's wartime choices never reached.`;
      }
      if (flags.italyEntry === "neutral") {
        if (flags.neutralItalyEnd === "resist") {
          return "Speculative. A year after a short, strange war against the ally this command spent two years avoiding, Italy is not the country the real referendum of June 1946 found. Mussolini's regime staked its standing on judgment instead of combat, and it faces a reckoning of its own, though not the same one. The public has to judge a government that kept the country out of most of Europe's catastrophe and then fought anyway, on nobody's side but its own, against the power it had spent two years trying not to provoke.";
        }
        if (flags.neutralItalyEnd === "submit") {
          return "Speculative. A year after an occupation that was accepted and not resisted, Italy sits in a diplomatic limbo that the real post-war order has no category for. It is neither a defeated Axis power nor a liberated Allied one, a country whose army never fired a shot in Europe's war, now run in all but name by the ally it spent two years trying not to provoke.";
        }
        return "SPECULATIVE: a year past a European war this command never entered on either side, Italy faces a post-war order it had no hand in shaping and no casualty list to bring to the table. Whatever it said about its judgment being proved right, Mussolini's regime is a government that sat out the defining catastrophe of its generation, and history is likely to remember that differently from the way this command's last choice framed it.";
      }
      return "This command's record closes before the armistice that decides what 'a year later' would even mean for the rest of this campaign. It is incomplete, with no later chapter to imagine.";
    },
  },
