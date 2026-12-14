  soviet: {
    id: "soviet",
    seal: "STAVKA",
    name: "Soviet High Command",
    dates: "1939–1945",
    brief: "Save the Red Army from the shock of Barbarossa and lead it to the gates of Berlin.",
    accent: "#8a2f1f",
    dynamic: true,
    start: "finnishPrep39",
    resolveNode(id, flags, meters) {
      const nodes = {
        // The prelude (October 1939 to May 1941). The campaign used to open at the border on 22 June 1941; these eight reports are the
        // decisions before it that the record leaves a command to make: how to fight the Winter War, what to take from it, where to
        // expect the German blow, how to deploy against it, and what to do with the warnings. What the player chooses here is read at
        // border41 as a readiness score (flags.readiness, from -3 to +3, each departure from the record moving it by one), and nothing is
        // a hidden bonus: the situation report at the border says what the score means. Facts checked 2026-10-13 against Wikipedia
        // (Winter War; Moscow Peace Treaty; Operation Barbarossa), Meretskov's and Shaposhnikov's biographies, and the secondary
        // literature on the January 1941 games and the 15 May 1941 memorandum; the figures quoted are theirs (claims/soviet-prelude.json).
        get finnishPrep39() {
          return {
          date: "OCTOBER – NOVEMBER 1939",
          title: "The Finnish Question",
          historicalRecord: true,
          situation:
            "The Red Army marched into eastern Poland in September, and under the Pact of 23 August the Soviet Union has a free hand in the Baltic. Moscow now wants the frontier on the Karelian Isthmus moved back from Leningrad, which lies some thirty kilometres from it, and has offered Finland territory farther north in exchange. The talks have stalled. There are two plans. Meretskov, who commands the Leningrad Military District, proposes an offensive on the whole front from the Gulf of Finland to the Arctic, which he expects to take a couple of weeks. Shaposhnikov, the Chief of the General Staff, has a different one, a narrow, heavy blow on the Karelian Isthmus after a longer build-up, because he does not expect the Finnish defences to give way quickly. Stalin has asked for the plan that will be quickest. The army is vast, the Finnish army is small, and winter is coming." +
            (flags.hardMode ? " It is two years since the army's officers were purged, and every man here knows what it costs to be wrong." : ""),
          choices: [
            {
              label: "Attack on the whole front at once, as Meretskov proposes: the Red Army's weight should decide it in a fortnight",
              advisor: { name: "Meretskov", position: "A Finnish army of a few hundred thousand cannot hold a front this long against a Soviet one, so the blow is struck everywhere at once and finished before the weather and the world have time to interfere." },
              historical: true,
              setFlags: { finland39: "quick" },
              impact: { manpower: 0, fuel: 0, initiative: 1 },
              next: "winterStall40",
              outcome:
                "What happened. On 30 November 1939, four days after a border incident at Mainila that Moscow blamed on Finland, the Red Army crossed the frontier on the Karelian Isthmus, north of Lake Ladoga and in the Arctic at Petsamo. The next day Moscow announced a Finnish Democratic Republic at Terijoki, just inside the line, under the Finnish communist Otto Kuusinen, and said it was the only Finnish government it recognised. The army had been prepared for a short campaign, and on the Isthmus the first assaults on the Finnish positions went in without the heavy guns or the engineers that the Finnish positions needed.",
            },
            {
              label: "Postpone and prepare, as Shaposhnikov proposes: one narrow, heavy blow on the Karelian Isthmus when the army is concentrated for it",
              advisor: { name: "Shaposhnikov", position: "The Finns will hold the Isthmus in depth and in the forest, so a blow that is not prepared with heavy guns and fresh divisions will be a long and costly one, and the time to prepare it is now." },
              setFlags: { finland39: "prepared" },
              impact: { manpower: 1, fuel: 0, initiative: -1 },
              next: "summaBreak40",
              outcome:
                "Speculative. Stalin accepts a later date, which means the war begins when the artillery and the extra divisions are in place, in the worst of the winter. The army that crosses the frontier is concentrated on the Isthmus instead of spread along the whole border. The price is time. Finland's reservists are called up and its engineers have weeks more to dig in, and the world has weeks more to ask what the Soviet Union wants of Finland. The real attack went in on 30 November; this one does not go in until the new year.",
            },
          ],
        };
        },
        get winterStall40() {
          return {
          date: "DECEMBER 1939 – JANUARY 1940",
          title: "The Mannerheim Line",
          historicalRecord: true,
          situation:
            "A month into a war that was to last a fortnight, the army has broken through nowhere. On the Isthmus the Finnish positions, which Moscow calls the Mannerheim Line, are mostly field works, forest and lakes, with few concrete bunkers, but they are held in depth and the Red Army has not yet got its guns and tanks to the right places. North of Lake Ladoga, Finnish ski troops have cut the Soviet columns on the forest roads and destroyed two divisions at Suomussalmi. The thermometer has fallen to forty below. On 14 December the League of Nations expelled the Soviet Union. Meretskov's plan has failed on its own terms, and on 28 December Timoshenko offered to take the command over. Two proposals are before the Main Military Council, which Voroshilov chairs." +
            (flags.hardMode ? " Someone will be held to account for the winter, and everyone here knows it." : ""),
          choices: [
            {
              label: "Stop, reorganise and rebuild: bring up the heavy guns, form a new front under Timoshenko and attack on the Isthmus alone",
              advisor: { name: "Timoshenko", position: "The army has been asked to do too much with too little, so it halts, reforms, brings its artillery to one point and attacks there when everything is in place." },
              historical: true,
              setFlags: { finland39: "reorganised" },
              impact: { manpower: -1, fuel: 0, initiative: 1 },
              next: "moscowPeace40",
              outcome:
                "What happened. The offensive was halted. The North-Western Front was formed under Timoshenko on 7 January, with the Isthmus as its main front, and the next five weeks went on bringing up heavy artillery and fresh divisions, drilling the assault on bunkers and rebuilding the supply. On 11 February, after a heavy bombardment, the assault began at Summa, and within a week the Finns had been pushed from their main line to a second one. In the first days of March the Red Army was attacking Vyborg.",
            },
            {
              label: "Press on everywhere with what is there, as Voroshilov urges: the fault is one of will, and the attacks are to be renewed",
              advisor: { name: "Voroshilov", position: "The troops have failed for want of resolve and of sound leadership, not of guns, so the attacks are renewed at once on every front and the commanders who stall are replaced." },
              setFlags: { finland39: "doubled" },
              impact: { manpower: -2, fuel: -1, initiative: -1 },
              next: "moscowPeace40",
              uncertain: [
                {
                  weight: modWeight(30, meters.initiative),
                  title: "A costly gain on the Isthmus",
                  setFlags: { finland39: "doubled", finlandGain40: true },
                  impact: { manpower: -2, fuel: -1, initiative: 0 },
                  outcome:
                    "Speculative. The renewed assaults go in through January in the cold, over the same ground, and at one place on the Isthmus a wedge is driven into the outer positions at a cost the army counts in whole divisions. It is enough to show the Finns that the line will not hold for ever. It is not enough to make anyone in Moscow believe that the method was sound, and the commanders who were to have been replaced for stalling are replaced instead for failing.",
                },
                {
                  weight: 100 - modWeight(30, meters.initiative),
                  title: "The attacks bleed",
                  setFlags: { finland39: "doubled" },
                  impact: { manpower: -3, fuel: -1, initiative: 0 },
                  outcome:
                    "Speculative. The attacks go in again on every front in the worst of the cold. The artillery that would have broken the bunkers is not there, the infantry advance across open ice and snow in good order and are shot down in it, and the frostbite and sickness lists are almost as long as the casualty lists. January ends with no more ground taken than December did, and with a Red Army that has learned the wrong lesson from the same mistake.",
                },
              ],
            },
          ],
        };
        },
        get summaBreak40() {
          return {
          date: "JANUARY 1940",
          title: "The Isthmus Breaks",
          situation:
            "Speculative. In this timeline the blow has fallen a month later than the real one, and a good deal harder. After a heavy bombardment the Red Army has broken the outer Finnish line on the Karelian Isthmus near Summa. Vyborg, Finland's second city, lies some thirty kilometres behind the breach, and Helsinki about two hundred kilometres beyond it along the coast. The Terijoki government under Kuusinen, which Moscow proclaimed on 1 December, still has no one to govern. Britain and France are talking of an expeditionary force for Finland by way of Narvik, and Norway and Sweden have so far refused it passage. Zhdanov, in Leningrad, wants to go on to the capital." +
            (flags.hardMode ? " The people who proposed the plan will be remembered for what comes of it, one way or the other." : ""),
          choices: [
            {
              label: "Secure Vyborg and offer terms: take what the frontier needs and stop",
              advisor: { name: "Shaposhnikov", position: "The aim was to move the frontier away from Leningrad and the Gulf, and the Isthmus with Vyborg does that, so the army stops where it has what it came for and lets Finland sue for peace." },
              historical: true,
              setFlags: { finland40: "secured" },
              impact: { manpower: 0, fuel: 0, initiative: 1 },
              next: "moscowPeace40",
              outcome:
                "Speculative, but close to how the real war ended. The army closes on Vyborg and stops there, and the Finnish government, which has been looking for terms since the fighting began, is told through Stockholm what Moscow would accept. The Kuusinen government is allowed to fade. The Western powers' expeditionary force, which was never more than a plan for a landing at Narvik, is not needed.",
            },
            {
              label: "Race for Helsinki: drive for the capital along the coast and install the Kuusinen government there",
              advisor: { name: "Zhdanov", position: "Finland has no army that can hold the coast road, and a Finnish workers' government in the capital is a better guarantee of the frontier than any treaty, so the armies go on while the Finns are off balance." },
              setFlags: { suspicion: Math.min(5, (flags.suspicion || 0) + 1) },
              suspicionDelta: 1,
              impact: { manpower: -2, fuel: -1, initiative: 1 },
              next: "moscowPeace40",
              concealRoll: true,
              uncertain: [
                {
                  weight: modWeight(20, meters.initiative),
                  title: "A government in Helsinki",
                  setFlags: { finland40: "helsinki" },
                  impact: { manpower: -2, fuel: -2, initiative: 2 },
                  outcome:
                    "Speculative. The Finnish army, stretched along two hundred kilometres of coast and forest, cannot stop the leading columns, and by the end of February they are in the capital. The Kuusinen government is moved from Terijoki to Helsinki and is recognised by the Soviet Union and by no one else. It is a victory that has to be garrisoned. The Finnish army has not been beaten, and has gone north and east into the forest.",
                },
                {
                  weight: 100 - modWeight(20, meters.initiative),
                  title: "Stopped on the coast road",
                  setFlags: { finland40: "overreach" },
                  impact: { manpower: -2, fuel: -1, initiative: 0 },
                  outcome:
                    "Speculative. The columns go out along the coast road beyond their supplies and are stopped in the forest, where the Finns cut them into pieces as they did in the north. The offer of an expeditionary force from Britain and France stops being a talking point in London and Paris. Moscow signs a peace to close the question before it can be put again.",
                },
              ],
            },
          ],
        };
        },
        get moscowPeace40() {
          const record = flags.finland39 === "reorganised" || flags.finland39 === "doubled";
          const short = flags.finland40 === "secured" || flags.finland40 === "helsinki" || flags.finland40 === "overreach";
          return {
          date: "MARCH – MAY 1940",
          title: flags.finland40 === "helsinki" ? "A Government in Helsinki" : "The Moscow Peace",
          historicalRecord: true,
          situation:
            (flags.finland40 === "helsinki"
              ? "Speculative. There is no peace conference to attend. The Finnish army is in the forest, the Kuusinen government sits in Helsinki and no other government recognises it. Soviet dead and wounded are counted in six figures, and the garrisons that are needed to hold what has been taken are drawn from the army's best divisions. "
              : flags.finland40 === "overreach"
              ? "Speculative. The peace was signed in Moscow on 12 March and the fighting stopped on 13 March, on terms that give the Soviet Union rather less than the army was promised and a good deal more than Finland wanted to give. Britain and France are no longer talking of an expeditionary force, and Moscow would like the question of Finland to be a closed one. "
              : "The Finns asked for terms in the first days of March, with Vyborg under attack and the Allies' expeditionary force still in its ports. The Moscow Peace was signed on 12 March and the fighting stopped at noon on 13 March. Finland gave up the Karelian Isthmus with Vyborg, Ladoga Karelia with Sortavala and some islands in the Gulf of Finland, about nine per cent of its territory, and leased Hanko to the Soviet Union for thirty years. Moscow had dropped the Kuusinen government at the end of January and treated with the government in Helsinki. The Soviet dead and missing are usually put at about 126,000, against about 25,000 Finnish. ") +
            (flags.finlandGain40 ? "The wedge that was driven into the outer line in January made the work of the spring a little shorter, and a little easier to call a success. " : "") +
            (short
              ? "A short war that ended in a clear gain is easy to read as a vindication, and there are men in the Main Military Council who are reading it so. "
              : "The Red Army has won, and the whole world has watched how long it took and what it cost. ") +
            "Stalin has called the senior commanders to the Kremlin in April to go through the lessons of the winter. Voroshilov, who is still the People's Commissar of Defence, and Timoshenko, who ended the war, have different views of what happened.",
          choices: [
            {
              label: "Reform the army: replace Voroshilov with Timoshenko, rewrite the regulations and drill the assault on fortified positions",
              advisor: { name: "Timoshenko", position: "The army has learned in the snow what its regulations and its commanders did not teach it, so the commissar who ran it that way goes, the drill is rewritten around what it met and the army is trained to fight rather than to parade." },
              historical: true,
              setFlags: { armyReformed40: true },
              impact: { manpower: 1, fuel: 0, initiative: 1 },
              next: "plan40",
              outcome:
                "What happened. Timoshenko replaced Voroshilov as People's Commissar of Defence in May 1940. The ranks of general and admiral were brought back that month, drill and training were rewritten around what the army had met in Finland, and in August the political officer's dual command was ended in favour of one commander. It did not make good the loss of the officers shot in 1937 and 1938, which was the largest part of the army's weakness, but it was a start, and it was made in the spring, not after 22 June.",
            },
            {
              label: "Explain the winter away: the terrain and the cold are to blame, and the army and its commissar stay as they are",
              advisor: { name: "Voroshilov", position: "The Finns had the forest and the snow, and the army still broke the line, so the army is sound and what it needs is more of what it has." },
              setFlags: { armyReformed40: false, readiness: (flags.readiness || 0) - 1 },
              impact: { manpower: 0, fuel: 0, initiative: -1 },
              next: "plan40",
              outcome:
                "Speculative. The meeting hears Voroshilov out, and the army's published account of the war is that it overcame a fortified line in winter against a stubborn enemy. Voroshilov stays as he is, and the regulations stay with him. The army that goes into the next war is the army that went into this one, with Finland's lessons filed away and the frontier moved west by the Pact.",
            },
          ],
        };
        },
        get plan40() {
          return {
          date: "AUGUST – OCTOBER 1940",
          title: "Where the Blow Will Fall",
          historicalRecord: true,
          situation:
            "France has fallen, and the German army is the only one in Europe that matters. In July the General Staff, under Shaposhnikov, revised its war plan on the assumption that the main German blow would fall north of the Pripet Marshes, towards Belorussia and Smolensk. In August Shaposhnikov left the post of Chief of the General Staff, in poor health and, by some accounts, at odds with Stalin, and Meretskov took it over. The discussions of September began from the same assumption. On 5 October Meretskov and Timoshenko take a plan on those lines to Stalin. Stalin thinks that what Hitler most wants is the grain of Ukraine and the coal of the Donbas, and the General Staff has to decide what to put in front of him. The plan as it is, or a plan that will go through." +
            (flags.armyReformed40 === false ? " The commissar who explained away the winter is still in office, and the General Staff has less to set against his opinion than it would like." : ""),
          choices: [
            {
              label: "Redraft the plan with the main weight in the south, as Stalin directs: Ukraine and the Donbas are what the Germans want most",
              advisor: { name: "Stalin", position: "The German army needs the grain and the coal and the oil, and all of them are in the south, so the strongest army is put there, and the General Staff is not to be clever about the north." },
              historical: true,
              setFlags: { plan40: "south" },
              impact: { manpower: 0, fuel: 1, initiative: 0 },
              next: "games41",
              outcome:
                "What happened. The General Staff redrafted the plan, and the version of October 1940 placed the main Soviet force in the south-west, on the Kiev side of the Pripet Marshes. Over the winter the South-Western Front became the strongest of the frontier fronts, and the Western Front, facing the German centre and the shortest road to Moscow, had less than its share. When the German blow came in June 1941, its heaviest weight was north of the marshes, where the Soviet defence had been planned to be lighter.",
            },
            {
              label: "Keep the weight in the north, as Shaposhnikov's revision holds: the road to Moscow runs through Belorussia and Smolensk",
              advisor: { name: "Shaposhnikov", position: "The German army fights where the roads, the railways and the main objectives are, which is the road from Warsaw to Smolensk and Moscow, so the greater part of the weight goes north of the marshes and the south is held with what is left." },
              setFlags: { plan40: "north", readiness: (flags.readiness || 0) + 1 },
              impact: { manpower: 0, fuel: -1, initiative: 1 },
              next: "games41",
              outcome:
                "Speculative. The General Staff puts the plan it believes in in front of Stalin, and for once he lets it stand. The main force of the western districts is placed on the Belorussian axis, with the Western Front and the Northwestern Front reinforced, and the South-Western Front is told to hold what it has. It costs the army something in the south, where a German thrust at Kiev will find less in front of it than the real army had, and it rests on an assessment that happens to be the right one.",
            },
          ],
        };
        },
        get games41() {
          return {
          date: "JANUARY 1941",
          title: "The War Games",
          historicalRecord: true,
          situation:
            "In the first days of January the senior commanders gather in Moscow for two map exercises, the first from 2 to 6 January on the north-western axis and the second from 8 to 11 January on the south-western. Zhukov commands one side, and Pavlov, who has the Western Special Military District, commands the other. Accounts disagree about which of them was said to have won. What is not in doubt is the argument that follows, about how far forward the army should stand, how deep it should be, and whether the new fortified zones near the border should be finished or the old ones behind them relied on. Within weeks Zhukov will have replaced Meretskov as Chief of the General Staff, though the sources differ on the date." +
            (flags.plan40 === "north" ? " The plan the General Staff is working to puts the weight north of the marshes, which is where Pavlov's district lies, and he knows it." : ""),
          choices: [
            {
              label: "Let the staff draw its own conclusions: the plan and the forward deployment both stay",
              advisor: { name: "Timoshenko", position: "The plan has been tested and found sound, with its faults to be mended in the field, and moving armies about in the dead of winter is a greater risk than the one it would cure." },
              historical: true,
              setFlags: { games41: "plan" },
              impact: { manpower: 0, fuel: 0, initiative: 0 },
              next: "prep41",
              outcome:
                "What happened. The games closed in the second week of January and the plan was not changed. The frontier districts went on holding the line of the new border, with the second echelon well behind them. The new fortified zones went on being built beside the old ones, which were left to be stripped of their guns. Zhukov replaced Meretskov at the General Staff that winter.",
            },
            {
              label: "Side with Pavlov: reinforce the frontier districts and finish the fortified zones near the new border",
              advisor: { name: "Pavlov", position: "A defence that gives up ground gives up the railways and the airfields in the first week, so it is better to hold the frontier with everything that can be put there." },
              setFlags: { games41: "forward", readiness: (flags.readiness || 0) - 1 },
              impact: { manpower: -1, fuel: 0, initiative: 1 },
              next: "prep41",
              outcome:
                "Speculative. The frontier districts get what they ask for. The corps that were to have stood farther back are moved up behind the border, and the new fortified zones get first call on the engineers and the concrete. A frontier that is held in strength is a bad thing to be caught outside, and the army is a good deal nearer to the German deployment areas than it was.",
            },
            {
              label: "Meet them inland: hold the border with covering forces only, and mass the armies in depth on a line behind it",
              advisor: { name: "Zhukov", position: "An army spread in a thin line at the border is surrounded in the first week, so the covering forces hold the frontier and the mass of the army stands deeper, where it can meet the German blow with its strength together." },
              setFlags: { games41: "depth", readiness: (flags.readiness || 0) + 1, suspicion: Math.min(5, (flags.suspicion || 0) + 1) },
              suspicionDelta: 1,
              impact: { manpower: 1, fuel: 0, initiative: -1 },
              next: "prep41",
              outcome:
                "Speculative. The argument that Zhukov is reported to have made in the games, that the Red Army should meet the blow slightly inland and not at the border, so as not to be surrounded there, is adopted as the plan. The frontier districts keep their covering forces on the new border, the main body of the army is massed on a line behind them, and the old fortified zones, which had been stripped of their guns, are re-armed as the line that the mass stands on. There are people in Moscow who regard giving ground on paper as the first step to giving it in the field, and it is noted who said so.",
            },
          ],
        };
        },
        get prep41() {
          return {
          date: "MARCH 1941",
          title: "The Mechanised Corps",
          historicalRecord: true,
          situation:
            "The army that is to fight Germany is in the middle of being remade. Nine mechanised corps were ordered in July 1940, and in February and March a further twenty, but there are tanks for fewer than half of them. The new T-34s and KVs are coming off the lines in hundreds, not in thousands, and the crews are still learning to drive them. At the same time the airfields in the frontier districts are being rebuilt, many of them at once, so that the air regiments are crowded on the few that are left, and the anti-aircraft guns that should protect them have not arrived. There is not enough of anything to do everything, and the General Staff has to say what comes first.",
          choices: [
            {
              label: "Carry on: form the twenty new corps and rebuild the frontier airfields together",
              advisor: { name: "Timoshenko", position: "The army will not be remade by waiting, so the new corps are formed and the airfields rebuilt in the same year, whatever it costs in the spring." },
              historical: true,
              setFlags: { prep41: "both" },
              impact: { manpower: -1, fuel: -1, initiative: 0 },
              next: "memo41",
              outcome:
                "What happened. The twenty new corps were formed on paper and in their garrisons, and fewer than half of the corps had anything like their full establishment of tanks by June 1941. Many frontier airfields were under reconstruction when the Germans attacked, and the regiments that should have been dispersed were drawn up in rows on the few that were left. The fault lay in doing everything at the same time, not in any one of the orders.",
            },
            {
              label: "Airfields and anti-aircraft guns first: finish fewer airfields, disperse the aircraft and bring the guns up before anything else",
              advisor: { name: "Vasilevsky", position: "A force that loses its air regiments on the ground on the first morning cannot use its tanks, so the aircraft are dispersed, the guns come first and the rest of the programme waits." },
              setFlags: { prep41: "air", readiness: (flags.readiness || 0) + 1 },
              impact: { manpower: 0, fuel: 0, initiative: 1 },
              next: "memo41",
              outcome:
                "Speculative. The airfield programme is cut to what can be finished and the rest is left alone, the regiments are spread over twice as many fields, and the anti-aircraft guns are given to the airfields before they go to the new corps. The new corps are formed more slowly, and in June there are fewer tanks on the frontier than there might have been. But the air regiments will be there to fly on the first morning.",
            },
            {
              label: "Double down on the tank corps: finish equipping the first nine and put every new tank into them",
              advisor: { name: "Zhukov", position: "A mechanised corps without its tanks is a collection of lorries, so the first nine are completed, the twenty are held back and every tank that comes off the line goes where it can be used." },
              setFlags: { prep41: "tanks", readiness: (flags.readiness || 0) - 1 },
              impact: { manpower: -1, fuel: -2, initiative: 1 },
              next: "memo41",
              outcome:
                "Speculative. The first nine corps get their tanks, and by June there are some of the best-equipped formations in the Red Army on the frontier. The airfield programme goes on as before, with its crowded fields and its missing guns. A tank corps is a powerful thing to have in the open on the first morning, and a bad one to leave under the German bombers.",
            },
          ],
        };
        },
        get memo41() {
          return {
          date: "MAY 1941",
          title: "The Memorandum",
          historicalRecord: true,
          situation:
            "Warnings of every kind say that the Germans will attack, and Stalin does not believe that it will happen this summer. On 15 May a draft is put before him, 'Considerations on the plan of strategic deployment of the armed forces of the Soviet Union', in the names of Zhukov and Timoshenko, in Vasilevsky's handwriting. It can be read in two ways. Read one way, it proposes forestalling the German deployment by a first strike. Read the other way, its practical core is plainer. Begin to mobilise, bring the armies of the interior districts up to the line of the Dnieper and the Western Dvina, and mass the army in one echelon instead of leaving it in the three thin ones it stands in now. The Kiev district shows why. It has nine rifle divisions in the first echelon, fifteen more in the second in deep corps, and a third, the 16th and 19th Armies, still unloading at railway stations. Against it a German group stands in a single echelon of eighteen infantry divisions, with five in reserve. The Red Army could not have struck in May in any case. The new corps have no tanks, the mobilisation plan is not complete and the second-line armies are still in the interior. In May the General Staff has begun to move armies from the interior towards the Dvina and the Dnieper, and about 800,000 reservists have been called to 'training camps'. The movements are said to have slowed as the expected date of the attack passed, and to have been taken up in earnest only in the second week of June." +
            (flags.readiness >= 2 ? " The army is better placed than the record's was, and the arguments for waiting and for striking are both a good deal stronger for it." : flags.readiness <= -1 ? " The army is worse placed than the real one was, and the plan in front of you is a plan for an army that is not there." : ""),
          choices: [
            {
              label: "Reject the first strike, but move the second-line armies up to the Dvina and the Dnieper by degrees, and say nothing",
              advisor: { name: "Molotov", position: "Nothing is to be done that Berlin can call a provocation, so the armies move behind the screen of the frontier districts and the Foreign Ministry says that all is well." },
              historical: true,
              setFlags: { memo41: "quiet" },
              impact: { manpower: 0, fuel: -1, initiative: 0 },
              next: "border41",
              outcome:
                "What happened. Stalin did not approve the memorandum, and nothing of it was carried out. The movement of the second-line armies began in mid-May, slowed, and was taken up again only in June, so that most of them were still on trains or in their assembly areas on 22 June. The frontier districts were told again to avoid anything that Berlin could call a provocation, and on 14 June TASS announced that rumours of a coming war were without foundation.",
            },
            {
              label: "Mobilise now: call up the reserves, bring the interior armies to the Dnieper and the Dvina at once, and mass the army in a single echelon",
              advisor: { name: "Zhukov", position: "The army stands in three thin echelons against a single German blow, so the districts of the interior are mobilised now and their armies brought up to the Dnieper and the Dvina, and the whole is massed in one place where it can meet the blow together." },
              setFlags: { memo41: "mass", suspicion: Math.min(5, (flags.suspicion || 0) + 1) },
              suspicionDelta: 1,
              impact: { manpower: -1, fuel: -2, initiative: 1 },
              next: "border41",
              concealRoll: true,
              uncertain: [
                {
                  weight: modWeight(55, meters.initiative),
                  title: "The line is manned in time",
                  setFlags: { memo41: "mass", readiness: (flags.readiness || 0) + 1 + (flags.games41 === "depth" ? 1 : 0) },
                  impact: { manpower: -1, fuel: -2, initiative: 2 },
                  outcome:
                    "Speculative. Stalin lets the mobilisation run, and the movements of mid-May are not stopped when the date of the attack passes. By the third week of June the armies of the Moscow, Volga and Leningrad districts are on the Dnieper and the Dvina, with the frontier armies falling back onto them, and the army that meets the blow is one mass and not three thin lines. It has used up a great deal of fuel and rolling stock to get there, and the staff has a name for what Berlin may make of it. Where the army has already been told to meet the enemy inland, the plan and the movement fit together.",
                },
                {
                  weight: 100 - modWeight(55, meters.initiative),
                  title: "Stopped halfway",
                  setFlags: { memo41: "mass", readiness: flags.readiness || 0 },
                  impact: { manpower: -1, fuel: -2, initiative: 0 },
                  outcome:
                    "Speculative. Stalin stops it. The mobilisation is a provocation that will give Berlin the pretext it is looking for, he says, and the armies that were on the move halt where they are, strung out along the railways between the interior and the border. They take it up again in June, when it is too late to finish. It is much what the record's army had, with the fuel spent on a movement that did not reach its end.",
                },
              ],
            },
            {
              label: "Do nothing: no troop movements, no warning to the frontier districts and no change to the plan",
              advisor: { name: "Stalin", position: "The Germans are not ready to fight on two fronts, and any movement that Berlin sees is the pretext it is looking for, so the Red Army waits in its places." },
              setFlags: { memo41: "nothing", readiness: (flags.readiness || 0) - 1 },
              // No call-up, so no men gained by it (round 25 review: this beat the first strike by more than four points).
              impact: { manpower: 0, fuel: 0, initiative: -1 },
              next: "border41",
              outcome:
                "Speculative. The armies in the interior stay where they are, the reservists stay at home and the frontier districts go on as they were. It is the policy that Stalin would have preferred if he had been left to himself, and there is a good deal to be said for it if the Germans do not attack in June. If they do, the army has lost the weeks that the movements of May and June bought.",
            },
            {
              label: "Adopt the memorandum as a plan to strike first: forestall the German deployment, with the armies in forward assembly areas",
              advisor: { name: "Zhukov", position: "The Germans are concentrating, and an army that waits to be struck while it is still deploying will be struck in pieces, so the Red Army has to get its blow in first, as soon as it is ready." },
              setFlags: { memo41: "forestall" },
              impact: { manpower: -1, fuel: -1, initiative: 1 },
              next: "border41",
              concealRoll: true,
              uncertain: [
                {
                  weight: modWeight(25, meters.initiative),
                  title: "Alert, but forward",
                  setFlags: { memo41: "forestall", readiness: (flags.readiness || 0) + 1 },
                  impact: { manpower: -1, fuel: -1, initiative: 2 },
                  outcome:
                    "Speculative. The plan is not given up and not carried out. The armies are brought up to the frontier under the cover of training, and when the Germans attack they find them awake and in their places, not yet in a position to strike but not caught asleep either. They are a good deal nearer the German guns than the defence would have put them.",
                },
                {
                  weight: 100 - modWeight(25, meters.initiative),
                  title: "Caught in their assembly areas",
                  setFlags: { memo41: "caught", readiness: (flags.readiness || 0) - 2 },
                  impact: { manpower: -2, fuel: -1, initiative: -2 },
                  outcome:
                    "Speculative. The armies are moved up to the frontier in the formations of an offensive, which a defence does not use, with their supplies in the rear and their commanders waiting for an order to attack that will not now be given. The Red Army was not ready to strike in June, as the memorandum itself admitted, and the German attack finds it halfway between the two postures and fit for neither.",
                },
              ],
            },
          ],
        };
        },
        get border41() {
          // The readiness the prelude left (flags.readiness, -7 to +4; 0 for a command that took the record's orders every time or that begins here).
          const rd = flags.readiness || 0;
          const edge = rd >= 3 ? 2 : rd >= 1 ? 1 : rd <= -3 ? -2 : rd <= -1 ? -1 : 0;
          return {
          date: "JUNE 1941",
          title: "The Border Collapses",
          historicalRecord: true,
          situation:
            "Operation Barbarossa has struck along the entire frontier with a violence Soviet intelligence assessments insisted was still months away. Whole air regiments are destroyed on the ground in the opening hours; forward armies, deployed close to the border under the doctrine of meeting any attack on enemy soil, are being encircled faster than Stavka can confirm the reports. Stalin has not been seen in public for two days. The apparatus is, for a moment, functioning without its centre.\n\nThe choice in front of you has nothing to do with cleverness. It is whether the forward-deployed armies fight where they stand, or whether what can still move, moves east before the encirclements close." +
            (flags.legacyGermanOpening === "westCommitted"
              ? "\n\n[Grand Campaign] Berlin spent real effort preparing a cross-Channel invasion that never came before turning fully east. Nobody here can see that delay or take credit for it, but it means the divisions now pouring over the frontier are not quite the force they might have been."
              : flags.legacyGermanOpening === "eastPriority"
              ? "\n\n[Grand Campaign] History will note that Berlin abandoned any real pretence of finishing Britain months ago and committed everything to this instead, which may be why the forward armies are vanishing from the map faster than the reports can be confirmed."
              : "") +
            (flags.forkBarbarossaDelay
              ? " Fragmentary reports from the frontier commands describe some German formations still arriving even now, hours into the attack, if accurate, the opening blow may not have landed with its full intended weight."
              : "") +
            (rd >= 3
              ? " This morning the Red Army stands less badly than it has any right to. Over the winter and spring this command's decisions have put the weight where the German blow is coming, spread the aircraft and brought the second line up; the blow still falls, and falls hard, but the commands that receive it are awake, and some of the first reports say that the Germans did not find what they expected."
              : rd >= 1
              ? " The frontier is not entirely asleep. Some of what the General Staff did over the winter and spring is in place, and a few of the commands that receive the first blow had been told to expect it, but the directive of the small hours reaches most of them too late."
              : rd <= -3
              ? " The army is caught in the worst of its postures, halfway between a defence and an attack, with its commands waiting for orders that will not come in time."
              : rd <= -1
              ? " The army is worse placed than the record's was. The frontier armies are in the wrong places in the wrong formations, the aircraft are packed on their fields and the second line is on the railways."
              : ""),
          choices: [
            {
              label: "Hold every position: no retreat without Moscow's explicit order",
              advisor: { name: "Stalin", position: "Not one step back, because an army that retreats without orders has decided its own defeat." },
              historical: true,
              setFlags: { border41: "hold" },
              impact: { manpower: -2 + (edge >= 2 ? 1 : edge <= -2 ? -1 : 0), fuel: 0, initiative: edge > 0 ? 1 : edge < 0 ? -1 : 0 },
              next: "brodyCounterstroke41",
              outcome:
                "Order No. 227 was still a year away, but its spirit already ruled in June 1941. The forward armies held rigid lines and were encircled whole, and the Białystok–Minsk pocket alone cost some 300,000 men in the first weeks of the war. The doctrine behind this catastrophe came out of the purges. The officers who might have argued for an elastic defence had, out of all proportion, already been shot.",
            },
            {
              label: "Order a fighting withdrawal: trade ground for the army's survival",
              advisor: { name: "Zhukov", position: "Territory can be recovered and an army encircled in the first week cannot, so let them advance into space, the one thing that is not short." },
              setFlags: { border41: "withdraw", suspicion: Math.min(5, (flags.suspicion || 0) + 1) },
              suspicionDelta: 1,
              impact: { manpower: 1, fuel: 0, initiative: -1 },
              next: "brodyCounterstroke41",
                            outcome:
                "Not what happened. Stalin's first instinct ran the other way, and few commanders who argued for this in June 1941 survived. An earlier, more disciplined withdrawal preserves meaningfully more of the pre-war army, at the direct cost of ceding territory and industrial capacity faster than the historical retreat did. The trade of men against ground opens here at its most extreme.",
              uncertain: flags.hardMode
                ? [
                    {
                      weight: 94,
                      title: "The order stands unquestioned",
                      impact: { manpower: 1, fuel: 0, initiative: -1 },
                      next: "brodyCounterstroke41",
                      outcome:
                        "Not what happened. Stalin's first instinct ran the other way, and few commanders who argued for this in June 1941 survived. An earlier, more disciplined withdrawal preserves meaningfully more of the pre-war army, at the direct cost of ceding territory and industrial capacity faster than the historical retreat did. The trade of men against ground opens here at its most extreme.",
                    },
                    {
                      weight: 6,
                      title: "Reprimanded",
                      favor: -1,
                      impact: { manpower: 0, fuel: 0, initiative: -1 },
                      next: "brodyCounterstroke41",
                      outcome:
                        "A car is waiting outside headquarters before the order has even finished being transmitted down the line, but the war's first week buys a rare mercy an identical order later would not. There is no established record yet to weigh it against. The reprimand is formal and written, not fatal. Ordering a withdrawal in June 1941 reads, to the men who report on this sort of thing, as the defeatism the standing order exists to punish, and it will be remembered, the next time this decision comes up again.",
                    },
                  ]
                : undefined,
            },
          ],
        };
        },
        // Round 24 (Craig: "more branching early on in the Soviet campaign ... a better counterattack
        // against Germany, driving them further back much quicker"). The first year of this campaign used
        // to be one line: every early choice rejoined the next node at once. brodyCounterstroke41, yelnya41,
        // winterGeneral42 and kharkov42 are the real decisions of June 1941 to May 1942 that the campaign
        // left out, and what the player chooses in them is read later: as the odds of the Vyazma pocket
        // (rzhevVyazma42), and in the situation reports, so nothing is a hidden bonus. Facts checked
        // 2026-10-06 against Wikipedia (Battle of Brody (1941), Yelnya offensive, Rzhev-Vyazma strategic
        // offensive operation, Second Battle of Kharkov); the figures quoted are theirs.
        get brodyCounterstroke41() {
          return {
          date: "JUNE 23–30, 1941",
          title: "Six Mechanised Corps",
          historicalRecord: true,
          situation:
            "Directive No. 3, sent on the night of 22 June, orders the Southwestern Front to stop being surprised and counterattack. The 5th and 6th Armies are to strike concentrically towards Lublin with at least five mechanised corps and the front's aircraft, destroy the German group advancing from Vladimir-Volynsky, and take the Lublin area by the end of 24 June. The plans say the means exist. Six mechanised corps, the 4th, 8th, 9th, 15th, 19th and 22nd, have some 3,500 tanks between them, 443 of them the new T-34s and KVs, against about 750 in Kleist's First Panzer Group. On the ground the corps are scattered across the front's rear, short of trucks, fuel and shells, and will have to march to the fight under German aircraft while orders pass over the civilian telephone network. Zhukov has arrived from Moscow and wants every corps in at once. Kirponos, who commands the front, wants them pulled together before they fight." +
            (flags.border41 === "withdraw"
              ? " The army that withdrew from the frontier rather than hold it is in better order than the one the directive was written for, and the directive does not know it."
              : "") +
            (flags.hardMode && (flags.suspicion || 0) >= 1
              ? " The special section's man at the front's headquarters is watching how the argument between the two generals goes, and which of them is later said to have been right."
              : ""),
          choices: [
            {
              label: "Throw all six corps in at once, as the directive orders: converge on the German salient",
              advisor: { name: "Zhukov", position: "Every day the panzers are left alone they take another hundred kilometres of the country, so the blow goes in tomorrow with whatever has arrived." },
              historical: true,
              setFlags: { brody41: "counterattack" },
              impact: { manpower: -2, fuel: -2, initiative: 1 },
              next: "smolensk41",
              // Round 25 (Craig's item 9). Dubno-Lutsk-Brody, 23-30 June 1941. Facts checked 2026-10-08 (Wikipedia, Battle
              // of Brody (1941), copied from its tables): the Southwestern Front (Kirponos; chief of staff Purkayev) had six
              // mechanized corps, the 4th (Vlasov; only its 8th Tank Division took part, with about 300 tanks), 8th
              // (Ryabyshev, 899 tanks), 9th (Rokossovsky, 316 tanks and no T-34s or KVs), 15th (Karpezo, 749), 19th
              // (Feklenko, 453) and 22nd (Kondrusev, 712), 3,429 tanks in all and 443 of them T-34s and KVs, against the
              // 728 tanks of Kleist's First Panzer Group (III Panzer Corps, XXXXVIII Panzer Corps, XIV Panzer Corps);
              // Directive No. 3 ordered the 5th and 6th Armies to strike concentrically toward Lublin with at least five
              // mechanized corps and the front's aviation; Zhukov arrived on 22 June to see it done; the start was put
              // back six hours to 04:00 on 24 June; the corps went in piecemeal, short of fuel, ammunition and trucks,
              // many divisions "motorized in name only", with orders passing over the civilian telephone and telegraph
              // network, which German sappers and aircraft cut; Rokossovsky commandeered 200 trucks and put much of his
              // infantry on his tanks; the Southwestern Front's aircraft flew 523 sorties on 22-24 June, while the
              // Luftwaffe shot down 24 SB bombers on the first day and was credited with destroying some 201 Soviet tanks
              // in the area; the 11th Panzer Division had advanced 40 miles by 23 June; Popel's group of the 8th
              // Mechanized Corps took Dubno on 27 June, "the most successful Soviet action of the battle"; Kirponos
              // ordered a halt and a retreat and Zhukov had the order countermanded; the 19th Mechanized Corps was down to
              // 32 of its 453 tanks by 29 June, and by 7 July the 15th had 9 per cent of its tanks and the 8th 5 per cent.
              keyBattleSubgame: {
                id: "brodyCounterstroke41",
                title: "Order of Battle: Dubno, Lutsk, Brody",
                flavor:
                  "Directive No. 3 orders the Southwestern Front to counterattack on the second day of the war. On paper the front has six mechanised corps and about 3,400 tanks against some 750 in Kleist's group, and in the field almost none of them is where it is wanted. They are strung out across the rear, short of trucks, fuel and shells, and each has a long march under German aircraft to a battle that is already moving past it. Zhukov has come from Moscow to see the order carried out. Kirponos, who commands the front, has the order in his hand and doubts it can be done. The front has to decide how thinly to spread the blow between the tanks of the mechanised corps, the infantry that has to go in beside them, the few aircraft the front has left, and getting orders to the corps over a telephone network the Germans are cutting.",
                categories: [
                  { id: "armour", name: "Mechanised Corps", meter: "fuel", strand: "steel" },
                  { id: "infantry", name: "Infantry & Rifle Corps", meter: "manpower" },
                  { id: "air", name: "Frontal Aviation", meter: "fuel", strand: "oil" },
                  { id: "signals", name: "Orders & Signals", meter: "initiative" },
                ],
                // The tanks are the weight of the blow, though few are modern; the infantry and the orders come next,
                // the second equal to the first in importance; aviation lowest, most of it destroyed on the ground.
                effectiveness: { armour: 2.6, infantry: 2.0, air: 1.7, signals: 2.0 },
                orderOfBattle: {
                  armour: {
                    units: [
                      "Six mechanised corps: the 4th (Vlasov), 8th (Ryabyshev), 9th (Rokossovsky), 15th (Karpezo), 19th (Feklenko) and 22nd (Kondrusev)",
                      "3,429 tanks on paper, 443 of them T-34s and KVs; the 9th Corps had none. Kleist's First Panzer Group had 728 tanks",
                    ],
                    real: "The corps went in from 24 June, a few at a time, short of fuel and ammunition. The 19th Corps was down to 32 of its 453 tanks by the 29th, and by 7 July the 15th had 9 per cent of its tanks and the 8th 5 per cent.",
                  },
                  infantry: {
                    units: [
                      "The infantry of the 5th Army in the north and the 6th Army in the south, who were to strike with the mechanised corps",
                      "The motorised infantry of the corps' own divisions, \"motorised in name only\" with only part of their transport",
                    ],
                    real: "Many infantry walked to the fight. Rokossovsky commandeered 200 trucks and put much of his infantry on his tanks.",
                  },
                  air: {
                    units: [
                      "The air forces of the Southwestern Front, most of them caught on the ground on 22 June",
                      "Against them the Luftwaffe's Fliegerkorps IV and its fighter wing JG 3",
                    ],
                    real: "The front's aircraft flew 523 sorties between 22 and 24 June. The Luftwaffe shot down 24 SB bombers on the first day and was credited with destroying some 201 Soviet tanks in the area.",
                  },
                  signals: {
                    units: [
                      "The front staff under General Kirponos, with General Purkayev as chief of staff",
                      "Zhukov, sent from Moscow on 22 June to see Directive No. 3 carried out",
                    ],
                    real: "Orders passed over the civilian telephone and telegraph network, which German sappers and aircraft cut. The start was put back six hours to 04:00 on 24 June, and the 15th Corps spent the battle moving chaotically on inconsistent orders. On 27 June Zhukov had Kirponos's order to halt and retreat countermanded.",
                  },
                },
                // Round 23: orders from above in the campaign's hard mode (modeled, not documented).
                hardRule: { text: "Directive No. 3 stands as written. The corps are to strike for Lublin, and Moscow has overruled the front commander's request to concentrate them first.", lockApproach: "strikeForLublin" },
                conditions: "High summer on the plains of western Ukraine, with dust, thin cover and German aircraft over every road, and marches of many hours to reach the battle.",
                terrainModifiers: { air: 0.9 },
                terrainNotes: { air: "German fighters over every airfield and road" },
                attrition: [
                  { category: "armour", atLeast: 3, meter: "fuel", delta: -1, reason: "Tanks run dry far from their depots" },
                ],
                // Field decision: the day Kirponos ordered a halt. Facts: on 27 June, after Popel's group took Dubno,
                // Kirponos feared the German attack would outflank the southern group and ordered a halt and a
                // retreat; Zhukov had the order countermanded. The three answers are the real options before the
                // front on that day; the payoff against each German setup is modeled.
                decisions: [
                  {
                    id: "theFourthDay",
                    time: "1830",
                    title: "The fourth day",
                    prompt: "One group has taken Dubno and cut the German spearhead's supply line, and the Germans are bringing up the infantry divisions behind their tanks. Kirponos fears that the same German thrust will outflank the southern group, and wants to halt and fall back. Zhukov wants the attack renewed.",
                    options: [
                      {
                        id: "renewTheAttack",
                        name: "Renew the attack at once",
                        note: "Presses a thin German screen, and spends tanks that have little fuel left.",
                        bonus: 0,
                        bonusByPosture: { antiTankScreen: 4, panzersPastLine: -2, luftwaffeOverhead: -4 },
                        reportLine: "The order to renew the attack goes to the corps, and the tanks that can move go forward again.",
                      },
                      {
                        id: "haltAndRegroup",
                        name: "Halt and pull the corps together",
                        note: "Saves what is left of the armour, and costs Initiative while the Germans move on.",
                        bonus: 0,
                        bonusByPosture: { luftwaffeOverhead: 2, panzersPastLine: 2, antiTankScreen: -3 },
                        meters: { initiative: -1 },
                        costReason: "A halt while the Germans keep moving",
                        reportLine: "The corps halt where they stand and begin to draw back towards each other.",
                      },
                      {
                        id: "infantryFirst",
                        name: "Put the rifle corps in ahead of the tanks",
                        note: "Slow, and keeps the armour out of the German guns, but the infantry are far from the fight.",
                        bonus: 0,
                        bonusByPosture: { luftwaffeOverhead: 1, antiTankScreen: 0, panzersPastLine: -3 },
                        reportLine: "The rifle divisions are ordered forward on foot to take the lead.",
                      },
                    ],
                  },
                ],
                categoryContext: {
                  armour:
                    "The mechanised corps are the blow the directive was written for. Most of the tanks are old, a few are the new T-34s and KVs that the Germans have no answer to, and all of them need fuel they may not have. Each commitment here puts more of the armoured strength into the first attack.",
                  infantry:
                    "The rifle divisions and the infantry of the corps are the other half of the blow, and they have to walk. Each commitment here puts more of them in beside the tanks, to hold what the tanks take and to cover their flanks.",
                  air:
                    "The front's aircraft were caught on the ground on the first morning, and what is left flies in small numbers against fighters that are everywhere. Each commitment here puts more of them over the corps' line of march.",
                  signals:
                    "The corps are scattered, and the front's orders reach them over a telephone network the Germans are cutting. Each commitment here puts more staff officers and liaison cars on the roads to the corps, to get them to the right place at the right time.",
                },
                flashups: {
                  armour: [
                    "A column of BT tanks halts on the road, its tanks dry, and waits for fuel that does not come.",
                    "A T-34 comes out of the corn with its hull covered in dust and fires on a German column.",
                    "A regiment of tanks attacks across open fields in extended order.",
                    "A tank crew destroys its tank when the last of the fuel is gone.",
                    "The KVs of a corps move forward through a village, and a German anti-tank gun fires at them without effect.",
                  ],
                  infantry: [
                    "A rifle regiment marches along the road towards the sound of the guns.",
                    "Infantry ride forward on the decks of the tanks.",
                    "A battalion digs in on a rise beside the road, and the tanks pass through it.",
                    "A column of trucks, commandeered on the road, unloads a rifle company.",
                    "A division arrives at the start line half an hour after the tanks have gone.",
                  ],
                  air: [
                    "A flight of SB bombers goes over low and drops its bombs on a German column.",
                    "German fighters dive on a Soviet airfield and the aircraft on it burn.",
                    "A Soviet fighter regiment lands on a field beside the road.",
                    "Bombers fly north to attack the bridges, and not all come back.",
                    "A Soviet fighter pilot reports no German aircraft in the sky for an hour.",
                  ],
                  signals: [
                    "A staff car drives down a road full of tanks with an order for a corps commander.",
                    "A telephone line is cut, and a corps commander is without orders for hours.",
                    "A new order reaches a corps while it is already on the road towards a different objective.",
                    "A liaison officer on a motorcycle finds a division headquarters in a wood.",
                    "The staff plot the German thrust on the map and find it is ten miles further than the last report.",
                  ],
                },
                reportTimes: { open: "0300", contact: "0600", cats: ["0800", "1100", "1400", "1700"], reserve: "1900", counter: "2100" },
                idleLines: {
                  armour: [
                    "The tank corps are not committed. They stay in their assembly areas while others march.",
                    "No more armour goes forward, and the attack goes in with what was already on the road.",
                  ],
                  infantry: [
                    "The infantry are left behind on the line of the border, and the tanks go forward without them.",
                    "No rifle division is ordered forward to the fight, and the tanks are on their own in the open.",
                  ],
                  air: [
                    "No aircraft are sent over the corps' line of march. The tanks go forward under whatever cover the sky gives them.",
                    "The front's aviation is held on the ground, and the roads are open to the Germans.",
                  ],
                  signals: [
                    "No extra staff officers go to the corps. The orders reach them when the telephones allow.",
                    "The front's staff sends the directive and waits for reports, and the corps move as their commanders see fit.",
                  ],
                },
                verdicts: ["The Panzers Are Stopped at Dubno", "Six Corps, Beaten One by One"],
                verdictGrades: {
                  clean: "The corps, the infantry, the aircraft and the orders worked together, and the German spearhead was cut off and held at the Styr.",
                  costly: "The counterattack stops the German spearhead, but the corps that did it are worn down to a fraction of their strength.",
                  marginal: "The counterattack takes some ground and no more. The corps are not destroyed, and the Germans lose a few days.",
                  total: "The corps arrive piecemeal and are destroyed one after another, and the Germans lose hardly any time.",
                },
                counterattack: {
                  category: "armour",
                  severity: { panzersPastLine: 2, luftwaffeOverhead: 1, antiTankScreen: 0 },
                  warn: {
                    1: "German panzers are turning on the flank of the leading corps.",
                    2: "The German panzer divisions are swinging round in strength to meet the Soviet tanks on the open plain.",
                  },
                  results: {
                    repulsed: "The German counterattack on the flank is beaten off, and the corps keep their line.",
                    heldAtCost: "The flank holds against the German tanks, at a heavy cost in tanks and men.",
                    broke: "The German tanks break into the flank of the leading corps, and the Soviet tanks have to turn and fight in the open.",
                    gaveGround: "The leading corps pulls back from the flank rather than meet the German tanks on open ground.",
                  },
                },
              },
              uncertain: [
                {
                  weight: modWeight(20, meters.initiative),
                  title: "The panzers are stopped at Dubno",
                  setFlags: { brodyResult: "blow" },
                  impact: { manpower: -2, fuel: -2, initiative: 2 },
                  outcome:
                    "Speculative. For once the corps arrive near enough together to count. The group that took Dubno in the real battle is joined there by the corps on either side of it, the panzer division it cut off is made to turn about, and the German advance towards Kiev is held on the Styr for some days. It is the biggest tank battle of the war's first week, fought as a battle and not as a series of ambushes. It ends as the real one did, in the wreck of the corps that fought it, because an obsolete tank park cannot hold out against a modern one for long. But it buys what the real counterattack could not, which is days, and the officers who fought it now know how to run a mechanised corps.",
                },
                {
                  weight: 100 - modWeight(20, meters.initiative),
                  title: "Six corps, beaten one by one",
                  impact: { manpower: -2, fuel: -2, initiative: 1 },
                  outcome:
                    "What happened. The corps went in from 24 June, a few at a time as each arrived, short of fuel and ammunition, without air cover and with commanders who could not reach one another. The German tank groups took them one after another. The 19th Mechanised Corps was down to 32 of its 453 tanks by the 29th, and by 7 July the 15th had 9 per cent of its tanks and the 8th 5 per cent. One group did reach the rear of the German 11th Panzer Division and took Dubno on 27 June, and had nothing left to exploit it with. The counterattack delayed Kleist only briefly, and the Southwestern Front lost most of the armour it would have needed in September.",
                },
              ],
            },
            {
              label: "Wait two days, bring the corps together with their fuel and shells, and strike on one axis at Rovno",
              advisor: { name: "Kirponos", position: "Six corps thrown in over a week are six corps beaten one at a time, while two days to concentrate them with their fuel is the price of one blow that does reach the other side." },
              setFlags: { brody41: "concentrate", suspicion: Math.min(5, (flags.suspicion || 0) + 1) },
              suspicionDelta: 1,
              impact: { manpower: -1, fuel: -1, initiative: 0 },
              next: "smolensk41",
              concealRoll: true,
              uncertain: [
                {
                  weight: modWeight(40, meters.initiative),
                  title: "The blow lands as one",
                  setFlags: { brodyResult: "blow" },
                  impact: { manpower: -1, fuel: -1, initiative: 2 },
                  outcome:
                    "Speculative. Held back for two days and thrown in together, the corps that reach the start line arrive with their fuel and most of their shells and hit the flank of Kleist's column in one weight. It is the biggest tank battle of the war's first week fought as a battle instead of a series of ambushes. German columns are cut, a panzer division is made to turn about, and the advance towards Kiev is held for some days. The corps are still wrecked by the end of it, an obsolete tank park does not survive contact with a modern one, but they have bought something worth the price, and the officers who fought it know how to run a mechanised corps now.",
                },
                {
                  weight: 100 - modWeight(40, meters.initiative),
                  title: "The Germans move first",
                  setFlags: { brodyResult: "caught" },
                  impact: { manpower: -2, fuel: -2, initiative: -1 },
                  outcome:
                    "Speculative. The two days are the two days the Luftwaffe needed. The corps, assembling in the open with their trucks and fuel columns, are found from the air and hit before they can strike, and Kleist's panzers advance past the start line while the blow is still being gathered. Then comes the real battle without even the delay it bought, the same corps caught in worse order on worse ground. Waiting was the argument for a stronger blow; it was not an argument against an enemy who did not wait.",
                },
              ],
            },
            {
              label: "Break contact: pull the corps back to the old frontier fortifications and keep the armour",
              advisor: { name: "Rokossovsky", position: "A mechanised corps that marches two hundred kilometres under German aircraft arrives a corps in name only, and he would rather keep it whole behind a line it can hold." },
              setFlags: { brody41: "withdraw", armourBanked41: true, suspicion: Math.min(5, (flags.suspicion || 0) + 1) },
              suspicionDelta: 1,
              impact: { manpower: 1, fuel: 1, initiative: -2 },
              next: "smolensk41",
              outcome:
                "Speculative, and an order that disobeys a directive from Moscow in its first week. The corps are pulled back to the fortified regions on the old frontier, at Novograd-Volynsky and Korosten, and to the line of the Dnieper behind them, giving up Brody, Lutsk and Rovno without a fight and with them any claim that the front tried to stop the panzers at the border. What is kept is most of an armoured force the real front lost in a week. The tanks are mostly obsolete, but there are a great many of them, with their crews and their repair parks. What is given is ground and the initiative. Kleist advances faster than he did, and the Southwestern Front spends the summer fighting on a line that is already behind the one it started from.",
              uncertain: flags.hardMode
                ? [
                    {
                      weight: 88,
                      title: "The order stands unquestioned",
                      impact: { manpower: 1, fuel: 1, initiative: -2 },
                      next: "smolensk41",
                      outcome:
                        "Speculative, and an order that disobeys a directive from Moscow in its first week. The corps are pulled back to the fortified regions on the old frontier and the line of the Dnieper, giving up Brody, Lutsk and Rovno without a fight. What is kept is most of an armoured force the real front lost in a week, and what is given is ground and the initiative. The war is a week old, and nobody has yet had the time to write the report that would make this a crime.",
                    },
                    {
                      weight: 12,
                      title: "Reprimanded",
                      favor: -1,
                      impact: { manpower: 0, fuel: 0, initiative: -2 },
                      next: "smolensk41",
                      outcome:
                        "The report reaches Moscow before the corps have finished moving. A withdrawal ordered in the teeth of Directive No. 3 reads, to the men who read such reports, as the defeatism the standing order exists to punish, and Pavlov, whose Western Front has already collapsed, is a warning no one needs to be told about. The reprimand is written, not fatal. The war is a week old and the armour is still where you put it. It will be remembered the next time this decision comes up.",
                    },
                  ]
                : undefined,
            },
          ],
        };
        },
        get yelnya41() {
          return {
          date: "AUGUST 30 – SEPTEMBER 8, 1941",
          title: "The Salient at Yelnya",
          historicalRecord: true,
          situation:
            "Since July the Germans have held a salient at Yelnya, a rail and road junction on the Smolensk–Moscow road some three hundred kilometres from the capital, the farthest east they have pushed on the Moscow road. Hitler has sent Guderian's panzers south towards Kiev and told Army Group Centre to hold where it stands, so the salient is held by one corps, XX Corps, with the 10th Panzer Division and the SS Das Reich beside it. Zhukov, removed as Chief of the General Staff for saying that Kiev should be given up, now commands the Reserve Front and proposes to use it to clear the salient, with the 24th and 43rd Armies and every gun Stavka can find attacking on 30 August. The argument against is that the Reserve Front is the last army Moscow has, and it is meant to dig in on the Vyazma line, not to fight a week's battle for a railway junction." +
            (flags.brody41 === "withdraw"
              ? " The armour kept back in June is, for the first time, an argument for striking. There is something to strike with."
              : flags.brody41 === "counterattack"
              ? " The armour that went into the June counterattack is gone, and the Reserve Front would have to do it with infantry and guns."
              : ""),
          choices: [
            {
              label: "Clear the salient: Zhukov's Reserve Front attacks on 30 August",
              advisor: { name: "Zhukov", position: "A German corps that is made to give up ground once learns that it can be made to, and the army that did it learns the same, which is worth more than the junction." },
              historical: true,
              setFlags: { yelnya41: "strike" },
              impact: { manpower: -1, fuel: 0, initiative: 1 },
              next: "evacuateIndustry41",
              outcome:
                "What happened. The attack began on 30 August and ran for nine days against XX Corps; by the end of it the Germans had given up the salient. It was the first substantial reverse the Wehrmacht suffered in Barbarossa, and it cost 31,853 Soviet casualties, 10,701 of them killed or missing, against some 23,000 for XX Corps over the month to 8 September. The divisions that fought it, the 100th and 127th Rifle Divisions among them, were renamed the 1st and 2nd Guards later that month, the Red Army's first Guards units. The Reserve Front came out of the battle smaller and more confident, and was still in the open when the October offensive broke over it.",
            },
            {
              label: "Leave the salient: keep the Reserve Front's armies back and build the Vyazma line",
              advisor: { name: "Shaposhnikov", position: "The Reserve Front is the one force Moscow has left, and it belongs on the line behind it, not in a month's fighting for a salient." },
              setFlags: { yelnya41: "hold" },
              impact: { manpower: 1, fuel: 0, initiative: -1 },
              next: "evacuateIndustry41",
              outcome:
                "Speculative. The Reserve Front is left to dig, and the salient is left where it is. XX Corps keeps its forward base on the Moscow road, and the Reserve Front keeps the thirty thousand men the real battle cost it. What the Red Army does not get is its first victory of the war, the one that proved to its own soldiers that a German corps could be made to give up ground, and the Guards designation that came out of it has no battle to come out of. Shaposhnikov's line is a better line for the work, and the October offensive will test it all the same.",
            },
          ],
        };
        },
        get smolensk41() {
          return {
          date: "JULY – SEPTEMBER 1941",
          title: "Smolensk and the Kiev Question",
          historicalRecord: true,
          // Round 13 (Craig, relaying player feedback): "Army Group Center's panzers turn to
          // envelop it" credited the whole pincer to one army group. Verified (Wikipedia, Battle
          // of Kiev (1941), 2026-09-24): Army Group South's own Panzer Group, under Kleist, was
          // already across the Dnieper far to the south at Kremenchuk and driving north to close
          // the other half of the ring — named here rather than folded silently into "German."
          situation:
            "The battle around Smolensk is the first real check on the German advance. It is costly and not decisive, but it buys weeks that German planning did not allow for. Further south, a whole Southwestern Front sits exposed around Kiev as German panzers close on it from two directions at once. Army Group Centre's armour has turned south to envelop it instead of pressing on to Moscow, and Army Group South's is already across the Dnieper far to the south at Kremenchuk and driving north to meet it. Zhukov has already told Stalin directly that Kiev cannot be held and should be abandoned now, before the trap closes. Stalin's response was to relieve Zhukov of his post as Chief of the General Staff on the spot." +
            (flags.border41 === "hold"
              ? " Zhukov's own argument for abandoning Kiev is the same one this command already overruled once at the border, in June, and it went no better received the second time."
              : flags.border41 === "withdraw"
              ? " This command has already conceded the principle Zhukov is now arguing for at Kiev, that ground traded early is sometimes ground saved later, even if Stalin's answer to hearing it again is the same."
              : "") +
            (flags.forkKievPush
              ? " This axis of advance is different, and Kiev is the reason. Army Group Centre's panzers never turned south to envelop the Southwestern Front. Every report has them still heading straight for Moscow, so Kiev's fate is open and not already settled."
              : "") +
            (flags.hardMode && (flags.suspicion || 0) >= 1
              ? " Something else is different this time, and it has nothing to do with Kiev. The special section's interest in this headquarters did not end at the border. Obedience was once its own protection. It no longer reads as a guarantee of anything."
              : "") +
            // Round 25 (Brody echo): only when the corps were actually thrown in together.
            (flags.brody41 === "counterattack" ? keyBattleEcho("brodyCounterstroke41", flags) : ""),
          choices: [
            {
              label: "Hold Kiev: the city does not fall without a fight",
              advisor: { name: "Stalin", position: "Kiev is not a line on a map, and abandoning it abandons the idea that any Soviet city can be defended." },
              historical: true,
              setFlags: { kiev41: "hold" },
              impact: { manpower: -3, fuel: 0, initiative: 0 },
              next: "yelnya41",
                            outcome:
                "What happened, and one of the costliest decisions of the war on either side. More than 600,000 Soviet troops were killed or captured when the Kiev pocket closed in September, the largest encirclement in military history. Zhukov's warning was exact and was overruled anyway. The southern front effectively ceases to exist as an organised force for months.",
              uncertain: flags.hardMode && (flags.suspicion || 0) >= 1
                ? [
                    {
                      weight: 100 - 6 * (flags.suspicion || 0),
                      title: "The order obeyed, the disaster survived",
                      impact: { manpower: -3, fuel: 0, initiative: 0 },
                      next: "yelnya41",
                      outcome:
                        "What happened, and one of the costliest decisions of the war on either side. More than 600,000 Soviet troops were killed or captured when the Kiev pocket closed in September, the largest encirclement in military history. Zhukov's warning was exact and was overruled anyway. This time, obedience is enough to survive being right about nothing.",
                    },
                    {
                      weight: 6 * (flags.suspicion || 0),
                      title: "Recalled",
                      setFlags: { purged: true, purgedAt: "smolensk41-obedient" },
                      impact: { manpower: 0, fuel: 0, initiative: 0 },
                      next: "END",
                      outcome:
                        "Obeying the order does not save you. Someone must answer for six hundred thousand men, and an officer already noted for one prior hesitation is a considerably more convenient answer than the strategy itself. Pavlov obeyed too, at Belostok, and was shot for the disaster his obedience helped produce. The apparatus does not need defiance to find a use for you. It needs only a disaster and a name already in the file.",
                    },
                  ]
                : undefined,
            },
            {
              label: "Withdraw the Southwestern Front now, before the encirclement closes",
              advisor: { name: "Zhukov", position: "This has been said once already, at the cost of his post, and is being said again because it is still true." },
              setFlags: { kiev41: "withdraw", suspicion: Math.min(5, (flags.suspicion || 0) + 1) },
              suspicionDelta: 1,
              impact: { manpower: 2, fuel: 0, initiative: -1 },
              next: "yelnya41",
                            outcome:
                "The option Zhukov proposed and was fired for proposing. An early withdrawal saves the bulk of the Southwestern Front's men and equipment, at the cost of Kiev itself and the political admission that Soviet territory can be voluntarily surrendered. It is, by most post-war assessments, the single clearest 'if only' of the entire eastern war's first year.",
              uncertain: flags.hardMode
                ? [
                    {
                      weight: 100 - (18 + 5 * (flags.suspicion || 0)),
                      title: "Overruled, not removed",
                      impact: { manpower: 2, fuel: 0, initiative: 0 },
                      next: "yelnya41",
                      outcome:
                        "Zhukov proposed this and was dismissed for proposing it, and this time being right lands you only where it landed Zhukov. You lose authority over this decision and are overruled, but you are still at the table. An early withdrawal saves the bulk of the Southwestern Front's men and equipment, at the cost of Kiev itself and the political admission that Soviet territory can be voluntarily surrendered.",
                    },
                    {
                      weight: 18 + 5 * (flags.suspicion || 0),
                      title: "Recalled",
                      setFlags: { purged: true, purgedAt: "smolensk41" },
                      impact: { manpower: 0, fuel: 0, initiative: 0 },
                      next: "END",
                      outcome:
                        "Zhukov himself was only relieved of his post for making this same argument. It was a demotion, not a disappearance. You are not treated so gently. Advising the voluntary surrender of a city bearing the name it bears, however sound the reasoning, is not a position the political apparatus of September 1941 is prepared to hear twice from the same officer.",
                    },
                  ]
                : undefined,
            },
          ],
        };
        },
        get industrialShortfall42() {
          return {
          date: "LATE 1941",
          title: "The Shortfall in the Urals",
          historicalRecord: false,
          situation:
            "The choice to keep rail capacity for the front this autumn is already showing its cost. Fewer machine tools reached the Urals than the real evacuation moved, and the replacement tanks and shells the front needs through the winter and into next year will arrive in smaller numbers than they should. Stavka's planners are now working out how to spread a shortage that doesn't go away just because the front held today.",
          choices: [
            {
              label: "Spread what's available thin: every front gets something rather than some fronts getting enough",
              advisor: { name: "Voznesensky", position: "A rifle division with half its guns is still a rifle division, and one with none is a rumour, so spread it." },
              historical: false,
              setFlags: { industrialShortfall42: "spread" },
              impact: { manpower: 1, fuel: 0, initiative: 0 },
              next: "leningrad41",
              outcome:
                "It is a fair answer to a real shortage. No single front is left with nothing, but none gets what the fully evacuated industry of the real war would have supplied either. Every unit fights under strength through the winter. It is survivable, broadly, but it is a drag on the numbers that the fuller evacuation never had to carry.",
            },
            {
              label: "Concentrate what's available: fully equip fewer divisions rather than under-equip many",
              advisor: { name: "Zhukov", position: "Three divisions that can really attack are worth more than nine that can only apologise for existing, so give him the full ones." },
              setFlags: { industrialShortfall42: "concentrate" },
              impact: { manpower: -1, fuel: 1, initiative: 0 },
              next: "leningrad41",
              outcome:
                "This is the harder choice. Fewer divisions are brought up to real full strength and made fit for offensive action, while the rest make do with much less. It is a defensible use of a real shortage, better one hammer than several sticks, at the acknowledged cost of leaving whole sectors of the front thinner than the fuller evacuation would have left them.",
            },
          ],
          };
        },

        get leningrad41() {
          return {
          date: "SEPTEMBER 1941",
          title: "The Siege of Leningrad",
          historicalRecord: true,
          situation:
            "German and Finnish forces have closed the ring around Leningrad, cutting every land route into the city. Hitler's directive is explicit. Leningrad is not to be taken by storm but starved and levelled, denying its population even the option of surrender. Some 2.5 million civilians remain inside alongside the garrison. The only way in or out is across Lake Ladoga. It will not carry an ice road until the winter turns hard, and until then the boats cannot come close to feeding the city." +
            (flags.forkBarbarossaDelay
              ? " The uneven opening on the frontier in June is still being felt this late in the year. Whatever it cost the first German advance, it has plainly loosened nothing on this siege line."
              : "") +
            (flags.hardMode && (flags.suspicion || 0) >= 1
              ? " The file on this headquarters has not closed. If anything it has thickened, and a command that has already drawn one look from the special section learns to read every subsequent order as a test, whether or not it was meant as one."
              : ""),
          choices: [
            {
              label: "Hold the city at all costs: no evacuation, no surrender",
              advisor: { name: "Zhdanov", position: "Leningrad does not surrender, and whatever the winter costs, it costs the enemy an army that is not in front of Moscow." },
              historical: true,
              setFlags: { leningrad41: "hold" },
              impact: { manpower: 0, fuel: -1, initiative: 0 },
              next: flags.kiev41 === "withdraw" ? "moscowVyazma41" : "moscowPanic41", // round 13: see moscowVyazma41's own comment
                            outcome:
                "The city held through 872 days of siege. The first winter alone is thought to have killed several hundred thousand civilians from cold and hunger, part of a total death toll for the siege that historians put between 800,000 and over a million. It was the deadliest siege in history, and most of its dead were civilians. The city never fell, and it held down Army Group North for the rest of the war, a force that never reinforced the drive on Moscow.",
              uncertain: flags.hardMode && (flags.suspicion || 0) >= 1
                ? [
                    {
                      weight: 100 - 5 * (flags.suspicion || 0),
                      title: "The order obeyed, no further attention drawn",
                      impact: { manpower: 0, fuel: -1, initiative: 0 },
                      next: flags.kiev41 === "withdraw" ? "moscowVyazma41" : "moscowPanic41", // round 13: see moscowVyazma41's own comment
                      outcome:
                        "The city held through 872 days of siege, at a civilian cost historians place between 800,000 and over a million. This order, at least, is followed to the letter, and the letter is enough, for now.",
                    },
                    {
                      weight: 5 * (flags.suspicion || 0),
                      title: "Recalled",
                      setFlags: { purged: true, purgedAt: "leningrad41-obedient" },
                      impact: { manpower: 0, fuel: 0, initiative: 0 },
                      next: "END",
                      outcome:
                        "The order was followed as written, and it makes no difference. A headquarters already flagged once does not get the benefit of the doubt on the second occasion, whatever it did. The file wants a pattern, and a command that hesitated at the border and now oversees a siege killing hundreds of thousands supplies one, regardless of which orders were whose.",
                    },
                  ]
                : undefined,
            },
            {
              label: "Prioritise evacuation across Lake Ladoga even before the ice road is reliable",
              advisor: { name: "Vasilevsky", position: "The lake will not freeze on schedule, and waiting for a safe crossing is choosing how many more die waiting for it." },
              setFlags: { leningrad41: "evacuate", suspicion: Math.min(5, (flags.suspicion || 0) + 1) },
              suspicionDelta: 1,
              impact: { manpower: -1, fuel: 0, initiative: 0 },
              next: flags.kiev41 === "withdraw" ? "moscowVyazma41" : "moscowPanic41", // round 13: see moscowVyazma41's own comment
                            outcome:
                "An earlier, more aggressive evacuation by small boat and barge before the lake fully freezes, accepting real losses to German air attack, plausibly moves more civilians out before the worst of the first winter, at the cost of transport and escort resources the historical defence used to hold the perimeter instead. No version of this choice escapes the fact of nearly three million people cut off from food, and the only difference is in how the catastrophe is shared out.",
              uncertain: flags.hardMode
                ? [
                    {
                      weight: 100 - (10 + 5 * (flags.suspicion || 0)),
                      title: "Noted, not acted on",
                      impact: { manpower: -1, fuel: 0, initiative: 0 },
                      next: flags.kiev41 === "withdraw" ? "moscowVyazma41" : "moscowPanic41", // round 13: see moscowVyazma41's own comment
                      outcome:
                        "An earlier, more aggressive evacuation across Lake Ladoga plausibly moves more civilians out before the worst of the first winter. The order goes into a file somewhere, with a note about the officer who proposed putting evacuation before holding. This time the note goes no further.",
                    },
                    {
                      weight: 10 + 5 * (flags.suspicion || 0),
                      title: "Recalled",
                      setFlags: { purged: true, purgedAt: "leningrad41" },
                      impact: { manpower: 0, fuel: 0, initiative: 0 },
                      next: "END",
                      outcome:
                        "Proposing to move people out of a city Moscow has just ordered held to the last is heard, by the apparatus responsible for hearing such things, as a judgment that the city cannot be held, which is not a judgment any officer is currently permitted to have reached, whatever the actual math on three million people and a lake that hasn't frozen yet.",
                    },
                  ]
                : undefined,
            },
          ],
        };
        },
        get evacuateIndustry41() {
          return {
          date: "JULY – NOVEMBER 1941",
          title: "The Factories Go East",
          historicalRecord: true,
          situation:
            "Behind the collapsing front, one of the least famous decisive operations of the war is already under way. Whole factories, with their machine tools and their workers, are being loaded onto flatcars and sent east to the Urals and beyond, out of the invader's reach. The numbers are hard to take in. More than 1,500 large enterprises and some ten million people are to move before winter. Every train carrying a dismantled tank plant east is a train not carrying ammunition west, on a rail network already breaking under the weight of the retreat. The choice is a brutal one about which year of the war matters more.",
          choices: [
            {
              label: "Full priority to the evacuation: strip rail capacity from the front to move industry east",
              advisor: { name: "Voznesensky", position: "The front is losing a battle, but if the factories stay west of the Volga the whole war is lost, so the trains are needed for the machines." },
              historical: true,
              setFlags: { evacIndustry: "full" },
              impact: { manpower: -1, fuel: -1, initiative: 0 },
              next: "leningrad41",
              outcome:
                "What happened, and perhaps the most consequential decision about supply in the whole war. The evacuated plants were reassembled in the Urals and Siberia, some producing tanks within weeks of arrival, under open sky before the walls went up around them. They became the industrial base that decisively out-produced Germany from 1942 onward. The front paid for it in the short term with everything the diverted trains didn't carry.",
            },
            {
              label: "The front comes first: evacuate only what the fighting can spare",
              advisor: { name: "Timoshenko", position: "There will be no 1943 to plan for if the front of 1941 dissolves for want of shells, since factories can be rebuilt and a collapsed front cannot." },
              setFlags: { evacIndustry: "partial" },
              impact: { manpower: 1, fuel: 1, initiative: 0 },
              next: "industrialShortfall42",
              outcome:
                "Prioritising front supply eases the immediate crisis (more shells, more fuel, more units moved where they're needed this autumn) at the cost of industrial capacity captured or destroyed that the historical evacuation saved. The bill arrives in 1942 and never stops arriving. Every tank not built in the Urals is a gap the later years will feel.",
            },
          ],
        };
        },
        // Round 13 (Craig: saving troops at Kiev "shouldn't then go into a Moscow panic but
        // actually some different nodes with those extra troops"): before this fix, every path
        // through leningrad41 routed to moscowPanic41 regardless of flags.kiev41 — an early
        // withdrawal from Kiev saved manpower on the meter but never changed which nodes the
        // player actually saw. This node is reached instead of moscowPanic41 specifically when
        // flags.kiev41 === "withdraw" (see leningrad41's next pointers). It's deliberately not a
        // rerun of the historical October 16 panic with better numbers — the panic was a crisis
        // of nerve at the top as much as a shortage of troops, and a command that made the
        // harder call at Kiev in July has already shown its nerve. So the beat here is what an
        // early, unglamorous reserve is actually for: closing the Vyazma gap immediately, or
        // banking it for December — distinct from, and roughly six weeks before, the Far
        // Eastern/Siberian reserve decision moscowDefense41 already poses, and both choices
        // reconnect there. flags.reserveCommitment41 (set below) feeds a small bonus into that
        // later choice if the player banked rather than spent — the "content written but never
        // wired" trap this project's own retrospectives flag most often, avoided on purpose.
        // historicalRecord: false because nothing in this node happened — it's what a reserve
        // the historical defense never had would plausibly have been used for, not a claim
        // about what did occur.
        get moscowVyazma41() {
          return {
          date: "OCTOBER 16, 1941",
          title: "The Reserve Kiev Bought",
          historicalRecord: false,
          situation:
            "German spearheads have broken through at Vyazma. In the real war, this is the breakthrough that set off the government panic in Moscow on 16 October. This time the picture on Stavka's map is different. The Southwestern Front, withdrawn from Kiev before the real encirclement could close, still exists as an organised force. It isn't enough army to close the Vyazma gap outright on its own, but it's a real reserve, one the historical defence of Moscow never had this early in October, and the question Stavka faces is what an intact reserve this early is for.",
          choices: [
            {
              label: "Commit the Southwestern survivors now: close the Vyazma gap before it widens further",
              advisor: { name: "Konev", position: "The gap does not wait for a better week to close, and every hour it stays open is ground that will have to be bought back later in blood that need not have been spent." },
              setFlags: { moscowPanic: "stay", reserveCommitment41: "now" },
              impact: { manpower: 1, fuel: 0, initiative: 1 },
              next: "moscowDefense41",
              outcome:
                "Speculative, and not a repeat of anything in the record. Committed at once, the Southwestern divisions that were kept back narrow the Vyazma gap enough that the breakthrough never grows to the size that set off the government's panic in the real war. There is no dramatic evacuation crisis to manage here and no train standing by with steam up, only practical, unglamorous soldiering, the kind of thing an intact reserve is supposed to make possible. What it does not do is leave anything in hand for December.",
            },
            {
              label: "Hold them back: keep the reserve for a winter counter-offensive with more behind it than the real one had",
              advisor: { name: "Zhukov", position: "Vyazma will cost ground whatever is decided. Spend this reserve closing the gap and it is gone, while holding it makes the difference in six weeks between driving them back and merely stopping them." },
              setFlags: { moscowPanic: "stay", reserveCommitment41: "hold" },
              impact: { manpower: -1, fuel: 0, initiative: 0 },
              next: "moscowDefense41",
              outcome:
                "This takes the harder risk. The Vyazma gap is left to the thinner October resources of the real defence, at a cost in ground and casualties that committing the reserve at once would have avoided. What survives the wait is a reserve larger than the Far Eastern divisions alone, and whatever the December counter-offensive does with it, it has more to work with than the real one did.",
              uncertain: [
                {
                  weight: 70,
                  title: "The gap holds, barely, without them",
                  impact: { manpower: -1, fuel: 0, initiative: 0 },
                  outcome:
                    "The thinner October line holds through the worst of it, but only just, and at a cost the reserve could have prevented if it had been spent here instead of kept back. Whether holding back for December was worth it will not be known until December.",
                },
                {
                  weight: 30,
                  title: "The gap very nearly doesn't",
                  impact: { manpower: -2, fuel: 0, initiative: -1 },
                  outcome:
                    "The October line comes closer to real collapse than it did in the real war. The reserve that could have closed this gap is sitting in the rear, kept for a battle that has not happened yet. It holds on very little more than the overextension and exhaustion that saved it in the real war. Whether keeping the reserve back was worth this is, again, for December to answer.",
                },
              ],
            },
          ],
          };
        },
        get moscowPanic41() {
          return {
          date: "OCTOBER 16, 1941",
          title: "The Moscow Panic",
          historicalRecord: true,
          situation:
            "German spearheads have broken through at Vyazma, and for one day, 16 October, the Soviet capital comes closer to collapse from within than the enemy ever forces from without. Government ministries burn documents; the rail stations mob with fleeing officials; NKVD order in parts of the city briefly lapses. The government has formally decided to evacuate to Kuibyshev. What the real war turned on was narrower. Does Stalin himself go, with everything his going would tell the city, the army and the world?" +
            (flags.forkKievPush
              ? " Without the historical Kiev diversion to slow Army Group Centre down over the late summer, the spearheads that broke through at Vyazma arrived considerably sooner than the historical schedule ever allowed for, which is most of why today's panic reaches as far into the government as it does."
              : ""),
          choices: [
            {
              label: "Stalin stays in Moscow: the announcement itself is the weapon",
              advisor: { name: "Stalin", position: "Boarding that train means Moscow is already German, so he will be at the parade on 7 November in this city, and the radio will say so." },
              historical: true,
              setFlags: { moscowPanic: "stay" },
              impact: { manpower: 1, fuel: 0, initiative: 0 },
              next: "moscowDefense41",
              outcome:
                "The announcement that Stalin remained (capped by the 7 November Revolution Day parade, troops marching through Red Square directly to the front line) is credited by most historians with breaking the panic within days. Whatever else is true of the man, the decision to visibly stay was among the most effective single acts of the Soviet war. The NKVD restored order in the city under martial law, shooting looters and deserters on the spot.",
            },
            {
              label: "The government evacuates in full, Stalin included: continuity of command over symbolism",
              advisor: { name: "Molotov", position: "Governments that are captured get no credit for symbolism, and Kuibyshev exists for exactly this moment." },
              setFlags: { moscowPanic: "left" },
              impact: { manpower: -2, fuel: 0, initiative: 0 },
              next: "moscowDefense41",
              outcome:
                "Speculative, though Stalin's own train stood ready for it, steam up, while he decided. A full evacuation is sound administration and a disaster for morale. Zhukov's defence of the capital continues, but the panic that historically broke within days runs deeper and lasts longer, and every soldier on the Mozhaisk line knows the government did not believe the line would hold.",
            },
          ],
        };
        },
        get specialSection41() {
          return {
          date: "DECEMBER 1941",
          title: "The Special Section",
          historicalRecord: false,
          situation:
            "An unannounced visit. The front's Special Section, the NKVD's arm inside the army and later to become SMERSH, has opened a file on one of your best divisional commanders. In October his division retreated eleven kilometres without written orders; it is also the reason the division still exists, and for half your line's stability since. The special section officer across the desk is not asking whether the retreat was correct. He is asking for your assessment of the commander's political reliability, and both of you know the assessment is the verdict.",
          choices: [
            {
              label: "Give them what the file needs: the commander's war is over, yours continues",
              advisor: { name: "The Special Section", position: "No one is being asked to invent anything, only to confirm what is already written, and it is a small signature." },
              setFlags: { specialSection41: "comply", suspicion: Math.max(0, (flags.suspicion || 0) - 1) },
              suspicionDelta: -1,
              impact: { manpower: -1, fuel: 0, initiative: 0 },
              next: flags.moscow41 === "counteroffensive" ? "winterGeneral42" : "lendLease42",
              outcome:
                "The signature is a small one, as promised. The commander is recalled within the week, and your own file gets thinner. The apparatus remembers cooperation, and forgets it as soon as it stops. The division fights on under a replacement who has learned what this teaches. Eleven kilometres of retreat that keeps men alive count for less than one page of political reliability. Your line is politically secure and militarily worse, in that order.",
            },
            {
              label: "Defend him on the record: the retreat saved the division and your assessment says so",
              advisor: { name: "Rokossovsky", position: "He has been in the building they would send him to, and says to write the truth, the only thing in that file worth the paper." },
              setFlags: { specialSection41: "protect", suspicion: Math.min(5, (flags.suspicion || 0) + 1) },
              suspicionDelta: 1,
              impact: { manpower: 1, fuel: 0, initiative: 0 },
              next: flags.moscow41 === "counteroffensive" ? "winterGeneral42" : "lendLease42",
              outcome:
                "The assessment goes in as written. The retreat was militarily correct and the commander is among the front's best. The special section officer thanks you without warmth and closes his file without comment. Somewhere, yours acquires a page. The commander keeps his division, the division keeps its judgment, and the front is stronger for a decision whose full price, if there is one, will be presented later, without an itemised bill.",
            },
          ],
        };
        },
        get lendLease42() {
          return {
          date: "1942",
          title: "The Lifeline Routes",
          historicalRecord: true,
          situation:
            "American and British aid, the trucks, aviation fuel, rail stock and food the Soviet war economy is shortest of, flows along two main routes. The Arctic convoys to Murmansk are fast, but run a gauntlet of German aircraft and U-boats based in Norway. The Persian Corridor through Iran is safe, but slow and still being built. Moscow presses the Western Allies constantly for more, faster, whatever the losses. On the Soviet side, the year's planning has to be built on one route or the other." +
            // Round 21 (Moscow echo): only when the player actually fought the December battle.
            (flags.moscow41 === "counteroffensive"
              ? (flags.moscow41Result === "spent" ? " The winter's blow before Moscow gained ground and no more, and the army that fought it is short of everything the convoys bring." : "") + keyBattleEcho("moscow41", flags)
              : "") +
            // Round 25 (Vyazma echo, after a ring that did not close).
            (flags.rzhevVyazma42 === "deep" && flags.centerBroken42 === "failed" ? keyBattleEcho("rzhevVyazma42", flags) : ""),
          choices: [
            {
              label: "Press for maximum Arctic deliveries: accept the convoy losses for the speed",
              advisor: { name: "Mikoyan", position: "The trucks received in November fight in December while the trucks through Persia fight next spring, and the front does not run on next spring." },
              historical: true,
              setFlags: { lendLease: "arctic" },
              impact: { manpower: 0, fuel: 1, initiative: 0 },
              next: "kharkov42",
              uncertain: [
                {
                  weight: 70,
                  title: "The convoys get through",
                  impact: { manpower: 0, fuel: 1, initiative: 1 },
                  outcome:
                    "Largely what happened outside the worst month. Most Arctic convoys arrived, and the aid mattered enormously. Soviet accounts written after the archives opened admit what wartime propaganda played down, that Lend-Lease trucks, rolling stock and aviation fuel carried real weight in every offensive from Stalingrad on. The Arctic route stays open, the tonnage delivered justifies its cost in ships and sailors, and it arrives on the timetable Mikoyan argued for.",
                },
                {
                  weight: 30,
                  title: "A PQ17 summer",
                  impact: { manpower: 0, fuel: -1, initiative: 0 },
                  outcome:
                    "This is the route at its worst, as it was in the real war. A scattered convoy loses two-thirds of its ships, and Arctic sailings stop for months, just when the southern front needs everything. So it went with PQ17 in July 1942, ordered to disperse against a battleship threat that never came, then destroyed piecemeal by aircraft and U-boats. The Persian Corridor's slow build-out suddenly looks less like a hedge and more like the plan.",
                },
              ],
            },
            {
              label: "Shift the weight to the Persian Corridor: slower, but nothing sinks in the desert",
              advisor: { name: "Kaganovich", position: "A supply route is a railway timetable and not an adventure story, so build the boring road and let it carry the war." },
              setFlags: { lendLease: "persian" },
              impact: { manpower: 0, fuel: 0, initiative: -1 },
              next: "kharkov42",
              outcome:
                "A modelled alternative. The real war made the same shift gradually, and by 1943 the Persian Corridor was carrying more than the Arctic route. Doing it a year early swaps deliveries in 1942 for a safer, larger flow that comes later. In the front's hardest year every quartermaster feels the difference before the compensation arrives.",
            },
          ],
        };
        },
        // Round 24: the winter of 1941-42, and the spring and autumn that follow it. winterGeneral42 is
        // reached only after the December counteroffensive. The general offensive of January 1942 is what
        // happened (Wikipedia, Rzhev-Vyazma strategic offensive operation: Stalin's 5 January Stavka meeting,
        // Zhukov's case for concentrating on the Western axis, Voznesensky's warning that supplies would
        // not stretch, the front commanders already holding their directives). Concentrating is the
        // alternative those two argued; rzhevVyazma42, smolenskThaw42 and westernOffensive42 are what a
        // concentrated blow could plausibly have done, labelled as speculation, with odds that rise with
        // what the player banked earlier (the armour kept back in June, the Southwestern Front's survivors
        // held in October, a December blow that landed, Yelnya) and fall with what was spent.
        get winterGeneral42() {
          return {
          date: "JANUARY 1942",
          title: "Everywhere at Once",
          historicalRecord: true,
          directive: true,
          situation:
            "The December counteroffensive has thrown Army Group Centre back from Moscow by as much as 300 kilometres in places, and the Germans have stopped retreating mainly because Hitler has forbidden it. On 5 January Stalin tells a Stavka meeting what he wants next. It is a general offensive from Lake Ladoga to the Black Sea, with every front attacking at once so that the Germans have no time to dig in. Zhukov argues for the opposite. The Western axis is where conditions are most favourable and the Soviet reserves are strongest, so put everything there. Voznesensky, who runs the war economy, warns that the supplies do not exist to feed offensives everywhere at once. Stalin answers that Voznesensky is always finding difficulties; the front commanders, in fact, already have their directives. What is left to decide is whether the order goes out as written." +
            (flags.moscow41Result === "spent"
              ? " The December blow gained ground and no more, and it left little behind. Concentrating the whole reserve in one place is a plan for an army that still has a reserve."
              : flags.reserveCommitment41 === "hold" || flags.armourBanked41
              ? " This time there is a reserve to argue about. The force saved in the autumn is still intact, and it is the one thing at this conference that Zhukov's plan and Stalin's both want."
              : "") +
            (flags.hardMode && (flags.suspicion || 0) >= 2
              ? " Your file is thicker than it was in June, and everyone at the table knows it. Zhukov's argument will be heard, and so will the way you vote on it."
              : ""),
          choices: [
            {
              label: "Attack on every front, as Stalin proposes: give the Germans no time to dig in",
              advisor: { name: "Stalin", position: "The Germans are off balance, and an army allowed to rest in January is rested by May, so every front attacks while every front can." },
              historical: true,
              setFlags: { winter42: "general" },
              impact: { manpower: -2, fuel: -1, initiative: 1 },
              next: "lendLease42",
              outcome:
                "What happened. Offensives opened from the Volkhov to the Crimea. In the centre the Kalinin and Western Fronts broke into the German line, their cavalry riding 110 kilometres into the German flank by the end of January, and could not supply what they had won; Soviet formations were cut off behind it, the 33rd Army, Belov's Guards cavalry and an airborne corps among them, and when the Germans cleared them in July the Rzhev salient was still there. The Rzhev–Vyazma operation alone cost about 153,000 killed, missing or captured and 446,000 wounded or sick between January and April. No single offensive of the winter was a catastrophe. It was a winter of operations on every front, none of which was given the weight to finish.",
            },
            {
              label: "Concentrate everything on the Western axis: one blow, aimed at destroying Army Group Centre",
              advisor: { name: "Zhukov", position: "The only place the German line can be broken this winter is the place where the reserves are, so the reserves go there and nowhere else." },
              checkLabel: "Manpower",
              disabledReason:
                flags.moscow41Result === "spent"
                  ? "the December blow spent the reserve this plan needs"
                  : meters.manpower <= -3
                  ? "too few armies left to concentrate into one blow"
                  : undefined,
              setFlags: { winter42: "concentrate", suspicion: Math.min(5, (flags.suspicion || 0) + 1) },
              suspicionDelta: 1,
              impact: { manpower: -1, fuel: -1, initiative: 1 },
              next: "rzhevVyazma42",
              outcome:
                "Speculative. Stalin does not give up his plan easily, but the version that goes out is Zhukov's. The Kalinin and Western Fronts get the reserve armies, the heavy guns, the airborne corps and first call on the railways, and the other fronts are told to hold what they have. The offensives on the Volkhov and in the Crimea are cancelled before most of them are acted on. What this gives the centre is what no front had in the real winter, a weight behind the blow. What it takes is the other operations, and with them the argument that Stalin was right about all of them.",
            },
            {
              label: "Stop where the line stands: rebuild the armies and keep the reserve for the spring",
              advisor: { name: "Voznesensky", position: "The shells, fuel and rolling stock for an offensive everywhere do not exist this winter, so the offensive that is not launched is the one that does not eat the spring." },
              setFlags: { winter42: "pause", suspicion: Math.min(5, (flags.suspicion || 0) + 1) },
              suspicionDelta: 1,
              impact: { manpower: 1, fuel: 1, initiative: -1 },
              next: "lendLease42",
              outcome:
                "Speculative. The line is held where the December blow left it, and the front commanders' directives are recalled before most have been acted on. The armies keep the men the winter would have cost them. In the real war the Rzhev–Vyazma operation alone cost nearly 780,000 casualties between January and April. What is given up is the ground the offensive would have taken, which in the centre was ground the Germans took back, and the one thing Stalin feared the pause would give the enemy, time. Hitler's order to hold has kept Army Group Centre together, and a German army left to dig in through January and February builds the Rzhev salient into a fortress.",
            },
          ],
        };
        },
        get rzhevVyazma42() {
          const bonus =
            (flags.armourBanked41 ? 8 : 0) +
            (flags.brodyResult === "blow" ? 6 : 0) +
            (flags.reserveCommitment41 === "hold" ? 6 : 0) +
            (flags.moscow41Result === "thrown" ? 6 : 0) +
            (flags.yelnya41 === "strike" ? 4 : 0);
          const wholePocket = Math.min(90, modWeight(35, meters.initiative) + bonus);
          const slowPocket = Math.min(40, modWeight(18, meters.initiative) + Math.round(bonus / 2));
          return {
          date: "JANUARY – FEBRUARY 1942",
          title: "The Pincers at Vyazma",
          historicalRecord: false,
          situation:
            "With the general offensive cancelled, the Western and Kalinin Fronts have nearly the whole of Stavka's reserve, the heavy guns, the airborne corps and first call on the railways. No front had that much in the real winter. The plan is the one that was drawn up. The Kalinin Front's armies break through from the north and the Western Front's from the south, and the two meet at Vyazma, well behind the German front, cutting off the Ninth Army and the rest of Army Group Centre's forces in the bulge. By the end of January the cavalry riding with the 22nd, 29th and 39th Armies has gone 110 kilometres into the German flank, as it did in the real winter, and the ring now has to be closed behind it. Belov's Guards cavalry corps, the 33rd Army and an airborne corps are already in the German rear, or can be sent there." +
            (bonus >= 14
              ? " What was saved in the summer and autumn is available now, and it shows. There are tanks, there are reserves, and the front is not already spent."
              : bonus >= 6
              ? " Some of what was kept back earlier is still in hand, and the armies of the real winter would have given a good deal for it."
              : " Little was kept back earlier, and it shows in the rear. This is a blow made with what the winter left, and the winter did not leave much."),
          choices: [
            {
              label: "Send the cavalry and the airborne corps ahead to hold the Vyazma highway, and close the ring behind them",
              advisor: { name: "Zhukov", position: "A ring closed in the German rear is a ring, and one closed at the German front is only a push, so the horsemen and the paratroopers go to the one place the Germans cannot afford to lose." },
              setFlags: { rzhevVyazma42: "deep" },
              impact: { manpower: -2, fuel: -1, initiative: 1 },
              next: "smolenskThaw42",
              // Round 25 (Craig's item 9). The pincers at Vyazma, January-February 1942, on the speculative branch where the
              // general offensive is cancelled and the reserve is concentrated on the Western axis. The units and events are
              // the real winter's; the question is only whether the ring closes. Facts checked 2026-10-08 (Wikipedia,
              // Rzhev-Vyazma strategic offensive operation, Vyazma airborne operation, Mikhail Yefremov, Pavel Belov): the
              // initial Soviet forces were the 22nd, 29th, 30th, 31st and 39th Armies of the Kalinin Front (Konev) and the
              // 1st Shock, 5th, 10th, 16th, 20th, 33rd, 43rd, 49th and 50th Armies of the Western Front (Zhukov), with three
              // cavalry corps; by the end of January the cavalry corps, riding with the 22nd, 29th and 39th Armies, was 110
              // km into the German flank; the 4th Airborne Corps (Major General Alexei Levashev, killed on 23 February when
              // his transport was shot down) was dropped from 27 January, with 2,100 men of the 8th Brigade down by 1
              // February and 1,525 more dropped between 16 and 24 February, of whom only 1,320 could be formed into
              // coherent units, the transports having very little fighter cover; the paratroopers joined Belov's 1st
              // Guards Cavalry Corps by 6 February; Yefremov's 33rd Army was cut off in early February and supplied by air
              // until April, and when it tried a shorter route to break out the Germans detected it and the army was
              // destroyed; Yefremov shot himself on 19 April; most of Belov's corps reached the 10th Army; the German
              // side was Army Group Centre under Kluge, with the Ninth Army under Model; the operation cost 152,943
              // irrecoverable and 446,248 sanitary casualties between January and April.
              keyBattleSubgame: {
                id: "rzhevVyazma42",
                title: "Order of Battle: The Pincers at Vyazma",
                flavor:
                  "The general offensive has been cancelled, and the Kalinin and Western Fronts have what no front had in the real winter. They hold nearly all of the reserve, the heavy guns, the airborne corps and the first call on the railways. The plan is two pincers meeting at Vyazma, well behind the German front. What it needs, and has never had, is the weight to keep the corridor open behind the horsemen for as long as it takes the pincers to close. That weight has to be divided between the armies that must break the line and widen the gap, the cavalry riding ahead, the airborne corps that has to hold the highway and the railway, and the work of keeping all of them supplied by road, rail and air through a Russian January.",
                categories: [
                  { id: "armies", name: "Pincer Armies", meter: "manpower" },
                  { id: "cavalry", name: "Cavalry Corps", meter: "initiative" },
                  { id: "airborne", name: "Airborne Corps", meter: "fuel", strand: "oil" },
                  { id: "supply", name: "Rail, Road & Air Supply", meter: "fuel", strand: "ship" },
                ],
                // The armies are the ring's two arms and the weight of the blow; the cavalry are the way through the
                // line and are second; the airborne corps are a small, fragile force and third; supply lowest, the
                // limit that stopped the real winter.
                effectiveness: { armies: 2.4, cavalry: 2.3, airborne: 1.9, supply: 1.7 },
                orderOfBattle: {
                  armies: {
                    units: [
                      "Kalinin Front (Konev): the 22nd, 29th, 30th, 31st and 39th Armies",
                      "Western Front (Zhukov): the 33rd, 43rd, 49th and 50th Armies, with the 1st Shock, 5th, 10th, 16th and 20th",
                    ],
                    real: "From January to April the two fronts lost about 153,000 killed, missing or captured and 446,000 wounded or sick. The ring did not close at Vyazma, and in July the Germans closed on what was left of the 39th Army and the 11th Cavalry Corps in Operation Seydlitz.",
                  },
                  cavalry: {
                    units: [
                      "The 1st Guards Cavalry Corps (Major General Pavel Belov)",
                      "The 11th Cavalry Corps, riding with the 22nd, 29th and 39th Armies",
                    ],
                    real: "By the end of January the cavalry had ridden 110 kilometres into the German flank. Belov's corps was supplied by air until April, and most of it reached the 10th Army.",
                  },
                  airborne: {
                    units: [
                      "The 4th Airborne Corps under Major General Alexei Levashev, dropped behind the German line from 27 January",
                      "Transport aircraft with very little fighter cover",
                    ],
                    real: "About 2,100 men of the 8th Brigade were down by 1 February, and 1,525 more were dropped between 16 and 24 February, but only 1,320 could be formed into coherent units. Levashev was killed on 23 February when his transport was shot down.",
                  },
                  supply: {
                    units: [
                      "The railways behind the two fronts, and the forest roads beyond the railheads",
                      "Air supply by transport aircraft to the cavalry, the paratroopers and the 33rd Army",
                    ],
                    real: "The 33rd Army (Lieutenant General Mikhail Yefremov) was cut off in early February and supplied by air until April. When it tried a shorter route out, the Germans detected it and the army was destroyed. Yefremov shot himself on 19 April.",
                  },
                },
                // Round 23: orders from above in the campaign's hard mode (modeled, not documented).
                hardRule: { text: "Stavka's order is that no ground won behind the German line is to be given up. Nothing falls back, whatever the corridor looks like.", noGiveGround: true },
                conditions: "Deep winter in the forests and marshes between Rzhev and Vyazma, with few roads and none good, and the thaw still two months off.",
                terrainModifiers: { supply: 0.9, airborne: 0.9 },
                terrainNotes: { supply: "forest tracks under snow", airborne: "drop zones in deep forest and cold" },
                attrition: [
                  { category: "cavalry", atLeast: 3, meter: "manpower", delta: -1, reason: "Horsemen left far from help in the German rear" },
                ],
                // Field decision: the corridor. The three answers are the real options of a front commander who has
                // a cavalry corps ahead and a narrow gap behind it; the payoff against each German setup is modeled.
                decisions: [
                  {
                    id: "theCorridor",
                    time: "1730",
                    title: "The corridor",
                    prompt: "The cavalry are deep in the German rear and the corridor behind them is a few kilometres wide. German reserves are moving to close it. Zhukov has to decide what the front does with the gap.",
                    options: [
                      {
                        id: "ridesDeeper",
                        name: "Push the cavalry deeper towards Vyazma",
                        note: "Threatens the whole German rear, and leaves the corridor to hold itself.",
                        bonus: 0,
                        bonusByPosture: { strongpointLine: 4, reservesByRail: -3, luftwaffeCorridor: -2 },
                        reportLine: "The cavalry ride on towards Vyazma while the corridor behind them narrows.",
                      },
                      {
                        id: "holdCorridor",
                        name: "Halt and widen the corridor with the armies",
                        note: "Keeps the supply line open, and costs Initiative while the Germans bring up their reserves.",
                        bonus: 0,
                        bonusByPosture: { reservesByRail: 4, luftwaffeCorridor: 2, strongpointLine: -2 },
                        meters: { initiative: -1 },
                        costReason: "A halt while the Germans bring up their reserves",
                        reportLine: "The armies turn to widen the gap, and the horsemen wait where they are.",
                      },
                      {
                        id: "dropTheAirborne",
                        name: "Drop the airborne corps on the highway now",
                        note: "Puts a force on the road behind the Germans, and puts it far beyond any help.",
                        bonus: 0,
                        bonusByPosture: { strongpointLine: 3, reservesByRail: 0, luftwaffeCorridor: -4 },
                        reportLine: "The transports go out over the lines with the paratroopers for the Vyazma highway.",
                      },
                    ],
                  },
                ],
                categoryContext: {
                  armies:
                    "The two fronts' armies are the arms of the pincer, and they have to break the line, widen the gap and then hold it. Each commitment here puts more of them into the breach and the shoulders on either side.",
                  cavalry:
                    "Horsemen can go where tanks cannot, through forest and snow and between the strongpoints. Each commitment here sends more of them into the German rear, far from anyone who could help them.",
                  airborne:
                    "The airborne corps are a few thousand men who can be put on the highway behind the Germans, if the transports can get them there. Each commitment here puts more of them into the drop.",
                  supply:
                    "Everything the pincers need comes over a railway that ends at the old front line, and then forest roads, and for the force in the German rear, the air. Each commitment here gives the supply columns and the transport aircraft first call.",
                },
                flashups: {
                  armies: [
                    "A rifle division advances through the snow in white snowsuits, a long line.",
                    "The 33rd Army's regiments cross a frozen river at dawn.",
                    "A division reaches a village the Germans held for a month, and finds it empty.",
                    "Guns are dragged forward through the forest by hand when the horses fall.",
                    "A battalion digs in on the shoulder of the gap and waits for the Germans.",
                  ],
                  cavalry: [
                    "A cavalry regiment rides through a gap in the forest and into a village full of surprised Germans.",
                    "Belov's horsemen cut a road behind a German strongpoint and hold it for the night.",
                    "A squadron fords a frozen river where the ice has not yet set, and loses horses.",
                    "A cavalry division finds a German supply dump and burns it.",
                    "The horses are short of fodder, and the men are short of food.",
                  ],
                  airborne: [
                    "A transport aircraft banks over the forest, and men go out of the door into the cold.",
                    "A group of paratroopers lands miles from its drop zone and begins to march.",
                    "A TB-3 goes down in flames over the German lines.",
                    "Paratroopers gather on a frozen lake and are counted. There are fewer than the manifest said.",
                    "A paratroop company reaches the Vyazma highway and mines the road.",
                  ],
                  supply: [
                    "A train of ammunition cars halts at the railhead and the cargo is shifted onto sledges.",
                    "A transport aircraft drops bundles of ammunition to the cut-off army, and half of them fall behind the German line.",
                    "A convoy of sledges crosses the frozen marsh at night.",
                    "A fuel dump is left behind when the front moves.",
                    "A lorry column halts in the snow for want of a bridge.",
                  ],
                },
                reportTimes: { open: "0400", contact: "0800", cats: ["1000", "1200", "1400", "1700"], reserve: "1900", counter: "2100" },
                idleLines: {
                  armies: [
                    "The armies are not pushed into the breach. The gap stays as narrow as the first attack left it.",
                    "No more divisions go into the line, and the shoulders of the gap are held by what is already there.",
                  ],
                  cavalry: [
                    "The cavalry stay behind the line. Nobody rides through the gaps between the strongpoints.",
                    "No horsemen go out, and the German rear is left alone.",
                  ],
                  airborne: [
                    "The paratroopers stay on their airfields. No transport takes off for the highway.",
                    "The airborne corps is held in reserve, and the highway behind the Germans stays open to them.",
                  ],
                  supply: [
                    "No extra priority goes to the supply columns. The railway carries what it can carry.",
                    "The transport aircraft are used for other things, and the force in the German rear lives on what it has.",
                  ],
                },
                verdicts: ["The Ring Closes at Vyazma", "The Pincers Do Not Meet"],
                verdictGrades: {
                  clean: "The armies, the cavalry, the paratroopers and the supply lines all worked together, and the ring closed behind the German line.",
                  costly: "The ring closes, but the cavalry and the airborne corps are very far from help, and many of them will not come back.",
                  marginal: "The pincers come within a few kilometres of each other and stop. The plan held together, and the gap was never quite closed.",
                  total: "The corridor closes behind the horsemen, and the force in the German rear is cut off from every other.",
                },
                counterattack: {
                  category: "armies",
                  severity: { reservesByRail: 2, strongpointLine: 1, luftwaffeCorridor: 0 },
                  warn: {
                    1: "German reserves are attacking the shoulders of the gap.",
                    2: "A German counterattack in strength is coming in against the neck of the corridor.",
                  },
                  results: {
                    repulsed: "The German counterattack on the shoulder of the gap is beaten off, and the corridor stays open.",
                    heldAtCost: "The shoulder of the gap holds against the Germans, at a heavy cost to the division that held it.",
                    broke: "The Germans break into the neck of the corridor, and the armies on either side have to fight to reopen it.",
                    gaveGround: "The shoulder of the gap gives ground, and the corridor is narrowed to the width of a single road.",
                  },
                },
              },
              uncertain: [
                {
                  weight: wholePocket,
                  title: "The ring closes at Vyazma",
                  setFlags: { centerBroken42: "pocket" },
                  impact: { manpower: -1, fuel: -1, initiative: 3 },
                  next: "smolenskThaw42",
                  outcome:
                    "Speculative. The cavalry hold the highway, the airborne corps hold the railway, and the 33rd Army, with more behind it than in the real winter, keeps its supply line open long enough for the Kalinin Front's armies to come down from the north and meet it near Vyazma. The German Ninth Army and part of the Fourth are cut off in the Rzhev–Vyazma bulge with Hitler's order that no one retreats still in force. It is the winter the Red Army was always imagined to have had. The Germans no longer hold a salient pointed at Moscow, because its base has been cut. What it costs is the usual price of a deep operation in January. The cavalry and the airborne corps are very far from help, and some of them will not come back.",
                },
                {
                  weight: 100 - wholePocket,
                  title: "The pincers do not meet",
                  setFlags: { centerBroken42: "failed" },
                  impact: { manpower: -3, fuel: -1, initiative: -1 },
                  next: "lendLease42",
                  outcome:
                    "Speculative, and close to the real winter. The cavalry and the airborne corps hold the highway for as long as they can, but the ring does not close behind them. On their shorter lines the Germans bring up the divisions to keep the corridor open, supplies for the 33rd Army fail, and the units sent ahead are cut off themselves, as the real ones were. Model's counterattack comes in the summer and finishes what the winter started. The reserve was concentrated, and it was still not enough for what the plan asked of it.",
                },
              ],
            },
            {
              label: "Seal the ring methodically: take the railway at the base of the salient first and keep the cavalry in hand",
              advisor: { name: "Konev", position: "A ring closed at the base of the salient with its supply line intact is a smaller ring than the one at Vyazma, and he would rather cut the railway at Rzhev than hang cavalry on a highway." },
              setFlags: { rzhevVyazma42: "methodical" },
              impact: { manpower: -1, fuel: 0, initiative: 1 },
              next: "lendLease42",
              uncertain: [
                {
                  weight: slowPocket,
                  title: "The railway falls, and the ring with it",
                  setFlags: { centerBroken42: "pocket" },
                  impact: { manpower: -1, fuel: -1, initiative: 2 },
                  next: "smolenskThaw42",
                  outcome:
                    "Speculative, and the better end of a cautious plan. The railway at the base of the salient is cut in the second week, the cavalry are still in hand when the Germans' corridor closes behind them, and the Ninth Army, with no railway and no road, is cut off in the bulge instead of being outflanked from far away. It is a smaller pocket than the deep plan would have made and a surer one, and the Germans cannot relieve it before the spring.",
                },
                {
                  weight: Math.max(5, 55 - Math.round(bonus / 4)),
                  title: "The salient is flattened, not cut",
                  setFlags: { centerBroken42: "reduced" },
                  impact: { manpower: -1, fuel: 0, initiative: 1 },
                  next: "lendLease42",
                  outcome:
                    "Speculative. The railway is cut and the salient is pushed back towards Rzhev instead of being cut off at its base. The Germans give up the western edge of it in good order; the Ninth Army keeps its shape, and a smaller salient stays on the road to Moscow. It is a result the real Stavka would have taken for the winter, with ground gained, both armies intact, and nothing decided.",
                },
                {
                  weight: Math.max(5, 100 - slowPocket - Math.max(5, 55 - Math.round(bonus / 4))),
                  title: "The Germans hold the base",
                  setFlags: { centerBroken42: "failed" },
                  impact: { manpower: -2, fuel: -1, initiative: -1 },
                  next: "lendLease42",
                  outcome:
                    "Speculative. The railway at the base of the salient is the one thing the German command had expected to be attacked and the one thing it had reinforced, and the methodical attack, which is slow because the plan is, is stopped in front of it while the front's own railway falls behind. A winter's offensive ends where the real one did, on the same line, with fewer men.",
                },
              ],
            },
          ],
        };
        },
        get smolenskThaw42() {
          const press = Math.min(85, modWeight(35, meters.fuel) + (flags.armourBanked41 ? 6 : 0) + (flags.brodyResult === "blow" ? 4 : 0));
          return {
          date: "MARCH – APRIL 1942",
          title: "Smolensk, Before the Thaw",
          historicalRecord: false,
          situation:
            "The pocket at Vyazma has done what the real winter's offensive could not. The German Ninth Army is destroyed in the bulge or is breaking out in pieces, the railway and highway through Vyazma are Soviet, and Army Group Centre is falling back towards Smolensk and the upper Dnieper on a line nobody in Berlin ordered. In three weeks the thaw will turn every road in the theatre into a river of mud, and the armies, now at the end of two hundred kilometres of their own railway, will stay where they are when it comes. Smolensk, the city whose fall in July 1941 opened the road to Moscow, lies about 150 kilometres ahead." +
            // Round 25 (Vyazma echo).
            keyBattleEcho("rzhevVyazma42", flags),
          choices: [
            {
              label: "Drive on Smolensk before the thaw closes the roads",
              advisor: { name: "Zhukov", position: "A line that has just lost its base does not hold twice, and the thaw gives it the one week it needs, so the armies go now or not at all." },
              checkLabel: "Matériel",
              disabledReason: meters.fuel <= -5 ? "not enough fuel and shells left to drive on a city the thaw is about to cut off" : undefined,
              setFlags: { smolenskThaw42: "press" },
              impact: { manpower: -1, fuel: -1, initiative: 1 },
              next: "lendLease42",
              uncertain: [
                {
                  weight: press,
                  title: "Smolensk, in April",
                  setFlags: { smolenskTaken42: true },
                  impact: { manpower: -1, fuel: -1, initiative: 2 },
                  outcome:
                    "Speculative. The Western Front reaches Smolensk in the last week of the frost, with the German garrison still falling back through it, and the city is retaken in April 1942, seventeen months before it was retaken in real history. The thaw closes the roads the day after the last Soviet regiment enters the city, and the front stops where it has arrived, on ground it will have to supply through a spring and a summer from railway lines the Germans destroyed on their way out.",
                },
                {
                  weight: 100 - press,
                  title: "A week short, in the mud",
                  setFlags: { smolenskStalled42: true },
                  impact: { manpower: -1, fuel: -2, initiative: 0 },
                  outcome:
                    "Speculative. The armies are a week short. The thaw catches the spearheads some sixty kilometres from Smolensk, with their fuel columns behind them in the mud, while the Germans, who have a railway, bring up the divisions that were due elsewhere. The gains of the winter hold; the city does not fall. It is the best winter the Red Army has had in this war, and it ends on a mud road with the city in sight.",
                },
              ],
            },
            {
              label: "Halt on the line the pocket won: relay the railways and let the thaw pass",
              advisor: { name: "Vasilevsky", position: "An advance that stops at the end of its railway is an advance, and one that stops in the mud beyond it is a hostage, so the railways are relaid before the thaw and the guns come up behind them." },
              setFlags: { smolenskThaw42: "consolidate" },
              impact: { manpower: 1, fuel: 1, initiative: -1 },
              next: "lendLease42",
              outcome:
                "Speculative. The front stops at Vyazma and the upper Dnieper, the railways are relaid before the thaw closes the roads, and the armies spend April and May getting their guns, fuel and replacements forward. Smolensk is left to the Germans for the time being, with a stronger line than they had before but no longer a salient pointed at Moscow. The pause costs time. Army Group Centre gets a spring to rebuild in, and the German summer offensive will not be aimed at a front that has not been broken.",
            },
          ],
        };
        },
        get kharkov42() {
          return {
          date: "MAY 1942",
          title: "The Barvenkovo Salient",
          historicalRecord: true,
          situation:
            "South of Kharkov, the winter fighting left the Southwestern Front holding a long salient around Izyum and Barvenkovo. Timoshenko, with Khrushchev as his political commissar and Bagramyan as his chief of staff, proposes to use it as the springboard for a spring offensive to retake Kharkov and drive on towards Poltava, Pavlograd and Sinelnikovo. Stalin has approved it. What the front's planners know is that the Germans are concentrating around the salient. What they do not know is that the German plan, Operation Fredericus, is to cut it off at the neck, with Kleist's First Panzer Army from the south and Paulus's Sixth Army from the north, and that its date is within days of the Soviet start." +
            (flags.winter42 === "general"
              ? " The winter's general offensive has left the front's reserves thinner than the plan for this one assumes."
              : flags.winter42 === "pause"
              ? " The winter's pause has left the front a reserve the real Timoshenko did not have, and an argument for using it."
              : flags.centerBroken42 === "pocket"
              ? " In the centre the winter's pocket has made the south the only front where the Germans can still choose the time and place of a summer offensive, and Stavka's attention is on it."
              : ""),
          choices: [
            {
              label: "Launch the offensive on 12 May, as Timoshenko proposes",
              advisor: { name: "Timoshenko", position: "The salient is the best springboard on the southern front, and an army that waits inside it lets the Germans choose the day, so he would strike first and take Kharkov." },
              historical: true,
              setFlags: { kharkov42: "attack" },
              impact: { manpower: -2, fuel: -1, initiative: -1 },
              next: "order227_42",
              outcome:
                "What happened. The Southwestern Front attacked on 12 May and made ground towards Kharkov for five days. On the 17th Kleist's First Panzer Army struck the southern shoulder of the salient. On the 18th Vasilevsky, speaking for the General Staff, urged Stalin to halt the offensive and pull back, and Stalin refused. By 28 May the front had lost 277,190 men, 170,958 of them killed, missing or captured, along with some 1,250 tanks and about 2,000 guns and howitzers, against German losses of perhaps 20,000 to 30,000 men and 108 tanks. Case Blue began on 28 June against a southern front without its reserves.",
            },
            {
              label: "Cancel the offensive and pull the armies out of the salient before the Germans close it",
              advisor: { name: "Vasilevsky", position: "A salient that is worth holding when the enemy can be seen is a trap when he cannot, so he told Stalin on 18 May to stop, and would say it a week earlier if he were asked." },
              setFlags: { kharkov42: "withdraw", suspicion: Math.min(5, (flags.suspicion || 0) + 1) },
              suspicionDelta: 1,
              impact: { manpower: 1, fuel: 0, initiative: -1 },
              next: "order227_42",
              outcome:
                "Speculative. The offensive Stalin approved is cancelled in the week it was due, and the armies in the salient are pulled back behind the Donets before the Germans can close their pincers. The Southwestern Front goes into the summer with the 277,000 men, 1,250 tanks and some 2,000 guns that the real offensive lost in a fortnight, and without the salient that was to be its springboard. Fredericus meets an empty neck. Case Blue, when it comes on 28 June, meets a southern front thinner than it was in April and a good deal stronger than it was in June.",
              uncertain: flags.hardMode
                ? [
                    {
                      weight: 100 - (10 + 5 * (flags.suspicion || 0)),
                      title: "The cancellation stands",
                      impact: { manpower: 2, fuel: 1, initiative: -1 },
                      next: "order227_42",
                      outcome:
                        "Speculative. The offensive Stalin approved is cancelled in the week it was due, and the armies in the salient are pulled back behind the Donets before the Germans can close their pincers. The Southwestern Front goes into the summer with the men, tanks and guns that the real offensive lost in a fortnight. Fredericus meets an empty neck, and the order that cancelled an offensive its leader had approved is filed with a note about the officer who gave it.",
                    },
                    {
                      weight: 10 + 5 * (flags.suspicion || 0),
                      title: "Recalled",
                      setFlags: { purged: true, purgedAt: "kharkov42" },
                      impact: { manpower: 0, fuel: 0, initiative: 0 },
                      next: "END",
                      outcome:
                        "Stalin approved the offensive, and an order cancelling it is, in the year the apparatus has learned the word, a vote of no confidence in him. Vasilevsky was heard on 18 May with the offensive already under way; a headquarters that tries to prevent it before it starts is not heard, it is reported. The car is waiting before the troops in the salient have finished turning round.",
                    },
                  ]
                : undefined,
            },
          ],
        };
        },
        get westernOffensive42() {
          const full = Math.min(85, modWeight(40, meters.initiative) + (flags.smolenskTaken42 ? 10 : 0) + (flags.armourBanked41 ? 4 : 0));
          return {
          date: "OCTOBER – DECEMBER 1942",
          title: "Mars, Without the Salient",
          historicalRecord: false,
          situation:
            "On this map there is no Rzhev salient. The winter's pocket at Vyazma took its base, and Army Group Centre has spent the year behind the upper Dnieper with the Western and Kalinin Fronts facing it " +
            (flags.smolenskTaken42 ? "from Smolensk itself" : "from the Vyazma line, within sight of Smolensk") +
            ". The autumn reserve has gone to the centre, as Zhukov wanted, and he proposes the plan he drew up in the real autumn as Operation Mars, with its target moved to Orsha, Vitebsk and the road to Minsk. It would open alongside Uranus so that Army Group Centre cannot send its reserves south. You must decide how hard to hit." +
            (flags.centerBroken42 === "pocket" && !flags.smolenskTaken42
              ? " The thaw that stopped the armies short of Smolensk in April has long since dried, and the German line in front of the city is not the one that was there before the pocket. It is shorter, and it has had eight months to dig."
              : ""),
          choices: [
            {
              label: "Launch it in full, alongside Uranus: Orsha, Vitebsk and the road to Minsk",
              advisor: { name: "Zhukov", position: "Two blows launched together mean the enemy must fail somewhere, and a centre that has already been broken once is where he is likeliest to." },
              setFlags: { westernOffensive42: "full" },
              impact: { manpower: -2, fuel: -1, initiative: 1 },
              next: "stalingradStreets42",
              uncertain: [
                {
                  weight: full,
                  title: "The centre breaks a second time",
                  setFlags: { fastWest42: true },
                  impact: { manpower: -1, fuel: -1, initiative: 2 },
                  outcome:
                    "Speculative. The blow lands on a centre that has not had a year to recover from the last one. Orsha falls in the first week of December and Vitebsk is outflanked from the south, and Army Group Centre falls back towards the Berezina to avoid being cut off from Minsk. Nothing like it happened in the real winter. The German reserves that history sent south are kept in the centre to meet it, and Uranus meets less than it did.",
                },
                {
                  weight: 100 - full,
                  title: "The gateway holds",
                  impact: { manpower: -3, fuel: -1, initiative: 0 },
                  outcome:
                    "Speculative. The Germans, who have had a year to turn the Orsha–Vitebsk gateway into the kind of line this war has already taught them to build, stop the attack after eight days on the second belt of their defences. The front moves a little, and the losses are ones that cannot be spared with Uranus about to begin. The centre has bought no relief for the south, and has spent men the south could have used.",
                },
              ],
            },
            {
              label: "Keep the centre to a limited attack: pin Army Group Centre and send the freed reserves south",
              advisor: { name: "Vasilevsky", position: "A blow that pins costs a fraction of one that breaks, and the south is where the reserve decides the winter." },
              setFlags: { westernOffensive42: "holding", southReserve42: true },
              impact: { manpower: 1, fuel: 0, initiative: 0 },
              next: "stalingradStreets42",
              outcome:
                "Speculative. The attack in the centre is held to what the Western Front already has, a pinning blow to keep Army Group Centre where it is, and the reserve that would have gone to the centre goes south and is on the Don by the time Uranus begins. A front that was broken once is left as it is, with the means to break it again the following year, if the south is won first.",
            },
          ],
        };
        },
        // Round 13b (Craig, relaying a player review's "railroading" complaint): the reviewer
        // named Rzhev/Karmanovo specifically as a flanking option the campaign never offers —
        // and the campaign's only Rzhev content was `rzhev42`, Operation Mars in November-December.
        // Verified (Wikipedia, Battle of Rzhev, summer 1942, 2026-09-24): there was an earlier,
        // separate operation first — the First Rzhev-Sychyovka Offensive, 30 July-23 August 1942 —
        // fought by Konev's Kalinin Front and Zhukov's Western Front (20th, 31st, 5th, 33rd
        // Armies) against Model's 9th Army. Karmanovo itself fell to the 20th Army on 23 August,
        // the operation's near-final day, after which it "could advance no further against a
        // shortened and strengthened German line." Combined Soviet losses across the participating
        // armies ran above 290,000; German 9th Army alone lost over 53,000 by mid-September. The
        // line barely moved — contemporaries called it the Rzhev Meat Grinder. This is a distinct,
        // earlier operation from Mars, not the same one under another name, and it is inserted here
        // as a new predecessor to `autumnWeight42` (all four `next: "autumnWeight42"` sites in
        // `order227_42` below now route through it instead).
        get rzhevSummer42() {
          return {
          date: "JULY – AUGUST 1942",
          title: "The First Blow at the Salient",
          historicalRecord: true,
          situation:
            "While Case Blue tears open the southern front, Zhukov has his own offensive under way in the centre, where the Western and Kalinin Fronts are pushing to crack the German salient at Rzhev before it can be reinforced from elsewhere. Konev's armies opened the attack on the 30th of July with the heaviest artillery preparation the front has yet fired; the Western Front's own assault followed days later, driving towards Karmanovo and the Vazuza. Model's 9th Army has thrown five fresh divisions into the gap and steadied the line. The advance now goes a village at a time, and every village costs a division's worth of men.",
          choices: [
            {
              label: "Press the assault to its historical limit: Karmanovo or the last man",
              advisor: { name: "Zhukov", position: "The salient does not open by itself but because the cost is paid, until it costs less than staying closed." },
              historical: true,
              setFlags: { rzhevSummer42: "pressed" },
              impact: { manpower: -2, fuel: 0, initiative: 0 },
              next: "autumnWeight42",
              outcome:
                "What happened. The offensive ran five more weeks past this point, capturing Karmanovo on the 23rd of August and a bridgehead over the Vazuza near Zubtsov, and then stopping, unable to force the shortened line Model had built behind the first collapse. Combined losses across the participating armies passed 290,000; German 9th Army alone lost over 53,000 by mid-September. The salient held. Contemporaries called it the Rzhev Meat Grinder, and Soviet official histories stayed quiet about the toll for decades.",
            },
            {
              label: "Scale the offensive back to holding pressure: preserve the armies for autumn",
              advisor: { name: "Konev", position: "He inherits this front from Zhukov at the end of the month regardless, and would rather inherit armies than a casualty report." },
              setFlags: { rzhevSummer42: "limited" },
              impact: { manpower: 1, fuel: 0, initiative: -1 },
              next: "autumnWeight42",
              outcome:
                "Speculative. The historical operation never broke the salient at any cost, so trading the second half of its casualty bill for a smaller advance forfeits little the full-price version bought. What it costs is a hedge, not a result, if Mars is chosen again in the autumn, it will be argued for by the same logic that just failed here, against the same commander, on the same ground.",
            },
          ],
        };
        },
        get order227_42() {
          return {
          date: "JULY 1942",
          title: "Not One Step Back",
          historicalRecord: true,
          situation:
            "As the German summer offensive tears open the southern front, Order No. 227 arrives from Moscow. History remembers it by its refrain, Ni shagu nazad, not one step back. Its instruments are written into the text. There are blocking detachments behind wavering units, penal battalions for officers and men judged to have retreated without orders, and a definition of 'panic-monger' loose enough to reach anyone. It is one of the most notorious documents of the Soviet war, and one of the most argued over. Historians still dispute how much of the stiffening of the front came from its terror and how much from its frank admission of how desperate the country's position was." +
            (flags.border41 === "withdraw"
              ? " This command has argued for a fighting withdrawal before, at the border in June of last year, and survived saying so. Order 227 is Moscow settling that argument for good, in writing, for every headquarters and not just this one."
              : flags.border41 === "hold"
              ? " This command never had to make the case for trading ground that Order 227 now forecloses outright. The border was held, not withdrawn, and the question the order answers was never really this desk's own open question."
              : "") +
            (flags.kharkov42 === "withdraw"
              ? " The southern front that was not spent in the Izyum salient in May is the one thing about this summer that the real Stavka never had. It is retreating, but it is retreating with its armies, and the order that was written for a front that had lost them reads, here, more like a standing instruction than a reaction."
              : flags.kharkov42 === "attack"
              ? " The front that lost 277,000 men in the Izyum salient in May is the front this order is being written for, and everyone here knows which decision it follows."
              : "") +
            (flags.centerBroken42 === "pocket"
              ? " In the centre, for once, there is nothing to hold. The winter's pocket at Vyazma has put the Germans a long way from Moscow, and the order's blocking detachments belong to the other front."
              : "") +
            (flags.forkStalingradConsolidate
              ? " One thing on the southern front does not fit the pattern Order 227 was written for. German forward units approaching the city are reported to be stopping short of it instead of pushing straight into the outskirts, a pause nobody here ordered or expected."
              : "") +
            (flags.hardMode && (flags.suspicion || 0) >= 2
              ? " Your own headquarters is, by this point in the war, a place the special section has visited more than once. The order's language about panic-mongers and defeatists stretches far enough to reach anyone at this headquarters, obedient or not, hesitant or not. No order at this point is read as merely an order."
              : ""),
          choices: [
            {
              label: "Enforce the order in full: blocking detachments, penal units, the entire apparatus",
              advisor: { name: "Shcherbakov", position: "The order does not ask to be admired, but obeyed, visibly, until the front believes it." },
              historical: true,
              setFlags: { order227: "enforce" },
              impact: { manpower: -1, fuel: 0, initiative: 0 },
              next: flags.centerBroken42 === "pocket" ? "autumnWeight42" : "rzhevSummer42",
                            outcome:
                "The order was read aloud to every unit in the Red Army; penal battalions and blocking detachments became institutional facts, and hundreds of thousands of men eventually passed through the penal system, used for the war's most lethal tasks. Whether the terror or the candour did more of the work is still disputed, and soldiers' memoirs cite both. The collapse of the southern front slowed, and the human cost of the method was part of how it worked.",
              uncertain: flags.hardMode && (flags.suspicion || 0) >= 2
                ? [
                    {
                      weight: 100 - 5 * (flags.suspicion || 0),
                      title: "Enforced, and enough",
                      impact: { manpower: -1, fuel: 0, initiative: 0 },
                      next: flags.centerBroken42 === "pocket" ? "autumnWeight42" : "rzhevSummer42",
                      outcome:
                        "The order was enforced to the letter (penal battalions, blocking detachments, the full apparatus) and this time full compliance is what the file wanted to see. The southern front's collapse slows. Nothing further is asked of this headquarters this month.",
                    },
                    {
                      weight: 5 * (flags.suspicion || 0),
                      title: "Recalled",
                      setFlags: { purged: true, purgedAt: "order227_42-obedient" },
                      impact: { manpower: 0, fuel: 0, initiative: 0 },
                      next: "END",
                      outcome:
                        "Full enforcement, to the letter, changes nothing about a file that was already open. By this stage of the terror, nobody really doubted that this headquarters would comply. It was whether compliance would be believed. This time, it isn't.",
                    },
                  ]
                : undefined,
            },
            {
              label: "Transmit the order, but leave enforcement to commanders' discretion at the front",
              advisor: { name: "Vasilevsky", position: "The words will do their work read aloud once, while blocking detachments standing behind men already fighting for their lives are rifles pointed the wrong way." },
              setFlags: { order227: "discretion", suspicion: Math.min(5, (flags.suspicion || 0) + 1) },
              suspicionDelta: 1,
                            impact: { manpower: 1, fuel: 0, initiative: 0 },
              next: flags.centerBroken42 === "pocket" ? "autumnWeight42" : "rzhevSummer42",
              outcome:
                "Speculative. Some front commanders argued for this in private and some did it without saying so. The order's admission of crisis is read to every army, but its cruellest instruments are used sparingly. Within months, as the crisis passed, most of the order's disciplinary machinery was softened in the real war, and this command simply starts there.",
              uncertain: flags.hardMode
                ? [
                    {
                      weight: 100 - (5 + 5 * (flags.suspicion || 0)),
                      title: "The discretion holds",
                      impact: { manpower: 1, fuel: 0, initiative: 0 },
                      next: flags.centerBroken42 === "pocket" ? "autumnWeight42" : "rzhevSummer42",
                      outcome:
                        "This is probably how it went with the commanders who argued for it in private and the ones who did it without saying so. The order's admission of crisis is read to every army, while its cruellest instruments are used sparingly. The paperwork records full compliance. Nobody checks the paperwork closely this month, because the front is too busy surviving.",
                    },
                    {
                      weight: 5 + 5 * (flags.suspicion || 0),
                      title: "Recalled",
                      setFlags: { purged: true, purgedAt: "order227_42" },
                      impact: { manpower: 0, fuel: 0, initiative: 0 },
                      next: "END",
                      outcome:
                        "Softening the enforcement of the most explicit order Moscow has issued all war is a decision that requires nobody to report it, and someone does. By 1942 the apparatus reaches for commanders less freely than in 1941; it has not stopped reaching entirely, and an officer who edited Order No. 227 into a suggestion has made himself the easiest possible example.",
                    },
                  ]
                : undefined,
            },
          ],
        };
        },
        get stalingradStreets42() {
          return {
          date: "SEPTEMBER – NOVEMBER 1942",
          title: "The City on the Volga",
          historicalRecord: true,
          situation:
            "Sixth Army is inside Stalingrad, and the battle has become what the word 'Stalingrad' now means. It is a fight measured in buildings, in floors, and in hours of life expectancy. Chuikov's 62nd Army holds a shrinking strip of ruins against the river. His emerging doctrine is unconventional and deliberate'hug' the enemy so closely that German air and artillery superiority cannot be used without hitting their own men, feed the fight in small packets across the Volga at night, make every cellar cost a squad. Some staff officers press for a conventional defence, with proper lines, proper reliefs, proper distances, and proper exposure to everything the Luftwaffe can drop." +
            (flags.caucasus42 === "elastic"
              ? " No reinforcement the Caucasus front gave up for room to manoeuvre is reaching this city. Stalingrad's defenders are fighting with what Chuikov already has, whichever mountain valley the German advance is wearing itself out in."
              : flags.caucasus42 === "terek"
              ? " The rigid Terek line to the south is holding on its own reserves, at least, which is one flank Chuikov doesn't have to think about tonight."
              : ""),
          choices: [
            {
              label: "Chuikov's way: hug them, bleed them, hold the rubble at grenade range",
              advisor: { name: "Chuikov", position: "Every German who wants a building must come inside and meet the defenders on the stairs, and their bombers cannot tell one staircase from the other. That is the whole doctrine." },
              historical: true,
              setFlags: { stalingradStreets: "hug" },
              impact: { manpower: -1, fuel: 0, initiative: 1 },
              next: "stalingradCounter42",
              // Round 26 (item 1). The defence of the city itself, September to November 1942. Facts checked 2026-10-08
              // (Wikipedia, Battle of Stalingrad): Chuikov took over the 62nd Army on 11 September; the 13th Guards Rifle
              // Division under Rodimtsev crossed the Volga on 14 and 15 September to reinforce it; the Luftwaffe's bombing
              // of 23 August had reduced the city to rubble; the German offensives into the city began on 13 September, the
              // big attack on the tractor factory was on 14 October and the last assaults were made on 11 November; the
              // Soviet defenders held Mamayev Kurgan, the Red October factory, Pavlov's House and Lyudnikov's Island at
              // various times, fighting at close quarters, with snipers; by mid-November the Germans had pushed them back
              // to narrow zones along the west bank of the Volga; the army was supplied by ferries from the east bank, where
              // the artillery stood and covered the crossing; Operation Uranus began on 19 November.
              keyBattleSubgame: {
                id: "stalingradCity42",
                title: "Order of Battle: The Strip on the Volga",
                flavor:
                  "Sixth Army is in the city, and the 62nd Army is in a strip of ruins a few hundred metres deep along the river, with the Volga at its back and nothing but ferries to bring it anything. Chuikov has taken command in the middle of September and means to hold. The Luftwaffe rules the sky, and the German guns can reach every street. Behind him on the east bank stand the army's own guns, which can fire over the river into the ruins, and every night the ferries bring men and shells across under fire. What's decided here is how the weight is spread between the rifle divisions that have to hold the buildings, the guns on the east bank, the assault groups that fight at grenade range, and the ferries that keep the army alive.",
                categories: [
                  { id: "rifle", name: "The Rifle Divisions", meter: "manpower" },
                  { id: "guns", name: "East-Bank Artillery", meter: "fuel", strand: "steel" },
                  { id: "groups", name: "Assault Groups in the Ruins", meter: "manpower" },
                  { id: "ferries", name: "The Volga Ferries", meter: "initiative" },
                ],
                // The rifle divisions and the guns hold the strip; the assault groups are what makes the ruins cost the Germans; the ferries keep it all alive.
                effectiveness: { rifle: 2.2, guns: 2.3, groups: 2.4, ferries: 2.0 },
                orderOfBattle: {
                  rifle: {
                    units: [
                      "The 13th Guards Rifle Division under Rodimtsev, which crossed the Volga on 14 and 15 September",
                      "The other rifle divisions of the 62nd Army holding the strip along the river",
                    ],
                    real: "Divisions crossed the Volga and were used up within days. By mid-November the army held only narrow zones along the west bank.",
                  },
                  guns: {
                    units: [
                      "The artillery on the east bank, firing over the river into the city",
                      "The rocket batteries and mortars that could reach the German lines in the ruins",
                    ],
                    real: "The guns on the east bank covered the crossings and the ruins, and were among the few things the Luftwaffe could not silence.",
                  },
                  groups: {
                    units: [
                      "The assault groups of a dozen men each, fighting for single buildings",
                      "The snipers and the strongpoints: Mamayev Kurgan, the Red October factory, Pavlov's House",
                    ],
                    real: "Chuikov's men fought at close quarters so that the German aircraft and guns could not be used without hitting their own men.",
                  },
                  ferries: {
                    units: [
                      "The ferries and boats of the Volga flotilla, crossing from the east bank under fire",
                      "The sappers and the stretcher parties on the landing stages",
                    ],
                    real: "The army was supplied across the river every night by ferry, and the wounded went back the same way. The landing stages were under fire all day.",
                  },
                },
                hardRule: { text: "Stalin's order stands. Not one more step is to be given, and the strip on the river is to be held where it is.", noGiveGround: true },
                conditions: "Early autumn turning to the first frosts, in a city of ruins, with the Volga running full behind and ice not yet on it.",
                terrainModifiers: { ferries: 0.9 },
                terrainNotes: { ferries: "the crossing under fire" },
                attrition: [
                  { category: "rifle", atLeast: 3, meter: "manpower", delta: -1, reason: "Divisions that cross the river do not last" },
                  { category: "ferries", atLeast: 3, meter: "initiative", delta: -1, reason: "Boats lost on the crossing" },
                ],
                // Field decision: the day of the great attack on the factories. Facts: the big German assault on the
                // tractor factory district began on 14 October. The three answers are the real options before Chuikov
                // that morning; the payoff against each German setup is modeled.
                decisions: [
                  {
                    id: "theFactoryDay",
                    time: "1230",
                    title: "The factory district",
                    prompt: "A heavy German attack is going in against the factories in the north of the city, with every aircraft the Luftwaffe has over it. The line is bending, and the reserve is a single regiment on the east bank.",
                    options: [
                      {
                        id: "counterattackNow",
                        name: "Counterattack with the regiment at once",
                        note: "Throws the Germans back, if they are not yet in strength, and uses the last reserve.",
                        bonus: 0,
                        bonusByPosture: { landingStage: 3, factoryWeight: -3, flameAndSappers: 1 },
                        meters: { manpower: -1 },
                        costReason: "The last reserve spent",
                        reportLine: "The reserve regiment is ferried across and goes in at once against the German assault.",
                      },
                      {
                        id: "fallBackToTheStrip",
                        name: "Fall back to the next line and make them come on",
                        note: "Saves the garrison of the factories, and gives up buildings that cost blood to hold.",
                        bonus: 0,
                        bonusByPosture: { landingStage: -1, factoryWeight: 3, flameAndSappers: 0 },
                        reportLine: "The defenders of the factory yards fall back one line, leaving the Germans the ruined workshops.",
                      },
                      {
                        id: "guns",
                        name: "Call down every gun on the east bank",
                        note: "Fires into our own ruins as well as theirs.",
                        bonus: 0,
                        bonusByPosture: { landingStage: 1, factoryWeight: 1, flameAndSappers: 4 },
                        reportLine: "Every gun on the east bank is turned on the factory yards, and the shells fall on friend and foe alike.",
                      },
                    ],
                  },
                ],
                categoryContext: {
                  rifle:
                    "The rifle divisions hold the buildings, the streets and the cellars. Each commitment here puts more of them across the river and into the line, at a cost in men that nothing else in the city matches.",
                  guns:
                    "The guns on the east bank are the heaviest weapon the 62nd Army has, and they can fire over the river without being touched by the German infantry. Each commitment here puts more guns and more shells behind the line.",
                  groups:
                    "In every building the Germans meet the assault groups, a dozen men with grenades, submachine guns and a flamethrower. Each commitment here puts more of them in the ruins, fighting for a floor at a time.",
                  ferries:
                    "The ferries bring across the men and shells, and take away the wounded, every night under fire. Each commitment here puts more boats on the river and more men on the landing stages.",
                },
                flashups: {
                  rifle: [
                    "A rifle company crosses the Volga at night in the dark and goes into the ruins at once.",
                    "A battalion in a cellar counts its men and finds a third of them left.",
                    "A division commander looks at the map and moves his headquarters to the bank of the river.",
                    "A regiment holds a street corner for three days and is relieved by a company.",
                    "A sergeant leads a handful of men back from the line to the landing stage.",
                  ],
                  guns: [
                    "A battery on the east bank fires over the river and the shells land among the German infantry.",
                    "A rocket battery fires a salvo from a gully and moves at once.",
                    "A German aircraft finds a gun position on the bank and the battery moves.",
                    "An artillery observer calls down fire on a building his own men have just left.",
                    "A battery runs short of shells and waits for the night's ferry.",
                  ],
                  groups: [
                    "A group of ten men takes the ground floor of a building and fights for the next.",
                    "A sniper takes up a position in a wrecked water tower and waits.",
                    "A group in Pavlov's House holds the building for days against everything sent at it.",
                    "A flamethrower team clears a cellar at the point of a grenade.",
                    "A group is cut off in a factory shed and fights on through the night.",
                  ],
                  ferries: [
                    "A ferry crosses the river under fire with its deck full of men.",
                    "A boat is hit in mid-river, and the men aboard are lost.",
                    "A stretcher party waits on the landing stage for the next boat across.",
                    "Sappers repair a landing stage that has been smashed by shellfire.",
                    "A tug brings two barges of ammunition across the river in the dark.",
                  ],
                },
                reportTimes: { open: "0500", contact: "0630", cats: ["0800", "1030", "1230", "1430"], reserve: "1630", counter: "1830" },
                idleLines: {
                  rifle: [
                    "No more divisions are sent across the river, and the strip is held by what is in it.",
                    "The rifle divisions are left as they are, and the line bends where it is thinnest.",
                  ],
                  guns: [
                    "The guns on the east bank fire what they have always fired, and nothing more is added.",
                    "No more shells are brought up to the batteries on the bank, and the fire dwindles.",
                  ],
                  groups: [
                    "No more assault groups are put into the ruins, and the Germans move through them more freely.",
                    "The buildings are held by the men already in them, and nobody is sent to retake those that are lost.",
                  ],
                  ferries: [
                    "No more boats are put on the river, and what crosses is what the ferries could already carry.",
                    "The landing stages are left to the crews already on them, and the wounded wait for the night.",
                  ],
                },
                verdicts: ["The Strip Holds", "The Strip Is Cut Through"],
                verdictGrades: {
                  clean: "The divisions, the guns, the assault groups and the ferries held together, and the German attack stopped in the ruins short of the river.",
                  costly: "The strip on the river holds, but the divisions that held it are used up and the ferries are barely running.",
                  marginal: "The Germans reach the river in places, and the army holds two thin strips instead of one.",
                  total: "The Germans cut through the strip to the river, and the army is divided into pockets with no way across.",
                },
                counterattack: {
                  category: "groups",
                  severity: { landingStage: 2, factoryWeight: 2, flameAndSappers: 1 },
                  warn: {
                    1: "German infantry with flamethrowers and sappers are moving up through the ruins.",
                    2: "A strong German attack, with tanks and aircraft over it, is coming down on the landing stage.",
                  },
                  results: {
                    repulsed: "The German attack is stopped in the ruins before it reaches the river, and the strip is held.",
                    heldAtCost: "The strip holds, at a heavy cost in the assault groups that held it.",
                    broke: "The Germans break through to the river, and the strip is divided in two.",
                    gaveGround: "The defenders give up a block of ruined buildings rather than be cut off in them.",
                  },
                },
              },
              outcome:
                "What happened, and it worked. Hugging the enemy took away the German advantage in the air inside the city and turned Sixth Army's strength into a weakness, fed piecemeal into the rubble. Above all it held the fight in place, drawing in German attention and reserves while Uranus massed on the flanks. The cost inside the 62nd Army was staggering and Chuikov never pretended otherwise; divisions crossed the Volga and ceased to exist in days. The city held by just as much as it needed to. The last few hundred metres to the river were never lost.",
              uncertain: [
                  {
                    weight: modWeight(70, meters.manpower),
                    title: "The strip holds",
                    setFlags: { stalingradResult: "held" },
                    impact: { manpower: -1, fuel: 0, initiative: 1 },
                    outcome:
                      "What happened, and it worked. Hugging the enemy took away the German advantage in the air inside the city, turned Sixth Army's strength into a weakness fed piecemeal into the rubble, and held the fight in place while Uranus massed on the flanks. Divisions crossed the Volga and ceased to exist in days, and Chuikov never pretended otherwise. By mid-November the army held only narrow zones along the west bank, and the last few hundred metres to the river were never lost.",
                  },
                  {
                    weight: 100 - modWeight(70, meters.manpower),
                    title: "The strip is cut through",
                    setFlags: { stalingradResult: "cut" },
                    impact: { manpower: -2, fuel: 0, initiative: 0 },
                    outcome:
                      "Speculative. The German attack reaches the river in two places before the strip can be reinforced, and the 62nd Army is left holding separate pockets of ruins with nothing but boats between them. The ferries run only at night and the pockets live on what they can carry. Chuikov keeps the factory district and the centre alive, as he did historically, but not as one army, and Stalingrad costs more and holds on by less when Uranus begins.",
                  },
              ],
            },
            {
              label: "A conventional defence: proper lines and reliefs, spare the 62nd the meat-grinder method",
              advisor: { name: "Yeryomenko", position: "Doctrine written in a burning cellar is desperation with good publicity, and an army given a real defensive framework will hold longer than mystique will." },
              setFlags: { stalingradStreets: "conventional" },
              impact: { manpower: 1, fuel: 0, initiative: -1 },
              next: "stalingradCounter42",
              outcome:
                "Speculative, and most studies think the conventional alternative fails sooner. Ordinary lines at ordinary distances are exactly what German air and artillery superiority was built to destroy. The 62nd Army husbands its men better week to week, and likely gets pushed into the Volga sooner, which puts the entire Uranus timetable, built on the city continuing to hold and consume, under pressure it historically never faced.",
            },
          ],
        };
        },
        get escapedRemnants43() {
          return {
          date: "DECEMBER 1942",
          title: "What the Looser Ring Let Through",
          historicalRecord: false,
          situation:
            "The shallower encirclement did what it was built to do, closing faster and holding tighter against relief. It also let through what a looser ring always lets through, organised German remnants that fought clear of the pocket before it sealed, not the disorganised stragglers a tighter trap would have left. They are somewhere on the winter steppe now, still armed, still capable of forming a defensive line if given the time to do it.",
          choices: [
            {
              label: "Detach mobile forces to hunt the remnants down before they can regroup",
              advisor: { name: "Rotmistrov", position: "Every day they are loose is a day they use to become a line instead of a rumour, and tanks can still catch them where infantry cannot." },
              historical: false,
              setFlags: { escapedRemnants43: "hunt" },
              impact: { manpower: -1, fuel: -1, initiative: 0 },
              next: "southernPursuit43",
              outcome:
                "The shallow ring created the problem, and this is the forceful answer to it. Armour breaks off from the main pursuit to run the remnants down before they can organise, at a real cost in fuel and pace that the wider offensive can ill afford to spend on mopping up. Most of what escaped is caught or scattered for good. The gaps in the ring are closed after the event, at a price the deep envelopment would never have had to pay.",
            },
            {
              label: "Let them go: the main offensive's momentum matters more than a clean count",
              advisor: { name: "Vasilevsky", position: "This is not the business of accounting but of not stopping, so let the remnants be someone else's problem, later and smaller." },
              historical: false,
              setFlags: { escapedRemnants43: "letGo" },
              impact: { manpower: 1, fuel: 0, initiative: 0 },
              next: "southernPursuit43",
              outcome:
                "This puts the offensive first. The main pursuit keeps its full weight and pace, and the remnants who escaped are left to whatever the front's rear security troops can make of them. Some truly disappear into the winter; a smaller fraction reappears later, reorganised, as the kind of scratch defensive line the tighter historical envelopment made considerably rarer.",
            },
          ],
          };
        },

        get southernPursuit43() {
          return {
          date: "DECEMBER 1942 – JANUARY 1943",
          title: "The Bigger Prize",
          historicalRecord: true,
          situation:
            "With Sixth Army sealed in the Stalingrad pocket, a larger chance shows on the map. German Army Group A is still deep in the Caucasus, at the end of a single exposed corridor that runs through Rostov. A hard drive on Rostov could close that corridor and trap not one army but a whole army group, a disaster that would make even Stalingrad look like a rehearsal. The historical Stavka saw it, reached for it, and watched it slip away. The drive fell short and Army Group A conducted one of the war's great escapes. How much to stake on the reach is what's being decided." +
            (flags.uranus42 === "deep"
              ? " The ring that closed around Sixth Army last month closed deep and clean, nothing of note slipped it, and the same divisions freed by that fuller envelopment are the ones this drive on Rostov would use."
              : flags.uranus42 === "shallow"
              ? " The looser ring Stavka chose at Stalingrad let a real slice of German strength escape west before it closed, and this month that strength is what a drive on Rostov would run into first."
              : "") +
            (flags.uranusResult === "deep" ? keyBattleEcho("uranus", flags) : ""),
          choices: [
            {
              label: "Drive hard for Rostov: trap Army Group A in the Caucasus entirely",
              advisor: { name: "Vatutin", position: "Stalingrad is already won but has not finished happening, and Rostov is the door to a bigger room, closing on its own schedule and not ours." },
              historical: true,
              setFlags: { pursuit43: "rostov" },
              impact: { manpower: -1, fuel: -1, initiative: 0 },
              next: "kharkov43",
              uncertain: [
                {
                  weight: modWeight(flags.uranus42 === "deep" ? 33 : flags.uranus42 === "shallow" ? 18 : 25, meters.fuel),
                  title: "The door slams",
                  impact: { manpower: 0, fuel: -1, initiative: 1 },
                  next: "southernVacuum43",
                  outcome:
                    "The reach succeeds where the real one fell short. Rostov falls before Army Group A can get back through the corridor, and the largest encirclement of the war closes round a whole army group. This is at the favourable edge of what the logistics could plausibly allow, and it is marked as such. The German southern front does not just lose a battle. It loses its whole structure a year before it did historically, and suddenly there is very little German army left between Stavka and the Balkans.",
                },
                {
                  weight: 100 - modWeight(flags.uranus42 === "deep" ? 33 : flags.uranus42 === "shallow" ? 18 : 25, meters.fuel),
                  title: "The great escape",
                  next: "rostovAftermath43",
                  impact: { manpower: -1, fuel: -1, initiative: 0 },
                  outcome:
                    "The drive on Rostov, running on the same exhausted logistics as everything else that winter, fell short by days, and Army Group A executed one of the war's most skilful withdrawals through the closing gap, extracting the bulk of its strength to fight on. The attempt was correct and the Germans were simply better at leaving than the pursuit was at arriving; most staff studies since have scored it the same way. What Stavka does with a pursuit that arrived late is the next real question.",
                },
              ],
            },
            {
              label: "Consolidate around Stalingrad: reduce the pocket first, secure what's already won",
              advisor: { name: "Rokossovsky", position: "A quarter-million Germans are in a ring held shut by his army, and one historic victory should be finished before shopping for a second." },
              setFlags: { pursuit43: "consolidate" },
              impact: { manpower: 1, fuel: 1, initiative: -1 },
              next: "kharkov43",
              outcome:
                "The cautious allocation has a clear result. The pocket is reduced faster and more cheaply, the winter's gains are properly secured, and Army Group A walks out of the Caucasus untouched, its escape not even contested. The safest version of the winter, and the one that leaves the largest German force intact for 1943's battles.",
            },
          ],
        };
        },
        get partisans43() {
          return {
          date: "SPRING – SUMMER 1943",
          title: "The War Behind the Lines",
          historicalRecord: true,
          situation:
            "By 1943 the partisan movement in the occupied territories has grown from scattered groups surviving in the woods into a force Moscow can direct, perhaps 200,000 armed fighters with radio links to the Central Staff. As the Kursk confrontation builds, what to spend them on is the real decision. The staff's plan, what will become Operation Rail War, proposes coordinated mass attacks on the rail network feeding the German buildup. The quieter alternative is to keep the partisans gathering intelligence and saving their strength, because visible sabotage brings reprisals against civilians on a scale the movement cannot prevent.",
          choices: [
            {
              label: "Launch the Rail War: coordinated mass sabotage of the German supply network",
              advisor: { name: "Ponomarenko", position: "Twenty thousand rails cut in one month is not sabotage but a second front made of track beds, and it costs no divisions." },
              historical: true,
              setFlags: { partisans43: "railWar" },
              impact: { manpower: 0, fuel: 1, initiative: 0 },
              next: "kurskDefense43",
              uncertain: [
                {
                  weight: 40,
                  title: "Closer to paralysis than the record usually credits",
                  impact: { manpower: 0, fuel: 2, initiative: 0 },
                  outcome:
                    "Tens of thousands of demolition charges hit the rail network feeding Kursk, and this time the locomotives go with the track. They are much harder to replace, and their loss is what the operation's planners had promised. German logistics into the salient tighten measurably in the weeks before the offensive. The reprisals follow as they always did. Villages are burned and people shot at ratios set in advance, on a scale that has nothing to do with how well the sabotage worked.",
                },
                {
                  weight: 60,
                  title: "Rails, not locomotives: the sceptics' reading",
                  impact: { manpower: 0, fuel: 1, initiative: 0 },
                  outcome:
                    "The charges go in by the tens of thousands and the disruption is real, but it is track, not locomotives. The rails are relaid faster than they are cut, and the paralysis Ponomarenko promised Stavka does not arrive. The reprisals come all the same. Villages are burned and people shot at ratios set in advance, which never had anything to do with how much damage the partisans did.",
                },
              ],
            },
            {
              label: "Keep them dark: intelligence and preservation over visible sabotage",
              advisor: { name: "Sudoplatov", position: "A partisan who cuts a rail is spent in one night, while one who reads the timetable feeds the front forever, and brings no burned village down on the people hiding him." },
              setFlags: { partisans43: "intelligence" },
              impact: { manpower: 1, fuel: 0, initiative: 0 },
              next: "kurskDefense43",
              outcome:
                "A modelled alternative. Under the quieter doctrine the movement's value as a source of intelligence, already large in the real war, becomes its whole purpose, and the cycle of reprisals that visible sabotage fed runs noticeably cooler. The cost is the Rail War's real, if debated, contribution to the Kursk defensive victory, and the harder-to-measure effect that visible resistance had on both occupied morale and German rear-area nerves.",
            },
          ],
        };
        },
        get eastPrussia45() {
          return {
          date: "JANUARY – APRIL 1945",
          title: "The Fortress in the Rear",
          historicalRecord: true,
          situation:
            "The Vistula–Oder advance has left German East Prussia, and the fortress city of Königsberg, cut off but unconquered in the rear, a garrison of hundreds of thousands behind the main axis of advance. In the real war Stavka committed huge forces to storming it, and reducing some of the most heavily fortified ground in Europe took two and a half months. The alternative was always there on the map. Seal it off, screen it, and leave a garrison that can no longer affect the war to rot on the wrong side of the front while everything else drives on Berlin." +
            (flags.finlandOutcome === "occupation"
              ? " The men still garrisoning a hostile Finland are not available for either answer here. It is a cost from another front, still being paid on this one."
              : flags.finlandOutcome === "armistice"
              ? " The northern flank settled by armistice rather than occupation means every division that would otherwise be garrisoning Finland is available for whichever answer this staff chooses."
              : ""),
          choices: [
            {
              label: "Storm East Prussia and Königsberg: no intact German army group stays in the rear",
              advisor: { name: "Vasilevsky", position: "The arguments for leaving it have been read, and so has the fortress's artillery inventory. It sits astride the Baltic flank of everything that comes next, so it comes down." },
              historical: true,
              setFlags: { eastPrussia45: "storm" },
              impact: { manpower: -2, fuel: 0, initiative: 0 },
              next: "balatonVienna45",
              outcome:
                "The East Prussian operation became one of the costliest campaigns of the war's final year. Königsberg itself fell in April after a siege reduction of exceptional violence, and total Soviet casualties in the operation ran into the hundreds of thousands. Whether the fortress truly threatened the Berlin axis or only offended the doctrine that no enemy force stays intact in the rear is still debated. In the real war the price was paid regardless.",
            },
            {
              label: "Seal it and starve it: screen the fortress, keep the weight on Berlin",
              advisor: { name: "Rokossovsky", position: "A garrison with no fuel, no relief and no war left to affect is not a threat but a prisoner-of-war camp that has not finished the paperwork." },
              setFlags: { eastPrussia45: "sealed" },
              impact: { manpower: 2, fuel: 0, initiative: 0 },
              next: "maskingForceQuestion45",
              outcome:
                "A screened East Prussia can shell the Baltic coast and tie down a masking force, and it can do almost nothing else. The real Courland garrison spent the end of the war like that, intact and irrelevant, until the surrender. The men the historical storm used up are kept for the Berlin operation. What is lost is harder to count. The real campaign was also about what East Prussia meant, the war carried at last, and terribly, into the country that started it. What to do with the troops now watching a garrison that cannot affect the war is a separate and smaller question.",
            },
          ],
        };
        },
        get berlinRivalryIncident45() {
          return {
          date: "APRIL 1945",
          title: "Fire in the Smoke",
          historicalRecord: false,
          situation:
            "Two Soviet spearheads, each convinced the other is a slower-moving problem rather than an army sharing the same burning city, exchange fire in the confusion of a converging double envelopment. It is the kind of incident every army that fights this way has feared and rarely spoken of afterwards. With the war days from its end, Stavka has to decide what to do about a story that reflects badly on the rivalry Stalin himself engineered. This is the exact cost the decision to let both fronts race for the city rather than concentrate behind a single thrust was always going to risk somewhere. It has just arrived a few days before the surrender rather than after it.",
          choices: [
            {
              label: "File it honestly: the incident goes into the record, consequences where they're due",
              advisor: { name: "Antonov", position: "Berlin's fall is days away, and it is better for this to cost someone a reprimand now than to cost the army its truthfulness about itself for the next fifty years." },
              setFlags: { berlinRivalryIncident45: "honest" },
              impact: { manpower: 0, fuel: 0, initiative: -1 },
              next: "prague45",
              outcome:
                "It is the rarer choice, and the harder one to make about your own celebrated victory in its last week. The incident goes into the record plainly, without the usual smoothing. It changes nothing about Berlin's fall, and it costs the victory a small piece of the myth the rivalry was already generating for itself.",
            },
            {
              label: "Absorb it quietly: the victory's story doesn't need this chapter",
              advisor: { name: "Zhukov", position: "The city falls in days, and none of them will be spent explaining a tragedy neither front intended to a Stavka that engineered the conditions for it." },
              historical: false,
              setFlags: { berlinRivalryIncident45: "quiet" },
              impact: { manpower: 0, fuel: 0, initiative: 1 },
              next: "prague45",
              outcome:
                "This is the likelier choice, and the one the record of a victorious war tends to make about its costliest week. The incident is lost in the general chaos of the assault and never recorded as anything separate, the way most of what a converging double envelopment costs ends up in the after-action file as 'friendly fire, confirmed unavoidable'.",
            },
          ],
        };
        },
        get berlinAssault45() {
          return {
          date: "APRIL 16 – MAY 2, 1945",
          title: "Seelow and the City",
          historicalRecord: true,
          situation:
            "The final assault. Between the Oder bridgeheads and Berlin stand the Seelow Heights, the last prepared defensive line of the war. Heinrici has manned them with everything he could scrape together, exactly where every Soviet planning map says the main blow must fall. Zhukov's plan for the opening night is a massed night attack behind 143 anti-aircraft searchlights, meant to blind the defenders. Some of his own staff press for patience, an extra day to suppress the heights properly before the infantry goes up them." +
            (meters.manpower <= -6
              ? " Nobody at this staff meeting needs to say it aloud. Four years of costly choices have left this army with too few men in the ranks to spend on a shock assault against a prepared line. Whatever Berlin costs from here, it will have to be taken the slow way. There is not a division to spare for the other."
              : "") +
            (flags.berlin45soviet === "concentrated"
              ? " Konev's front has no claim on the searchlights or the Seelow assault this week. Stavka settled that before the Oder bridgeheads were even secure, and this staff meeting is arguing tactics for one front's attack, not sorting out two."
              : flags.berlin45soviet === "race"
              ? " Zhukov's own urgency about the searchlights and the extra day has a second audience this week that the historical planning never quite had. Konev's front is coming from the south on its own schedule, and neither commander is inclined to be the one who arrives second."
              : ""),
          choices: [
            {
              label: "The searchlight assault: hit them tonight, blind them, take the heights by shock",
              advisor: { name: "Zhukov", position: "Every day Berlin stands is a day Konev's tanks get closer from the south, so the lights go on tonight." },
              historical: true,
              setFlags: { berlinAssault: "seelow" },
              impact: { manpower: -2, fuel: 0, initiative: 0 },
              next: flags.berlinRivalryStreets ? "berlinRivalryIncident45" : "prague45",
              // Round 26 (item 1). The Seelow Heights, 16 to 19 April 1945. Facts checked 2026-10-08 (Wikipedia, Battle of
              // the Seelow Heights): Zhukov's 1st Belorussian Front had about a million men, 3,059 tanks and self-propelled
              // guns and 16,934 guns and mortars, with the 8th Guards Army (Chuikov), the 5th Shock, 3rd Shock and 47th
              // Armies and the 1st Guards Tank Army (Katukov) and 2nd Guards Tank Army (Bogdanov); some 9,000 guns and
              // Katyushas fired over 500,000 shells in the first 30 minutes; the searchlights were meant to light the
              // ground, and the dust and smoke of the barrage made them ineffective; Heinrici's Army Group Vistula had the
              // 9th Army (Busse) with about 110,000 men and 587 tanks, in three lines (the riverbank screen, the Seelow
              // Heights, and the Wotan line 10 to 15 miles behind); the Oder floodplain had been flooded by releasing a
              // reservoir; Heinrici pulled the front-line troops back to the second line before the barrage; the first day
              // gained 4 to 6 kilometres, the second line was broken on the second day, and the final line on 19 April;
              // Stalin told Zhukov that Konev's tank armies would turn north toward Berlin.
              keyBattleSubgame: {
                id: "seelow45",
                title: "Order of Battle: The Seelow Heights",
                flavor:
                  "Zhukov has a million men, over three thousand tanks and self-propelled guns, and nearly seventeen thousand guns and mortars on the Oder, and Berlin is ninety kilometres behind the German line he has to break. Heinrici has spent a month digging three lines on the ground the maps said the blow would come, and has flooded the river plain at the foot of the heights. Stalin has made it plain that Konev's tank armies will turn north to Berlin if Zhukov does not get through. What's decided here is how the weight is spread between the barrage that opens the attack, the rifle armies that have to climb the heights behind it, the tank armies that have to get through, and the engineers who have to get them all across a flooded plain.",
                categories: [
                  { id: "barrage", name: "The Opening Barrage", meter: "fuel", strand: "steel" },
                  { id: "rifle", name: "Rifle Armies", meter: "manpower" },
                  { id: "tanks", name: "The Tank Armies", meter: "fuel", strand: "oil" },
                  { id: "engineers", name: "Engineers and Bridging", meter: "initiative" },
                ],
                // The barrage and the rifle armies break the line; the tank armies exploit; the engineers get them over the marsh.
                effectiveness: { barrage: 2.4, rifle: 2.3, tanks: 2.2, engineers: 1.9 },
                orderOfBattle: {
                  barrage: {
                    units: [
                      "The guns, mortars and Katyusha rocket launchers of the front, some 9,000 in the first barrage",
                      "The searchlights meant to light the ground when the infantry went forward",
                    ],
                    real: "More than 500,000 shells fell in the first 30 minutes. The searchlights were made useless by the dust and smoke the barrage raised, and the Germans had already pulled their front-line troops back to the second line.",
                  },
                  rifle: {
                    units: [
                      "The 8th Guards Army (Chuikov), in the centre of the attack",
                      "The 5th Shock, 3rd Shock and 47th Armies on either side of it",
                    ],
                    real: "The first day gained four to six kilometres through marsh and under fire from the heights, and the infantry were still fighting for the second line on the second day.",
                  },
                  tanks: {
                    units: [
                      "The 1st Guards Tank Army (Katukov)",
                      "The 2nd Guards Tank Army (Bogdanov)",
                    ],
                    real: "The tank armies were committed to the battle before the infantry had broken through. They added to the crowding on the narrow roads and were slowed by the antitank guns on the heights.",
                  },
                  engineers: {
                    units: [
                      "The bridging battalions and assault-boat units of the front",
                      "The sappers who had to clear the mines and lay roads across the flooded Oderbruch",
                    ],
                    real: "The Germans had flooded the plain below the heights by releasing a reservoir, and everything that crossed had to cross on the roads and bridges that the engineers could make.",
                  },
                },
                hardRule: { text: "Zhukov's plan stands as issued. The barrage is to open before dawn, the searchlights are to be used, and the tank armies are to be committed on the first day.", lockApproach: "tanksOnTheFirstDay" },
                conditions: "Mid-April on the Oderbruch: wet ground, flooded fields and a ridge of heights above them, with the roads the only firm ground.",
                terrainModifiers: { tanks: 0.85, engineers: 0.9 },
                terrainNotes: { tanks: "the flooded plain and narrow roads", engineers: "a flooded plain under fire" },
                attrition: [
                  { category: "rifle", atLeast: 3, meter: "manpower", delta: -1, reason: "The infantry climb the heights under fire" },
                  { category: "tanks", atLeast: 3, meter: "fuel", delta: -1, reason: "Tanks stuck in traffic burn their fuel" },
                ],
                // Field decision: the second day. Facts: the second line was broken by the night of 17 April, after a
                // day of fighting for it; Stalin told Zhukov that Konev's tank armies would turn north; Zhukov was under
                // pressure to get through. The three answers are the real options before Zhukov and Chuikov on the
                // second morning; the payoff against each German setup is modeled.
                decisions: [
                  {
                    id: "theSecondMorning",
                    time: "1100",
                    title: "The second morning",
                    prompt: "The first line is broken and the second is not. The roads are jammed with tanks, the infantry have lost a day, and Stalin's message about Konev has come in. The Germans are firing from the heights at everything that moves.",
                    options: [
                      {
                        id: "sendTheTanksIn",
                        name: "Send both tank armies in at once",
                        note: "Forces the issue, and adds to the jam on the roads.",
                        bonus: 0,
                        bonusByPosture: { secondLineHeld: -2, firstLineStrong: 3, floodedPlain: -3 },
                        meters: { fuel: -1 },
                        costReason: "Tanks stuck in traffic",
                        reportLine: "Both tank armies are ordered forward through the infantry, and the roads fill with them.",
                      },
                      {
                        id: "infantryFirst",
                        name: "Hold the tanks until the infantry have the heights",
                        note: "Slower, and it keeps the tanks out of the antitank guns.",
                        bonus: 0,
                        bonusByPosture: { secondLineHeld: 4, firstLineStrong: -2, floodedPlain: 2 },
                        meters: { initiative: -1 },
                        costReason: "A day given to Konev",
                        reportLine: "The tank armies are held back, and the rifle armies are ordered to take the heights.",
                      },
                      {
                        id: "bypassTheHeights",
                        name: "Send the tanks round the northern end of the heights",
                        note: "Avoids the strongest ground, over roads the engineers have not made.",
                        bonus: 0,
                        bonusByPosture: { secondLineHeld: 1, firstLineStrong: 0, floodedPlain: -1 },
                        reportLine: "The tank armies are sent north to go round the end of the heights.",
                      },
                    ],
                  },
                ],
                categoryContext: {
                  barrage:
                    "The barrage is meant to destroy the first German line and break the heart of the defence before the infantry go forward. Each commitment here puts more guns and rocket launchers into the first thirty minutes.",
                  rifle:
                    "The rifle armies have to take the ground the barrage has cleared and climb the heights behind it. Each commitment here puts more divisions into the first assault and the days that follow.",
                  tanks:
                    "The tank armies are meant to drive through the gap and into Berlin. Each commitment here puts more tanks forward onto the roads behind the infantry, early.",
                  engineers:
                    "The engineers make the roads and bridges across the flooded plain, and without them nothing crosses. Each commitment here puts more of the bridging and sapper units at the front.",
                },
                flashups: {
                  barrage: [
                    "The whole horizon lights up in a single sheet of flame as the barrage opens.",
                    "A battery of Katyushas fires and limbers up at once.",
                    "The searchlights come on, and the beams are lost in dust and smoke.",
                    "A gun crew loads and fires for half an hour without stopping.",
                    "A forward observer reports that the German trenches are empty.",
                  ],
                  rifle: [
                    "A rifle battalion goes forward behind the barrage and finds the trench empty.",
                    "Infantry wade through the flooded fields towards the foot of the heights.",
                    "A company is pinned down at the bottom of the slope by machine guns.",
                    "A regiment reaches the first road and the guns on the heights open on it.",
                    "A division commander moves his headquarters forward through a hail of shells.",
                  ],
                  tanks: [
                    "A column of T-34s stands in a jam on the one dry road.",
                    "A tank is hit by a Panzerfaust in a cutting, and the column behind it halts.",
                    "The leading tank of an army reaches the second line and draws the fire of every gun on the ridge.",
                    "A tank company is bogged down in the marsh and its crews abandon it.",
                    "A tank army commander drives along the jammed road and orders the column forward.",
                  ],
                  engineers: [
                    "A pontoon bridge goes into the water and the first tanks cross it.",
                    "Sappers clear a minefield under fire on the road to the heights.",
                    "A bridge is hit by German artillery and the engineers begin to repair it.",
                    "A battalion lays a corduroy road across a stretch of flooded ground.",
                    "An officer reports that the bridge will not carry the heavy tanks.",
                  ],
                },
                reportTimes: { open: "0300", contact: "0530", cats: ["0730", "0930", "1130", "1330"], reserve: "1530", counter: "1730" },
                idleLines: {
                  barrage: [
                    "The barrage is thin, and the German trenches are barely touched.",
                    "No more guns are added to the opening fire, and the infantry go in behind a light barrage.",
                  ],
                  rifle: [
                    "No more divisions are put into the assault, and the heights are attacked on a narrow front.",
                    "The rifle armies are held back, and the first wave goes forward alone.",
                  ],
                  tanks: [
                    "The tank armies are held in their assembly areas, and no tanks go up the roads.",
                    "No more tanks are committed, and the infantry fight for the heights without them.",
                  ],
                  engineers: [
                    "No more engineers go to the plain, and the roads are made by whoever is at hand.",
                    "The bridging units are held back, and the crossings are made on what already stands.",
                  ],
                },
                verdicts: ["The Heights Are Taken", "The Heights Hold for Three Days"],
                verdictGrades: {
                  clean: "The barrage, the rifle armies, the tanks and the engineers worked together, and the heights fell on the second day.",
                  costly: "The heights are taken and Berlin's road is open, but the armies that took them are spent.",
                  marginal: "The heights are taken only on the third day, and Konev's armies are ahead of Zhukov's on the road to Berlin.",
                  total: "The assault is stopped at the foot of the heights, and the tank armies are stuck behind the infantry for days.",
                },
                counterattack: {
                  category: "rifle",
                  severity: { secondLineHeld: 2, firstLineStrong: 1, floodedPlain: 0 },
                  warn: {
                    1: "German tanks and infantry are counterattacking at the foot of the heights.",
                    2: "Heinrici has thrown his reserves against the shoulder of the penetration in strength.",
                  },
                  results: {
                    repulsed: "The German counterattack is thrown back, and the infantry keep the ground they have taken.",
                    heldAtCost: "The line holds against the Germans, at a heavy cost in the battalions that held it.",
                    broke: "The Germans break into the flank of the penetration, and the infantry have to fall back to the road.",
                    gaveGround: "The foremost battalions give up the slope rather than be cut off on it.",
                  },
                },
              },
              outcome:
                "What happened. It went wrong in every way the sceptics predicted. The searchlights silhouetted the attackers against their own beams and glared back off the battlefield haze into Soviet eyes, Heinrici had pulled his men back to the second line before the bombardment fell on the first, and the heights held for three days at a cost in Soviet dead that Zhukov's rivals never let him forget. Berlin fell on time anyway, on 2 May, because by April 1945 no tactical setback could change the balance. The men spent on the heights were spent against a verdict already rendered.",
              uncertain: [
                  {
                    weight: modWeight(30, meters.fuel),
                    title: "The heights fall on the second day",
                    setFlags: { seelowResult: "quick" },
                    impact: { manpower: -1, fuel: 0, initiative: 1 },
                    outcome:
                      "Speculative. The tank armies, the infantry and the engineers work together as they did not on the real first day. The second line is broken before dark on the second day, and the heights are taken from the north on the third morning, a day earlier than in fact and at a lower cost in men. Berlin is reached a day earlier, and the argument with Konev is settled in Zhukov's favour before Stalin has to make it. It is the best the plan could have done, and it was not what happened.",
                  },
                  {
                    weight: 100 - modWeight(30, meters.fuel),
                    title: "The heights hold for three days",
                    setFlags: { seelowResult: "slow" },
                    impact: { manpower: -2, fuel: 0, initiative: 0 },
                    outcome:
                      "What happened, and it went wrong in every way the sceptics predicted. The barrage fell on trenches Heinrici had already emptied, the searchlights were made useless by their own dust and smoke, and the tank armies crowded the one dry road behind the infantry. The heights held for three days, at a cost in Soviet dead that Zhukov's rivals never let him forget. Berlin fell on time anyway, on 2 May, because by April 1945 no tactical setback could change the balance. The men spent on the heights were spent against a verdict already rendered.",
                  },
              ],
            },
            {
              label: "Suppress first, assault second: give the heights a full preparatory day",
              advisor: { name: "Chuikov", position: "One city was taken the patient way, house by house, and that is why he is alive to take this one, since the heights will still be there tomorrow and so will more of his men." },
              setFlags: { berlinAssault: "methodical" },
              impact: { manpower: 1, fuel: 0, initiative: 0 },
              next: flags.berlinRivalryStreets ? "berlinRivalryIncident45" : "prague45",
              outcome:
                "Speculative. A properly suppressed Seelow costs a day, a day Konev's southern axis uses to strengthen its claim on the city, with everything the rivalry between Zhukov and Konev made of such things, and it spares a good part of the assault's real casualties. Berlin's fall moves by days at most, and the final count of Soviet dead moves by more. Which of those mattered more in April 1945 depends entirely on which map table you were standing at.",
            },
          ].concat([
              {
                label: "Don't take Seelow at all: release Koniev south and Rokossovsky north at full strength and let the heights hold an empty front",
                disabledReason: (meters.manpower || 0) >= 4 && (meters.fuel || 0) >= 2 ? undefined : "Requires Manpower +4, Matériel +2: two axes at full weight, or neither",
                advisor: { name: "Chuikov", position: "Heinrici built his line where the maps said the army had to come, and it does not have to. For the first time there is enough army to go around a position instead of through it, and that should be spent on the last week and not saved for one that will not arrive." },
                setFlags: { berlinAssault: "envelop", berlinEnveloped45: true },
                impact: { manpower: -1, fuel: -2, initiative: 1 },
                next: flags.berlinRivalryStreets ? "berlinRivalryIncident45" : "prague45",
                outcome:
                  "Speculative in more than scale. Konev's southern axis towards Berlin was real, but Rokossovsky's front historically pointed north, at Stettin and the Baltic coast, partly so that it would not become a third claimant to a city Zhukov and Konev were already racing each other for. Turning it onto Berlin's northern approaches instead is invented here, not just a heavier version of what happened. Even so, what that invention buys holds up on its own terms. The last prepared defensive line of the war has no answer to an attack that never comes, while the city behind it is encircled from two directions at once. Berlin falls faster and cheaper than the historical assault managed, and the searchlights stay in their crates. The garrison surrenders to a ring rather than a battle.",
              },
            ]),
        };
        },
        get moscowDefense41() {
          return {
          date: "OCTOBER – DECEMBER 1941",
          title: "The Defence of Moscow",
          historicalRecord: true,
          situation:
            (flags.kiev41 === "hold"
              ? "Kiev's fall freed German armour for a renewed push directly at the capital, Operation Typhoon, and the southern front's collapse means fewer reserves stand between the panzers and Moscow than a cleaner withdrawal would have preserved. "
              : "Typhoon comes regardless, aimed now at a capital defended by a southern front that survived Kiev in better order than history's version. ") +
            "German spearheads reach within twenty miles of the city. The government has partially evacuated to Kuibyshev; panic briefly grips Moscow itself in mid-October. Stavka has something the German staff does not yet know about. Fresh divisions equipped for winter have come from the Far East, released after a spy network in Tokyo reported that Japan will move south, not against Siberia." +
            (flags.border41 === "withdraw"
              ? " The army defending the capital this week is, in no small part, the one a fighting withdrawal at the border saved five months ago rather than spent holding ground that couldn't be held anyway."
              : flags.border41 === "hold"
              ? " Whatever divisions were lost holding rigid at the border in June are divisions this defence cannot call back now, whatever their absence costs the line outside Moscow."
              : "") +
            (flags.reserveCommitment41 === "hold"
              ? " And this time the Far Eastern divisions are not the only reserve. The survivors of the Southwestern Front, kept back in October instead of being spent closing the gap at Vyazma, are still uncommitted behind the line."
              : flags.reserveCommitment41 === "now"
              ? " The Southwestern Front survivors that closed the Vyazma gap back in October are already spent. Whatever December decides, it decides with the Far Eastern divisions alone, same as the historical record."
              : ""),
          choices: [
            {
              label: "Commit the Siberian divisions to a full winter counteroffensive",
              advisor: { name: "Zhukov", position: "They have no winter clothing and no reserves left, while the Red Army has both, and this is the only week of the war when that is entirely true." },
              historical: true,
              setFlags: { moscow41: "counteroffensive" },
              impact: { manpower: 2, fuel: 0, initiative: flags.reserveCommitment41 === "hold" ? 2 : 1 },
              next: flags.hardMode ? "specialSection41" : "winterGeneral42",
              // Round 21 (2026-10-05, Craig: the first Order of Battle for the Soviet campaign,
              // the Moscow counteroffensive). Same pattern as the German Sedan choice: a new
              // uncertain[] whose first outcome is the text that used to be this choice's own.
              // Facts verified 2026-10-05 (Wikipedia, Battle of Moscow; 1st Shock Army; Pavel
              // Belov; Winter campaign of 1941-1942): Zhukov's Western Front, Konev's Kalinin
              // Front and the right wing of Timoshenko's Southwestern Front took part, with the
              // 1st Shock, 5th, 10th, 16th, 20th, 30th, 33rd, 43rd, 49th and 50th Armies; some 58
              // reserve divisions had been gathered by early December; 1st Shock Army was formed in
              // the Stavka reserve in November 1941; the offensive began on the Kalinin Front on 5
              // December and took Klin on 7 December; German Army Group Centre had only a third
              // of its vehicles running, infantry divisions at a third to a half of strength, and
              // no winter clothing; the Soviets pushed the Germans back 150-300 km but mostly
              // failed to encircle German units; Belov's corps had been renamed 1st Guards Cavalry
              // Corps on 26 November and had stopped Guderian near Kashira.
              keyBattleSubgame: {
                id: "moscow41",
                title: "Order of Battle: The Blow Before Moscow",
                flavor:
                  "The Germans have shot their bolt. Army Group Centre has barely a third of its vehicles running, its infantry regiments are down to a hundred and fifty or two hundred riflemen, and no one in the German line has winter clothing. Zhukov wants every fresh army that has come west (1st Shock, the divisions released from the Far East, the rest of the reserve Stavka has been gathering since the autumn) to attack together, on the same morning, before the Germans can dig in. The reserve is large by the standards of this war and small by the standards of the front it has to cover, and Zhukov himself said so. It has to be spread between the rifle armies' blow, the cavalry and ski columns that have to get behind the German flank, the aircraft that came west to cover them, and railway space for ammunition and winter clothing in place of more men.",
                categories: [
                  { id: "reserves", name: "Fresh Rifle Armies", meter: "manpower" },
                  { id: "exploitation", name: "Cavalry & Ski Columns", meter: "initiative" },
                  { id: "air", name: "Air Cover", meter: "fuel", strand: "oil" },
                  { id: "supply", name: "Rail & Winter Supply", meter: "fuel", strand: "ship" },
                ],
                // Reserves highest — the new armies are the blow itself; Exploitation second —
                // a hollow German line is a thing cavalry and skiers can get through, but only
                // where someone holds the ground behind them; Air third — real, but German
                // air strength was also much reduced; Supply lowest, deliberately — the railway
                // fed the armies all winter, and the shortage is shells and clothing rather than
                // men, which is a sharper limit than any one battle can lift.
                effectiveness: { reserves: 2.5, exploitation: 2.2, air: 1.9, supply: 1.7 },
                orderOfBattle: {
                  reserves: {
                    units: [
                      "1st Shock Army, formed in the Stavka reserve in November 1941: the 133rd Rifle Division and eight rifle brigades, many of them naval infantry from the Pacific Fleet",
                      "The armies committed to the counteroffensive: the 1st Shock, 5th, 10th, 16th, 20th, 30th, 33rd, 43rd, 49th and 50th",
                      "About 58 reserve divisions gathered by early December",
                    ],
                    real: "The offensive began on the Kalinin Front on 5 December and reached Klin on 7 December. The Germans were pushed back 150 to 300 kilometres but mostly escaped encirclement, and Zhukov had argued that there were too few reserves.",
                  },
                  exploitation: {
                    units: [
                      "1st Guards Cavalry Corps (Belov), renamed on 26 November 1941 after stopping Guderian near Kashira",
                      "Ski battalions and cavalry divisions attached to the armies",
                    ],
                    real: "Before the offensive Belov appealed to Stalin, with Zhukov's support, to re-arm a corps equipped mainly with rifles, and was promised 1,500 automatic weapons and two batteries of new 76 mm guns.",
                  },
                  air: {
                    units: [
                      "The air forces of the Western and Kalinin Fronts, with the fighters of Moscow's air defence",
                      "Air units brought west from Siberia and the Far East, over 1,500 aircraft by the sources' account of the transfers",
                    ],
                    real: "German air strength was much reduced. Luftflotte 2 had only 549 serviceable aircraft when the offensive began.",
                  },
                  supply: {
                    units: [
                      "The railways into Moscow, running to railheads at the edge of the front",
                      "Winter clothing and equipment for the fresh armies",
                    ],
                    real: "Army Group Centre had only a third of its vehicles running, no winter clothing, and more than 130,000 cases of frostbite, while the Soviet troops were better equipped for the cold.",
                  },
                },
                // Round 23: orders from above in the campaign's hard mode (modeled, not documented).
                hardRule: { text: "Stalin's order is that Moscow stays in Soviet hands and no ground is to be given. The line may not fall back.", noGiveGround: true },
                // Round 22. Ground and weather, verified 2026-10-05 (Wikipedia, Battle of Moscow): sources disagree
                // on the December temperature (Soviet records -28.8 C at the lowest, German reports -36 to -45 C),
                // and German frostbite cases passed 130,000, so the cold is a fact of the ground. The attrition rule
                // charges the same cold to the columns that ride out in it.
                conditions: "Deep cold, with the sources giving anything from -29 to -45 degrees, and deep snow on every road. It is the Germans' problem first, since they have no winter clothing, but it reaches the columns that go out in it too.",
                terrainModifiers: { supply: 0.9, air: 0.9 },
                terrainNotes: { supply: "locomotives and roads in deep cold", air: "frozen fields and short days" },
                attrition: [
                  { category: "exploitation", atLeast: 3, meter: "manpower", delta: -1, reason: "Frostbite among the columns left out in the open" },
                ],
                // Field decision: the second day. Facts (Wikipedia, Winter campaign of 1941-1942): the Red Army
                // pushed the Germans back 150-300 km but "mostly failed to encircle the German units" at Klin and
                // elsewhere. The three answers are the real options for running a pursuit with too few reserves;
                // the payoff against each German posture is modeled.
                decisions: [
                  {
                    id: "runningThePursuit",
                    time: "1600",
                    title: "The second day",
                    prompt: "The first blows have gone in and the Germans are falling back, in some places in good order and in others hardly at all. Stavka wants the armies to pursue everywhere. Zhukov has to decide how the pursuit is run, with reserves that were never enough.",
                    options: [
                      {
                        id: "pressHighways",
                        name: "Press the pursuit down the main roads at once",
                        note: "The fastest way, if the enemy is truly broken.",
                        bonus: 0,
                        bonusByPosture: { frozenLine: 4, mobileFlanks: -3, orderlyWithdrawal: -2 },
                        reportLine: "The armies go down the main roads after the Germans without waiting to regroup.",
                      },
                      {
                        id: "cutBehind",
                        name: "Wheel the cavalry and ski columns around to cut the roads behind them",
                        note: "The roads are the Germans' only way out, but the columns will be far from help.",
                        bonus: 0,
                        bonusByPosture: { frozenLine: 2, mobileFlanks: -4, orderlyWithdrawal: 4 },
                        reportLine: "The cavalry and the ski columns ride around the flank and across the roads behind the retreating Germans.",
                      },
                      {
                        id: "pauseAndFeed",
                        name: "Pause a day to bring up the guns and the shells",
                        note: "Costs Initiative, and the Germans get a day.",
                        bonus: 0,
                        bonusByPosture: { mobileFlanks: 4, orderlyWithdrawal: 1 },
                        meters: { initiative: -1 },
                        costReason: "A day's pause in the pursuit",
                        reportLine: "The pursuit halts for a day while the guns and the shells come up the railway.",
                      },
                    ],
                  },
                ],
                categoryContext: {
                  reserves:
                    "The fresh armies are the weight of the blow, and they are all the reserve there is. Zhukov's argument is that they should go in together. Each commitment here puts more of them into the first morning's attack.",
                  exploitation:
                    "Cavalry and skiers can go where tanks cannot, through the forest and the snow and around the strongpoints. Each commitment here sends another column out beyond the German line, if the line is thin enough to get through.",
                  air:
                    "Part of the air that came west covers the advance. The Germans' own airfields near the front are in poor shape, but any aircraft they have will hunt anything on the roads. Each commitment here puts more fighters over the columns.",
                  supply:
                    "The railway must now carry shells and winter clothing as well as men, and the roads beyond the railheads are snow. Each commitment here gives the supply trains first call on the rails.",
                },
                flashups: {
                  reserves: [
                    "A fresh rifle division goes forward in white snowsuits, a long line on the snow.",
                    "1st Shock Army's regiments cross their start line at dawn in the cold.",
                    "A reserve army's artillery opens fire on the German strongpoints for the first time.",
                    "A division that came from the Far East takes a village in the first morning's attack.",
                    "A battalion reaches the edge of a town the Germans held for three weeks.",
                  ],
                  exploitation: [
                    "A cavalry regiment rides through a gap in the forest and into a village full of surprised Germans.",
                    "A ski battalion goes past the German strongpoints on a forest track.",
                    "The horsemen cut a road behind the German line and hold it for the night.",
                    "A raiding column reports a German headquarters abandoned and its papers left behind.",
                    "A cavalry division finds a bridge undefended and takes it.",
                  ],
                  air: [
                    "Fighters from the Far East patrol over the columns on the road to Klin.",
                    "A flight of ground-attack aircraft hits a German column stuck in the snow.",
                    "German bombers turn back when a Soviet fighter flight comes in out of the cloud.",
                    "A Soviet air regiment operates from a frozen field close behind the front.",
                    "An air raid hits a rail station behind the Soviet line, and the trains stop for an hour.",
                  ],
                  supply: [
                    "A long train of ammunition cars reaches the railhead on time.",
                    "Felt boots and sheepskin coats are handed out to the front-line companies.",
                    "A supply column bogs down in snow on the road beyond the railhead.",
                    "Locomotives are kept running in the cold by crews working through the night.",
                    "The artillery gets its shells at last and begins to fire at the rate it has wanted.",
                  ],
                },
                reportTimes: { open: "0300", contact: "0700", cats: ["0900", "1200", "1500", "1800"], reserve: "2000", counter: "2200" },
                idleLines: {
                  reserves: [
                    "No more of the fresh armies are committed to the first blow. The attack goes in with what was already on the start line.",
                    "The reserve is held back and the line it might have strengthened moves forward alone.",
                  ],
                  exploitation: [
                    "The cavalry and ski columns stay in their villages. No one goes around the strongpoints.",
                    "No raiding columns go out. The front moves forward at the pace of the infantry on the road.",
                  ],
                  air: [
                    "No extra fighters fly over the columns. They go forward under whatever cover the front already has.",
                    "The air regiments stay on their frozen fields, and the roads are unguarded.",
                  ],
                  supply: [
                    "No priority goes to the supply trains. Shells and clothing arrive when the railway can bring them.",
                    "The railway is left as it is. The front gets what trickles through.",
                  ],
                },
                verdicts: ["The Germans Are Thrown Back From Moscow", "The Blow Spends Itself Short of Its Goal"],
                verdictGrades: {
                  clean: "The fresh armies, the cavalry, the air and the railway all worked at once, and the German front went back in the cold with nothing to stop it.",
                  costly: "The Germans are driven back, but every arm of the attack was worn thinner than the plan allowed for before it was done.",
                  marginal: "The attack gains ground but not the breakthrough. The line moves back and holds, and the Germans get away with more than they should have.",
                  total: "The attack drives the Germans back a few miles and then stops, its reserves spent and the front still in front of Moscow.",
                },
                counterattack: {
                  category: "reserves",
                  severity: { mobileFlanks: 2, orderlyWithdrawal: 1, frozenLine: 1 },
                  warn: {
                    1: "German rearguards are counterattacking along the flanks of the advance.",
                    2: "The German tank groups at the flanks are turning on the shoulders of the advance, and the armies have to hold them off.",
                  },
                  results: {
                    repulsed: "The German counterattack is beaten off at the shoulder, and the advance goes on past it.",
                    heldAtCost: "The shoulder of the advance holds against the Germans, but the divisions that held it are badly worn.",
                    broke: "The Germans break into the shoulder of the advance, and the armies on either side have to stop and fight for it.",
                    gaveGround: "The shoulder gives ground, and the advance slows beside it to stay in touch with the armies that held.",
                  },
                },
              },
              uncertain: [
                {
                  weight: Math.min(95, modWeight(70, meters.initiative) + (flags.reserveCommitment41 === "hold" ? 10 : 0)),
                  title: "The counteroffensive throws Army Group Centre back",
                  setFlags: { moscow41Result: "thrown" },
                  impact: { manpower: 2, fuel: 0, initiative: flags.reserveCommitment41 === "hold" ? 2 : 1 },
                  outcome:
                    "What happened, launched 5 December 1941. Fresh Siberian divisions, and a German army with no winter equipment because the campaign was planned to be over by autumn, combined to drive Army Group Centre back as much as 150 miles in places. It was the first major German reversal of the war, and it ended, permanently, any version of a quick victory in the east." +
                    (flags.reserveCommitment41 === "hold"
                      ? " This time the Siberian divisions aren't attacking alone. The Southwestern Front reserve kept back in October goes in beside them, and the counter-offensive has more weight behind it than the real one ever had."
                      : ""),
                },
                {
                  weight: 100 - Math.min(95, modWeight(70, meters.initiative) + (flags.reserveCommitment41 === "hold" ? 10 : 0)),
                  title: "The blow gains ground and no more",
                  setFlags: { moscow41Result: "spent" },
                  impact: { manpower: -2, fuel: -1, initiative: -1 },
                  outcome:
                    "The less likely result, closer to what Zhukov feared than to what happened. The armies drive the Germans from the near approaches to Moscow and then stop, their reserves used up and their ammunition short, against a line that has fallen back on villages it can hold. The capital is safe and the front stays close to it. What was history's first great Soviet reversal becomes a costly relief of the siege, and the winter's other offensives, which never had enough reserve behind them, have even less.",
                },
              ],
            },
            {
              label: "Hold the Siberian divisions in reserve: defend the capital, do not yet counterattack",
              advisor: { name: "Stalin", position: "It will not be known whether the line holds until it is tested, so the only reserve should not be spent on a battle that may not need fighting." },
              setFlags: { moscow41: "defend" },
              impact: { manpower: 1, fuel: 0, initiative: -1 },
              next: flags.hardMode ? "specialSection41" : "lendLease42",
              outcome:
                "A modelled alternative. Moscow's defence holds on the strength of the city's own garrison and the exhaustion of the German offensive, without spending the Far Eastern reserve. It keeps a fresh force for 1942, but gives up the dramatic reversal of the real counter-offensive. Army Group Centre is fought to a halt instead of being driven back, and the initiative changes hands more slowly.",
            },
          ],
        };
        },
        get autumnWeight42() {
          const noSalient = flags.centerBroken42 === "pocket";
          return {
          date: "AUTUMN 1942",
          title: "Where the Reserve Goes",
          historicalRecord: true,
          directive: true,
          situation: noSalient
            ? "The autumn's strategic reserve, fresh armies forming behind the Volga, can weight one of two theatres, and Stavka's internal argument over which is genuine. In the centre there is no Rzhev salient on this map to remove, because the winter's pocket at Vyazma took its base, and Zhukov wants the reserve for a drive west from the line the winter won, timed to open alongside Uranus in the south. In the south, everything (the city fight on the Volga, the Caucasus oil line where German spearheads have reached the high passes) suggests the war is being decided there and the reserve belongs behind it."
            : "The autumn's strategic reserve, fresh armies forming behind the Volga, can weight one of two theatres, and Stavka's internal argument over which is genuine. In the centre the Rzhev salient still points at Moscow, and Zhukov wants the reserve for a matched pair of offensives, Mars against Rzhev alongside Uranus in the south. In the south, everything (the city fight on the Volga, the Caucasus oil line where German spearheads have reached the high passes) suggests the war is being decided there and the reserve belongs behind it.",
          choices: [
            {
              label: noSalient
                ? "Weight the centre: the reserve backs the drive west from the line the winter won"
                : "Weight the centre: the reserve backs Mars against the Rzhev salient",
              advisor: noSalient
                ? { name: "Zhukov", position: "A centre that was broken once and has had a year to mend is the place to hit a second time, and the reserve is wanted for that." }
                : { name: "Zhukov", position: "Two offensives launched together mean the enemy must fail somewhere, and the salient is a loaded weapon that he intends to take away." },
              historical: !noSalient,
              setFlags: { autumnWeight: "center" },
              impact: noSalient ? { manpower: -2, fuel: 0, initiative: 0 } : { manpower: -3, fuel: 0, initiative: 0 },
              next: noSalient ? "westernOffensive42" : "rzhev42",
              outcome: noSalient
                ? "The reserve goes to the centre, to the army group that was beaten there in the winter and has been rebuilding ever since. The offensive that follows is not the one in the histories. It is the one the spring's pocket made possible, and what it is worth depends on how hard it is hit and how much of the south it is allowed to cost."
                : "What happened. The reserve fed both Mars and Uranus, and the centre's share was about to be spent against Model's prepared defence at Rzhev. Two offensives at once looked sound in the plans and, in the centre, ran into terrible ground. The battle at Rzhev became the one that Soviet histories kept silent about for fifty years.",
            },
            {
              label: "Weight the south: everything behind the Volga and the Caucasus line",
              advisor: { name: "Vasilevsky", position: noSalient ? "The centre is quiet because it was broken, while the south threatens the war, so the reserve goes where the verdict is being written." : "Rzhev threatens Moscow while the south threatens the war, so the reserve goes where the verdict is being written." },
              setFlags: { autumnWeight: "south" },
              impact: { manpower: 1, fuel: 0, initiative: 0 },
              next: "caucasusDefense42",
              outcome: noSalient
                ? "Speculative. Everything goes to one theatre. The centre is held where the winter left it, and the full weight of the reserve goes behind the Volga and the mountain passes. What the concentration buys in the south, the next chapter tests directly; what it forgoes is a second blow at an army group that has had a year to mend, which German reserves are now free to use."
                : "Speculative. Everything goes to one theatre. The centre keeps up pressure on Rzhev without assaulting it, which spares the six-figure cost of the real Mars, and the full weight of the reserve goes behind the Volga and the mountain passes. What the concentration buys in the south, the next chapter tests directly; what it forgoes is the pinning effect Mars's defenders always claimed for it, which German reserves are now free to disprove.",
            },
          ],
        };
        },
        get caucasusDefense42() {
          return {
          date: "AUTUMN 1942",
          title: "The Mountain Line",
          historicalRecord: false,
          situation:
            "With the reserve sent south, the defence of the Caucasus becomes a battle of your choosing and not an improvised one. German spearheads hold the high passes and have planted a flag on Elbrus for the newsreels, but their supply line runs six hundred kilometres back to Rostov, and every kilometre of mountain road works against them. The reinforced defence can be used in two ways. It can hold the oil line rigidly at Grozny and the Terek, or it can give up the last mountain approaches for position and let the German advance wear itself out another valley deeper before the winter counterblow.",
          choices: [
            {
              label: "Hold the Terek line rigid, not a barrel of Grozny's oil within their reach",
              advisor: { name: "Tyulenev", position: "The oil is the war, and the line holds at the river because there is nothing behind the river worth trading." },
              checkLabel: "Manpower",
              disabledReason: meters.manpower <= -4 ? "not enough reserve infantry left to hold the Terek rigidly rather than trading ground for time" : undefined,
              setFlags: { caucasus42: "terek" },
              impact: { manpower: -1, fuel: 1, initiative: 0 },
              next: "stalingradStreets42",
              outcome:
                "The reinforced Terek line holds, as the thinner real one also did, because the German drive into the mountains was beaten as much by its own supply line as by any defence. The reinforcement gives certainty where history ran on a narrow margin. Grozny's refineries keep working, and the main gain is a southern flank that goes into the season of the winter counteroffensive already firm and not merely surviving.",
            },
            {
              label: "Elastic defence: trade the last valleys, let the mountains finish what they started",
              advisor: { name: "Vasilevsky", position: "Their supply line is the best general in that theatre, and it should be given two more valleys to work with." },
              setFlags: { caucasus42: "elastic" },
              impact: { manpower: 1, fuel: -1, initiative: 0 },
              next: "stalingradStreets42",
              uncertain: [
                {
                  weight: modWeight(72, meters.fuel),
                  title: "The trade holds at a safe distance",
                  impact: { manpower: 1, fuel: -1, initiative: 0 },
                  outcome:
                    "The elastic defence spends ground instead of men. The German advance gains valleys it cannot supply and passes that winter will close behind it, while the defence keeps its strength. The trade runs close to Grozny but stays on the right side of it. The overextension bill arrives on schedule, and the oil survives to collect on it.",
                },
                {
                  weight: 100 - modWeight(72, meters.fuel),
                  title: "The elasticity runs out too close to the wells",
                  impact: { manpower: 0, fuel: -2, initiative: 0 },
                  outcome:
                    "The risk the advocates of a rigid defence warned of comes true. The retreat runs a valley further than planned, and Grozny's refineries end up inside the ground given away before the winter counterblow arrives to take it back. The oil is recovered eventually, the counteroffensive still comes, but not before the enemy gets a season's use of it.",
                },
              ],
            },
          ],
        };
        },
        get rzhev42() {
          return {
          date: "OCTOBER – DECEMBER 1942",
          title: "The Rzhev Grinder",
          historicalRecord: true,
          situation:
            "A stubborn German salient at Rzhev, roughly 130 miles from Moscow, has absorbed repeated Soviet offensives through 1942 without breaking. As Stavka finalises the plan that will become Operation Uranus at Stalingrad, Zhukov himself is preparing a second, simultaneous offensive against Rzhev, Operation Mars, arguing the salient still threatens the capital and that German reserves pinned there cannot reinforce the south." +
            (flags.rzhevSummer42 === "limited"
              ? " The armies that will carry out Mars are not the ones the real war spent here in August. This command kept the summer offensive to limited pressure instead of pushing it to Karmanovo and beyond, so Zhukov is arguing his case with formations that went into the autumn less bled than they would otherwise have been."
              : "") +
            (flags.forkRzhevThin
              ? "\n\nThere is one thing Zhukov's own staff cannot yet explain. Model's garrison here reports thinner than it usually does in winter, and the reserves that should stand behind this salient are not where the order of battle puts them, for reasons Soviet intelligence has not found."
              : ""),
          choices: [
            {
              label: "Launch Operation Mars against Rzhev in full strength, alongside the southern offensive",
              advisor: { name: "Zhukov", position: "Rzhev is a pistol aimed at Moscow's head, and it will not be left loaded while the fighting is elsewhere." },
              historical: true,
              setFlags: { rzhev42: "mars" },
              impact: { manpower: -2, fuel: 0, initiative: 0 },
              next: "stalingradStreets42",
              outcome:
                "Operation Mars, launched six days after Uranus, failed to break the Rzhev salient against a well-prepared defence under Model, at a cost some historians put at around 100,000 Soviet dead. It bought none of the strategic result that Uranus did. Soviet official histories did not acknowledge the operation's existence for nearly fifty years.",
            },
            {
              label: "Scale Rzhev back to holding pressure only: commit the freed reserves to the south",
              advisor: { name: "Vasilevsky", position: "Uranus is working. Mars assumes that Rzhev's German garrison would otherwise be sent to the Volga, and I do not believe it. The men are better used where the plan is already succeeding." },
              setFlags: { rzhev42: "holding" },
              impact: { manpower: 1, fuel: 0, initiative: 0 },
              next: "stalingradStreets42",
              outcome:
                "A reduced Rzhev commitment preserves meaningfully more men for the theatre where Stavka's main effort is already succeeding. Most post-war assessments judge that what Mars did to pin German reserves away from the south was worth less than it cost. This course tests that judgement directly instead of taking it on faith.",
            },
          ],
        };
        },
        get stalingradCounter42() {
          // Round 24: what was kept back in the spring and the autumn is read here, in the odds and in the text.
          const uranusBonus = (flags.kharkov42 === "withdraw" ? 5 : 0) + (flags.southReserve42 ? 4 : 0) + (flags.fastWest42 ? 3 : 0);
          return {
          date: "NOVEMBER 1942",
          title: "Operation Uranus",
          historicalRecord: true,
          situation:
            "German Sixth Army is committed, street by street, to the ruins of Stalingrad. Soviet planners have learned to feed this kind of static, grinding fight instead of meeting it head on. Its flanks north and south of the city are held by Romanian and Italian armies, weaker and more thinly equipped, and now the target of the largest counter-offensive Stavka has assembled. How large to make the encirclement, and how far to trust that German reserves cannot reach it in time, is what's undecided." +
            (flags.forkStalingradConsolidate
              ? " Sixth Army's own earlier hesitation to press fully into the city has left it somewhat better organised on the flanks than the historical, fully-committed version ever was. Uranus is closing on a defence that had a little more time to prepare for it."
              : "") +
            (flags.kharkov42 === "withdraw"
              ? " The Southwestern Front that was not spent in the Izyum salient in May is on the Don this November with the armies, tanks and guns the real front lost at Kharkov, and Stavka is planning Uranus with more behind it than history's planners had."
              : "") +
            (flags.southReserve42
              ? " The reserve that the limited attack in the centre freed is behind the Don as well."
              : "") +
            (flags.forkRzhevThin && flags.rzhev42 === "mars"
              ? " Whatever thinned Model's garrison at Rzhev was never explained, and on its own it has not mattered enough to change anything here. Mars still spent itself against the salient at its full real cost, and Uranus was assembled and launched without regard to it."
              : "") +
            (flags.stalingradResult === "cut"
              ? " The 62nd Army is holding the city in separate pockets of ruins, and the staff are counting what it will take to keep them alive for the next fortnight."
              : flags.stalingradResult === "held"
              ? " The strip on the river has held, and the army that held it has nothing in reserve."
              : "") +
            keyBattleEcho("stalingradCity42", flags),
          choices: [
            {
              label: "The full envelopment: strike deep, trap Sixth Army entirely",
              advisor: { name: "Zhukov", position: "Do not merely push them back from the city, but close the ring far enough out that nothing can reopen it before winter finishes what the ring starts." },
              historical: true,
              setFlags: { uranus42: "deep" },
              impact: { manpower: 1, fuel: 0, initiative: 1 },
              next: "southernPursuit43",
              keyBattleSubgame: {
                id: "uranus",
                title: "Order of Battle: Operation Uranus",
                flavor: "Three fronts stand on the flanks of Sixth Army, and the plan has been built in secret for two months. Two pincers, one from the Don bridgeheads in the north-west and one from the lakes south of the city, are to meet at Kalach on the Don. The ground in front of them is held by Romanian armies that Stavka knows to be thin and badly equipped, with a German panzer corps standing in reserve behind them. The railways have carried the build-up, the deception has hidden it, and fog may keep the aircraft on the ground on the first morning. The weight is split between the rifle armies that must break the line, the tank and cavalry corps that will race for the Don, the air armies that fog may ground, and the railways and dumps that every one of them depends on.",
                categories: [
                  { id: "breakthrough", name: "Breakthrough Armies", meter: "manpower" },
                  { id: "armour", name: "Tank & Cavalry Corps", meter: "fuel", strand: "steel" },
                  { id: "air", name: "Air Armies", meter: "fuel", strand: "oil" },
                  { id: "supply", name: "Rail & Ammunition Dumps", meter: "fuel", strand: "ship" },
                ],
                effectiveness: { breakthrough: 2.3, armour: 2.7, air: 1.8, supply: 2 },
                conditions: "Thick fog and blizzard on the opening day kept much of the air force on the ground. The build-up was hidden by a long deception, the maskirovka, and carried to the front by the railways.",
                terrainModifiers: { air: 0.8 },
                terrainNotes: { air: "thick fog and blizzard on the opening day" },
                categoryContext: {
                  breakthrough: "The rifle armies have to break the thin Romanian line before anything else can move. Each commitment here puts more infantry and guns behind the first assault.",
                  armour: "The tank and cavalry corps are the pincers themselves, and their whole task is to reach the Don before the Germans can react. Each commitment here puts more of them through the gap on the first day.",
                  air: "The air armies can strike the Romanian guns and the German reserves, but fog may keep them down on the first morning. Each commitment here has more aircraft ready to fly when it lifts.",
                  supply: "Every corps depends on the railways and the ammunition stockpiled in secret behind the start lines, and the pincers will run far ahead of both. Each commitment here pushes the dumps and the railheads forward behind them.",
                },
                flashups: {
                  breakthrough: [
                    "A rifle division goes forward behind a short, heavy barrage.",
                    "A Romanian regiment's line gives way and the riflemen go through it.",
                    "The infantry of 21st Army take a village on the first morning.",
                    "A battalion pins a Romanian strongpoint while the tanks go round it.",
                    "A rifle corps widens the gap on its flank.",
                  ],
                  armour: [
                    "A tank corps drives into the gap in the fog.",
                    "A cavalry corps rides through the line behind the tanks.",
                    "A mobile corps covers forty kilometres on the second day.",
                    "The leading brigade reaches the Don and looks for the bridge.",
                    "A tank column turns west to cover the ring's outer edge.",
                  ],
                  air: [
                    "Ground-attack aircraft hit a Romanian battery when the fog thins.",
                    "Fighters patrol over the pincers' flank.",
                    "A bomber group attacks a German reserve column on the road.",
                    "The air armies stay on the ground, waiting for the fog to lift.",
                    "A flight reports German armour moving up towards the break.",
                  ],
                  supply: [
                    "A train of ammunition cars reaches the railhead behind the start line.",
                    "The dumps are moved forward behind the pincers.",
                    "A column of fuel trucks follows the tank corps through the gap.",
                    "The railway engineers lay track towards the Don.",
                    "A tank corps halts for fuel on the second day.",
                  ],
                },
                reportTimes: {
                  open: "0720",
                  contact: "0900",
                  cats: ["1000", "1230", "1500", "1730"],
                  reserve: "1900",
                  counter: "2100",
                },
                idleLines: {
                  breakthrough: [
                    "No more infantry goes in behind the first assault. The gap stays as narrow as the Romanian line allows.",
                    "The rifle armies hold at the start line, and the line in front of them stays whole.",
                  ],
                  armour: [
                    "The tank corps stay behind the start lines. Nothing races for the Don.",
                    "No cavalry rides through the line. The pincers have no points.",
                  ],
                  air: [
                    "The air armies do not fly. Fog and a lack of orders keep them on the ground.",
                    "No aircraft is committed to the break, and the Romanian guns fire undisturbed.",
                  ],
                  supply: [
                    "No extra weight goes to the railways. The corps will have to live on what they carry.",
                    "The dumps stay where they are, far behind the front.",
                  ],
                },
                verdicts: ["The Ring Closes West of the City", "The Ring Does Not Close"],
                verdictGrades: {
                  clean: "Rifle armies, tank corps, aircraft and railways worked together, and the ring closed on the Don before the Germans could react.",
                  costly: "The ring closes, but every arm of the offensive spent more than the plan allowed to close it.",
                  marginal: "The pincers advance but do not meet where they were meant to, and the Germans have time they should not have had.",
                  total: "The offensive breaks into the Romanian line and stops there, short of the Don and of its purpose.",
                },
                counterattack: {
                  category: "armour",
                  severity: { panzerReserve: 2, thinRomanianLine: 1, strongpoints: 1 },
                  warn: {
                    "1": "Romanian and German units are counterattacking along the flank of the pincers.",
                    "2": "The German 48th Panzer Corps, the reserve behind the Romanians, is turning on the head of the advance.",
                  },
                  results: {
                    repulsed: "The counterattack is beaten off and the tank corps go on towards the Don.",
                    heldAtCost: "The head of the advance holds, but the tank corps that held it are badly worn.",
                    broke: "The Germans break into the flank of the tank corps, and the whole advance stops to deal with them.",
                    gaveGround: "The head of the advance gives way and falls back on the infantry, and the race for the Don loses a day.",
                  },
                },
                orderOfBattle: {
                  breakthrough: {
                    units: [
                      "The 21st Army and the 65th Army, the infantry armies of the breakthrough",
                      "The Southwestern, Don and Stalingrad Fronts, under Vatutin, Rokossovsky and Yeryomenko",
                    ],
                    real: "The offensive began on 19 November. The pincers met at Kalach on 22 November and the ring closed at Sovetsky on 23 November, trapping between 250,000 and 300,000 Axis soldiers.",
                  },
                  armour: {
                    units: [
                      "The 5th Tank Army (Romanenko)",
                      "The 4th Mechanised Corps, the 13th Tank Corps and the 26th Tank Corps",
                      "The 4th Cavalry Corps, the 3rd Guards Cavalry Corps and the 1st Tank Corps",
                    ],
                    real: "The Soviet side counted 894 tanks and 13,451 guns among about 1,143,500 personnel including reserves.",
                  },
                  air: {
                    units: ["The 16th, 17th and 8th Air Armies"],
                    real: "Fog and blizzard limited flying on the opening day, and the Axis had about 732 serviceable aircraft in the theatre.",
                  },
                  supply: {
                    units: [
                      "The railway lines to the Don and Volga fronts",
                      "The ammunition stockpiled in secret behind the start lines",
                    ],
                    real: "The build-up was hidden by the maskirovka and carried by the railways.",
                  },
                },
                hardRule: { text: "Order No. 227 is in force. Not one step back, and the line may not give ground.", noGiveGround: true },
                decisions: [
                  {
                    id: "kalachMeeting",
                    time: "1900",
                    title: "The meeting at Kalach",
                    prompt: "The pincers have met, or are about to, on the Don. The mobile corps are tired and short of fuel, and two things need doing. The inner ring around Sixth Army has to be sealed, and an outer ring pushed west to keep any relief force away. They cannot do both with the same tanks. The front commanders have to decide where the corps go.",
                    options: [
                      {
                        id: "driveOuter",
                        name: "Drive the mobile corps on west, to form the outer ring",
                        note: "Keeps any relief away if the Germans are weak, and leaves the inner ring thin.",
                        bonus: 0,
                        bonusByPosture: { thinRomanianLine: 4, panzerReserve: -3, strongpoints: -1 },
                        reportLine: "The mobile corps are sent on west of the Don, to hold the outer edge of the ring.",
                      },
                      {
                        id: "sealInner",
                        name: "Turn the corps inward to seal the ring around the city",
                        note: "A tighter ring, and a thinner outer line.",
                        bonus: 0,
                        bonusByPosture: { strongpoints: 3, panzerReserve: 1, thinRomanianLine: -2 },
                        reportLine: "The mobile corps turn inward and close the ring on Sixth Army.",
                      },
                      {
                        id: "haltForFuel",
                        name: "Halt a day to bring up fuel and ammunition",
                        note: "Costs Initiative, and the Germans get a day.",
                        bonus: 0,
                        bonusByPosture: { panzerReserve: 4, strongpoints: 1 },
                        meters: { initiative: -1 },
                        costReason: "A day's halt to refuel the mobile corps",
                        reportLine: "The corps halt for a day while the fuel and ammunition come up.",
                      },
                    ],
                  },
                ],
              },
              uncertain: [
                {
                  weight: Math.min(95, modWeight(75, meters.initiative) + uranusBonus),
                  title: "The ring closes far out",
                  setFlags: { uranusResult: "deep" },
                  impact: { manpower: 1, fuel: 0, initiative: 1 },
                  outcome:
                    "What happened, 19–23 November 1942. The pincers closed roughly 100 kilometres west of Stalingrad, trapping the entire Sixth Army (some 250,000 men) far more completely than a shallower envelopment would have. Manstein's relief attempt in December came within roughly 30 miles and was stopped; the trapped army surrendered in February 1943, one of the war's turning points.",
                },
                {
                  weight: 100 - Math.min(95, modWeight(75, meters.initiative) + uranusBonus),
                  title: "The ring closes short and loose",
                  setFlags: { uranusResult: "loose" },
                  impact: { manpower: -1, fuel: 0, initiative: 0 },
                  next: "escapedRemnants43",
                  outcome:
                    "The less likely result, which the fog and the Romanian resistance made possible on the day. The pincers meet, but later and nearer the city than the plan intended, and part of Sixth Army and its reserves slips west before the ring shuts. Stalingrad still falls and the army is still lost as an army, but what escaped is a thing Manstein can use, and the prisoner count that shocked Berlin is smaller.",
                },
              ],
            },
            {
              label: "A shallower envelopment: trap the city's garrison, accept more will escape",
              advisor: { name: "Vasilevsky", position: "A tighter ring risks less if German armour moves faster than projected, while a looser one guarantees less if it moves as slowly as hoped." },
              setFlags: { uranus42: "shallow" },
              impact: { manpower: -1, fuel: 0, initiative: 0 },
              next: "escapedRemnants43",
              outcome:
                "A modelled alternative. A shallower ring is faster to close and harder for a relief attempt to break from outside, but it lets a good part of Sixth Army fight its way out, or avoid encirclement altogether, before the trap shuts. Stalingrad still falls; the encirclement's total prisoner count, the number that shocked the German high command most, is smaller. What escaped is now somewhere on the steppe, and still armed.",
            },
          ],
        };
        },
        get southernVacuum43() {
          return {
          date: "JANUARY 1943",
          title: "The Southern Vacuum",
          historicalRecord: false,
          situation:
            "A whole German army group is gone, a full year earlier than it went historically, and the southern theatre it held is for the moment almost empty. Ukraine and the approaches to the Balkans lie more open than any Soviet offensive has found them. The danger of a gap this large this early is the one that led to the real overextension at Kharkov a month later, after a much smaller collapse than this, which is to fill it faster than the front's supply lines can support. The instinct that closed the deep envelopment at Stalingrad in November has closed this one too. The ring let nothing out at the Volga and nothing out at Rostov, and this empty map is what that instinct looks like when it works twice in one year." +
            (meters.fuel <= -3
              ? " The most ambitious answer is ruled out before the staff has finished briefing it. There isn't fuel enough left in this theatre's tanks to drive deep into a vacuum this size, whatever the map's temptation. Whatever fills the gap, it won't be a fast armoured push."
              : ""),
          choices: [
            {
              label: "Pour everything into the gap: the whole southern front is open, take Ukraine before it can be replugged",
              advisor: { name: "Vatutin", position: "The whole war has been spent hearing consolidate before the enemy can recover, but for once no enemy is left in front to recover, so move." },
              historical: false,
              checkLabel: "Matériel",
              disabledReason: meters.fuel <= -3 ? "insufficient fuel to press this deep into the vacuum" : undefined,
              setFlags: { southernVacuum43: "pour" },
              impact: { manpower: -2, fuel: -2, initiative: 1 },
              next: "vacuumOverreach43",
              outcome:
                "The offensive drives deep into Ukraine on momentum and nerve, well past what the supply lines can support. It is the real overextension at Kharkov repeated on a scale the real one never risked, on the argument that this time the prize is worth it. Whether the front can hold what it has just taken now decides everything.",
            },
            {
              label: "Fill the gap methodically: advance only as far as supply lines can properly support",
              advisor: { name: "Vasilevsky", position: "A vacuum this size will not go anywhere by itself, and filling it badly and losing it back is worse than filling it slowly and keeping it." },
              historical: false,
              setFlags: { southernVacuum43: "methodical" },
              impact: { manpower: 1, fuel: 0, initiative: 0 },
              next: "kharkov43",
              outcome:
                "The real overextension at Kharkov is the warning against exactly this temptation. The advance stops where supply allows and not where the map invites. The destroyed army group still counts for its full strategic effect, and nothing is thrown away on a lunge the supply lines cannot carry. It is slower, and much less likely to give back in February what was won in January.",
            },
          ],
          };
        },

        get vacuumOverreach43() {
          return {
          date: "FEBRUARY 1943",
          title: "The Salient Outruns Itself",
          historicalRecord: false,
          situation:
            "Ukraine opened faster than it could be held. The spearhead is now a salient, not a front, deep and narrow and more dependent every day on supply columns running further behind it. German intelligence reads it as this staff would in its place, as an overreach too tempting for Manstein not to strike at with whatever he still has. Whether to take more ground is no longer in doubt. It's whether to keep reaching for the Dnieper crossings before that counterstroke can organise, or spend this month's momentum digging in on ground that can be defended when it comes." +
            (meters.fuel <= -4
              ? " The reaching option is already closing itself off. There isn't fuel left in this salient's tanks to run further columns out from a supply line already stretched past what doctrine calls sound."
              : ""),
          choices: [
            {
              label: "Keep reaching: push for the Dnieper crossings before Manstein can organise a response",
              advisor: { name: "Vatutin", position: "Every additional kilometre taken now is one the counterstroke must cross before reaching anything that matters, and being too far forward is preferred to being early enough to be comfortable." },
              historical: false,
              checkLabel: "Matériel",
              disabledReason: meters.fuel <= -4 ? "insufficient fuel left in the salient to run columns any further forward" : undefined,
              setFlags: { vacuumOverreach43: "reach" },
              impact: { manpower: -1, fuel: -2, initiative: 1 },
              next: "kharkov43",
              uncertain: [
                {
                  weight: modWeight(30, meters.fuel),
                  title: "The crossings are actually taken",
                  setFlags: { vacuumOverreachResult: "crossings" },
                  impact: { manpower: 0, fuel: -1, initiative: 2 },
                  outcome:
                    "The risk opens ground the real offensive never reached. Forward units seize crossings over the Dnieper a full year before the real fighting for the same river line in 1943, at the tip of a salient thinner and more exposed than any staff manual would approve. When Manstein's counterstroke comes, it meets a front that has already taken what the real Red Army spent another year fighting for. Whatever it costs to fight off the counterstroke, there is something real to show for it.",
                },
                {
                  weight: 100 - modWeight(30, meters.fuel),
                  title: "The spearhead is cut off before it reaches the river",
                  setFlags: { vacuumOverreachResult: "cutOff" },
                  impact: { manpower: -3, fuel: -1, initiative: -1 },
                  outcome:
                    "The overextension goes the way overextensions go. The leading formations outrun their fuel and their infantry, and Manstein's counterstroke does not wait for them to reach the crossings. It cuts the neck of the salient first. The most exposed Soviet spearhead of the eastern war loses more men and equipment than the real overextension at Kharkov ever risked, and the river line stays German for another year all the same.",
                },
              ],
            },
            {
              label: "Dig in: trade some of the gained ground for a shape Manstein's counterstroke can't easily unhinge",
              advisor: { name: "Vasilevsky", position: "A salient this narrow is an invitation and not an achievement, and a shorter line that can be supplied is better than a longer one whose loss is explained by March." },
              favor: 1,
              setFlags: { vacuumOverreach43: "consolidate" },
              impact: { manpower: 1, fuel: 0, initiative: -1 },
              next: "kharkov43",
              outcome:
                "The harder discipline holds for the second decision running. The front does not reach for a prize its supply lines cannot yet defend. It pulls back onto ground with a proper flank and a proper rear, which costs some of January's gains but leaves Manstein's counterstroke no thin, overstretched neck to cut.",
            },
          ],
          };
        },

        get rostovAftermath43() {
          return {
          date: "JANUARY 1943",
          title: "What's Left to Chase",
          historicalRecord: true,
          situation:
            "Army Group A is through the gap, but 'through' doesn't mean 'safe'. The withdrawal is a column strung out across difficult Caucasus terrain, rear guards fighting delaying actions, equipment abandoned at every river crossing that couldn't be forced fast enough. The door that was supposed to close is open a crack, and a crack is still something. Widening it now will cost something, against an enemy that has already shown this winter it can slip out of a closing trap with skill." +
            (flags.uranus42 === "deep"
              ? " The irony is plain. The same command that closed the Stalingrad ring without a single gap is watching this one slip anyway, on ground and in weather that the encirclement of Sixth Army never had to contend with."
              : flags.uranus42 === "shallow"
              ? " This command has now seen the same thing twice this winter. The looser ring at Stalingrad let a slice of German strength go, and this drive is watching a second slip away the same way."
              : ""),
          choices: [
            {
              label: "Press the pursuit into the mountains: the withdrawal isn't finished being punished",
              advisor: { name: "Vatutin", position: "They are still on the road, and a column on a road is not an army that has escaped but one that is still being caught, one rear guard at a time." },
              historical: false,
              setFlags: { rostovAftermath43: "press" },
              favor: -1,
              impact: { manpower: -1, fuel: -1, initiative: 0 },
              next: "kharkov43",
              outcome:
                "The pursuit presses on into country that favours the side withdrawing over the side pursuing. It costs real strength for real but limited extra damage. More equipment is abandoned and more rearguards are destroyed instead of merely held up, and none of it changes the fact that the core of Army Group A got through the gap intact, however hard the pursuit runs after it.",
            },
            {
              label: "Let the withdrawal finish: pivot the freed-up strength towards exploiting Stalingrad instead",
              advisor: { name: "Rokossovsky", position: "A quarter-million prisoners need processing and an army needs rebuilding from a battle already won, and chasing stragglers through mountains is someone else's war." },
              historical: true,
              setFlags: { rostovAftermath43: "pivot" },
              impact: { manpower: 1, fuel: 0, initiative: 0 },
              next: "kharkov43",
              outcome:
                "What happened, and the sober choice in a costly winter. The pursuit is called off, and the strength it would have used goes into exploiting the victory already won at Stalingrad. Army Group A's escape becomes a problem for 1943, not a debt collected in the mountains at a price this winter's supply lines could not pay.",
            },
          ],
        };
        },
        get kharkov43() {
          return {
          date: "FEBRUARY – MARCH 1943",
          title: "The Overextension at Kharkov",
          historicalRecord: true,
          situation:
            "Fresh from the triumph at Stalingrad, Soviet forces push hard west, liberating Kharkov in mid-February and going on towards the Dnieper. On the way they outrun their fuel depots, their tank repair shops and their own infantry. German intelligence, and Manstein personally, read the overextension as an opening for the kind of mobile backhand counterstroke the German army no longer has the strength to attempt on any larger scale." +
            (flags.rostovAftermath43 === "press"
              ? " This is the second time in as many months this front has pressed a pursuit past what its own supply lines could support. The days after Rostov already ran this same risk once, and the habit that worked there is being tested again here."
              : flags.rostovAftermath43 === "pivot"
              ? " Last month the pursuit at Rostov was deliberately reined in instead of being run to its limit. Whatever discipline that showed is not what is driving this front towards Kharkov now."
              : "") +
            (flags.vacuumOverreachResult === "crossings"
              ? " This front has already taken one great risk this winter and won. The Dnieper crossings taken in January are the reason Manstein's counterstroke has more ground to cross before it reaches anything that matters."
              : flags.vacuumOverreachResult === "cutOff"
              ? " This front has already paid for one overstretched salient this winter, cut off before it reached the river it was making for. Any appetite for running that risk again should have been used up by now."
              : flags.southernVacuum43 === "methodical"
              ? " This front chose caution over the most ambitious course when January left the map empty, and the caution now meets its own test against Manstein's counterstroke."
              : ""),
          choices: [
            {
              label: "Continue the pursuit at full speed: the German army is broken, press the advantage",
              advisor: { name: "Golikov", position: "The army has not stopped moving since Stalingrad, and he does not intend to be the front commander who stopped first." },
              historical: true,
              setFlags: { kharkov43: "press" },
              impact: { manpower: -1, fuel: -1, initiative: 0 },
              next: "katynRevelation43",
              // Hidden-information choice: whether the German army has anything left for a
              // counterstroke is the exact thing Soviet intelligence in February 1943 could not
              // actually read — concealRoll withholds the odds until the OutcomeScreen's post-hoc
              // reveal, matching the genuine fog this decision was made under.
              concealRoll: true,
              uncertain: [
                {
                  weight: modWeight(70, meters.fuel),
                  title: "Manstein's backhand lands",
                  impact: { manpower: -2, fuel: 0, initiative: 0 },
                  outcome:
                    "Largely what happened. Manstein's counterstroke, led by SS panzer divisions, retakes Kharkov in mid-March. It is the last major German operational victory in the east, and a sharp reminder that even after Stalingrad the war is not yet a one-way advance. The front stabilises into the salient that will become Kursk.",
                },
                {
                  weight: 100 - modWeight(70, meters.fuel),
                  title: "The pursuit outruns Manstein's window",
                  impact: { manpower: 0, fuel: -1, initiative: 0 },
                  outcome:
                    "Better logistics discipline than the historical overextension keeps enough reserve in hand that Manstein's counterattack achieves less than its historical result. Kharkov still changes hands, but at lower cost, and the front settles close to where the historical spring line eventually stabilised regardless.",
                },
              ],
            },
            {
              label: "Halt and consolidate before the supply lines catch up",
              advisor: { name: "Vasilevsky", position: "An army that has outrun its own artillery is not in pursuit but is a target with good morale." },
              setFlags: { kharkov43: "halt" },
              impact: { manpower: 1, fuel: 1, initiative: 0 },
              next: "katynRevelation43",
              outcome:
                "Speculative, and the more careful choice. Kharkov is not retaken for now, and in return the front holds a defensive line that gives a German counterattack much less to work with. Stavka learned this lesson fully only after making the mistake for real, and here it learns it a season early.",
            },
          ].concat([
              {
                label: "Skip Kharkov's recapture entirely: press the reserve straight past it towards the Dnieper crossings",
                disabledReason: (meters.manpower || 0) >= 3 && (meters.initiative || 0) >= 3 ? undefined : "Requires Manpower +3, Initiative +3: the reserve to go around Kharkov rather than through it",
                advisor: { name: "Vatutin", position: "Manstein needs the salient that would be handed to him at Kharkov, so do not hand it over, and go around it entirely." },
                setFlags: { kharkov43: "dnieperPress", earlyDnieper43: true, speculativePath: true },
                impact: { manpower: -2, fuel: -1, initiative: 1 },
                next: "katynRevelation43",
                outcome:
                  "Speculative. No real version of this front had a reserve intact enough to try this. The real overextension happened because Golikov's front had nothing left to screen its own flank once it reached Kharkov. Here, the discipline this command has kept since Stalingrad means there is something left. A covering force screens the approach to Kharkov while the main body presses on towards the Dnieper without waiting to fight for the city again. Most operational historians would still back Manstein to find some opening elsewhere, the man built a career on finding them, but he isn't handed this particular one. The cost is a reserve spent thin at the moment it might have been needed for something else, and a front now committed further west than its supply lines were built to support this early.",
              },
            ]).concat(
            flags.hardMode && (flags.suspicion || 0) >= 3
              ? [
                  {
                    label: "Request reassignment to a quieter sector: let a less-watched name carry the next decision",
                    advisor: { name: "Antonov", position: "Nobody will call it cowardice on paper, because a command change during an active offensive never is, and whether anyone believes the paper is a separate question." },
                    setFlags: { kharkov43: "step back" },
                    suspicionDelta: -1,
                    impact: { manpower: -1, fuel: 0, initiative: 0 },
                    next: "quietSector43",
                    outcome:
                      "Only an officer who is already marked would think of it. You step sideways into a quieter command, away from decisions that a watched file makes riskier than they should be. It costs standing and a share of the war's biggest moments. It also, for now, costs the special section a reason to keep looking.",
                  },
                ]
              : []
          ),
        };
        },
        get quietSector43() {
          return {
          date: "SPRING 1943",
          title: "The Quiet Sector",
          historicalRecord: false,
          situation:
            "The reassignment goes through without comment, which is itself a kind of answer. A quieter army, holding a quieter stretch of front, has smaller decisions and a smaller file. The war does not stop needing decisions made here, only smaller ones, and smaller decisions, made carefully, are how a marked officer stops being an interesting one.",
          choices: [
            {
              label: "Run the sector by the book: no initiative, no risk, no further attention",
              advisor: { name: "Antonov", position: "The safest career in this army right now is the most boring one, and he recommends it without embarrassment." },
              setFlags: { quietSector43: "byBook" },
              suspicionDelta: -1,
              impact: { manpower: 0, fuel: 1, initiative: 0 },
              next: "katynRevelation43",
              outcome:
                "The sector holds, unremarkably, and unremarkable is the point. Six months on, there is one new entry in the file, 'nothing to report'. For an officer in this position in 1943, nothing is close to the best entry available.",
            },
            {
              label: "Use the quieter posting to really fix something the front-line commands never had time for",
              advisor: { name: "Vasilevsky", position: "A quiet sector is not a wasted one, whatever Moscow currently thinks, and the supply discipline nobody upstream had time to fix should be fixed." },
              setFlags: { quietSector43: "useful" },
              impact: { manpower: 1, fuel: 1, initiative: 0 },
              next: "katynRevelation43",
              outcome:
                "The quieter posting turns out to be useful. The supply and replacement discipline the front-line commands never had time to set up is built here instead, and it improves the divisions that rotate through in time. It is not the kind of contribution that gets an officer noticed. It is, this year, the kind an officer in this position should want.",
            },
          ],
        };
        },
        get katynRevelation43() {
          return {
          date: "APRIL 1943",
          title: "The Katyn Announcement",
          historicalRecord: true,
          situation:
            "German radio announces the discovery of mass graves in the Katyn Forest, holding thousands of Polish officers shot in 1940. Berlin blames Moscow. Moscow's own hands are, in fact, not clean here, and everyone making this decision already knows it.",
          choices: [
            {
              label: "Deny everything: blame German atrocity propaganda",
              advisor: { name: "Molotov", position: "The Germans murder millions and accuse the Soviet side of thousands, and the answer is the same in every case, that it is a lie." },
              historical: true,
              setFlags: { katyn43: "deny" },
              impact: { manpower: 0, fuel: 0, initiative: 1 },
              next: "katynBreak43",
              outcome:
                "The denial remained Soviet policy for nearly fifty years, and the USSR did not formally acknowledge Katyn until 1990. In April 1943 it costs one relationship directly. The Polish government-in-exile in London, already suspicious, asks the Red Cross to investigate, and within two weeks Moscow has broken off relations with it. What fills the gap that the break leaves comes next.",
            },
            {
              label: "Offer a limited, quiet acknowledgement to London alone",
              advisor: { name: "Molotov", position: "To hand the Poles a confession they will publish tomorrow would be to arm a government already distrusted, and he declines." },
              historical: false,
              setFlags: { katyn43: "acknowledge" },
              impact: { manpower: 0, fuel: 0, initiative: -1 },
              next: "katynBreak43",
              outcome:
                "A quiet, limited acknowledgement might have slowed the diplomatic break with London, or, just as plausibly, have been leaked and used against Moscow regardless. The wartime alliance with the London Poles was finished in any case. This changes only how it ends, not whether, and what fills the gap comes next.",
            },
          ],
        };
        },
        get katynBreak43() {
          return {
          date: "MAY 1943",
          title: "Who Speaks for Poland Now",
          historicalRecord: true,
          situation:
            "The London Poles are gone from Moscow's diplomatic table, and the practical question that leaves behind is not sentimental. It is who Stavka coordinates with, recognises, and arms as Soviet forces approach Polish territory over the next two years. London's government-in-exile still has genuine standing with most Poles and with the Western Allies. It also, after Katyn, has no interest whatsoever in coordinating with Moscow, and won't for the rest of the war. The choice made here is the first real step towards a question that returns as the front moves west.",
          choices: [
            {
              label: "Begin cultivating an alternative Polish political body: one that will work with Moscow",
              advisor: { name: "Molotov", position: "If London will not speak to the Soviet side, Poland will need a voice that does, and that vacancy will not be left unfilled for two years." },
              historical: true,
              setFlags: { katynBreak43: "cultivate" },
              impact: { manpower: 0, fuel: 0, initiative: 1 },
              next: "partisans43",
              outcome:
                "What happened. The gap left by the break is where what will later be called the Lublin Committee starts to take shape. It is a Polish leadership willing to work with Moscow, assembled well before Soviet forces reach Polish soil. It resolves the immediate coordination problem. It also sets up the exact rivalry with London's government that the war's final two years, and the post-war settlement after it, will spend arguing about.",
            },
            {
              label: "Leave the Polish question open for now: a political problem for later, not this spring",
              advisor: { name: "Stalin", position: "The front is a thousand kilometres from Warsaw, and there will be time to decide who speaks for Poland when Poland is somewhere that can be reached." },
              historical: false,
              setFlags: { katynBreak43: "defer" },
              favor: 1,
              impact: { manpower: 0, fuel: 0, initiative: -1 },
              next: "partisans43",
              outcome:
                "This is a patient choice, and a plausible one. With the front still deep inside Soviet territory, setting up a rival Polish leadership this early starts a political fight before the military situation needs one. It loses the two years the real committee used to build some standing before Soviet forces needed a Polish administration to hand territory to, and the later Polish question will be shaped by that.",
            },
          ],
        };
        },
        get kurskDefense43() {
          return {
          date: "JULY 1943",
          title: "The Kursk Salient",
          historicalRecord: true,
          situation:
            "Soviet intelligence has identified the coming German attack on the Kursk salient with unusual precision, partly through sources inside British codebreaking that Stavka does not fully explain even to itself. It knows the axis, the approximate date and something close to the true order of battle. This is a new problem in this war. It is not how to survive a surprise. It is what to do with the rarest thing either side has had, advance knowledge of the enemy's plan." +
            (flags.quietSector43 === "useful"
              ? " The supply and replacement discipline built in a sector nobody was watching is, this month, the kind of unglamorous readiness that turns advance warning into a defence able to use it. Divisions rotating into the salient arrive fed, equipped and on time, which nobody in this war has been able to take for granted."
              : flags.quietSector43 === "byBook"
              ? " The quiet sector that drew no attention drew no special readiness either. An officer who spent the spring keeping out of sight is now one more commander among many carrying out Zhukov's plan, no better prepared than the war usually allows, and no worse."
              : "") +
            (meters.manpower <= -3
              ? " One answer to advance warning isn't available regardless of what this staff decides. There aren't reserves left to strike the assembly areas first with anything resembling real force. Whatever this knowledge buys, it buys through defence, not preemption."
              : ""),
          choices: [
            {
              label: "Defence in depth: let the offensive break itself on prepared minefields and anti-tank belts",
              advisor: { name: "Zhukov", position: "It is known where they are coming and roughly when, so spend that knowledge on the deepest, densest defensive system this army has ever built, and not on trying to be clever about it." },
              historical: true,
              setFlags: { kursk43soviet: "defense" },
              impact: { manpower: -1, fuel: 0, initiative: -1 },
              next: "axis43",
              // Round 26 (item 1). The Soviet defence of the Kursk salient, July 1943. Facts checked 2026-10-08
              // (Wikipedia, Battle of Kursk): the Central Front under Rokossovsky on the northern face, the Voronezh Front
              // under Vatutin on the southern face, the Steppe Front under Konev in reserve, with Zhukov and Vasilevsky
              // coordinating for Stavka; the Soviet forces had 5,128 tanks and 25,013 guns and mortars; there were three
              // main defensive belts in each sector and three more behind them, 130 to 150 kilometres deep, with mine
              // densities of 2,500 anti-personnel and 2,200 anti-tank mines per kilometre, six times the density used
              // at Moscow; an anti-tank strongpoint had four to six anti-tank guns, six to nine anti-tank rifles and five
              // to seven machine guns; 300,000 civilians worked on the fortifications; Soviet intelligence, including
              // the Lucy ring and decrypts passed on by Cairncross, had warned of the attack; the Germans attacked on
              // 5 July with some 777,000 men and 2,451 tanks and assault guns; the 5th Guards Tank Army under Rotmistrov
              // fought at Prokhorovka on 12 July; Hitler halted the offensive after a week, with the Allied landing in
              // Sicily in the background.
              keyBattleSubgame: {
                id: "kurskSoviet43",
                title: "Order of Battle: The Kursk Salient, Soviet Side",
                flavor:
                  "Stavka knows where the blow is coming and roughly when. Zhukov's plan is to let the Germans exhaust themselves against the deepest defence the Red Army has ever built, and only then go over to the offensive. The Central Front under Rokossovsky holds the north of the salient, the Voronezh Front under Vatutin the south, and Konev's Steppe Front waits behind them. Three belts of trenches, mines and anti-tank guns lie in front, and three more behind. The decision to defend has been made. This order spreads the defence between the rifle divisions in the forward belts, the anti-tank and mine system that has to be manned and fed, the tank reserve held back for the counterstroke, and the air armies over the belts.",
                categories: [
                  { id: "infantry", name: "Rifle Armies in the Belts", meter: "manpower" },
                  { id: "antiTank", name: "Anti-Tank Guns and Minefields", meter: "fuel", strand: "steel" },
                  { id: "tanks", name: "The Tank Reserve", meter: "fuel", strand: "oil" },
                  { id: "air", name: "The Air Armies", meter: "initiative" },
                ],
                // The anti-tank system and the rifle armies hold the belts; the tank reserve is the counterstroke; the air armies least.
                effectiveness: { infantry: 2.3, antiTank: 2.6, tanks: 2.2, air: 1.6 },
                orderOfBattle: {
                  infantry: {
                    units: [
                      "The rifle armies of the Central Front (Rokossovsky) on the northern face",
                      "The rifle armies of the Voronezh Front (Vatutin), including the 6th and 7th Guards Armies, on the southern face",
                    ],
                    real: "The rifle divisions held the belts in depth, and the German attack did not break through the main defences on either face.",
                  },
                  antiTank: {
                    units: [
                      "The anti-tank strongpoints, each of four to six anti-tank guns, six to nine anti-tank rifles and five to seven machine guns",
                      "The minefields, at 2,500 anti-personnel and 2,200 anti-tank mines to the kilometre",
                    ],
                    real: "The density of mines was six times what was used in the defence of Moscow, and 300,000 civilians had worked on the fortifications in the weeks before.",
                  },
                  tanks: {
                    units: [
                      "The 5th Guards Tank Army (Rotmistrov), moved up from the Steppe Front in July",
                      "The tank corps held behind the second belt for the counterstroke",
                    ],
                    real: "The 5th Guards Tank Army fought at Prokhorovka on 12 July. The Soviet forces had 5,128 tanks in the whole operation, and the battle cost them more than they lost to anything else.",
                  },
                  air: {
                    units: [
                      "The 2nd Air Army, over the Voronezh Front's sector",
                      "The 16th Air Army, over the Central Front's sector",
                    ],
                    real: "The Soviet air armies had between 2,800 and 3,500 aircraft, and fought a long battle for the sky over the belts.",
                  },
                },
                hardRule: { text: "Stavka's plan stands. The defence is to be fought in the belts as laid out, and no part of the tank reserve is to be used before the Germans are exhausted.", lockApproach: "holdTheBelts" },
                conditions: "High summer on the black-earth steppe, with dust, heat and long daylight, and ground that has been dug, mined and fortified for three months.",
                terrainModifiers: { tanks: 0.95 },
                terrainNotes: { tanks: "dust and long marches to the line" },
                attrition: [
                  { category: "infantry", atLeast: 3, meter: "manpower", delta: -1, reason: "The forward belts take the first blow" },
                  { category: "tanks", atLeast: 3, meter: "fuel", delta: -1, reason: "The tank reserve fights on at its own expense" },
                ],
                // Field decision: Prokhorovka. Facts: the 5th Guards Tank Army attacked at Prokhorovka on 12 July, in
                // a large armoured engagement; the German offensive was called off the next day. The three answers are
                // the real options before Vatutin and Rotmistrov; the payoff against each German setup is modeled.
                decisions: [
                  {
                    id: "theTwelfthOfJuly",
                    time: "1300",
                    title: "The twelfth of July",
                    prompt: "The German tanks of the II SS Panzer Corps are in front of Prokhorovka, and the 5th Guards Tank Army has come up to meet them. Stavka wants a counterstroke today. The German tanks are better, and the Soviet tanks are many.",
                    options: [
                      {
                        id: "attackAtOnce",
                        name: "Counterattack today with the whole tank army",
                        note: "Closes with the German tanks, where their guns count for less, and spends the reserve.",
                        bonus: 0,
                        bonusByPosture: { southWeight: 4, northWeight: -1, tigerWedge: -3 },
                        meters: { fuel: -1 },
                        costReason: "The whole tank reserve spent in one day",
                        reportLine: "The tank army is ordered forward in a single attack on the II SS Panzer Corps.",
                      },
                      {
                        id: "fightFromCover",
                        name: "Fight from prepared positions and let them come on",
                        note: "Keeps the guns and the ground, and leaves the Germans the choice of when to attack.",
                        bonus: 0,
                        bonusByPosture: { southWeight: -1, northWeight: 2, tigerWedge: 3 },
                        reportLine: "The tank army is ordered to take up positions behind the anti-tank guns and wait.",
                      },
                      {
                        id: "strikeTheFlank",
                        name: "Send a part of the tanks round the flank",
                        note: "Threatens the German rear, and divides the army in the face of the enemy.",
                        bonus: 0,
                        bonusByPosture: { southWeight: 1, northWeight: 1, tigerWedge: 0 },
                        reportLine: "A part of the tank army is sent round the flank of the German advance.",
                      },
                    ],
                  },
                ],
                categoryContext: {
                  infantry:
                    "The rifle armies hold the forward belts and take the first German blow. Each commitment here puts more of the divisions into the trenches and into the strongpoints between them.",
                  antiTank:
                    "Zhukov's plan rests on the anti-tank guns and the minefields, ground that German armour cannot cross without being broken. Each commitment here puts more guns into the strongpoints and more mines into the ground, and more shells behind them.",
                  tanks:
                    "The tank reserve is the counterstroke, held back behind the second belt until the Germans are spent. Each commitment here puts more of the tank corps up to the line, ready to move.",
                  air:
                    "The air armies fight for the sky over the belts and attack the German columns when they stop. Each commitment here puts more fighters and ground-attack aircraft over the front.",
                },
                flashups: {
                  infantry: [
                    "A rifle company waits in a trench, and the German guns open fire on it at first light.",
                    "A regiment falls back from the forward belt to the second as it was ordered to do.",
                    "A battalion in a village counts its ammunition and finds there is plenty.",
                    "A sapper platoon crawls out at night to lay another row of mines.",
                    "A division commander reports that his forward line has been taken and that his main line has not.",
                  ],
                  antiTank: [
                    "A battery of 76-millimetre guns opens fire at a range of eight hundred metres.",
                    "A Tiger comes to a halt in a minefield and its tracks are blown off.",
                    "An anti-tank strongpoint is overrun, and the guns behind it fire into the German infantry.",
                    "A mine-laying party works through the night and finishes at dawn.",
                    "A German assault gun is hit twice in the side and burns.",
                  ],
                  tanks: [
                    "A tank corps moves up in the dust of a summer morning.",
                    "A company of T-34s waits in a ravine for the order to go forward.",
                    "A tank army commander looks through his glasses at the German tanks across the valley.",
                    "A column of tanks halts at a crossing and the staff argue about the order of march.",
                    "A battalion of T-34s goes forward in extended order into the dust.",
                  ],
                  air: [
                    "A flight of Il-2s goes over low and attacks a German tank column.",
                    "Soviet fighters meet a wave of Ju 87s and break it up.",
                    "A reconnaissance aircraft reports a German column halted on the road.",
                    "A fighter regiment takes off from a field with its runway under fire.",
                    "A bomber group attacks a German airfield before dawn.",
                  ],
                },
                reportTimes: { open: "0200", contact: "0430", cats: ["0700", "1000", "1300", "1600"], reserve: "1800", counter: "2000" },
                idleLines: {
                  infantry: [
                    "The forward belts are thinly held, and the German attack meets only the outposts.",
                    "No more divisions go into the trenches, and the line is held by what was already there.",
                  ],
                  antiTank: [
                    "The strongpoints are left as they were, and no more guns and mines are put into them.",
                    "No more ammunition is brought to the anti-tank guns, and they fire on what they have.",
                  ],
                  tanks: [
                    "The tank reserve is held back, and no tank corps is moved up to the line.",
                    "No more of the reserve is brought forward, and the belts must hold alone.",
                  ],
                  air: [
                    "The air armies fly the missions they already had, and nothing more.",
                    "No more aircraft go over the belts, and the German columns move unhindered.",
                  ],
                },
                verdicts: ["The Belts Hold", "The Line Bends"],
                verdictGrades: {
                  clean: "The belts held in depth, the guns and mines took the German armour apart, and the reserve was left whole for the counterstroke.",
                  costly: "The German offensive is broken, but the belts and the tank reserve have been spent in breaking it.",
                  marginal: "The Germans make ground on one face, and the line holds only because the reserve is committed early.",
                  total: "The German armour breaks through the first belts, and the reserve has to be thrown in to stop it.",
                },
                counterattack: {
                  category: "tanks",
                  severity: { southWeight: 2, northWeight: 1, tigerWedge: 2 },
                  warn: {
                    1: "German tanks are massing in front of one of the strongpoints.",
                    2: "The German tank divisions are attacking in a wedge, with the heavy tanks at the point.",
                  },
                  results: {
                    repulsed: "The German wedge is stopped in the minefield and the guns behind it, and the reserve is not needed.",
                    heldAtCost: "The line holds against the German tanks, at a heavy cost in guns and men.",
                    broke: "The German tanks break through the first belt, and the reserve has to be thrown in to close the gap.",
                    gaveGround: "The forward position is given up rather than meet the wedge on open ground.",
                  },
                },
              },
              outcome:
                "What happened, and it worked as planned. Minefields laid at up to 2,500 mines a kilometre and belts of anti-tank guns in mutually supporting layers broke the momentum of the German offensive within days. It was the last major German strategic offensive in the east. After Kursk the initiative belonged to Stavka without a break for the rest of the war.",
              uncertain: [
                  {
                    weight: modWeight(75, meters.manpower),
                    title: "The belts hold",
                    setFlags: { kurskResult: "held" },
                    impact: { manpower: -1, fuel: 0, initiative: -1 },
                    outcome:
                      "What happened. It worked as planned. The minefields and anti-tank belts soaked up the German offensive within a week, the northern face barely moved, and in the south the Germans broke through two belts but were held at the third. Prokhorovka on 12 July was a great armoured clash that cost both sides heavily, and Hitler called the offensive off the next day. It was the last major German strategic offensive of the eastern war, and the first time one had been halted before it broke through.",
                  },
                  {
                    weight: 100 - modWeight(75, meters.manpower),
                    title: "The line bends",
                    setFlags: { kurskResult: "bent" },
                    impact: { manpower: -2, fuel: -1, initiative: -1 },
                    outcome:
                      "Speculative. The belts hold in the north and bend in the south. The German wedge gets through the first two belts on the third day, and the reserve has to be thrown in earlier than Zhukov wanted and in worse order. The offensive still fails, as the whole plan was designed to make it fail, but the cost is higher, and the tank army that was to have gone over to the attack is half spent before it can.",
                  },
              ],
            },
            {
              label: "Preempt: strike the assembling German forces before they can launch",
              advisor: { name: "Vatutin", position: "It is known where they are massing, so why wait to be attacked when the assembly areas could be attacked first?" },
              checkLabel: "Manpower",
              disabledReason: meters.manpower <= -3 ? "insufficient reserves left to strike first with any real force" : undefined,
              setFlags: { kursk43soviet: "preempt" },
              impact: { manpower: -2, fuel: 0, initiative: 0 },
              next: "preemptResult43",
              outcome:
                "Stavka seriously debated this option and rejected it. Striking first gives up the defensive advantage of a prepared, mined position in return for surprise against forces still assembling. Most Soviet planners preferred the defensive plan because it let German armour wear itself out against prepared ground. Attacking first risks meeting that armour at its freshest, on ground not yet fortified in your favour. The planners were still arguing about which risk was the right one when the guns opened.",
            },
          ],
        };
        },
        get preemptResult43() {
          return {
          date: "JULY 1943",
          title: "The Strike Before the Storm",
          historicalRecord: false,
          situation:
            "The pre-emptive strike has hit German forces still assembling in their start positions, and the result is mixed in just the way the planners who rejected this option warned it would be. Some formations are caught disorganised. Others, further from the strike's actual axis, absorb the blow and simply launch on schedule regardless, now fully alerted rather than surprised.",
          choices: [
            {
              label: "Press the advantage where the strike landed: reinforce the disrupted sectors immediately",
              advisor: { name: "Vatutin", position: "Half a success spent immediately is worth more than a whole success admired from a safe distance, so push where it worked." },
              historical: false,
              setFlags: { preemptResult43: "press" },
              impact: { manpower: -1, fuel: -1, initiative: 1 },
              next: "axis43",
              outcome:
                "The result is truly mixed, and this makes the most of it. Reserves pour into the sectors where the pre-emptive strike really did disrupt the German assembly, turning a partial success into something close to a local victory, while the sectors where the strike missed take the German offensive at almost its full strength, now alerted, as the planners who preferred the defensive plan predicted.",
            },
            {
              label: "Fall back on the prepared defensive lines regardless: the strike bought what it bought, don't chase more",
              advisor: { name: "Zhukov", position: "The deepest defensive system the army has ever fielded was built, and it will not be abandoned to chase a result the strike only half-delivered." },
              setFlags: { preemptResult43: "fallback" },
              impact: { manpower: 1, fuel: 0, initiative: 0 },
              next: "axis43",
              outcome:
                "Whatever the pre-emptive strike did or did not achieve, the prepared minefields and anti-tank belts are still there, and the plan goes back to absorbing the offensive on ground built for that purpose. What the strike gained, real in places and slight in others, is kept and not risked further, which is close to what the planners who preferred the defensive option from the start would have advised.",
            },
          ],
          };
        },

        get axis43() {
          return {
          date: "AUGUST 1943",
          title: "The Axis of Pursuit",
          historicalRecord: true,
          directive: true,
          situation:
            "Kursk is won, the initiative is Soviet for good, and the summer pursuit must choose its main axis. To the south is the race to the Dnieper, for the Donbas industrial region, Kiev and the road into Ukraine, where the ground is fast and the political weight is heaviest. To the west is the Smolensk axis, the road of Operation Suvorov, straight towards Belorussia and the shortest line to Germany, through forest and prepared defensive lines that favour the defender. The real Stavka put its main weight in the south, and the western school never stopped arguing its case." +
            (flags.kurskResult === "bent"
              ? " The belts held at Kursk, but the line bent in the south, and the tank army that was to have led the pursuit is half spent."
              : "") +
            keyBattleEcho("kurskSoviet43", flags),
          choices: [
            {
              label: "South: the Dnieper, the Donbas, and Kiev before winter",
              advisor: { name: "Vatutin", position: "Ukraine is grain, coal, iron and forty million people. The war will be decided in the south, and that is where the pursuit belongs." },
              historical: true,
              setFlags: { axis43: "dnieper" },
              impact: { manpower: 0, fuel: 0, initiative: 1 },
              next: "dnieperRace43",
              outcome:
                "With the weight in the south, the pursuit reached the Dnieper and crossed it before the year was out. It was the fastest strategic advance of the Soviet war so far, into the theatre where the economic and political stakes were highest. The western axis advanced too, " + (flags.smolenskTaken42 ? "out of the Smolensk it had held for a year" : "took Smolensk") + ", and stalled where its sceptics predicted, in the forests and field fortifications that only Bagration would properly break.",
            },
            {
              label: "West: the Smolensk axis, the shortest line pointed at Germany itself",
              advisor: { name: "Sokolovsky", position: "Every kilometre west is a kilometre of the war's actual distance, and the south is rich while the west is the way home, theirs and ours." },
              setFlags: { axis43: "west" },
              impact: { manpower: -1, fuel: 0, initiative: 0 },
              next: "smolenskGates43",
              outcome:
                "The western school gets the reserves the historical Suvorov never had, against terrain that was always the argument for not doing this. What the weighting buys, position for 1944's decisive blow a season early, and what it costs against forests and fortified lines, the next chapter settles in detail.",
            },
          ],
        };
        },
        get smolenskGates43() {
          return {
          date: "AUGUST – NOVEMBER 1943",
          title: "The Gates of Smolensk",
          historicalRecord: false,
          situation:
            "The reinforced western axis grinds forward through country that shows, kilometre by kilometre, why the real Stavka put its weight in the south. There is forest, marsh and belt after belt of German field fortifications, the same ground that will make the deception before Bagration necessary in 1944. " + (flags.smolenskTaken42 ? "Smolensk has been Soviet since the spring of 1942, so the reinforcement is aimed past it, and what it buys there is the real matter." : "Smolensk falls, as it did historically; what the reinforcement buys beyond it is the real matter.") + " The staff's argument now is between pressing into the fortified Orsha–Vitebsk gateway before winter, or converting the season's gains into forward positioning and letting 1944's blow start from here." +
            (meters.manpower <= -3
              ? " The more aggressive answer is not seriously possible this month. There isn't strength left to press a fortified gateway this deep. Whatever 1944 starts from, it starts from wherever this season's more modest gains leave it."
              : ""),
          choices: [
            {
              label: "Press the gateway: Orsha and Vitebsk before the year ends",
              advisor: { name: "Sokolovsky", position: "The gateway is fortified because it matters, and every month it stands is a month their engineers improve it." },
              checkLabel: "Manpower",
              disabledReason: meters.manpower <= -3 ? "insufficient strength left to press a fortified gateway" : undefined,
              setFlags: { smolenskGates: "press" },
              impact: { manpower: -2, fuel: 0, initiative: 0 },
              next: "leningrad44",
              uncertain: [
                {
                  weight: modWeight(30, meters.manpower),
                  title: "The gateway cracks further than expected",
                  impact: { manpower: -1, fuel: 0, initiative: 1 },
                  outcome:
                    "This is the favourable end of a question that is still argued. Reinforced weight, thrown at Orsha and Vitebsk in enough strength, does more than the smaller real offensives managed. The ground gained holds through the season, and the western axis goes into 1944 further on than the real front stopped. It is not a breakthrough. It is a much better foothold than most staff officers expected.",
                },
                {
                  weight: 100 - modWeight(30, meters.manpower),
                  title: "The gateway holds regardless",
                  impact: { manpower: -2, fuel: 0, initiative: 0 },
                  outcome:
                    "This is the likelier result, and it bears out the real pattern. Even reinforced, the gateway holds through the winter, because the trouble on the western axis was always the ground and not a shortage of men, and men were all the reinforcement supplied. The forward positions are real. The cost of pressing them proves the case the western school was arguing against.",
                },
              ],
            },
            {
              label: "Consolidate the season: winter positions now, the decisive blow from here in 1944",
              advisor: { name: "Antonov", position: "The start line has moved two hundred kilometres west, which is the season's victory, and the winter should not be spent buying its decimal places." },
              setFlags: { smolenskGates: "consolidate" },
              impact: { manpower: 1, fuel: 0, initiative: 0 },
              next: "leningrad44",
              outcome:
                "The consolidation locks in the shift of axis. The great offensive of 1944 will start from positions that the real one spent its opening days reaching, and the armies that would have been spent on the winter assaults at the gateway are still intact. There is a cost. The southern theatre that this weighting starved advances more slowly, and the liberation of Ukraine, with everything it meant to the people waiting for it, runs months behind the real timetable.",
            },
          ],
        };
        },
        get dnieperRace43() {
          return {
          date: "AUGUST – NOVEMBER 1943",
          title: "The Race to the Dnieper",
          historicalRecord: true,
          situation:
            "The post-Kursk advance reaches the Dnieper faster than the army's own bridging equipment can follow. Hitler has ordered the river held as the 'Eastern Wall', a fortified line meant to stop the Soviet advance outright. The choice in front of Stavka is whether to force crossings immediately, by whatever means troops can improvise, or wait for proper artillery and bridging support at the cost of giving German engineers time to dig the wall in.",
          choices: [
            {
              label: "Force the river now, wherever a crossing presents itself: improvise the means",
              advisor: { name: "Konev", position: "Give them one week and the Eastern Wall is real concrete, but give him tonight and a raft and it is a river with soldiers already on the far bank." },
              historical: true,
              setFlags: { dnieper43: "forced" },
              impact: { manpower: -2, fuel: 0, initiative: 1 },
              next: "leningrad44",
              outcome:
                "Soviet troops crossed the Dnieper on log rafts, empty fuel drums and anything else that floated, seizing dozens of small bridgeheads before German defences could organise along the 'Eastern Wall.' The improvisation worked. The river line never became the fortress Hitler had ordered. The cost in drowned and killed soldiers was high enough that the crossing produced an unusually large share of the war's Hero of the Soviet Union citations, itself a measure of the losses.",
            },
            {
              label: "Slow down: mass artillery and proper bridging equipment before attempting a crossing",
              advisor: { name: "Vatutin", position: "A bridgehead held by a company that drowned getting there is not a bridgehead, and given three days it holds because it is supplied." },
              setFlags: { dnieper43: "prepared" },
              impact: { manpower: 1, fuel: -1, initiative: -1 },
              next: "easternWallBreach43",
              outcome:
                "A more methodical crossing saves lives at the cost of time the Germans use to entrench the west bank further, turning the 'Eastern Wall' into something closer to the fortified line it was designed to be. Kiev's liberation (timed historically to fall on the anniversary of the Revolution, 7 November) would likely land later in this war, and the wall the extra days bought is now a real defensive line rather than a propaganda phrase, which changes what breaching it costs.",
            },
          ],
        };
        },
        get easternWallBreach43() {
          return {
          date: "NOVEMBER 1943",
          title: "The Wall That Actually Held",
          historicalRecord: false,
          situation:
            "The extra days gave German engineers what Hitler's order alone never could, a real defensive line along the west bank instead of the half-finished scramble that the rushed crossing caught in the real war. Kiev sits behind it, and taking the city now means a proper set-piece assault against prepared positions rather than the historical race against an incomplete wall.",
          choices: [
            {
              label: "Mass artillery for a deliberate breakthrough: spend the shells the wait bought time to bring up",
              advisor: { name: "Vatutin", position: "This wall was paid for in time and not blood at the river, so spend shells on it now rather than the blood saved, later, going around it." },
              historical: false,
              checkLabel: "Matériel",
              disabledReason: meters.fuel <= -3 ? "not enough shells and fuel left to mass artillery for a deliberate set-piece breakthrough" : undefined,
              setFlags: { easternWallBreach43: "artillery" },
              impact: { manpower: 1, fuel: -2, initiative: 0 },
              next: "leningrad44",
              outcome:
                "The slower crossing always meant this trade. Fuel and shells are spent now against a wall that exists because the crossing gave the Germans time to build it. Kiev falls to a breakthrough instead of an improvised rush, more slowly and better supplied, and the caution that created the problem at least pays for itself.",
              uncertain: [
                {
                  weight: modWeight(60, meters.fuel),
                  title: "The bombardment does what it was supposed to do",
                  impact: { manpower: 1, fuel: -2, initiative: 0 },
                  outcome:
                    "The shells do what they were fired for. The wall cracks where the guns are aimed, Kiev falls on time, and the deliberate approach is fully justified. It is slower than the real rush, at a fraction of its cost in drowned and killed soldiers.",
                },
                {
                  weight: 100 - modWeight(60, meters.fuel),
                  title: "The wall is deeper than the reconnaissance estimated",
                  impact: { manpower: 0, fuel: -2, initiative: -1 },
                  outcome:
                    "The bombardment opens the first belt and finds a second behind it that nobody's maps showed. The extra days German engineers had didn't just widen the wall, they deepened it. Kiev still falls, a week later than planned and for more shells than budgeted, but it falls.",
                },
              ],
            },
            {
              label: "Probe for the weak sector rather than force the whole line: patience over weight",
              advisor: { name: "Konev", position: "A wall this fresh has seams, so find one before spending a winter's shells proving the strong sections are strong." },
              historical: false,
              setFlags: { easternWallBreach43: "probe" },
              impact: { manpower: 0, fuel: 0, initiative: -1 },
              next: "leningrad44",
              outcome:
                "The impatient answer created this problem, and the patient one solves it. Reconnaissance in force finds a weakly held sector instead of testing the wall at its strongest point, and Kiev falls to infiltration, not bombardment. Slower again, but the fuel this course saves is fuel Bagration will want next summer.",
            },
          ],
          };
        },

        get bagrationSoviet44() {
          return {
          date: "JUNE 1944",
          title: "Operation Bagration",
          historicalRecord: true,
          situation:
            "Stavka's deception plan for the summer offensive, its maskirovka, is the largest of the war. False radio traffic, dummy concentrations of armour and leaked plans all point German intelligence towards a strike in the south, against Army Group North Ukraine. The real blow, some 2.3 million men with overwhelming armour and air support, is massing in secret against Army Group Centre. How far to press it once German lines break is what's unresolved, whether Bagration remains a destruction of Army Group Centre, or becomes a race for Warsaw and the war's political map." +
            (meters.manpower <= -5
              ? " Nobody needs a staff map to see it. Three years of costly choices have left this front with nothing to press on with. Whatever Bagration destroys, it will not chase the wreckage to the gates of Warsaw afterwards, because there is no reserve behind the breakthrough to do the chasing."
              : "") +
            (flags.fastWest42
              ? " The line this offensive has to break is not the one history found. Army Group Centre has been behind the Berezina since the winter of 1942, and the blow starts well west of where the real one did."
              : "") +
            (flags.smolenskGates === "press"
              ? " The habit of pressing past the safe stopping point is an old one on this front by now. Smolensk's gates were the first place this command chose momentum over caution, and Bagration is only the largest version of a decision already made once before."
              : "") +
            (flags.easternWallBreach43 === "probe"
              ? " The fuel saved probing rather than bombarding the Eastern Wall last autumn is fuel this offensive is spending now instead."
              : "") +
            (flags.forkDeceptionSeen
              ? " One part of the maskirovka plan has not held as well as the rest. For a fortnight now there have been reports of persistent German air reconnaissance over the concentration areas in the Centre sector, ground the deception plan was meant to keep dull, and the staff cannot yet say whether whoever receives the photographs in Berlin will read them correctly, or in time."
              : "") +
            (flags.crimea44 === "mask"
              ? " The Crimea was not stormed in the spring, and the divisions that would have taken Sevastopol are on this front instead."
              : flags.crimea44 === "assault"
              ? " The Crimea was cleared in May, and the armies that did it are on their way north to the main front."
              : ""),
          choices: [
            {
              label: "Press the offensive to its logical operational limit: destroy Army Group Centre completely",
              advisor: { name: "Rokossovsky", position: "The front has been broken open, and all that is left to decide is how much of the enemy's army is destroyed before our own supply lines say stop." },
              historical: true,
              setFlags: { bagration44soviet: "full" },
              impact: { manpower: -1, fuel: -1, initiative: 1 },
              next: "warsawUprising44",
              outcome:
                "What happened. It began on 22 June 1944, three years to the day after Barbarossa. Army Group Centre was effectively destroyed: 28 divisions gone, casualties estimated between 300,000 and 450,000, the largest single defeat the German army suffered in the entire war. Soviet forces reached the outskirts of Warsaw by early August, where the offensive's own supply lines, not German resistance, finally imposed a halt.",
              // Key Battle Subgame, battle #6 (round 15). Dev build only, same
              // KEY_BATTLE_SUBGAME_ENABLED-gated spread as Omaha/Stalingrad/Alam Halfa — shipped
              // builds keep this choice exactly as it was (deterministic, straight to
              // warsawUprising44). Models the opening breakthrough and the encirclement east of
              // Minsk, the operation's first and most decisive phase — not the whole June-August
              // offensive the outer choice's own text already covers. All facts verified
              // 2026-09-25 (Wikipedia: Operation Bagration, Minsk offensive): Soviet strength of
              // roughly 1,670,300 personnel, ~6,000 tanks and assault guns, and 7,799 aircraft
              // against Army Group Center's 486,493 combat troops, 495 tanks and assault guns,
              // and 920 aircraft (602 operational); the double maskirovka deception that left
              // four tank armies visible near Lvov while concealing the real Belorussian axis;
              // Hitler's Feste Plätze ("fortified places") order turning strongpoints into traps;
              // and the roughly 100,000-strong pocket east of Minsk, closed by early July, whose
              // trapped divisions (including the 25th Panzergrenadier Division, spearheading)
              // attempted a desperate breakout to the northwest and west on the night of 5 July
              // and were largely scattered, with Lieutenant-General Müller captured on 8 July.
              concealRoll: true,
              ...(KEY_BATTLE_SUBGAME_ENABLED
                ? {
                    keyBattleSubgame: {
                      id: "bagrationSoviet44",
                      title: "Order of Battle: The Drive on Minsk",
                      flavor:
                        "The front is open, and the only real question left is how fast the ring closes east of Minsk before what's left of Army Group Centre finds a way back through it. The maskirovka has done its work, and the reserves that could have blunted this are watching Lvov instead. Only pace now stands between the spearheads and a hundred thousand trapped Germans. The staff sets how much of the rifle mass keeps the pocket sealed, how much of the tank strength drives the encirclement shut, what the air armies can do to a road network already choked with retreating columns, and how much is held back to keep the whole advance fed instead of stretched thin across four hundred miles of liberated Belorussia.",
                      effectiveness: { divisions: 2.0, armour: 2.6, air: 1.8, supply: 2.2 },
                      orderOfBattle: {
                        divisions: {
                          units: [
                            "The rifle armies of the 3rd Belorussian Front (Chernyakhovsky)",
                            "The armies of the 1st Belorussian Front to the south",
                          ],
                          real: "The German Fourth Army was encircled east of Minsk by the 3rd and 1st Belorussian Fronts together, and Minsk was liberated on 3 or 4 July.",
                        },
                        armour: {
                          units: [
                            "Rotmistrov's 5th Guards Tank Army, the exploitation force of the 3rd Belorussian Front",
                            "Tank corps committed through the gap the breakthrough opened",
                          ],
                          real: "The fortified cities of the German line, Vitebsk, Orsha, Mogilev, Bobruisk and Minsk, became traps once the Soviet mechanised forces passed them.",
                        },
                        air: {
                          units: [
                            "The Soviet air armies supporting the fronts",
                            "Attack aircraft working over the roads behind the German line",
                          ],
                          real: "Soviet aircraft made daylight movement nearly impossible for the retreating German columns, especially towards the Berezina crossings.",
                        },
                        supply: {
                          units: [
                            "The rear services and railway troops carrying supplies forward",
                            "Bridging at the Berezina and the other rivers",
                          ],
                          real: "The advance stretched supply across several hundred miles of liberated Belorussia.",
                        },
                      },
                      // Round 23: orders from above in the campaign's hard mode (modeled, not documented).
                      hardRule: { text: "Stavka's order is that every gain is held. The line may not give ground.", noGiveGround: true },
                      // Round 22. Verified 2026-10-05 (Wikipedia, Operation Bagration): the Soviets left four tank armies
                      // in the L'vov area and let the Germans know it, so that the reserves stayed in the south; the
                      // fortified cities (Vitebsk, Orsha, Mogilev, Bobruisk, Minsk) became traps; the Soviet air armies
                      // dominated the roads; Minsk fell on 3 or 4 July. The three answers are options of the day;
                      // their payoffs against each German posture are modeled.
                      conditions: "High summer, with marsh, forest and river crossings across the line of advance. The roads are choked with retreating columns, and the Soviet air armies are over them.",
                      terrainModifiers: { armour: 0.9, air: 1.1 },
                      terrainNotes: { armour: "marsh and forest keep the tanks to the roads", air: "the Soviet air armies own the sky" },
                      decisions: [
                        {
                          id: "aimOfTheTanks",
                          time: "2130",
                          title: "Where the tanks are aimed",
                          prompt: "The front is open and the tank armies are through. Minsk is the great prize, and the German Fourth Army is falling back across the Berezina towards it. The tanks cannot do everything. The front commanders have to decide what they are aimed at.",
                          options: [
                            {
                              id: "straightAtMinsk",
                              name: "Drive the tank armies straight at Minsk",
                              note: "Take the city before a line can form, and leave the retreating army behind.",
                              bonus: 0,
                              bonusByPosture: {collapsingCenter: 4, fortifiedResistance: -3, deceptionHolding: 1},
                              reportLine: "The tank armies drive straight at Minsk down the roads, leaving the retreating Germans to their rear.",
                            },
                            {
                              id: "closeTheRing",
                              name: "Hold the tanks to close the ring behind the German Fourth Army",
                              note: "Trap the army rather than take the city first.",
                              bonus: 0,
                              bonusByPosture: {fortifiedResistance: 3, collapsingCenter: -2},
                              reportLine: "The tank armies turn to close the ring around the German Fourth Army east of Minsk.",
                            },
                            {
                              id: "keepTheFeint",
                              name: "Keep the feint towards the south alive to pin the German reserves",
                              note: "Costs Initiative to sustain, and keeps the reserves away from the fight.",
                              bonus: 0,
                              bonusByPosture: {deceptionHolding: 4, fortifiedResistance: 1},
                              meters: {initiative: -1},
                              costReason: "A deception sustained at the cost of the staff's attention",
                              reportLine: "The southern feint is kept up, and the German reserves stay where they were, watching Lvov.",
                            },
                          ],
                        },
                      ],
                      categoryContext: {
                        divisions:
                          "The rifle armies seal the ring after the tanks cut it. Chernyakhovsky's front alone commits rifle strength in the hundreds of thousands. Without them pressing behind the armoured spearheads, whatever gets encircled finds its way back out.",
                        armour:
                          "About six thousand tanks and assault guns against fewer than five hundred on the German side. Rotmistrov expects a battle of numbers more than of manoeuvre, and the numbers are not in doubt. The ring will close, and it is a matter of how quickly.",
                        air:
                          "Nearly eight thousand aircraft massed against well under a thousand the Luftwaffe can put up, barely six hundred of those still flying. The roads out of the pocket are ours to strike whenever chosen.",
                        supply:
                          "Four hundred miles of advance since Vitebsk means four hundred miles of front for the rear services to feed. What isn't stockpiled now becomes a shortage the offensive discovers somewhere past the Berezina.",
                      },
                      flashups: {
                        divisions: [
                          "A rifle division moves up to seal another stretch of the encirclement line.",
                          "Forward scouts report a German column trying to slip the ring under cover of dark.",
                          "A rifle regiment digs in across a road the pocket's garrison will need.",
                          "Partisan units link up with the advancing rifle line, reporting German movements.",
                          "A company holds a crossroads against a probing German patrol.",
                        ],
                        armour: [
                          "The tank spearhead cuts another road west of the pocket.",
                          "A tank column brushes aside a blocking position without slowing.",
                          "Rotmistrov's tanks close another few kilometres of the ring.",
                          "A tank brigade reports the encirclement line now continuous along its whole front.",
                          "The armoured screen turns back a column trying to break west in the dark.",
                        ],
                        air: [
                          "Ground-attack aircraft work over a column jammed on the road out of the pocket.",
                          "A reconnaissance flight reports the pocket's exact shape by first light.",
                          "Fighters sweep the sky over the encirclement without contest.",
                          "A flight of bombers catches a column trying to move by daylight.",
                          "Air reconnaissance flags a gap in the ring before the ground troops find it themselves.",
                        ],
                        supply: [
                          "A fuel column finally catches up to the leading tank brigades.",
                          "Engineers finish a bridge the retreating Germans tried to destroy.",
                          "An ammunition train reaches the front after four hundred miles of track.",
                          "A supply officer reports the forward dumps thinner than the plan assumed.",
                          "Rail repair crews restore another stretch of line behind the advance.",
                        ],
                      },
                      reportTimes: { open: "0300", contact: "0600", cats: ["0900", "1200", "1600", "2000"], reserve: "2300", counter: "0100" },
                      idleLines: {
                        divisions: [
                          "The rifle armies stay on their start lines. Nobody is sealing anything yet.",
                          "No infantry moves up behind the spearhead. The ring stays open where they'd have closed it.",
                        ],
                        armour: [
                          "The tank reserve sits fuelled and idle. Nothing is cutting the roads west.",
                          "No armoured spearhead goes forward. The encirclement has nothing driving it shut.",
                        ],
                        air: [
                          "Nothing flies over the pocket's roads. Whatever moves on them, moves unmolested.",
                          "The air armies stay grounded. The Luftwaffe's remnant has the sky to itself today.",
                        ],
                        supply: [
                          "Nothing extra moves up behind the advance. The spearheads run on what they already have.",
                          "The rear services make no special effort today. The front feeds itself or it doesn't.",
                        ],
                      },
                      verdicts: ["The Ring Closes at Minsk", "The Pocket Stays Open"],
                      verdictGrades: {
                        clean: "Every arm moved together, and a hundred thousand Germans found the ring already shut behind them.",
                        costly: "The ring closes at Minsk, but it cost more to hold shut than the plan allowed for.",
                        marginal: "The encirclement stalls with a gap still open. The plan held together; the ring didn't quite.",
                        total: "The encirclement doesn't stall so much as come apart before it ever really closes.",
                      },
                      counterattack: {
                        category: "divisions",
                        severity: { deceptionHolding: 1, fortifiedResistance: 1, collapsingCenter: 2 },
                        warn: {
                          1: "German troops trapped inside the pocket are probing the ring for a way out.",
                          2: "Whole divisions inside the pocket, the 25th Panzergrenadier spearheading, are massing for a breakout west, not a token probe.",
                        },
                        results: {
                          repulsed: "The breakout is thrown back into the pocket and the ring holds its shape.",
                          heldAtCost: "The ring holds, and the rifle division that held it is badly cut up doing it.",
                          broke: "The breakout punches through the ring before the line can be reinforced.",
                          gaveGround: "The line gives up a stretch of the ring rather than fight the breakout out where it lands.",
                        },
                      },
                    },
                    uncertain: [
                      {
                        weight: modWeight(60, meters.fuel),
                        title: "The Ring Closes at Minsk",
                        setFlags: { bagrationMinsk: "sealed" },
                        impact: { manpower: 1, fuel: 0, initiative: 1 },
                        outcome:
                          "The ring closes east of Minsk almost on time, and what is already called the worst German intelligence failure of the war ends in the clean encirclement the Soviet plan assumed, not the partial one several divisions escaped through. Army Group Centre loses more than 28 divisions on the order of battle. It loses every man in this pocket as an organised force, not just the scattered fragments that historically slipped away west.",
                      },
                      {
                        weight: 100 - modWeight(60, meters.fuel),
                        title: "The Pocket Stays Open",
                        setFlags: { bagrationMinsk: "leaked" },
                        impact: { manpower: -2, fuel: -1, initiative: -1 },
                        outcome:
                          "Close to what happened. The ring closes late and thin, and a meaningful fraction of the encircled force (spearheaded by the 25th Panzergrenadier Division, the way the record already describes) scatters west through gaps the advance didn't have the reach to seal in time. Army Group Centre is still destroyed as a fighting force; it just isn't destroyed as completely, or as fast, as the plan wanted.",
                      },
                    ],
                  }
                : {}),
            },
            {
              label: "Halt at Warsaw's approaches: consolidate the gains, let supply lines catch up first",
              advisor: { name: "Vasilevsky", position: "An army that has advanced this far this fast is running on momentum and not fuel, so let the rear catch up before asking it to do more." },
              setFlags: { bagration44soviet: "halt" },
              impact: { manpower: 1, fuel: 1, initiative: 0 },
              next: "iasiKishinev44",
              outcome:
                "A modelled alternative. Consolidating before Warsaw protects the offensive's own supply lines and cuts the losses that overreach brings, at the cost of the momentum that carried the real push all the way to the city's outskirts. With the northern axis paused, Stavka's attention shifts south, where Romania's own government is about to hand the war a different kind of opportunity.",
            },
          ].concat([
              {
                label: "Delay the launch a fortnight: push forward supply echelons up behind the start line first, so the offensive doesn't culminate where the map says it must",
                disabledReason: (meters.fuel || 0) >= 3 && (meters.manpower || 0) >= 2 ? undefined : "Requires Matériel +3, Manpower +2: supply enough to dump forward and still launch",
                advisor: { name: "Khrulev", position: "Every offensive this war has run until its trucks stopped, and then the stopping place was called a decision, so give two weeks and this one stops where the command chooses." },
                setFlags: { bagration44soviet: "full", forwardSupply44: true },
                // The dumps cost the Matériel; the offensive they feed loses fewer men (round 25 review: four points was the cost of the fortnight
                // alone, and halting at Warsaw beat it by six).
                impact: { manpower: 1, fuel: -3, initiative: 0 },
                next: "warsawUprising44",
                outcome:
                  "Speculative in scale but not in kind. The Red Army's rear services did this sort of forward dumping before major operations, and Khrulev spent the war arguing for more of it. What no front had in 1944 was a surplus large enough to do it on the scale this command can now afford. Bagration launches a fortnight later and destroys Army Group Centre just as thoroughly, but the spearheads that reach the Vistula in August arrive with fuel in the tanks and a supply chain that has moved up behind them rather than stretched out behind them. Whatever happens at Warsaw next, the logistics argument that dominated the historical decision will not be available in the same form.",
              },
            ]),
        };
        },
        // Round 26 (item 2): the Soviet winter of 1943-44 and the summer of 1944, which had no reports between the Dnieper and
        // Bagration. Facts checked 2026-10-08 (Wikipedia: Leningrad-Novgorod offensive, Korsun-Cherkassy Pocket, Crimean
        // offensive (1944), Jassy-Kishinev offensive).
        get leningrad44() {
          return {
          date: "JANUARY 1944",
          title: "The Ring Is Lifted",
          historicalRecord: true,
          situation:
            "Leningrad has been besieged for nearly nine hundred days, and Stavka means to end it in the depth of winter. The Leningrad Front under Govorov, the Volkhov Front under Meretskov and the 2nd Baltic Front under Popov are to attack together against Army Group North, whose commander Küchler has asked Hitler for leave to fall back and has been refused. The Second Shock Army has been moved across Lake Ladoga to the Oranienbaum bridgehead for the blow from the north, and the Soviet fronts have some 1.24 million men to the Germans' 500,000. What is still open is how much to ask of the offensive. It can lift the siege and push the Germans back from the city, or it can try to close a ring behind the 18th Army in the Luga region and destroy it." +
            (flags.dnieper43 === "forced"
              ? " The fast crossing of the Dnieper last autumn is on the staff's mind. The war has taught that an army can be asked for more than the textbooks allow, and that it sometimes gives it."
              : "") +
            (meters.manpower <= -3
              ? " There is a limit to what this front can be asked for, and the staff know where it is. The divisions that would have to close a deep ring are under strength, and every plan put forward has to be one they can carry out."
              : ""),
          choices: [
            {
              label: "Aim to encircle the 18th Army at Luga: a deep double envelopment by three fronts",
              advisor: { name: "Govorov", position: "The siege must end, and it is better to end it by destroying the army that has kept the city under its guns than by pushing it a few kilometres back to shell it from a new line." },
              historical: true,
              setFlags: { leningrad44: "deep" },
              impact: { manpower: -1, fuel: -1, initiative: 1 },
              next: "rightBank44",
              outcome:
                "What was attempted, and what was achieved. The offensive began on 14 January, and Stalin declared the siege lifted on the 26th, with a 324-gun salute that evening; the Germans were pushed back between 60 and 100 kilometres to the Luga River and Novgorod, Luga and Mga were retaken. The plan to close the ring on the 18th Army did not work. The fronts did not coordinate their blows, and the Army kept a large part of its fighting strength. Küchler was replaced by Model on 1 February. The Soviet side lost about 314,000 men to the Germans' 72,000, by the Soviet and German figures.",
            },
            {
              label: "Settle for lifting the siege: clear the railways and stop at the Luga",
              advisor: { name: "Meretskov", position: "A limited objective can be reached by a front in the winter that a deep one cannot, and the city does not care whether the army that lifted the siege was destroyed or only moved." },
              setFlags: { leningrad44: "limited" },
              impact: { manpower: 1, fuel: 0, initiative: -1 },
              next: "rightBank44",
              outcome:
                "A modelled alternative to the historical plan. The siege is lifted in the last week of January, as it was, and the railways to the city are cleared; the fronts stop at the Luga and do not try to close a ring behind the 18th Army. Fewer men are lost in the winter forest than the deep offensive cost, and the German army that Küchler was refused leave to withdraw is allowed to withdraw anyway, in good order, to a shorter line. The siege is over in any case. What the Soviet command gives up is the chance, which the real offensive also missed, of ending the war in the north that winter.",
            },
          ],
        };
        },
        get rightBank44() {
          return {
          date: "JANUARY – FEBRUARY 1944",
          title: "The Cauldron at Korsun",
          historicalRecord: true,
          situation:
            "On the right bank of the Dnieper, Vatutin's 1st Ukrainian Front and Konev's 2nd Ukrainian Front have closed a ring at Zvenigorodka on 28 January around some 60,000 Germans in six divisions at about 55 per cent of their strength, with the 5th SS Panzer Division Wiking among them. Stalin wants the pocket destroyed. Manstein is trying to relieve it, in a thaw that has turned the roads to mud and immobilised German vehicles while Soviet lend-lease trucks still run; the Luftwaffe can bring in only half of what the pocket needs each day. What is still open is how to hold the ring. It can be squeezed tight to destroy what is inside, or held at a distance with the tank armies facing the relief force." +
            (flags.leningrad44 === "deep"
              ? " The Leningrad offensive three weeks ago has shown what happens when fronts try to close a ring without sharing it between them, and the staff are determined that the two commanders here will not repeat it."
              : flags.leningrad44 === "limited"
              ? " The offensive at Leningrad stopped short of the ring it might have closed, and nobody on this staff intends to be accused of the same here."
              : "") +
            (flags.axis43 === "west"
              ? " The weight of last summer's pursuit went west rather than south, and these two fronts are fighting this winter with less than history gave them."
              : ""),
          choices: [
            {
              label: "Tighten the ring and destroy the pocket: every division that can be spared on the inner front",
              advisor: { name: "Konev", position: "The Germans have been caught in a pocket on the right bank, and an army that is allowed to leave will fight again in the spring, so no gap is left." },
              historical: true,
              setFlags: { rightBank44: "destroy" },
              impact: { manpower: -1, fuel: -1, initiative: 1 },
              next: "crimea44",
              outcome:
                "What was attempted. The ring was held and squeezed, and the German breakout on 16 and 17 February was met at the Soviet line. The Soviet side claimed some 55,000 dead and 18,000 captured; the Germans' own figure for the men who escaped is 40,423. The Soviet fronts lost about 80,000 men. Twelve days after the breakout Vatutin was shot by Ukrainian insurgents, on 29 February, and he died of his wounds on 15 April.",
            },
            {
              label: "Hold the ring at a distance: keep the tank armies facing outward against the relief and let the pocket starve",
              advisor: { name: "Vatutin", position: "Manstein's relief divisions are the German army that matters here, and a pocket can be starved while tanks that are needed against them are saved." },
              setFlags: { rightBank44: "distance" },
              impact: { manpower: 1, fuel: 0, initiative: 0 },
              next: "crimea44",
              outcome:
                "A modelled alternative. The tank armies are turned outward and the relief attempts are beaten off at a distance, while the infantry hold a looser ring around the pocket and the Luftwaffe flies in half of what it needs. The pocket lives longer and its breakout, when it comes, is made against a lighter line. Fewer Soviet soldiers are lost in the thaw, and more of the encircled army gets out than the historical count of the dead and captured allows; Stavka gets a victory that is less complete than the one it asked for.",
            },
          ],
        };
        },
        get crimea44() {
          return {
          date: "APRIL – MAY 1944",
          title: "The Crimea",
          historicalRecord: true,
          situation:
            "Hitler refused to let the 17th Army leave the Crimea, because he believed that giving it up would turn Turkey against him and open the Romanian oilfields to Soviet bombers, and some 230,000 German and Romanian soldiers are still on the peninsula, cut off from the mainland since November 1943. Tolbukhin's 4th Ukrainian Front is to attack across the Perekop isthmus and the Sivash, while the Separate Coastal Army under Yeryomenko comes from the Kerch bridgehead, with the Black Sea Fleet in support. Sevastopol is the great fortress on the far end of the peninsula." +
            (flags.rightBank44 === "destroy"
              ? " The winter on the Dnieper has shown how an army that has been given an order not to leave a pocket ends. The staff have it in front of them as they plan."
              : flags.rightBank44 === "distance"
              ? " The pocket at Korsun let a good part of its army go, and Stavka's orders for the Crimea are stricter about gaps than they were in February."
              : ""),
          choices: [
            {
              label: "Attack across the isthmus and from Kerch at once, then storm Sevastopol",
              advisor: { name: "Tolbukhin", position: "The army on the peninsula cannot be reinforced, and it cannot easily be withdrawn, so it is better to meet it now than after Hitler has changed his mind." },
              historical: true,
              setFlags: { crimea44: "assault" },
              impact: { manpower: -1, fuel: -1, initiative: 1 },
              next: "bagrationSoviet44",
              outcome:
                "What happened. The offensive opened on 8 April; Kerch fell on the 11th and Simferopol on the 13th, and Sevastopol was assaulted from the end of April and taken on 9 May. The Germans, allowed to leave at last, evacuated over 113,000 men by sea between 14 April and 14 May, and the ships carrying them were hit hard. The Totila and the Teja were sunk on 10 May, with the loss of as many as 10,000 lives. The Soviet side lost about 85,000 men and the Axis about 97,000.",
            },
            {
              label: "Seal the isthmus and mask the peninsula: spare the army the fortress assault and keep it for the summer",
              advisor: { name: "Yeryomenko", position: "A peninsula that cannot be left is as good as a camp for prisoners, and the divisions that would take its fortress are needed in Belorussia in June." },
              setFlags: { crimea44: "mask" },
              impact: { manpower: 1, fuel: 0, initiative: -1 },
              next: "bagrationSoviet44",
              outcome:
                "A modelled alternative. The isthmus is sealed and the Sivash held, and the German and Romanian army in the Crimea is left where Hitler put it. Sevastopol is not stormed in May, and the divisions and guns it would have cost are kept for the summer. The peninsula is not liberated until later, and a German army of a quarter of a million men has to be fed and watched until then; it cannot go anywhere, which is the point, and it cannot be ignored, which is the price.",
            },
          ],
        };
        },
        // Round 26 (item 2), continued: Romania, Budapest, Lake Balaton and Prague. Facts checked 2026-10-08 (Wikipedia:
        // Jassy-Kishinev offensive, Siege of Budapest, Operation Spring Awakening, Prague offensive).
        get iasiKishinev44() {
          return {
          date: "AUGUST 1944",
          title: "The Cannae in Romania",
          historicalRecord: true,
          situation:
            "Malinovsky's 2nd Ukrainian Front and Tolbukhin's 3rd Ukrainian Front are about to attack Army Group South Ukraine, under Friessner, along the Prut and the Dniester, where much of the line is held by Romanian troops. The plan is a double envelopment, breaking the line on both sides of Jassy and Kishinev and meeting behind the German Sixth Army. Beyond it lie the Ploesti oilfields, which have fuelled the German war since 1941, and the road to Bucharest. The Soviet staff can spend the first week in one of two ways, closing the ring or driving for the oil." +
            (flags.crimea44 === "assault"
              ? " The army that took Sevastopol in May is on this front now, and its commanders have the lesson of a peninsula where an enemy was cut off and then, at the last, allowed to leave by sea."
              : flags.crimea44 === "mask"
              ? " The divisions that did not storm Sevastopol in May are on this front instead, with their strength and their patience intact."
              : "") +
            (flags.bagration44soviet === "halt"
              ? " Bagration has stopped at the approaches to Warsaw, and the south is where the summer's next blow falls."
              : ""),
          choices: [
            {
              label: "Double envelopment: the two fronts meet behind the German Sixth Army",
              advisor: { name: "Malinovsky", position: "The Romanian line is the weak one, and the German army behind it cannot be allowed to get out, so the two fronts should meet behind it before it can turn." },
              historical: true,
              setFlags: { iasiKishinev44: "pincers" },
              impact: { manpower: -1, fuel: 0, initiative: 2 },
              next: flags.bagration44soviet === "halt" ? "balkans44" : "finnishArmistice44",
              outcome:
                "What happened. The offensive opened on 20 August, and on the 23rd King Michael's coup in Bucharest took Romania out of the war and the Romanian army collapsed. The two fronts met at Khushi on 24 August, and the German Sixth Army was surrounded for the second time in the war. Ploesti was reached on 30 August and Bucharest on the 31st. The operation has been compared to Cannae.",
            },
            {
              label: "Break through and drive for Ploesti and Bucharest: leave the pocket to the second echelon",
              advisor: { name: "Tolbukhin", position: "The oil and the capital are what this offensive is for, and the army behind the line can be dealt with by the troops that come after the tanks." },
              setFlags: { iasiKishinev44: "oilfields" },
              impact: { manpower: -1, fuel: -1, initiative: 1 },
              next: flags.bagration44soviet === "halt" ? "balkans44" : "finnishArmistice44",
              outcome:
                "A modelled alternative. The armoured spearheads go straight south, and reach the oilfields in the last days of August, a little before the real armies did; the encirclement of the Sixth Army is left to the infantry that follow, and it closes later and leakier. More of the German army gets away to the Carpathians. The oil is Soviet earlier, and the war in the Balkans begins with a German army still in the field behind the front.",
            },
          ],
        };
        },
        get budapest44() {
          return {
          date: "DECEMBER 1944 – FEBRUARY 1945",
          title: "The Siege of Budapest",
          historicalRecord: true,
          situation:
            "Malinovsky's 2nd Ukrainian Front and Tolbukhin's 3rd have closed a ring round Budapest, with some 33,000 German and 37,000 Hungarian soldiers inside it and more than 800,000 civilians. Two officers sent in under a flag of truce with a demand to surrender were killed on 29 December, and the garrison commander, Pfeffer-Wildenbruch, has refused. The Germans are already preparing the relief. Three offensives, Konrad I to III, will use about half the German armoured divisions left on the Eastern Front. The question for Stavka is how much of the army to spend on the city, which can be taken street by street, or can be contained while the main force goes on towards Vienna." +
            (flags.iasiKishinev44 === "pincers"
              ? " The road to Hungary was opened by the double envelopment in Romania, and the divisions that fought it are here, at the end of a long advance."
              : flags.iasiKishinev44 === "oilfields"
              ? " The road to Hungary was opened by a drive that left a German army still in the field on the Carpathian side, and the staff cannot be sure where all of it is."
              : "") +
            (flags.balkans44soviet === "deep"
              ? " The Balkan campaign has taken divisions that would have been here, and the staff feel their absence."
              : ""),
          choices: [
            {
              label: "Storm the city, block by block: Budapest must fall before the Germans can relieve it",
              advisor: { name: "Malinovsky", position: "A city of this size, held by this garrison, with a relief force coming, can only be settled by taking it, and every week it stands is a week the Germans use." },
              historical: true,
              setFlags: { budapest44: "storm" },
              impact: { manpower: -2, fuel: 0, initiative: 0 },
              next: "vistulaOder45",
              outcome:
                "What happened. The siege lasted from the end of December to 13 February, in a city where civilians and soldiers were crowded into the same cellars. Konrad III, the last of the relief attempts, came within 25 kilometres of the city by 26 January and could not keep up its impetus for lack of fuel and supplies. Some 28,000 men tried to break out on 11 February, into prepared Soviet positions, and only 600 to 700 reached the German lines. The Soviet fronts lost 320,082 men in the 108 days of the Budapest operation.",
            },
            {
              label: "Contain the city with a minimum force and send the rest towards Vienna",
              advisor: { name: "Tolbukhin", position: "A garrison with no relief is a pocket, and a pocket does not need an army to keep it shut, while Vienna and the Austrian oilfields do." },
              setFlags: { budapest44: "contain" },
              impact: { manpower: 0, fuel: -1, initiative: 1 },
              next: "vistulaOder45",
              outcome:
                "A modelled alternative. A thin ring holds the city, and the main force goes on towards Vienna and the Austrian oil. The garrison lasts longer than the real one did, and the Germans' Konrad offensives, with a thinner Soviet line in front of them, get further than they did. The city is taken after the relief has failed, and not before, and the army that reaches Vienna is a little fresher for it. It assumes the German reserves are no better than they were, and the staff cannot know that.",
            },
          ],
        };
        },
        get balatonVienna45() {
          return {
          date: "MARCH – APRIL 1945",
          title: "The Last German Offensive",
          historicalRecord: true,
          situation:
            "Hitler has sent the Sixth SS Panzer Army to Hungary to hold the last oilfields, and some 260,000 German men are massing between Lake Balaton and the Danube, with the Sixth Army and the Second Panzer Army on either side. The Soviet command knows it. Tolbukhin's 3rd Ukrainian Front can strike first at the assembly areas, as Vatutin once proposed at Kursk, or it can dig in and let the Germans come on, and then go over to the offensive. The ground that matters is the 26th Army's sector in the north, which is to bear the main assault over 44 kilometres of front, and has only 10 to 15 kilometres of depth." +
            (flags.budapest44 === "storm"
              ? " Budapest fell on 13 February, and the army that took it is here, short of men but practised in a defence of cities."
              : flags.budapest44 === "contain"
              ? " The ring round Budapest has been held thinly, and the staff know that the Germans fought their way near to it in January and could do so again."
              : "") +
            (flags.kursk43soviet === "defense"
              ? " This staff has done this before. The defence in depth at Kursk in 1943 is the pattern, and many of the officers who planned it are still here."
              : ""),
          choices: [
            {
              label: "Defend in depth: let the Sixth SS Panzer Army break itself on the mines, then attack",
              advisor: { name: "Tolbukhin", position: "The Germans have been told where to go and they will go there, and an army that has dug in is a better answer to a last offensive than one that moves to meet it." },
              historical: true,
              setFlags: { balatonVienna45: "defend" },
              impact: { manpower: -1, fuel: 0, initiative: 1 },
              next: "berlinRace45",
              outcome:
                "What happened. On average the front was mined with more than 700 anti-tank and 600 anti-personnel mines to the kilometre, rising to 2,700 and 2,900 in the 26th Army's sector. Spring Awakening began on 6 March and was stalled by 15 March, with some 30,000 German casualties. The Soviet counteroffensive, the Vienna offensive, opened on 16 March and took the city on 13 April; it cost the Soviet fronts 167,940 men, about 135,000 of them in combat.",
            },
            {
              label: "Strike first at the assembly areas around the lake: do not wait for the blow",
              advisor: { name: "Vasilevsky", position: "An army that is known to be massing can be caught while it is massing, and the guns and aircraft can do to it what no mine can do." },
              setFlags: { balatonVienna45: "preempt" },
              impact: { manpower: -2, fuel: -1, initiative: 0 },
              next: "berlinRace45",
              outcome:
                "A modelled alternative. The Soviet front attacks into the German assembly areas before the offensive can open, catching some of the divisions as they were arriving. The blow is not as heavy as the defence would have been, because the mines and guns are still in their crates and the army is not dug in. The Germans' offensive is delayed and cut up rather than broken, and the Soviet counteroffensive that follows starts further forward but with more to repair.",
            },
          ],
        };
        },
        get prague45() {
          return {
          date: "MAY 1945",
          title: "The Last Operation",
          historicalRecord: true,
          situation:
            "Berlin has fallen, and Germany's surrender is days away, but Army Group Centre under Schörner is still in the field in Czechoslovakia with a large army, and on 5 May the people of Prague have risen against the German garrison and broadcast an appeal for help. Three Soviet fronts, Konev's 1st Ukrainian, Malinovsky's 2nd and Yeryomenko's 4th, with about 1.77 million men, are to attack, and Konev's tank armies, the 3rd and the 4th Guards, can be sent ahead of the rest. The American armies have halted at Plzen, short of Prague, after Soviet objections to any advance to the west of the agreed lines. It comes down to speed, whether to send the tanks in alone at once or to wait and go in together." +
            (flags.berlin45soviet === "race"
              ? " The rivalry between the marshals, which was Stalin's own, is still working, and Konev has a point to make after Berlin."
              : flags.berlin45soviet === "concentrated"
              ? " The single thrust on Berlin left Konev's front free for this one, and its tank armies are close to their start line."
              : ""),
          choices: [
            {
              label: "Send the tank armies to Prague at once: the uprising must be relieved",
              advisor: { name: "Konev", position: "The city has risen and is asking for help, and every day the tanks wait is a day the garrison can use to destroy it, so the tank armies go ahead of the infantry." },
              historical: true,
              setFlags: { prague45: "rush" },
              impact: { manpower: -1, fuel: -1, initiative: 1 },
              next: "END",
              outcome:
                "What happened. The offensive was begun a day early, on 6 May, because the uprising had begun, and Konev's tank armies drove south from the area of Riesa. Soviet tanks first entered Prague on 9 May, and the German forces in the city were being cleared by the 11th. The Russian Liberation Army's 1st Division under Bunyachenko, which was Vlasov's, had turned on the Germans and fought in the city from 7 May, which complicated the Soviet position. They were Soviet citizens in German uniform, and they were fighting the Germans.",
            },
            {
              label: "Wait for the three fronts to close together: no tank army goes in alone",
              advisor: { name: "Antonov", position: "The war is won, and an operation that holds its three fronts together will cost fewer lives than one that sends a few tank armies into a city whose garrison has not yet surrendered." },
              setFlags: { prague45: "together" },
              impact: { manpower: 1, fuel: 0, initiative: -1 },
              next: "END",
              outcome:
                "A modelled alternative. The tank armies wait for the infantry and the other two fronts, and the city is reached on the 11th, two days later than it was. The uprising fights alone for two days more than it did, and the Germans bargain for their way west before the Soviet armies arrive. Fewer men are lost in the last days of the war, but the people of Prague have longer to wait, and more of them remember that they did.",
            },
          ],
        };
        },
        get warsawUprising44() {
          return {
          date: "AUGUST 1944",
          title: "The Warsaw Uprising",
          historicalRecord: true,
          situation:
            "As Soviet spearheads reach the Vistula outside Warsaw, the Polish Home Army rises against the German garrison inside the city, expecting the Red Army's advance to complete its link-up within days. What stands between the two is not simple. Soviet forces have just finished an extraordinary advance of 400 miles and are, by every assessment of their supply, badly overstretched, with their armour down to a fraction of its starting strength and a fresh German counter-attack, II SS Panzer Corps among it, waiting at the city's approaches. At the same time, the Home Army answers to the Polish government-in-exile in London, a rival to the Soviet-backed committee Stalin has installed at Lublin, and that rivalry weighs on what Stavka does next as much as the logistics do." +
            (meters.fuel <= -4
              ? " Whatever weight the political argument carries, it is not being tested this month. There is not enough fuel left for a relief column even to attempt the approach, whoever wanted to send one."
              : "") +
            (flags.forwardSupply44
              ? " The fortnight spent dumping supply forward before Bagration launched has an uncomfortable consequence here. These divisions are not the overextended, fuel-starved formations the historical halt was explained by. The logistics case that carried real weight in the actual August of 1944 carries much less of it on this front, this month. What that leaves standing is the other argument, the one about Lublin and London, with rather less to stand behind."
              : "") +
            (flags.forkDeceptionSeen && flags.bagration44soviet === "full"
              ? " The German reconnaissance noticed over the concentration areas a fortnight before the launch never led to a change in the defence. Whoever read those reports in Berlin, and whatever they made of them, Army Group Centre was still destroyed on schedule. Wehrmacht post-war accounts would later wonder aloud how a warning that specific went nowhere."
              : "") +
            // Round 15 (battle #6 echo): the Minsk encirclement's own detail, not a fork — the
            // overextension this node's own text already turns on reads the same regardless of
            // whether the pocket sealed clean or leaked.
            (flags.bagrationMinsk ? keyBattleEcho("bagrationSoviet44", flags) : ""),
          choices: [
            {
              label: "Push the advance to relieve the uprising, whatever the logistics say",
              advisor: { name: "Rokossovsky", position: "He does not enjoy telling Warsaw to wait, and enjoys even less feeding tired divisions into fresh SS armour to prove a point about that." },
              checkLabel: "Matériel",
              disabledReason: meters.fuel <= -4 ? "insufficient fuel to attempt a relief column at all, let alone one that might break through" : undefined,
              setFlags: { warsaw44: "relieve" },
              impact: { manpower: -2, fuel: -1, initiative: 0 },
              next: "iasiKishinev44",
              uncertain: [
                {
                  weight: flags.forwardSupply44 ? modWeight(62, meters.fuel) : modWeight(22, meters.fuel),
                  title: "The relief breaks through",
                  setFlags: { warsawRelieved: true },
                  impact: { manpower: -1, fuel: 0, initiative: 0 },
                  next: "warsawRelief44",
                  outcome: flags.forwardSupply44
                    ? "With supply forward and the armour still fuelled, the push reaches the west bank before II SS Panzer Corps can seal it off. It costs a great deal against fresh armour, but it is not the forlorn hope the same attempt would have been on the real supply situation. Speculative, and unlikely on the real August's supply position. It is what the same decision looks like when the fortnight was spent two months earlier, and it makes the halt that history chose look considerably more like a choice."
                    : "The favourable case breaks the way the uprising's fighters hoped it would. The push reaches the west bank before II SS Panzer Corps can seal it off, at real cost against fresh armour. This is not the historical record, most assessments still judge it the less likely outcome, but the logistics case for it was never as closed as the halt's defenders liked to claim.",
                },
                {
                  weight: flags.forwardSupply44 ? 100 - modWeight(62, meters.fuel) : 100 - modWeight(22, meters.fuel),
                  title: "The push is repulsed",
                  impact: { manpower: -1, fuel: -1, initiative: 0 },
                  next: "iasiKishinev44",
                  outcome:
                    "This is the likelier case, and the one most studies favour. The hurried relief meets fresh SS armour on the approaches and is thrown back at real cost without reaching the city. The uprising ends much as it did historically, whatever the attempt, which shows that the supply argument carried real weight in this war, even if it was never the only reason.",
                },
              ],
            },
            {
              label: "Halt at the Vistula: consolidate the exhausted advance, resupply before any further push",
              advisor: flags.forwardSupply44
                ? { name: "Bulganin", position: "The order will say supply, and everyone who signs it will know the tanks have fuel, which is better heard here than read in someone's memoir in thirty years." }
                : { name: "Zhukov", position: "After a look at what is left of these divisions, no order that sends them further this week can be justified." },
              historical: true,
              setFlags: flags.forwardSupply44 ? { warsaw44: "halt", warsawHaltUnexcused: true } : { warsaw44: "halt" },
              impact: { manpower: 1, fuel: 1, initiative: 0 },
              next: "iasiKishinev44",
              outcome: flags.forwardSupply44
                ? "The same halt history ordered, on a front that, alone in this war, cannot truthfully explain it the same way. Warsaw's uprising fought alone for 63 days and was crushed; the city was then systematically demolished on Hitler's direct order, block by block, after the surrender. Those are the settled facts and they do not change here. What changes is the reasoning behind them. With supply forward and the armour fuelled, the logistical defence that carries weight in the real debate no longer applies, and the decision has to stand on the other argument alone."
                : "Soviet forces halted along the Vistula for several months while the uprising, fighting alone, was crushed by German forces over 63 days. The city was then systematically demolished on Hitler's direct order in reprisal, block by block, after the surrender. Whether the halt was primarily a logistics necessity or partly a political calculation to let a rival Polish authority be destroyed remains one of the most contested judgment calls of the entire war among historians; the sources support weight on both sides of that question.",
            },
          ],
        };
        },
        get warsawRelief44() {
          return {
          date: "SEPTEMBER 1944",
          title: "The City Half-Saved",
          historicalRecord: false,
          situation:
            "This is a version of history that mostly did not happen. The west bank is relieved, a fighting corridor is held open into a city still burning after two months of street fighting, and the Home Army's survivors are reinforced instead of wiped out. It changes what August 1944 means for Warsaw without changing what November 1944 will still cost. The garrison across the river hasn't been dislodged, only outflanked, and the political question underneath the halt decision hasn't gone away just because the logistics one broke the other way.",
          choices: [
            {
              label: "Arm and reinforce the Home Army directly: treat it as an allied force, not a problem",
              advisor: { name: "Rokossovsky", position: "They fought two months on captured rifles and belief, and whatever London or Lublin thinks of each other, the men across that river earned resupply." },
              setFlags: { warsawRelief44: "arm" },
              impact: { manpower: -1, fuel: 0, initiative: 0 },
              next: "polishQuestion45",
              outcome:
                "A rearmed Home Army survives as a fighting force into the winter, and the political problem that Stalin's Lublin committee was set up to settle becomes harder to settle without a fight. Poland's post-war shape, in this war, is truly less certain than the historical outcome, which is either the best or the most complicating thing this relief achieved, depending entirely on which government in exile you asked. What Stavka does about an armed, London-loyal force still in the field is a question that has not gone away; it has only moved to next year.",
            },
            {
              label: "Hold the corridor, but keep the Home Army at arm's length: the city, not its garrison, was the objective",
              advisor: { name: "Bulganin", position: "A city was relieved, and there is no obligation to arm a rival government's soldiers while doing it." },
              historical: false,
              setFlags: { warsawRelief44: "distance" },
              impact: { manpower: 1, fuel: 0, initiative: 0 },
              next: "iasiKishinev44",
              outcome:
                "The relief holds the corridor, and that is all. The city survives, as it did not historically, and the Home Army is fed and properly treated and not armed at all. The political motive some historians already suspected behind the real halt has not gone away because the military halt has. It is simply less visible.",
            },
          ],
        };
        },
        get balkans44() {
          return {
          date: "AUGUST – OCTOBER 1944",
          title: "The Balkan Question",
          historicalRecord: true,
          situation:
            "In August 1944 King Michael of Romania overthrows Antonescu and changes sides, opening the road south into the Balkans. Beyond it lie Bulgaria, Yugoslavia, where Tito's partisans already hold large stretches of territory, and in time Hungary and the approach to Austria. How hard to press the Balkan axis, against conserving strength for the more direct approach to Germany through Poland, is what's unsettled." +
            (meters.fuel <= -3
              ? " Here the matter settles itself before the staff even meets. There is not enough fuel to press an offensive this far south of the main axis, whatever the political case for it."
              : ""),
          choices: [
            {
              label: "Press deep into the Balkans: take Belgrade, then push towards Austria",
              advisor: { name: "Tolbukhin", position: "Romania fell in days once its own government turned and Bulgaria may do the same, so move while that door is open and not find it closed later." },
              setFlags: { balkans44soviet: "deep" },
              impact: { manpower: -1, fuel: 0, initiative: 1 },
              next: "finnishArmistice44",
              uncertain: [
                {
                  weight: 65,
                  title: "Tito's partisans cooperate smoothly",
                  impact: { manpower: -1, fuel: 0, initiative: 1 },
                  outcome:
                    "A deeper Balkan commitment shapes the post-war political map further west and south than the historical, more measured advance did, at the cost of forces the main axis towards Berlin does not have this winter. Tito's partisans, already the dominant force in Yugoslavia, cooperate with the heavier Soviet presence about as well as the historical lighter one, which is to say, cordially and on Tito's own terms.",
                },
                {
                  weight: 35,
                  title: "The deeper presence strains a relationship already headed for 1948",
                  impact: { manpower: -2, fuel: 0, initiative: 0 },
                  outcome:
                    "The uncertain part of any deeper Soviet commitment in the Balkans is Tito. His partisans did most of the work of liberating Yugoslavia without Moscow, and the record shows he never forgot it. A heavier Soviet military presence on his ground now reads less like solidarity and more like the same pattern that produced the 1948 break, just arriving with the Wehrmacht still fighting rather than four years later.",
                },
              ],
            },
            {
              label: "Limit the Balkan commitment: support Tito and Bulgaria's switch, keep the main weight aimed at Germany",
              advisor: { name: "Antonov", position: "Tito's partisans are doing most of the work in Yugoslavia without help, so let them, since the Soviet weight belongs on the road to Berlin." },
              historical: true,
              setFlags: { balkans44soviet: "limited" },
              impact: { manpower: 1, fuel: 0, initiative: 0 },
              next: "finnishArmistice44",
              outcome:
                "Broadly what happened. Red Army support in the Balkans was real but came second to the main effort against the German heartland. Belgrade was liberated with Soviet help, but Tito's own partisans did most of the work of freeing Yugoslavia, without a large Soviet occupation, and that mattered again in 1948, when Yugoslavia became the first communist state to break with Moscow.",
            },
            {
              label: "Push further south still: reach Athens before the British do",
              advisor: { name: "Tolbukhin", position: "EAM already controls most of the Greek countryside, and if Soviet forces are the ones to reach the capital, Moscow negotiates the peace from inside the city and not from a map in London." },
              historical: false,
              checkLabel: "Matériel",
              disabledReason: meters.fuel <= -3 ? "insufficient fuel to press an offensive this far south of the main axis" : undefined,
              setFlags: { balkans44soviet: "greece" },
              impact: { manpower: -2, fuel: -1, initiative: 0 },
              next: "athensRace44",
              outcome:
                "The one Balkan door the historical Red Army never tried, because Moscow's own strategic bargaining, the still-unsigned percentages arrangement Churchill will propose to Stalin in person within weeks, assumed Greece as Britain's alone. Pushing south of the historical stop line means arriving somewhere the war's real diplomacy never planned for Soviet boots to be, days before Britain's own landing force is due.",
            },
          ],
        };
        },
        get athensRace44() {
          return {
          date: "OCTOBER 1944",
          title: "The Race for Athens",
          historicalRecord: false,
          situation:
            "EAM's partisans already hold most of the Greek countryside, and the mountain roads south are lightly defended. The retreating Germans have no interest in fighting for ground they've already written off. The one real obstacle is time. A British force is on its way by sea, and whichever flag reaches Athens first will have the stronger claim on what happens to Greece once the guns are silent. This is not a fight Moscow's diplomacy planned for. It is happening anyway, because the road was open and someone decided to use it.",
          choices: [
            {
              label: "Push the column through the mountains, whatever the cost: Athens before the British ships arrive",
              advisor: { name: "Tolbukhin", position: "The ships are still at sea and the mountains are not, so the only advantage that matters is held here, and it is a short one." },
              historical: false,
              setFlags: { athensRace44: "push" },
              impact: { manpower: -1, fuel: -1, initiative: 0 },
              uncertain: [
                {
                  weight: modWeight(30, meters.fuel),
                  title: "Soviet forces reach Athens first",
                  impact: { manpower: -1, fuel: -1, initiative: 0 },
                  next: "athensStandoff44",
                  outcome:
                    "The long-odds race comes off. Mountain roads and local help from EAM get a Soviet column into Athens days before the British landing force, the furthest any Red Army unit ever gets into what the diplomacy of the war always treated as Britain's sphere alone. Whatever the percentages agreement that Churchill and Stalin sign in Moscow this month says, the argument on the ground will already have been made with rifles.",
                },
                {
                  weight: 100 - modWeight(30, meters.fuel),
                  title: "The British force arrives first",
                  impact: { manpower: -1, fuel: -1, initiative: 0 },
                  next: "finnishArmistice44",
                  outcome:
                    "This is the likelier case, and the real balance between supply by sea and supply over land generally favours it. British forces land and secure Athens before the Soviet column is out of the mountains. The gambit costs fuel and time the main Berlin axis will want back, for a prize that arrives a few days too late to claim. Moscow's diplomacy is spared having to explain a fact on the ground it never authorised.",
                },
              ],
            },
            {
              label: "Halt at the Greek border: Athens was never the objective, only testing whether the road was open",
              advisor: { name: "Antonov", position: "We have learned what we needed to. The road is open and we chose not to take it, which is worth more to Moscow's next negotiation than the city would have been." },
              historical: true,
              setFlags: { athensRace44: "halt" },
              impact: { manpower: 1, fuel: 1, initiative: 0 },
              next: "finnishArmistice44",
              outcome:
                "What happened, in substance if not in this staged form. Soviet forces never seriously contested Greece, and once the percentages agreement was made Stalin kept to it almost to the letter. He famously refused to back EAM and ELAS even in the worst years of the Greek Civil War that followed. Whatever else is true of the post-war division of Europe, this restraint was real, and Moscow chose it.",
            },
          ],
          };
        },

        get athensStandoff44() {
          return {
          date: "OCTOBER 1944",
          title: "A Flag Over Athens",
          historicalRecord: false,
          situation:
            "Soviet forces hold Athens when the British landing force arrives offshore to find someone else's flag already flying over it. Nothing in the real diplomacy of the war prepared for this moment. Churchill's percentages proposal to Stalin, still weeks from being discussed in Moscow, assumed the opposite. What happens next is being decided by two capitals that did not plan for this conversation, on a timeline neither controls.",
          choices: [
            {
              label: "Hold the position and let Moscow's diplomats argue from strength: the ground is already won",
              advisor: { name: "Molotov", position: "A city held is not handed back to make a negotiation easier, and London can explain to its public why British ships are anchored outside a port they cannot land in." },
              historical: false,
              setFlags: { athensStandoff44: "hold" },
              impact: { manpower: -1, fuel: 0, initiative: 0 },
              next: "finnishArmistice44",
              outcome:
                "An accident of timing becomes leverage. Soviet forces hold Athens while the diplomats argue around a fact that the real peace conferences never had to face. It very likely changes the percentages Churchill and Stalin agree on. It probably does not give Moscow full control of Greece, because the British public and Parliament will not accept losing it without a fight. But the compromise costs both sides a good deal more than the real one did, and the alliance cools noticeably sooner than it did historically.",
            },
            {
              label: "Withdraw voluntarily: an accident of timing shouldn't become a permanent crisis between allies",
              advisor: { name: "Stalin", position: "The Soviet side was faster and not entitled, so withdraw before this gives Churchill a reason to remember it at every table for the rest of the war." },
              historical: true,
              setFlags: { athensStandoff44: "withdraw" },
              cohesionDelta: 0,
              impact: { manpower: 1, fuel: 0, initiative: 0 },
              next: "finnishArmistice44",
              outcome:
                "This is the restraint Stalin showed over Greece, almost without exception, in the real war. A position that could have been kept is given up of his own accord, and the real diplomatic logic of the war, Greece as Britain's sphere, reasserts itself more or less on schedule. It costs nothing tangible and buys the kind of goodwill that a colder, more suspicious alliance would have had far less of going into 1945.",
            },
          ],
          };
        },

        get polishQuestion45() {
          return {
          date: "SEPTEMBER 1944",
          title: "The Polish Question",
          historicalRecord: false,
          situation:
            "An armed, rearmed and plainly London-loyal Home Army is still in the field as Soviet forces push to the Vistula and beyond. In the real war it was broken in the uprising, and the Lublin committee's rival claim to govern Poland went almost unchallenged. Stavka's political officers want an answer. Is this force to be absorbed, pushed aside, or simply left to exist as an awkward fact the advance rolls past?" +
            (flags.katynBreak43 === "defer"
              ? " The rival Polish leadership this moment needs has less standing than it might have had. Two years ago this command chose to leave the matter open instead of starting to build one, and the Lublin Committee is now gathering its legitimacy later and faster than the real one had to."
              : "") +
            (flags.katyn43 === "deny"
              ? " The Home Army's own rank and file have not forgotten what this command still officially denies. It is a standing grievance that the question of absorbing them cannot get round, whatever else changes in the military balance."
              : ""),
          choices: [
            {
              label: "Absorb them into the Soviet-backed Polish forces: one army, one command, no ambiguity",
              advisor: { name: "Bulganin", position: "An armed force with a rival loyalty does not simply go on existing at the front, and either joins the army that is recognised or stops being an army." },
              historical: false,
              setFlags: { polishQuestion45: "absorb" },
              suspicionDelta: 1,
              impact: { manpower: 1, fuel: 0, initiative: 0 },
              next: "iasiKishinev44",
              outcome:
                "This is the post-war settlement Moscow wanted, delivered a year early and by more direct means. The Home Army's survivors are folded into the Soviet-recognised Polish forces, by persuasion where possible and elsewhere by the plain fact of who controls supply and reinforcement. London's government-in-exile loses, in this war, the one card the historical outcome never let it hold in the first place, just more visibly, and with your own name closer to the decision.",
            },
            {
              label: "Let them stand apart: a second Polish army exists, and the post-war argument arrives early",
              advisor: { name: "Rokossovsky", position: "He did not fight two months to save that army so it could be dissolved by paperwork the moment the shooting stopped elsewhere, so let it stand and let Yalta argue about what standing means." },
              historical: false,
              setFlags: { polishQuestion45: "standApart" },
              impact: { manpower: -1, fuel: 0, initiative: 0 },
              next: "iasiKishinev44",
              outcome:
                "This is what the relief was really for. A truly independent Polish force goes into 1945 still answering to London, so the post-war argument over who governs Poland reaches the negotiating table already half fought out in the field, not settled by default before anyone sat down. Whether that changes Poland's actual post-war fate, given everything already decided by whose army stands where, nobody can say yet, except that the argument still to come will be harder.",
            },
          ],
          };
        },

        get finnishArmistice44() {
          return {
          date: "SEPTEMBER 1944",
          title: "The Finnish Question",
          historicalRecord: false,
          situation:
            "The Vyborg–Petrozavodsk offensive broke Finland's defensive lines in June, retook Vyborg, and put Finnish forces in a position no amount of the country's earlier resolve can argue away. The Red Army could, if ordered, press through to Helsinki. Finland's government has already answered the writing on the wall. Ryti resigned in August specifically so his own personal promise to Hitler not to seek a separate peace wouldn't bind his successor, and Mannerheim's new government is asking for terms rather than fighting on. What Stavka has to decide is what 'terms' means when the army asking for them is beaten badly enough that unconditional wouldn't be an unreasonable demand.",
          choices: [
            {
              label: "Grant a limited armistice: territory, reparations, and expulsion of German forces, but Finnish sovereignty intact",
              advisor: { name: "Zhdanov", position: "A Finland that governs itself but owes its borders and reparations is a settled question, while a Finland occupied is an open one indefinitely, with a population that has shown twice what it costs to conquer." },
              historical: true,
              setFlags: { finlandOutcome: "armistice" },
              impact: { manpower: 1, fuel: 0, initiative: 0 },
              next: "budapest44",
              outcome:
                "What happened. In the armistice signed on 19 September, Finland cedes territory beyond even the losses of 1940 and pays heavy reparations. The term that matters most for the war still being fought is that it must expel or intern every German soldier on Finnish soil, a promise that becomes a brief war of its own in Lapland when the Wehrmacht refuses to leave. No occupation, no garrison, no divisions tied down administering a hostile population. The northern flank is settled for the cost of a signature rather than a campaign.",
            },
            {
              label: "Press for full capitulation and occupation: bring Finland into the Soviet sphere directly, as the Baltics were",
              advisor: { name: "Vasilevsky", position: "The Soviet side is extending the mercy Berlin never extended anyone, though it is not certain the staff has fully priced in what holding a hostile population this far north, through such winters, would cost." },
              setFlags: { finlandOutcome: "occupation" },
              impact: { manpower: -1, fuel: -1, initiative: 1 },
              next: "finlandOccupationCost44",
              outcome:
                "It is the harder path, and the one Finland's own history argues against most strongly. Divisions that could be finishing the war against Germany garrison a country whose people fought two wars in five years to avoid exactly this. Occupation is achieved in the narrow military sense, resistance is real but not organised on a scale that changes the map, but it is achieved at the cost of the tied-down manpower and unsettled northern flank the historical armistice was specifically designed to avoid.",
            },
          ],
        };
        },
        get finlandOccupationCost44() {
          return {
          date: "OCTOBER 1944",
          title: "What Holding a Hostile Population Actually Costs",
          historicalRecord: false,
          situation:
            "Finland is occupied in the sense that matters on a map, garrisons sit in Helsinki and every port worth naming, but the population Vasilevsky warned about hasn't stopped being the same one that resisted occupation twice before. Scattered resistance is already testing how this occupation means to answer it. There are isolated attacks on rail lines and requisition parties, nothing organised enough to change the military picture, but enough to force a decision on doctrine before the winter sets the pattern for however long the occupation lasts.",
          choices: [
            {
              label: "Answer hard: collective reprisals, broad internment, treat any resistance as a population problem",
              advisor: { name: "Zhdanov", position: "A population that has fought twice does not stop testing an occupation because the testing is gently answered, so answer it in a way that ends the testing or plan to answer it every winter." },
              favor: -1,
              setFlags: { finlandOccupationCost44: "harsh" },
              impact: { manpower: -1, fuel: 0, initiative: 1 },
              next: "budapest44",
              outcome:
                "The occupation adopts the doctrine that suppresses fastest and costs most to keep up. Collective pressure quiets organised resistance within the winter, at the price of a garrison that has to stay large indefinitely, and of a northern population whose loyalty was never the aim, only its silence. The manpower this front is spending to hold Finland is manpower the German front doesn't get, for as long as this occupation runs.",
            },
            {
              label: "Answer narrow: garrison strategic points only, leave the countryside its own affairs",
              advisor: { name: "Vasilevsky", position: "Every farmhouse in the country cannot be occupied while the war against the army that matters is finished, so hold what is needed and let the rest go on being Finland." },
              favor: 1,
              setFlags: { finlandOccupationCost44: "narrow" },
              impact: { manpower: 1, fuel: 0, initiative: -1 },
              next: "budapest44",
              outcome:
                "This is the cheaper doctrine, and it gives up the most. A small garrison costs fewer men and provokes less resistance to begin with, but across most of the country the occupation is one in name more than in fact. The gap between this war and the historical armistice narrows a good deal, at a fraction of what this occupation was first expected to cost.",
            },
          ],
          };
        },
        get vistulaOder45() {
          return {
          date: "JANUARY – FEBRUARY 1945",
          title: "Berlin in February?",
          historicalRecord: true,
          situation:
            "The Vistula–Oder offensive is the fastest and most successful Soviet operation of the whole war. It advances 300 miles in three weeks and leaves forward units on the Oder, less than 50 miles from Berlin, by early February, while the German defences are still reeling. Zhukov's own staff draft plans for an immediate continuation straight to the capital. Chuikov argues the city could fall in February if Stavka presses on now; against him stand the undefeated German forces still threatening the offensive's flanks in Pomerania and East Prussia." +
            (flags.earlyDnieper43
              ? " This staff has been here before, on a smaller scale. The reserve that was spent skipping the recapture of Kharkov in 1943 exists because this command has made a habit of trusting that the flank is safer than the manual says."
              : "") +
            (flags.finlandOutcome === "occupation"
              ? (flags.finlandOccupationCost44 === "harsh"
                ? " This offensive need not worry about its northern flank, but that flank is held down by a garrison this command chose to keep large. Those men are not here on the Oder because they are still occupying Finland."
                : " The narrow garrison this command settled for in Finland freed up more of the north than the harsher option would have, though not as much as simply signing the historical armistice would have.")
              : flags.finlandOutcome === "armistice"
              ? " The northern flank has been a signed, settled question since September. Nothing about Finland is drawing on what this offensive has to spend."
              : "") +
            (flags.budapest44 === "storm"
              ? " Budapest was taken at a heavy price in February, and the southern fronts are on the road to Vienna."
              : flags.budapest44 === "contain"
              ? " Budapest was left behind a thin ring, and a lighter German relief attempt in January came closer than it should have."
              : ""),
          choices: [
            {
              label: "Press straight for Berlin now, while the shock of the offensive is still working",
              advisor: { name: "Chuikov", position: "The momentum was there and the distance was nothing against what had already been crossed, and it has never stopped being believed that it was let go for reasons that were not purely military." },
              setFlags: { vistulaOder45: "pushed" },
              impact: { manpower: -1, fuel: -1, initiative: 2 },
              next: "eastPrussia45",
              uncertain: [
                {
                  weight: flags.earlyDnieper43 ? modWeight(65, meters.manpower) : modWeight(25, meters.manpower),
                  title: "The risk comes good",
                  impact: { manpower: -1, fuel: -1, initiative: 3 },
                  next: flags.earlyDnieper43 ? "berlinFeb45" : "eastPrussia45",
                  outcome: flags.earlyDnieper43
                    ? "The risk this command has been taking since Kharkov comes good on the largest possible scale. The continuation reaches the outskirts of Berlin by late February, weeks before the real assault in April, and this time there is a reserve in hand, the one this staff has been saving since the Dnieper, to hold the ground taken and not just visit it. The flank exposure Zhukov's own staff worried about doesn't develop into the war-changing counterattack it might have, and for once, that isn't luck."
                    : "Speculative, though not far-fetched. The advance carries on to the outskirts of Berlin by late February, briefly, weeks ahead of the real assault in April. But this command spent its reserve elsewhere, holding the line where the real war held it, instead of keeping it for this moment, and there is nothing in hand to exploit the opening before the German command reorganises around it. The position gets visited, not held. The campaign settles into the same two-month pause Zhukov ordered anyway, having already paid to learn that the risk might have worked.",
                },
                {
                  weight: flags.earlyDnieper43 ? 100 - modWeight(65, meters.manpower) : 100 - modWeight(25, meters.manpower),
                  title: "The flanks catch up first",
                  impact: { manpower: -2, fuel: 0, initiative: -1 },
                  outcome:
                    "This is the outcome most military historians would expect, and it vindicates the real Stavka decision. German forces in Pomerania and East Prussia strike the exposed northern flank hard enough to force a costly pause and redeployment before Berlin can be seriously approached. The two-month pause the historical war took turns out to have been the cheaper option after all.",
                },
              ],
            },
            {
              label: "Halt on the Oder: clear Pomerania and East Prussia first, as really ordered",
              advisor: { name: "Zhukov", position: "Chuikov sees the map in front of him, and he is required to see the map behind him as well." },
              historical: true,
              setFlags: { vistulaOder45: "halted" },
              impact: { manpower: 1, fuel: 1, initiative: -1 },
              next: "eastPrussia45",
              outcome:
                "Stavka paused the main axis for nearly two months to eliminate the flank threats in Pomerania and East Prussia before resuming towards Berlin in April. Whether this cost the war a faster ending or prevented a disaster remains debated (Chuikov argued one way in his post-war memoirs, most professional assessments the other) but it is what Zhukov, with the fullest picture available to any single commander, chose.",
            },
          ],
        };
        },
        get berlinFeb45() {
          return {
          date: "MARCH 1945",
          title: "Berlin, Early",
          historicalRecord: false,
          speculative: true,
          situation:
            "Speculative. Nothing in the real war ever came to this. Soviet spearheads stand in the northern and eastern suburbs of Berlin three weeks after the real continuation was called off, and the reserve that would have covered this exposed position was spent a season earlier, at Kharkov instead of at Rostov and in Pomerania where history spent it. The garrison facing them is the same patchwork of Volkssturm, exhausted line divisions, and SS remnants the historical April battle fought through, just caught before the Seelow Heights could be dug in three defensive belts deep, and before Heinrici could be brought in to organise them. Zhukov's own staff, in the historical record, thought the city might have fallen this way. Nobody on this staff has fought a Berlin without Seelow to test that belief against.",
          choices: [
            {
              label: "Push into the city immediately: deny the garrison time to organise the block-by-block defence the historical assault faced",
              advisor: { name: "Chuikov", position: "Every week given to this garrison is a week spent turning cellars into strongpoints, and he has fought that kind of battle once already, at Stalingrad, from the other side." },
              checkLabel: "Manpower",
              disabledReason: meters.manpower <= -4 ? "not enough strength left in the spearhead to take the city by immediate assault rather than a properly closed siege" : undefined,
              setFlags: { berlinFeb45: "immediate" },
              impact: { manpower: -3, fuel: -1, initiative: 1 },
              next: "END",
              outcome:
                "The costliest and fastest version of a battle that, in the actual war, took three more weeks and immeasurably more shelling to finish. Street fighting against a garrison that hasn't finished digging in is still street fighting, the casualty rate this course pays is closer to Stalingrad's than to a walkover, but the city changes hands in days rather than the historical fortnight-plus, and a regime that in the real war held out in the ruins until 2 May has nothing left to hold out in.",
            },
            {
              label: "Pause three days to bring the follow-up armies level: close the ring properly before committing to the streets",
              advisor: { name: "Zhukov", position: "Three days is not April, and the war has already taught what a city costs when it is entered before it is surrounded, a lesson not to be paid for twice." },
              historical: false,
              setFlags: { berlinFeb45: "consolidate" },
              impact: { manpower: 1, fuel: 0, initiative: -1 },
              next: "END",
              outcome:
                "Three days is enough for the follow-up armies to close the ring completely and for the garrison commander to see that his position is hopeless before the first street is fought for. It is not the caution of the real war, since nothing about reaching Berlin in March is historical, but it is the instinct Zhukov's real war ran on. The city surrenders inside a week, without the cost of fighting block by block that the immediate assault pays, and without the three extra months of war the real pace never needed either.",
            },
          ],
        };
        },
        get maskingForceQuestion45() {
          return {
          date: "FEBRUARY 1945",
          title: "The Watchers at the Gate",
          historicalRecord: false,
          situation:
            "A sealed East Prussia needs a masking force to keep it sealed. It must be strong enough to stop several hundred thousand German troops breaking out towards a front that cannot spare the attention, but not so strong that it starves the Berlin axis of what containment was meant to free in the first place. Getting that balance wrong in either direction undoes the whole point of not storming the fortress.",
          choices: [
            {
              label: "Mask it lean: minimum force to hold the seal, everything else goes to Berlin",
              advisor: { name: "Rokossovsky", position: "A garrison that cannot attack does not need an army watching it but a fence and patience, so send the rest west." },
              historical: false,
              setFlags: { maskingForceQuestion45: "lean" },
              impact: { manpower: 1, fuel: 0, initiative: 0 },
              next: "balatonVienna45",
              outcome:
                "Containment is followed all the way through. The masking force is kept truly minimal, and almost all the strength the real storming spent stays available for Berlin. The risk is real, since a thin seal could in principle be tested, but a garrison this cut off and this low on fuel was never likely to test it, and the front plans accordingly.",
            },
            {
              label: "Mask it heavy: a real containment force, insurance against a fortress with nothing left to lose",
              advisor: { name: "Vasilevsky", position: "A trapped garrison with artillery and nothing left to lose is not a bookkeeping entry, and it is better to over-insure a fortress than explain a breakout to Moscow." },
              setFlags: { maskingForceQuestion45: "heavy" },
              impact: { manpower: -1, fuel: 0, initiative: 0 },
              next: "balatonVienna45",
              outcome:
                "A large containment force stays behind as insurance against a fortress that is unlikely to break out but still has artillery and hundreds of thousands of men with nothing left to lose. It takes real strength from the Berlin operation that the leaner choice would have kept, against a risk that was probably always smaller than the insurance paid for it.",
            },
          ],
          };
        },

        get berlinRace45() {
          return {
          date: "APRIL 1945",
          title: "The Race for Berlin",
          historicalRecord: true,
          situation:
            "Western Allied forces have crossed the Rhine and could, by most staff estimates, reach Berlin before Soviet forces if ordered to try. Eisenhower has instead directed the main American thrust towards Leipzig and Dresden, judging the political prize not worth the military cost against a city already assigned to the Soviet occupation zone at Yalta. That judgment is not yours to rely on. Zhukov's and Konev's fronts stand on the Oder, sixty kilometres out, and all that is left in this war is how the final assault is fought." +
            (flags.balatonVienna45 === "preempt"
              ? " The southern front struck first at Lake Balaton in March, and its armies come to Vienna and the Danube with the German offensive already broken."
              : flags.balatonVienna45 === "defend"
              ? " The southern front let the last German offensive break itself in the mines at Lake Balaton, and took Vienna on the counterattack."
              : ""),
          choices: [
            {
              label: "A single concentrated thrust under one commander: minimise the political cost of a divided assault",
              advisor: { name: "Stalin", position: "Two marshals racing each other into the same city is not strategy, so choose the axis and the commander and let the rivalry stay in the reports and out of the streets." },
              setFlags: { berlin45soviet: "concentrated" },
              impact: { manpower: 1, fuel: 0, initiative: 0 },
              next: "berlinAssault45",
              outcome:
                "Speculative, and the more careful option. A single coordinated axis of advance cuts down the friendly fire and the failures of coordination that a real race between two fronts invites, at some cost in the speed that the rivalry between Zhukov and Konev actually produced. Berlin still falls within days. The difference is in what the assault costs, not in how it ends.",
            },
            {
              label: "Let both fronts race for the city: Zhukov from the east, Konev from the south",
              advisor: { name: "Zhukov", position: "Let Konev try to beat him to it, because an army that knows it is watched by a rival moves faster than one that thinks the outcome is decided." },
              historical: true,
              setFlags: { berlin45soviet: "race" },
              impact: { manpower: -1, fuel: 0, initiative: 0 },
              next: "berlinAssault45",
              uncertain: [
                {
                  weight: 70,
                  title: "The rivalry stays in the reports",
                  impact: { manpower: -1, fuel: 0, initiative: 1 },
                  next: "berlinAssault45",
                  outcome:
                    "Stalin deliberately left the boundary between the fronts near Berlin ambiguous. The rivalry between Zhukov and Konev drove both forward at a pace a single command would likely not have matched, at a real cost in coordination and in the friendly-fire incidents that two competing envelopments of one city invited. Berlin fell in twelve days of the costliest urban combat of the European war, ahead of the more cautious schedule the single-axis option would have kept.",
                },
                {
                  weight: 30,
                  title: "The rivalry reaches the streets",
                  impact: { manpower: -2, fuel: 0, initiative: 0 },
                  // Round 25 review: the incident is filed after the assault that reaches the city (it used to come before Seelow).
                  setFlags: { berlinRivalryStreets: true },
                  next: "berlinAssault45",
                  outcome:
                    "The boundary is just as unclear and the marshals are the same two, but this time the risk such an arrangement always carried comes true. Converging Soviet formations, each racing to be first into the city, fire on each other in the smoke and confusion of the last days. Such incidents were a real and recorded hazard of this kind of deliberately ambiguous double envelopment; here it happens, rather than merely being risked.",
                },
              ],
            },
          ],
        };
        },
      };

      return nodes[id];
    },
    historicity(flags) {
      const HIST = {
        border41: "hold",
        kiev41: "hold",
        evacIndustry: "full",
        leningrad41: "hold",
        moscowPanic: "stay",
        moscow41: "counteroffensive",
        lendLease: "arctic",
        order227: "enforce",
        autumnWeight: "center",
        stalingradStreets: "hug",
        pursuit43: "rostov",
        partisans43: "railWar",
        axis43: "dnieper",
        eastPrussia45: "storm",
        berlinAssault: "seelow",
        rzhev42: "mars",
        uranus42: "deep",
        kharkov43: "press",
        kursk43soviet: "defense",
        dnieper43: "forced",
        bagration44soviet: "full",
        warsaw44: "halt",
        balkans44soviet: "limited",
        vistulaOder45: "halted",
        berlin45soviet: "race",
        brody41: "counterattack",
        yelnya41: "strike",
        winter42: "general",
        kharkov42: "attack",
        leningrad44: "deep",
        rightBank44: "destroy",
        crimea44: "assault",
        iasiKishinev44: "pincers",
        budapest44: "storm",
        balatonVienna45: "defend",
        prague45: "rush",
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
      // Speculative branch endings state their date outright rather than deriving it from the
      // time meter — reaching Berlin in February and taking it in March is a fixed calendar
      // outcome of that branch, not something the aggregate meter should be allowed to reprice.
      if (flags.berlinFeb45)
        return { stamp: "MARCH 1945 (SPECULATIVE)", prose: "March 1945", exact: false };
      if (flags.berlinEnveloped45)
        return { stamp: "APRIL 1945 (SPECULATIVE)", prose: "April 1945", exact: false };
      if (flags.purged) {
        const dateByNode = {
          border41: "JULY 1941",
          smolensk41: "SEPTEMBER 1941",
          leningrad41: "OCTOBER 1941",
          specialSection41: "DECEMBER 1941",
          order227_42: "AUGUST 1942",
          suspicionCeiling: "1942",
          brodyCounterstroke41: "JULY 1941",
          kharkov42: "MAY 1942",
        };
        const d = dateByNode[flags.purgedAt] || "1941";
        return { stamp: d + " (RECALLED)", prose: d, exact: false };
      }
      // High initiative means the advance is dictating events, which for this command means an
      // earlier finish — hence the minus. OKW's identical formula runs the other way on purpose;
      // see the comment there.
      let idx = 64 - Math.round((meters.initiative || 0) * 1.2);
      // Round 24: a centre broken in the winter of 1942 brings the end forward by itself.
      if (flags.fastWest42) idx -= 2;
      else if (flags.smolenskTaken42) idx -= 1;
      idx = Math.max(58, Math.min(70, idx));
      const M = MONTH_NAMES;
      const exact = idx === 64 && this.historicity(flags).ratio >= 0.75;
      if (exact) return { stamp: "MAY 8, 1945", prose: "8 May 1945", exact: true };
      const p = `${M[idx % 12]} ${1940 + Math.floor(idx / 12)}`;
      return { stamp: p.toUpperCase() + " (PROJECTED)", prose: p, exact: false, idx };
    },
    // Round 24: whether the projected end is early, late or on the historical schedule, read from the
    // projected month itself, so a centre broken in 1942 and a high Initiative both say "earlier".
    paceOf(flags, meters) {
      const end = this.projectedEnd(flags, meters);
      if (end.exact) return "onTime";
      if (end.idx !== undefined) return end.idx <= 62 ? "early" : end.idx >= 66 ? "late" : "onTime";
      return (meters.initiative || 0) >= 2 ? "early" : (meters.initiative || 0) <= -2 ? "late" : "onTime";
    },
    positionLabel(flags, meters) {
      // First match wins, so this chain runs rarest-condition-first: a run's title should name the
      // most distinctive thing about it, not whichever flag happens to sit highest in the list.
      // The order here was measured against simulated playthroughs. Leading with the broad flags
      // (autumnWeight, axis43, eastPrussia45, berlinAssault — each matching roughly half of all
      // runs) made every more specific title below them unreachable in practice.
      if (flags.purged) return "Recalled to Moscow";
      // Historical Divergence Mode: only reachable when the kievPush fork fired (no historical
      // Kiev diversion, so Army Group Center pressed straight for Moscow) AND the government
      // evacuated at moscowPanic41 anyway. Placed high — this specific combination is rarer than
      // anything else in this chain.
      if (flags.forkKievPush && flags.moscowPanic === "left") return "The Capital That Evacuated Anyway";
      // Round 20: forkRzhevThin doesn't change what Mars costs — the choice's own outcome text
      // stays the historical failure regardless of the fork, deliberately, since nothing about
      // the garrison being thinner was ever acted on by Stavka's own planning. The ending marks
      // the irony rather than a different result.
      if (flags.forkRzhevThin && flags.rzhev42 === "mars") return "The Weakness Nobody Exploited";
      // Round 20: forkDeceptionSeen, same principle — Army Group Center is still destroyed on
      // the historical schedule; the fork only adds a detail (a German reconnaissance thread
      // that never got acted on in time) that makes the historical surprise look narrower in
      // hindsight than it felt to Stavka's own planners at the time.
      if (flags.forkDeceptionSeen && flags.bagration44soviet === "full") return "The Warning That Went Nowhere";
      // Round 24: the early-branching paths. These flags are rarer than the broad ones further down, so they
      // sit above the chain's meter extremes; the broad ones (Kharkov, the banked armour) sit with the others.
      if (flags.fastWest42) return "The Centre That Broke Twice";
      if (flags.smolenskTaken42) return "Smolensk, in April";
      if (flags.centerBroken42 === "pocket") return "The Pocket at Vyazma";
      // Extreme meter states outrank the flag chain below. An army that finished essentially
      // intact, or one that stopped existing as an army, is the defining fact of a run — a
      // bigger truth about it than any single mid-war decision. Only the extremes qualify;
      // the moderate meter tiers stay at the bottom as last-resort fallbacks, because
      // "priced about the same" is by definition the least distinctive thing a run can be.
      if ((meters.manpower || 0) >= 8) return "The Army That Should Not Have Survived This";
      if (flags.quietSector43 === "useful") return "The Quiet Contribution";
      if (flags.quietSector43 === "byBook") return "The Officer Nobody Remembers";
      if (flags.berlinFeb45 === "immediate") return "Berlin, Taken Early: At Stalingrad's Price";
      if (flags.berlinFeb45 === "consolidate") return "The City That Surrendered to the Ring";
      if (flags.berlinEnveloped45) return "The Heights That Held an Empty Front";
      if (flags.warsawRelieved && flags.forwardSupply44) return "The City Saved by a Fortnight in June";
      if (flags.warsawHaltUnexcused) return "The Halt That Needed No Excuse";
      if (flags.athensStandoff44 === "hold") return "A Flag Over Athens, Kept";
      if (flags.athensStandoff44 === "withdraw") return "A Flag Over Athens, Lowered";
      if (flags.polishQuestion45 === "standApart") return "A Second Polish Army";
      if (flags.polishQuestion45 === "absorb") return "One Army, One Command";
      if (flags.warsawRelieved) return "The City Half-Saved";
      if (flags.southernVacuum43 === "pour") return "Ukraine, Taken on Momentum";
      if (flags.southernVacuum43 === "methodical") return "The Vacuum, Filled Slowly";
      if (flags.berlinRivalryIncident45 === "honest") return "Fire in the Smoke, Named";
      if (flags.athensRace44 === "halt") return "The Road Not Taken to Athens";
      if (flags.easternWallBreach43 === "artillery") return "The Wall Paid For in Shells";
      if (flags.easternWallBreach43 === "probe") return "The Seam in the Wall";
      if (flags.earlyDnieper43) return "The Salient Never Offered";
      if (flags.forwardSupply44) return "The Offensive That Stopped Where It Was Told";
      if (flags.escapedRemnants43 === "hunt") return "The Ring, Closed After the Fact";
      if (flags.escapedRemnants43 === "letGo") return "What the Steppe Kept";
      if (flags.industrialShortfall42 === "spread") return "Thin Across Every Front";
      if (flags.industrialShortfall42 === "concentrate") return "Fewer Divisions, Fully Armed";
      if (flags.preemptResult43 === "press") return "The Half-Success, Spent";
      if (flags.preemptResult43 === "fallback") return "The Strike, Banked and Left";
      if (flags.maskingForceQuestion45 === "lean") return "The Lean Seal";
      if (flags.maskingForceQuestion45 === "heavy") return "The Insurance Premium";
      if (flags.autumnWeight === "south") return "The Reserve That Never Bled at Rzhev";
      if (flags.axis43 === "west") return "Berlin by the Longer Road";
      if (flags.winter42 === "concentrate" && flags.centerBroken42 && flags.centerBroken42 !== "pocket") return "One Blow, Not Ten";
      if (flags.kharkov42 === "withdraw") return "The Salient Nobody Held";
      if (flags.armourBanked41) return "The Armour That Was Kept";
      // "The Fortress Left to Starve" (eastPrussia45==="sealed") sat here and never fired: sampled
      // across 20,000 runs, all 9,896 that reached the East Prussia siege sealed were ALSO already
      // caught by one of the twenty-odd flags above (varied ones — no single blocker, just a chain
      // deep enough that something earlier had matched by the time a run got this far). The choice
      // still gets a callback in the epilogue's thread notes below; it just can't win the title.
      // Deleted here, along with its ENDINGS_GALLERY entry.
      if (flags.berlinAssault === "methodical") return "Chuikov's Patience";
      if (flags.berlinAssault === "seelow") return "The Searchlights at Seelow";
      const h = this.historicity(flags);
      const total = (meters.manpower || 0) + (meters.fuel || 0) + (meters.initiative || 0);
      // The intermediate meter tiers that used to sit here were removed deliberately: they could
      // only fire when NO flag above matched, and by this point in a campaign a flag always has.
      // They were dead strings that looked like content. The meter reality is carried in the
      // epilogue's cost clause instead, where it belongs — a run's TITLE should name a decision.
      // "The War History Already Wrote" (the h.ratio-based tier that used to sit here) turned out
      // to be exactly that same dead-string pattern recurring: berlinAssault above is set on
      // essentially every run that reaches this point, so nothing below it was ever live. Deleted,
      // along with its ENDINGS_GALLERY entry. The unconditional default below stays — it's the
      // required fallback for the rare purge/early-exit runs that never reach berlinAssault at all.
      return "Victory at About the Same Cost";
    },
    epilogue(flags, meters) {
      if (flags.purged) {
        return (
          "This campaign ends here, and not on the battlefield. Under NKVD Mode, suspicion tracked every choice that read as independence rather than obedience, and it has run out. The political apparatus, not the enemy, has judged this command a problem the front didn't have. " +
          "What happens next covers a wider range than the usual telling admits. Most officers recalled under circumstances like these in 1941 were shot or sent to the camps, often within weeks and without a trial worth the name. A minority (Rokossovsky is the documented case, arrested in 1937 and released in 1940 once the war made his competence too valuable to waste) were eventually reinstated, sometimes years later, sometimes at the front they'd been pulled from. Which of the two this recall turns out to be is not knowable from inside it, and the odds do not favour the second. " +
          "The war continues without you. It was never yours to finish."
        );
      }
      const total = (meters.manpower || 0) + (meters.fuel || 0) + (meters.initiative || 0);
      const end = this.projectedEnd(flags, meters);
      const h = this.historicity(flags);

      let dateClause;
      if (end.exact) {
        dateClause =
          "Berlin falls in late April 1945, and Germany surrenders unconditionally on 8 May, almost exactly as it did historically.";
      } else if (this.paceOf(flags, meters) === "early") {
        dateClause = `Victory in Europe arrives around ${end.prose}, earlier than the real May 1945, bought with a faster and costlier advance.`;
      } else if (this.paceOf(flags, meters) === "late") {
        dateClause = `Victory in Europe arrives around ${end.prose}, later than the real May 1945, the price of choices that spent time to save men.`;
      } else {
        dateClause = `Victory in Europe arrives close to the real date, around ${end.prose}.`;
      }

      let costClause;
      if ((meters.manpower || 0) >= 3) {
        costClause =
          " The army that reaches Berlin is larger and more intact than the real one, after a war fought with unusual discipline about when ground was worth an army and when it was not.";
      } else if ((meters.manpower || 0) <= -3) {
        costClause =
          " The army that reaches Berlin has paid for the ground twice over, in a war fought closer to the real pattern of holding rigid lines whatever the cost, and at the usual price.";
      } else {
        costClause =
          " The human cost of this war comes close to the real one. Roughly 27 million soldiers and civilians are dead, far more than any other nation in the war lost.";
      }

      const notes = [];
      const add = (w, t) => notes.push({ w, t });
      if (flags.specialSection41 === "protect" && (meters.manpower || 0) >= 2)
        add(6, "The commander protected in 1941 was never billed for it directly, and stayed in the field long enough that his division's later record reads like the case for having protected him. The itemised bill never quite arrives, though whether that's mercy or simply an apparatus with other priorities by then is not a question with an answer here.");
      if (flags.specialSection41 === "protect")
        add(7, "The Special Section's denunciation was refused on the record. The commander whose retreat saved his division kept it, the assessment told the truth, and your own file gained a page whose cost was never spelled out.");
      if (flags.specialSection41 === "comply")
        add(7, "The Special Section got its signature. A good commander was given up for a thinner file, and the front learned that political reliability counts for more than eleven kilometres of retreat that men could have survived.");
      if (flags.autumnWeight === "south")
        add(7, "The reserve in the autumn of 1942 went entirely south. Mars never launched, the cost of the Rzhev grinder was avoided, and putting everything into one theatre was tested against the argument Mars's defenders always made, that it pinned German reserves.");
      if (flags.axis43 === "west")
        add(7, "The pursuit after Kursk put its weight on the western axis, towards Smolensk and the shortest road to Germany. The school of thought the real war kept secondary got the reserves it never had, against the terrain that was always the argument against it.");
      if (flags.evacIndustry === "partial")
        add(8, "In 1941 the evacuation of industry came second to supplying the front. It eased that autumn's crisis at a cost in production in the Urals that every later year of the war paid for.");
      if (flags.moscowPanic === "left")
        add(7, "Stalin's train left Moscow in the October panic. His staying had been the most effective symbolic act of the real Soviet war, and it did not happen here, so the panic ran deeper and longer.");
      if (flags.order227 === "discretion")
        add(7, "Order No. 227 was sent out, but its blocking detachments and penal machinery were left to the commanders' discretion. What some front commanders did without saying so became policy here.");
      if (flags.pursuit43 === "rostov" && (meters.initiative || 0) >= 1)
        add(8, "The drive on Rostov closed the door on Army Group A: the encirclement history reached for and missed, landed in this war at the favourable edge of what the winter logistics allowed.");
      if (flags.earlyDnieper43)
        add(8, "The reserve kept since Stalingrad was spent on bypassing Kharkov altogether instead of fighting for it again. The front was committed further west a season before its supply lines could support it, and Manstein's last great counterstroke was given nothing to work with.");
      if (flags.leningrad44 === "limited")
        add(6, "The siege of Leningrad was lifted in January 1944 on a limited plan. The railways were cleared, the 18th Army was allowed to fall back in good order to a shorter line, and the divisions a deep offensive would have cost in the winter forest were saved.");
      if (flags.rightBank44 === "distance")
        add(6, "The ring at Korsun was held at a distance, and more of the encircled army got out than in the real count. Stavka got a less complete victory than the one it asked for.");
      if (flags.crimea44 === "mask")
        add(6, "The Crimea was not stormed in the spring of 1944. The isthmus was sealed and a German army of a quarter of a million men was left on the peninsula, fed and watched, until the summer's blow had been struck elsewhere.");
      if (flags.iasiKishinev44 === "oilfields")
        add(6, "The drive for the Ploesti oilfields went ahead of the encirclement of the German Sixth Army in Romania, and the oil was Soviet a little earlier than it was in the real war.");
      if (flags.budapest44 === "contain")
        add(7, "Budapest was contained rather than stormed, and the army that went on towards Vienna was a little fresher for it, with the Germans' January relief attempts meeting a thinner line.");
      if (flags.balatonVienna45 === "preempt")
        add(7, "The Soviet front struck first at the German assembly areas around Lake Balaton in March 1945, and the last German offensive was cut up before it could open.");
      if (flags.prague45 === "together")
        add(8, "The tank armies waited for the three fronts to close together and entered Prague on 11 May, two days later than they did in the real war.");
      if (flags.prague45 === "rush")
        add(7, "Konev's tank armies reached Prague on 9 May, the day after the surrender was signed in Berlin, in the last major operation of the war in Europe.");
      if (flags.seelowResult === "quick")
        add(8, "The Seelow Heights fell on the second day instead of the third, at a lower cost. That was the best the plan could have done, and not what happened.");
      if (keyBattleEcho("seelow45", flags))
        add(6, keyBattleEcho("seelow45", flags).trim());
      if (flags.berlinEnveloped45)
        add(9, "Seelow was never fought. The last prepared defensive line of the war held its position perfectly while the city behind it was encircled from two directions by an army with enough left in the ranks to go around rather than through.");
      if (flags.berlinFeb45)
        add(9, "Berlin was reached in February and taken by March, six weeks ahead of the real fall, on the strength of a reserve kept back two years earlier for this moment.");
      if (flags.warsawRelieved && flags.forwardSupply44)
        add(9, "Warsaw was reached, and the thing that reached it was a fortnight of supply dumping done in June, before Bagration launched, by a command that had saved enough to spend it. The uprising's fighters were relieved rather than commemorated.");
      if (flags.warsawHaltUnexcused)
        add(9, "The halt on the Vistula was ordered by a front with fuel in its tanks and its supply forward. No assessment of supply can explain that version of the decision, which has to stand on its own.");
      if (flags.forwardSupply44 && !flags.warsawRelieved && !flags.warsawHaltUnexcused)
        add(7, "Bagration launched a fortnight late with its supply echelons already forward. Alone among the great advances of this war, it stopped where it was told to and not where its trucks gave out.");
      if (flags.stalingradStreets === "conventional")
        add(6, "Stalingrad was defended conventionally instead of by Chuikov's tactic of hugging the enemy, with proper lines at proper distances, the kind of gap the Luftwaffe lived on.");
      if (flags.eastPrussia45 === "sealed")
        add(6, "Königsberg was sealed and screened instead of stormed. The argument for containment won, and the huge cost of the real East Prussian operation was avoided.");
      if (flags.berlinAssault === "methodical")
        add(6, "The Seelow Heights were suppressed before they were assaulted. Zhukov's notorious night of searchlights gave way to Chuikov's patience, at the price of a day in the race with Konev.");
      if (flags.partisans43 === "intelligence")
        add(5, "The partisan movement was kept hidden. It gathered intelligence instead of carrying out the visible sabotage of the Rail War, and the cycle of reprisals that sabotage fed ran noticeably cooler.");
      if (flags.rzhev42 === "holding")
        add(8, "Operation Mars was scaled back instead of launched at full strength. It spared the real cost of the Rzhev grinder, a battle the Soviet archives themselves kept quiet about for fifty years.");
      if (flags.vistulaOder45 === "pushed")
        add(8, "The push straight for Berlin in February was attempted here. It tested Chuikov's post-war claim against the flank risk Zhukov's own staff warned about, instead of leaving it an argument between memoirs.");
      if (flags.warsaw44 === "relieve")
        add(8, "The Vistula was crossed to relieve the Warsaw Uprising instead of being held. The real Stavka did not take that option, and here it ran into the fresh SS armour waiting at the city's approaches.");
      if (flags.leningrad41 === "evacuate")
        add(7, "An early, determined evacuation across Lake Ladoga came before holding the city rigidly. No version of the siege escapes its catastrophe, but this course spread it differently.");
      if (flags.kiev41 === "withdraw")
        add(7, "The Kiev withdrawal, the option Zhukov was fired for proposing in the real war, is the war's clearest 'if only,' and it was taken.");
      if (flags.kharkov43 === "halt")
        add(6, "The pursuit after Stalingrad was deliberately halted before Manstein's backhand blow could land. Stavka only fully learned that lesson from the real Third Battle of Kharkov, and here it was applied a season early.");
      if (flags.dnieper43 === "prepared")
        add(6, "The Dnieper crossing was slowed for proper bridging instead of being forced on rafts and fuel drums. There were fewer Hero of the Soviet Union citations won at a terrible cost, and Kiev was liberated later.");
      if (flags.balkans44soviet === "deep")
        add(6, "The Balkan advance was pressed deep instead of being limited, and it shaped the post-war political map further west than the real, more measured campaign did.");
      if (flags.moscow41 === "defend")
        add(6, "Holding the Siberian reserve rather than spending it in December 1941 preserved a fresh force for 1942, at the cost of the historical counteroffensive's dramatic reversal.");
      if (flags.uranus42 === "shallow")
        add(5, "The shallower envelopment at Stalingrad let more of Sixth Army escape the ring than the historical trap allowed.");
      if (flags.kursk43soviet === "preempt")
        add(5, "Striking first at Kursk traded the advantage of a prepared defence for surprise. Soviet planners considered that road and rejected it for good reason.");
      if (flags.berlin45soviet === "concentrated")
        add(4, "A single concentrated thrust on Berlin avoided the coordination costs the historical Zhukov–Konev rivalry accepted in exchange for speed.");
      // Round 24: what the early branches left behind.
      if (flags.fastWest42)
        add(10, "The Western Front was thrown at Orsha and Vitebsk alongside Uranus in the winter of 1942, and the centre broke a second time. An army group broken in the spring, which needed a year to mend, was hit again before it had.");
      if (flags.smolenskTaken42)
        add(10, "Smolensk was retaken in April 1942, seventeen months before the real September 1943, by armies that reached it in the last week of the frost and were stopped by the thaw the day after.");
      if (flags.centerBroken42 === "pocket")
        add(9, "The pincers met at Vyazma in the winter of 1942, the encirclement the real January offensive was designed to make and could not supply, and the Rzhev salient never existed.");
      if (flags.winter42 === "concentrate" && flags.centerBroken42 && flags.centerBroken42 !== "pocket")
        add(8, "The offensive of January 1942 was concentrated on the Western axis, as Zhukov argued, instead of launched on every front at once, and the whole reserve thrown at one place was still not enough there.");
      if (flags.rzhevVyazma42 === "deep" && flags.centerBroken42 === "failed")
        add(7, "The cavalry and the airborne corps were sent ahead to hold the Vyazma highway, and the ring did not close behind them. It was the real winter's risk taken again, with more behind it.");
      if (flags.rzhevVyazma42 === "methodical" && flags.centerBroken42 === "reduced")
        add(6, "The Vyazma ring was closed methodically, starting with the railway at the base of the salient, and the salient was flattened without being cut. It was the caution that gives up the great blow for the sure one.");
      if (flags.winter42 === "pause")
        add(7, "The general offensive of January 1942 was not launched. The armies kept their winter casualties, and the Germans kept the time to turn the Rzhev salient into a fortress.");
      if (flags.winter42 === "general")
        add(5, "Stalin's general offensive of January 1942 went out on every front at once, as it did, and its ten operations still had to share the same reserve.");
      if (flags.smolenskStalled42)
        add(7, "The drive on Smolensk was stopped by the thaw sixty kilometres short, the best winter of the war ending on a mud road with the city in sight.");
      if (flags.smolenskThaw42 === "consolidate")
        add(6, "The pocket at Vyazma was consolidated before the thaw rather than pressed to Smolensk, the railways relaid and the guns brought up behind a front that was already further west than the real one.");
      if (flags.westernOffensive42 === "holding")
        add(6, "The autumn offensive in the centre was held to a pinning attack and the freed reserve sent south, to the Don, in time for Uranus.");
      if (flags.kharkov42 === "withdraw")
        add(8, "The Izyum salient was given up before the Germans could close it. The armies, tanks and guns the real offensive lost in May 1942 went into the summer instead, and Case Blue met a southern front that had them.");
      if (flags.kharkov42 === "attack")
        add(6, "The Kharkov offensive went ahead in May 1942, and the Southwestern Front lost 277,000 men in the Izyum salient. Vasilevsky had asked Stalin to call it off on the 18th.");
      if (flags.brody41 === "withdraw")
        add(7, "The mechanised corps were pulled back from the Brody road in June 1941 and the armour kept, against a directive from Moscow, and the ground it cost was the price of having a tank park in the winter.");
      if (flags.brody41 === "concentrate")
        add(6, "The mechanised corps were held two days in June 1941 and thrown in together, the argument Kirponos made at the front against the one that Zhukov brought from Moscow.");
      if (flags.brody41 === "counterattack" && flags.brodyResult !== "blow")
        add(4, "The mechanised corps went into the June 1941 counterattack as Directive No. 3 ordered, a few at a time, and by July they were a fraction of their strength.");
      if (flags.brody41 === "counterattack" && flags.brodyResult === "blow")
        add(6, "The mechanised corps went into the June 1941 counter-attack together, as Directive No. 3 ordered, and stopped the panzers on the Styr for some days. By July they were a fraction of their strength, but they had bought the days.");
      if (flags.yelnya41 === "strike")
        add(5, "The Yelnya salient was cleared in September 1941 and the first Guards divisions were made out of the men who fought there.");
      if (flags.yelnya41 === "hold")
        add(5, "The Yelnya salient was left alone and the Reserve Front kept back to dig, and the first Guards divisions were never formed from the battle that would have made them.");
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
          "Germany's defeat was not a variable Soviet command decisions controlled, only its timing and its price.",
          "No version of this war reaches a different destination; only the timing and the price were ever in Soviet hands.",
          "Berlin's fall was a certainty from the day the front stopped moving west; everything after it was the cost of the miles back.",
        ][Math.abs((flags.suspicion || 0) + (meters.initiative || 0) + (meters.manpower || 0)) % 3]
      );
    },
    // Second stage of the multi-stage ending — broad context roughly a year past the date named
    // in epilogue(). Individual fates belong to the "where they ended up" stage, drawn from
    // ADVISOR_DOSSIERS.fate for the officers this command actually leaned on.
    oneYearLater(flags, meters) {
      if (flags.purged) {
        return "The war this command was pulled from ends in Berlin regardless, under whoever answered for it after. A year past the recall, the file opened in 1941 (reinstated at the front, or never reinstated at all) has almost certainly already resolved one way or the other; the war itself did not wait to find out which.";
      }
      const end = this.projectedEnd(flags, meters);
      const timing =
        this.paceOf(flags, meters) === "early"
          ? "Victory arrived before the real May 1945, so the occupation of eastern and central Europe has had that much longer to harden by the time this account picks up again a year later."
          : this.paceOf(flags, meters) === "late"
          ? "Victory arrived after the real May 1945, so Soviet forces are still securing a front that in the real war had already had a year to settle by this point."
          : "Victory came close to the real date of 8 May 1945, and the year that follows tracks the real one closely. There is the Red Army's occupation zone, the machinery of a new political order installed behind it, and a wartime alliance already openly disagreeing about what the map of Europe is supposed to mean now that the shooting has stopped.";
      return `${timing} Within the year, the governments this front's advance installed across Eastern Europe are taking hold along lines Stavka's choices shaped only at the edges. The deeper political outcome was fixed by where the armies stood when Germany surrendered. What Stavka managed through the whole war was never whether that map got drawn. It was how many of the men who drew it lived to see it.`;
    },
  },

