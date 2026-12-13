  german: {
    id: "german",
    seal: "OKW",
    name: "Wehrmacht High Command",
    dates: "1939–1945",
    brief: "Direct Germany's war from the invasion of Poland to the surrender in May 1945.",
    accent: "#7a2e2e",
    dynamic: true,
    start: "fallWeiss39",
    resolveNode(id, flags, meters) {
      const preservedReserve = !!flags.preservedReserve;

      const nodes = {
        // The prelude (September 1939 to April 1940). The campaign used to open at the Weserübung landings in April 1940; these five reports are the
        // decisions before it that the record leaves a command to make: how much of the army to stake on Poland, whether to say that the army is not
        // ready for the order for the west, what to do when the plan for the west is lost in Belgium, who is to command Norway, and when to sail.
        // What the player chooses is carried as flags (west39, phoneyWar, mechelen, altmark, norwayDate) that the later reports mention in a sentence
        // and that move the meters; none of it is a hidden bonus. Facts checked 2026-11-02 against Wikipedia (Mechelen incident; Altmark incident;
        // Operation Weserübung; Phoney War; Battle of France); the rest are drafted from the secondary literature (claims/german-prelude.json).
        get fallWeiss39() {
          return {
          date: "SEPTEMBER 1939",
          title: "Poland and the Western Wall",
          historicalRecord: true,
          situation:
            "The army crossed the Polish frontier on 1 September, and Britain and France declared war on 3 September. The plan is Fall Weiss. Two army groups, Bock's in the north out of Pomerania and East Prussia and Rundstedt's in the south out of Silesia, close on Warsaw from both sides with the armoured and motorised divisions in front. The Polish army is to be cut off before it can fall back behind the Vistula. Almost everything that can move has been sent east. In the west there is a screen behind the new fortifications of the Westwall, mostly reserve and second-line divisions with few tanks and little ammunition, and across the frontier stands the French army, the largest in Europe. Halder is satisfied that France will not move in earnest before Poland is finished. Some officers in the staff would rather not stake the Reich on that." +
            (flags.hardMode ? " There is no second army behind this one, and every man here knows it." : ""),
          choices: [
            {
              label: "Send everything mobile east and leave a thin screen in the west: Poland must be finished before France stirs",
              advisor: { name: "Halder", position: "The French will take weeks to mobilise and will not attack into the Westwall in earnest, so the risk is a calculated one, and the quicker Poland falls the sooner the army can turn west." },
              historical: true,
              setFlags: { west39: "thin" },
              impact: { manpower: 0, fuel: -1, initiative: 1 },
              next: "phoneyWar39",
              outcome:
                "What happened. The panzer and motorised divisions went east and Poland was broken in weeks. The Polish armies were cut off west of the Vistula, the Red Army entered the country from the east on 17 September, and the last organised resistance ended in the first week of October. In the west the French Saar offensive began on 7 September, advanced up to eight kilometres into German territory against a screen of reserve divisions, and was halted on 12 September. On 21 September Gamelin ordered the troops back to the Maginot Line, and the last of them had left German soil by 17 October. Jodl said at Nuremberg that about 110 French and British divisions had been held inactive in the west against 23 German ones. The army ended the campaign with the Polish army destroyed, its tanks and ammunition worn down, and a war in the west that it had not yet had to fight.",
            },
            {
              label: "Keep a strong reserve in the west: hold back some of the new armoured divisions and finish Poland more slowly",
              advisor: { name: "Jodl", position: "The war has begun with France and Britain across the frontier, and a Reich that has spent its tanks in Poland has nothing to meet them with, so a stronger western reserve is the price of the eastern success." },
              setFlags: { west39: "reserve" },
              impact: { manpower: 1, fuel: 0, initiative: -1 },
              next: "phoneyWar39",
              uncertain: [
                {
                  weight: modWeight(60, meters.initiative),
                  title: "Poland falls a little slower",
                  setFlags: { west39: "reserve" },
                  impact: { manpower: 1, fuel: -1, initiative: 0 },
                  outcome:
                    "Speculative. Poland is still beaten, because the Red Army enters from the east on 17 September, but without the full weight of the armour the encirclements close later and leave more of the Polish army to break out, as the counterattack on the Bzura nearly did. Warsaw holds into October. The price is a fortnight of the autumn and the ammunition that goes with it. The gain is a western army with some tanks behind its screen, and a staff that is not holding its breath.",
                },
                {
                  weight: 100 - modWeight(60, meters.initiative),
                  title: "The delay costs more than it buys",
                  setFlags: { west39: "reserve" },
                  impact: { manpower: 0, fuel: -1, initiative: -1 },
                  outcome:
                    "Speculative. The armour is split between two fronts and is strong in neither. Polish units break out of the pockets west of Warsaw, the fighting on the Bzura runs longer, and the campaign is still unfinished when the autumn rains arrive. The French in the Saar see no extra German strength, because there is none worth seeing, and the reserve in the west never fights.",
                },
              ],
            },
          ],
        };
        },
        get phoneyWar39() {
          return {
          date: "OCTOBER – NOVEMBER 1939",
          title: "The Order for the West",
          historicalRecord: true,
          situation:
            "Poland is finished, and the war in the west has been a war of leaflets and outposts since the French pulled back from the Saar. Hitler does not intend to wait. His Directive No. 6 of 9 October orders the conquest of the Low Countries at the shortest notice, to get ahead of the French, to keep the Allied air forces away from the Ruhr and to win a base from which to wage war on Britain. On 19 October Halder presents the first plan, a frontal attack with limited aims that would drive the Allies back to the Somme. On 5 November Hitler tells Brauchitsch that it will begin on 12 November. The divisions have not been refitted since Poland, the tank repair parks are full, ammunition is short, and the autumn weather favours neither tanks nor aircraft." +
            (flags.west39 === "reserve" ? " The armour held back in the west is rested and complete, which is more than can be said of the rest of the army." : "") +
            (flags.hardMode ? " Nobody here has forgotten how the Führer received the last man who told him that a date was wrong." : ""),
          choices: [
            {
              label: "Tell Hitler plainly that the army is not ready and ask for time: the date cannot be kept",
              advisor: { name: "Brauchitsch", position: "The army has not recovered from Poland, its stocks are low and the autumn is the wrong season, so the date is wrong, and the army should say so, even to him." },
              historical: true,
              setFlags: { phoneyWar: "delay" },
              impact: { manpower: 1, fuel: 0, initiative: -1 },
              next: "mechelen40",
              outcome:
                "What happened. On 5 November Brauchitsch told Hitler that the army could not be ready for 12 November and argued against the offensive; Hitler's anger was such that Brauchitsch offered to resign, and the offer was refused. Two days later Hitler postponed the attack because of the weather, and through the winter it was put off again and again, by days or by weeks, as commanders and forecasters gave him reasons to wait. The army had its winter, and used it to repair its tanks, retrain its divisions and argue about what the plan itself ought to be.",
            },
            {
              label: "Obey the order and prepare the attack for 12 November without argument",
              advisor: { name: "Keitel", position: "The Führer has given an order, and an army that argues over orders in front of him will find them taken out of its hands, so the army prepares the date it has been given." },
              setFlags: { phoneyWar: "obey" },
              impact: { manpower: -1, fuel: -1, initiative: 1 },
              next: "mechelen40",
              uncertain: [
                {
                  weight: modWeight(50, meters.initiative),
                  title: "The weather decides it anyway",
                  setFlags: { phoneyWar: "obey" },
                  impact: { manpower: -1, fuel: -1, initiative: 1 },
                  outcome:
                    "Speculative. The orders go out and the divisions move up to their assembly areas. On 7 November the forecasts are bad and Hitler postpones, as he did in the record, and then postpones again as the weather and the readiness reports give him reasons. The difference is that the army has not used its case to gain anything. It spends the winter half ready, as each new date demands, with units moved up, moved back and moved up again.",
                },
                {
                  weight: 100 - modWeight(50, meters.initiative),
                  title: "A winter of readiness",
                  setFlags: { phoneyWar: "obey" },
                  impact: { manpower: -2, fuel: -1, initiative: 0 },
                  outcome:
                    "Speculative. Leave and retraining are cancelled for the units nearest the frontier, the tank parks are still not emptied, and each false alarm costs fuel and a little more of the men's patience. By January the army is tired of a war it has not yet fought, and the plan, which nobody has had the time to question, is the plan of October.",
                },
              ],
            },
          ],
        };
        },
        get mechelen40() {
          return {
          date: "JANUARY 1940",
          title: "The Plan in the Snow",
          historicalRecord: true,
          situation:
            "On 10 January Major Hoenmanns, a Luftwaffe base commander, loses his way in fog on a flight from Münster to Cologne and comes down in a field in Belgium. His passenger, Major Reinberger of the 7th Air Division, is carrying papers on the attack on the Netherlands and Belgium, which Hitler has set for 17 January, and tries to burn them. Belgian border guards stop him and save the partly burned sheets. Belgian intelligence judges them genuine, if damaged and without the date, and King Leopold warns the Dutch and passes the news to Gamelin and to Gort. Hitler dismisses the Luftwaffe generals Felmy and Kammhuber the next day, and Jodl says that the situation would be catastrophic if the enemy has all the files. The army's own senior staff have never liked the plan. At Army Group A, Rundstedt's chief of staff Manstein has sent seven memoranda since October arguing for a different one, each more radical than the last, and OKH has rejected every one of them." +
            (flags.hardMode ? " Two officers have lost their commands for less." : ""),
          choices: [
            {
              label: "Withdraw the plan and open the whole question again: the weight of the attack may have to move",
              advisor: { name: "Manstein", position: "A plan the enemy has read is no use as it stands, and since it has to be done again it may as well be done properly, with the weight on the Ardennes and the Meuse, where nobody is looking." },
              historical: true,
              setFlags: { mechelen: "redrawn" },
              impact: { manpower: 0, fuel: 0, initiative: 1 },
              next: "altmark40",
              outcome:
                "What happened. On 16 January, with snow on the roads and the plan compromised, Hitler called the attack off for the time being. The traditional account says that the loss of the papers forced a new plan and that Manstein's proposal for a thrust through the Ardennes towards Sedan was taken up; historians dispute how much the incident mattered next to the weather, the army's readiness and Manstein's own persistence. The sequence is not in doubt. Manstein was removed from Army Group A on 27 January and given a corps in East Prussia, Halder had him sent to Stettin, Hitler summoned him on 17 February and ordered his thinking adopted the day after, and on 24 February a new deployment directive was issued. Which plan the army would carry out was still being settled as the winter ended.",
            },
            {
              label: "Keep the plan, patch it and move the date: the Allies may take the papers for a plant",
              advisor: { name: "Bock", position: "The plan is sound, because the main blow in Belgium is where any army would expect one, and what the Belgians hold is a burned part of it, so a few changes of detail and a new date will do." },
              setFlags: { mechelen: "patched" },
              impact: { manpower: 0, fuel: 0, initiative: -1 },
              next: "altmark40",
              uncertain: [
                {
                  weight: modWeight(40, meters.initiative),
                  title: "Doubt on the other side",
                  setFlags: { mechelen: "patched" },
                  impact: { manpower: 0, fuel: 0, initiative: 0 },
                  outcome:
                    "Speculative. The patched plan goes back into the safes. Over February and March the reports from the Netherlands and Belgium suggest that the other side is unsure what to make of what it has. The Belgians keep a careful watch, the French move up to the frontier and back again, and nobody is quite certain that the papers were not meant to be found. The plan is no more secret than before, but it is no less likely to work than any plan the staff could draw in the same weeks.",
                },
                {
                  weight: 100 - modWeight(40, meters.initiative),
                  title: "The other side is ready",
                  setFlags: { mechelen: "patched" },
                  impact: { manpower: -1, fuel: 0, initiative: -1 },
                  outcome:
                    "Speculative. The reports of February and March show every sign that the other side's staff took the papers for what they were. The Belgian defences are stiffer on the line where the main blow would fall, and the French moves towards the frontier are rehearsed. The army has a plan, a new date and the knowledge that the opposing generals have already read the outline of it.",
                },
              ],
            },
          ],
        };
        },
        get altmark40() {
          return {
          date: "FEBRUARY 1940",
          title: "The Altmark",
          historicalRecord: true,
          situation:
            "The navy has been pressing for Norway since October, when Raeder spoke to Hitler of the danger of British bases there and of the case for seizing them first, and on 14 December Hitler met the Norwegian fascist Vidkun Quisling and afterwards ordered a preliminary study. On the night of 16 February the destroyer HMS Cossack, under Captain Vian, enters the Jøssingfjord and boards the German supply ship Altmark, which has been carrying British merchant seamen taken by the Admiral Graf Spee, and frees 299 of them. Norwegian neutrality, which Hitler had been ready to respect if Britain did, has been shown to be something the Royal Navy will set aside. On 19 February Hitler orders the planning to be hurried. A study by the navy and a small group of OKW officers exists. No one has command of an operation." +
            (flags.mechelen === "redrawn" ? " The army's staff is deep in the rewriting of the plan for the west and has little to spare." : ""),
          choices: [
            {
              label: "Give the operation to a single commander and a small joint staff outside the army's own: General von Falkenhorst",
              advisor: { name: "Jodl", position: "An operation that three services must carry out together needs one head and one staff, and neither the army's staff nor the navy's study can supply both, so a commander should be named and given a date." },
              historical: true,
              setFlags: { altmark: "command" },
              impact: { manpower: 0, fuel: 0, initiative: 1 },
              next: "ore40",
              outcome:
                "What happened. On 21 February command of the Norway operation went to General Nikolaus von Falkenhorst, an infantry general who had served in Finland in 1918. A joint staff worked in OKW with officers of all three services, and on 1 March Hitler issued the directive for the invasion of Norway and Denmark together, the Luftwaffe having pressed for Denmark as well in order to have its fighter bases and air-warning stations.",
            },
            {
              label: "Leave the planning with the navy and the army staff as it is: all the army's weight is kept for the west",
              advisor: { name: "Halder", position: "France is the war, and a Norway operation drawn up by the navy and run by the army's staff in its spare moments takes nothing from it, so it should not be given a headquarters of its own." },
              setFlags: { altmark: "staff" },
              impact: { manpower: 1, fuel: 0, initiative: -1 },
              next: "ore40",
              uncertain: [
                {
                  weight: modWeight(45, meters.initiative),
                  title: "A plan, but a late one",
                  setFlags: { altmark: "staff" },
                  impact: { manpower: 0, fuel: 0, initiative: 0 },
                  outcome:
                    "Speculative. The navy's study and the army's staff officers produce a plan between them, and it is workable, but it is finished only in the last days of March and the services have not rehearsed it together. The army has kept its best staff officers for the west. The date for Norway is the date the paper allows, not the date that the moon and the tides suggest.",
                },
                {
                  weight: 100 - modWeight(45, meters.initiative),
                  title: "Three plans in one",
                  setFlags: { altmark: "staff" },
                  impact: { manpower: -1, fuel: -1, initiative: -1 },
                  outcome:
                    "Speculative. The ground forces, the ships and the aircraft are each planned by their own service and joined at the last moment, and the joins show. The Luftwaffe wants Denmark and its airfields, the navy wants its ships kept from harm, the army wants its divisions back for the west, and the argument is not settled until the Führer settles it himself, with less time to spare.",
                },
              ],
            },
          ],
        };
        },
        get ore40() {
          return {
          date: "MARCH – APRIL 1940",
          title: "The Date for Norway",
          historicalRecord: true,
          situation:
            "Finland made peace with the Soviet Union in March, and with it ended the Allies' pretext for the expedition they had prepared through Narvik and the iron ore railway towards Luleå, officially to help the Finns; the order to sail, given on 12 March, was recalled. The British and French have not given up Norway. The War Cabinet has agreed to lay mines in the Norwegian Leads to stop the ore ships from using Norwegian waters, and the minelaying is set for the first week of April. The plan is ready and the staff is ready, and the transports and warships must sail a few days before the landings. The navy knows that every day it waits is a day on which the Royal Navy may find its ships at sea." +
            (flags.altmark === "command" ? " Falkenhorst's staff has the plan in its hands and a date on it." : "") +
            (flags.altmark === "staff" ? " The plan is complete, but it was put together by three services that have not yet met." : ""),
          choices: [
            {
              label: "Land first: sail in time to take every port on 9 April, before the British can act",
              advisor: { name: "Raeder", position: "The ports have to be taken before the British arrive, because a navy that must fight its way into harbours that are already held will lose its destroyers and its cruisers for nothing." },
              historical: true,
              setFlags: { norwayDate: "first" },
              impact: { manpower: 0, fuel: -1, initiative: 1 },
              next: "norway40",
              outcome:
                "What happened. The ships sailed in the first week of April, and the landings at Oslo, Kristiansand, Stavanger, Bergen, Trondheim and Narvik, and in Denmark, came on 9 April. The British mines had been laid in the Vestfjord early on 8 April, a day earlier, and the Home Fleet was at sea in answer to reports of German ships when the landings began. The Germans reached the ports first, which is what the plan required, and there was no margin to spare.",
            },
            {
              label: "Hold the transports in port until the British show their hand, and answer the minelaying",
              advisor: { name: "Dönitz", position: "A fleet that sails into the Royal Navy gets sunk, while a fleet that waits can choose its moment, so the landings should follow the British move, which will also hand the Reich its pretext." },
              setFlags: { norwayDate: "after" },
              impact: { manpower: -1, fuel: -1, initiative: -1 },
              next: "norway40",
              uncertain: [
                {
                  weight: modWeight(35, meters.initiative),
                  title: "The pretext, and a day lost",
                  setFlags: { norwayDate: "after" },
                  impact: { manpower: -1, fuel: 0, initiative: 0 },
                  outcome:
                    "Speculative. The mines are laid on 8 April, as in the record, and the landings follow at once, a few days behind the plan, with the mines as the excuse in the Reich's note to Oslo. The ports are mostly taken, but the Norwegians have had days of warning, and the British, who put forces to sea as soon as the mines are laid, are close to the coast when the German ships arrive.",
                },
                {
                  weight: 100 - modWeight(35, meters.initiative),
                  title: "The British reach the ports",
                  setFlags: { norwayDate: "after" },
                  impact: { manpower: -2, fuel: -1, initiative: -2 },
                  outcome:
                    "Speculative. The minelaying is followed by British ships on the Norwegian coast, and the transports find them off the ports that they were to enter. The landings that go ahead do so with the Home Fleet in the area and without surprise, and the navy pays for the wait with the thing it has least of.",
                },
              ],
            },
          ],
        };
        },
        get norway40() {
          return {
          date: "APRIL 1940",
          title: "Weserübung: The Race for Norway",
          historicalRecord: true,
          situation:
            "Norway comes first, ahead of France and ahead of any question about the Channel. Swedish iron ore reaches the Reich year-round through the ice-free port of Narvik, a supply the naval staff calls irreplaceable, and Britain has its own landing force ready to seize it first if Germany hesitates. Weserübung will be the first opposed landing of the war against a power with superiority at sea, with destroyers running troops into fjords that the Royal Navy also knows how to find.\n\nThe Kriegsmarine's surface fleet (barely rebuilt since Versailles, a fraction of the size it will need to matter later) is what has to carry this. Every ship risked here is a ship the Channel Question, six months from now, will not have." +
            (flags.norwayDate === "after"
              ? " The British have already laid their mines and moved their ships, and the Germans land with the Royal Navy awake along the coast, where the plan assumed it would be asleep."
              : "") +
            (flags.altmark === "staff"
              ? " The planning was shared among the services, and it shows in the orders."
              : "") +
            (flags.forkNorwayHeld
              ? "\n\nEarly signals intelligence suggests the British landing force is further along than the standard estimate assumed. This may not be the clean surprise the plan is counting on."
              : ""),
          choices: [
            {
              label: "Commit the surface fleet fully: seize every port from Narvik to Oslo at once",
              advisor: { name: "Raeder", position: "Twenty years of rebuilding the fleet are about to be spent, and no other way to do the job can be seen." },
              historical: true,
              setFlags: { norway: "full", navyStrength: "gutted" },
              impact: { manpower: 0, fuel: 1, initiative: 0 },
              next: "caseYellow40",
              outcome:
                "Total surprise secured every objective within days, but the two Battles of Narvik cost roughly half the Kriegsmarine's destroyer force, and cruisers were lost or crippled taking Bergen and Trondheim. Norway and its ore route were secured for the rest of the war, and the surface fleet that might have contested a Channel crossing that summer effectively ceased to exist. The Channel Question, when it comes, will be decided as much by this month as by anything the RAF does.",
            },
            {
              label: "Limited landings: secure the ore ports, decline to contest Narvik directly",
              advisor: { name: "Dönitz", position: "Take the ore and leave the harbour whose defence would cost the navy, because the navy will be needed for the war after this one." },
              setFlags: { norway: "limited", navyStrength: "preserved" },
              favor: 1,
              impact: { manpower: -1, fuel: 0, initiative: 0 },
              next: "caseYellow40",
              outcome:
                "British troops did land at Narvik in the actual campaign and held the town for weeks before the fall of France forced their withdrawal anyway. Declining to contest it directly risks a longer, more visible British lodgment on Norwegian soil, but the surface fleet, preserved rather than spent, survives intact into the summer. What that preservation is worth is a question the Channel Question will answer.",
            },
          ],
        };
        },
        get caseYellow40() {
          return {
          date: "MAY 1940",
          title: "The Manstein Plan",
          historicalRecord: true,
          situation:
            "The invasion of France and the Low Countries is days away, and OKH's standing plan is a cautious update of the old Schlieffen concept. The main weight swings through Belgium in the north, exactly where French and British planners expect it and have placed their best mobile forces to meet it. Manstein was sidelined to a corps command for arguing against this plan too persistently. His alternative reached Hitler's desk only after a chance dinner, and after a plane carrying part of the original plan came down in Belgium in January and forced a rethink anyway. It sends the weight of the panzer divisions through the Ardennes, terrain French staff studies have judged unsuitable for a major armoured thrust, to cut behind the Allied armies advancing into Belgium. The northern attack they move to meet would, in this version, be only the bait." +
            (flags.mechelen === "patched"
              ? " The plan for the west was patched after Mechelen and not replaced, and the other side has had the winter to think about it."
              : "") +
            (flags.forkNorwayHeld
              ? " Norway is still unresolved to the north, an open flank and an ore route neither secured nor lost, and it hangs over the whole timetable of this plan."
              : ""),
          choices: [
            {
              label: "Adopt the Manstein Plan: the armoured main effort goes through the Ardennes",
              advisor: { name: "Manstein", position: "The enemy watches Belgium because Belgium is where the attack is expected, and the aim is to be behind his army before he notices which war he is fighting." },
              historical: true,
              setFlags: { caseYellow: "manstein" },
              impact: { manpower: 1, fuel: 0, initiative: 1 },
              next: "dunkirk",
              // Round 21 (2026-10-05, Craig: the first Order of Battle for the German campaign,
              // Sedan). Attached to this choice with a new uncertain[] whose first outcome is the
              // historical text that used to be the choice's own outcome. All facts verified
              // 2026-10-05 (Wikipedia, Battle of Sedan (1940); Hermann Balck; Bruno Loerzer):
              // XIX Panzer Corps (Guderian) had the 1st (Kirchner), 2nd (Veiel) and 10th (Schaal)
              // Panzer Divisions with Infantry Regiment Großdeutschland attached to 1st, in
              // Panzergruppe von Kleist; the French 55th Infantry Division (Lafontaine), a reserve
              // division, held about 20 km of the river under Second Army (Huntziger), with 103
              // bunkers, most unfinished; the air attack was changed from a single twenty-minute
              // strike to continuous attacks in small formations from 08:00 to 16:00; 81 of 96
              // rubber boats were destroyed by French artillery at Wadelincourt; the first pontoon
              // bridge stood at about 01:00 on 14 May and the first tanks crossed at 07:20; the
              // "panic of Bulson" came at about 19:00 on 13 May; X Corps' counterattack was ordered
              // for 05:00 on 14 May and reached the Bulson ridge minutes after the Germans.
              keyBattleSubgame: {
                id: "sedan40",
                title: "Order of Battle: The Crossing at Sedan",
                flavor:
                  "The Manstein Plan comes down to a single river on a single afternoon. XIX Panzer Corps must cross the Meuse at Sedan against reserve divisions dug into the far bank, and its three panzer divisions cannot cross at all until engineers have a bridge up. The air corps will bomb the French positions from first light in rolling waves rather than one great blow, some of the corps' guns are still in the Ardennes traffic, and the first men over will go in rubber boats under fire. This order divides the corps' effort between the assault companies and pioneers who cross first, the air attack that has to unnerve the defenders more than destroy them, the artillery that has arrived, and the bridge and roads that every tank in the corps is waiting on.",
                categories: [
                  { id: "assault", name: "Assault Infantry & Pioneers", meter: "manpower" },
                  { id: "air", name: "Air Attack", meter: "fuel", strand: "oil" },
                  { id: "guns", name: "Artillery Preparation", meter: "fuel", strand: "ammo" },
                  { id: "bridging", name: "Bridging & Traffic", meter: "initiative", strand: "steel" },
                ],
                // Assault highest — the first men over the river and up the slope are what the
                // whole operation turns on; Air second — it did not destroy a single bunker but
                // broke the nerve of the men inside them, which was worth more; Artillery third —
                // the corps was short of guns and some of the heavy howitzers were still in the
                // Ardennes traffic; Bridging lowest, deliberately, on its own terms — a bridge
                // keeps no one alive on the far bank, though every tank must wait for it, the same
                // asymmetric-by-design choice as Kursk's Supply.
                effectiveness: { assault: 2.4, air: 2.2, guns: 1.9, bridging: 1.7 },
                orderOfBattle: {
                  assault: {
                    units: [
                      "1st Panzer Division's rifle regiments, with Infantry Regiment Großdeutschland attached",
                      "2nd and 10th Panzer Divisions' rifle regiments, crossing at Donchery and Wadelincourt",
                      "43rd Assault Engineer Battalion and 49th Panzer Engineer Battalion, with assault boats",
                    ],
                    real: "Großdeutschland and 1st Panzer had taken Hill 247 by 20:00. At Wadelincourt, French artillery destroyed 81 of the 96 assault boats, and Feldwebel Rubarth's team of the 49th Engineer Battalion cleared seven bunkers to give 10th Panzer a bridgehead.",
                  },
                  air: {
                    units: [
                      "II Fliegerkorps (Loerzer) among the air corps flying the day's attacks",
                      "VIII Fliegerkorps (Richthofen), the close-support corps with the dive bombers",
                      "About 1,470 aircraft in all: 600 medium bombers, 250 Ju 87 Stukas, 500 Bf 109s and 120 Bf 110s",
                    ],
                    real: "The plan for one twenty-minute strike gave way to continuous attacks in small formations from 08:00 to 16:00. Almost no one was hit, but the 55th Division's reservists abandoned their positions that evening in what became the 'panic of Bulson'. The Luftwaffe lost six aircraft.",
                  },
                  guns: {
                    units: [
                      "The divisional artillery of the three panzer divisions, about 141 pieces in all",
                      "The flak battalions of the three divisions, 303 anti-aircraft guns in all",
                    ],
                    real: "The Germans were outgunned, about 141 pieces to about 174 French, and 2nd Panzer's heavy howitzers were held up in the Ardennes traffic, so the artillery did less than the plan expected.",
                  },
                  bridging: {
                    units: [
                      "The bridging columns of the divisional engineer battalions",
                      "The corps' traffic control on the few roads out of the Ardennes",
                    ],
                    real: "The first pontoon bridge stood at Gaulier at about 01:00 on 14 May and the first tanks crossed at 07:20, about seven hours after the infantry. The Ardennes roads were jammed, and 2nd Panzer reached Donchery late.",
                  },
                },
                // Round 23: orders from above in the campaign's hard mode (modeled, not documented).
                hardRule: { text: "Göring has promised the Führer one great blow from the air at H-hour, and that is the order.", lockApproach: "singleBlow" },
                // Round 22. Ground and weather as they were on 13 May 1940 (the air corps flew from 08:00 to 16:00;
                // the French held the bunkers on the heights of the far bank, Wikipedia, Battle of Sedan (1940)).
                conditions: "Fine, clear weather, so the air corps can fly from first light. The French hold bunkers on the steep, wooded heights of the far bank, and the river itself is the obstacle.",
                terrainModifiers: { assault: 0.9, air: 1.1 },
                terrainNotes: { assault: "a river under fire below steep, wooded heights", air: "clear skies" },
                // Field decision: what the infantry on the far bank do on the evening of 13 May. Facts verified
                // 2026-10-05 (Wikipedia, Battle of Sedan (1940)): Hill 247 was in German hands by 20:00, the
                // "panic of Bulson" came at about 19:00, the first pontoon bridge stood at about 01:00 on 14 May,
                // and a French armoured counterattack was ordered for 05:00. The three answers are the
                // alternatives that evening offered; their payoff against each French posture is modeled.
                decisions: [
                  {
                    id: "tonightOnTheHeights",
                    time: "2000",
                    title: "The infantry on the heights",
                    prompt: "Evening on 13 May. The infantry hold Hill 247 and a shallow bridgehead, the first pontoon bridge is hours from standing, and the French behind the heights are either running or about to counterattack. No one can say which. The corps has to decide what the men on the far bank do tonight.",
                    options: [
                      {
                        id: "pushOn",
                        name: "Send the riflemen on through the night, past the heights",
                        note: "Exploit the confusion before the French settle. They go with no tanks behind them.",
                        bonus: 0,
                        bonusByPosture: { reservistsShaken: 5, gapBetweenBunkers: 3, riverArtillery: -2, armourOnTheMove: -5 },
                        reportLine: "The riflemen go on past the heights in the dark, with nothing behind them but the river.",
                      },
                      {
                        id: "holdHeights",
                        name: "Hold the heights and wait for the bridge",
                        note: "A smaller risk, and a slower night.",
                        bonus: 1,
                        bonusByPosture: { armourOnTheMove: 3, riverArtillery: 1 },
                        reportLine: "The riflemen dig in on the heights and wait for the engineers to finish the bridge.",
                      },
                      {
                        id: "coverEngineers",
                        name: "Turn the flak and field guns on the French batteries to cover the engineers",
                        note: "Costs Matériel: fuel and the day's ammunition.",
                        bonus: 0,
                        bonusByPosture: { riverArtillery: 4, armourOnTheMove: 2 },
                        meters: { fuel: -1 },
                        costReason: "Flak and guns turned to cover the bridging",
                        reportLine: "Every gun and flak piece on the near bank turns on the French batteries to cover the bridge-builders.",
                      },
                    ],
                  },
                ],
                categoryContext: {
                  assault:
                    "The first men over are rifle companies and pioneers in rubber boats, and the bunkers on the far bank have to be taken one at a time. Each commitment here puts more men in the first boats and more pioneers with flamethrowers and charges in the first rush up the slope.",
                  air:
                    "The bombers will not break a bunker. What they can do is keep the men inside them under the noise for eight hours, until the nerve goes. Each commitment here keeps the waves coming a little more often.",
                  guns:
                    "There are fewer guns than the plan wanted, and no one is sure what the French artillery will do when the boats go into the water. Each commitment here puts more of what is on the river bank onto the bunkers and the French batteries behind them.",
                  bridging:
                    "No tank crosses the Meuse until engineers have a bridge up, and the road behind it is already jammed. Each commitment here gets the pontoons to the river sooner and keeps the traffic moving towards them.",
                },
                flashups: {
                  assault: [
                    "A rifle company reaches the far bank in its rubber boats while the French are still looking at the sky.",
                    "A pioneer team works along the back of a bunker with satchel charges.",
                    "Grossdeutschland's riflemen reach the foot of Hill 247 and start up it.",
                    "A platoon finds a gap between two bunkers and goes through it unseen.",
                    "A company digs in on the far slope with the river at its back.",
                  ],
                  air: [
                    "Another small wave of bombers goes over the French line, and the men in the bunkers keep their heads down.",
                    "Stukas dive on the far bank, their sirens carrying across the river.",
                    "A bomber crew reports the French line quiet and no guns firing from it.",
                    "The air attack goes on, hour after hour, and the French telephone lines are cut.",
                    "A wave of bombers drops on a village behind the bunkers and the traffic on the road stops.",
                  ],
                  guns: [
                    "A battery of 105s fires onto a bunker at the water's edge.",
                    "The howitzers shift fire to the French guns behind the ridge.",
                    "A French battery answers, and a shell lands among the boats.",
                    "A forward observer corrects the fire onto the second line of bunkers.",
                    "The guns fall silent for a quarter of an hour, saving what shells there are.",
                  ],
                  bridging: [
                    "A column of pontoon trucks reaches the river bank behind schedule.",
                    "A traffic officer clears a jam of lorries from the one road that leads to the crossing.",
                    "The first pontoons go into the water under French fire.",
                    "Engineers work through the night on the approaches to the bridge.",
                    "A bridge section is lowered into place and the first planks are laid.",
                  ],
                },
                reportTimes: { open: "0800", contact: "1500", cats: ["1600", "1730", "1930", "2130"], reserve: "2230", counter: "0500" },
                idleLines: {
                  assault: [
                    "No extra men go into the first boats. The assault goes over with whatever is already on the river bank.",
                    "The pioneers are given nothing more to carry, and the bunkers are left to the riflemen.",
                  ],
                  air: [
                    "No extra bombers are sent. The air attack flies the number of waves it had been given.",
                    "No more is asked of the air corps. The French get whatever quiet the schedule gives them.",
                  ],
                  guns: [
                    "The guns are given no extra targets. They fire on the schedule and nothing more.",
                    "Nothing more goes to the river bank. The howitzers fire what they already have.",
                  ],
                  bridging: [
                    "No extra effort goes into the bridge. The engineers build it at the pace the plan gave them.",
                    "The road to the river is left as it is, and the traffic goes through when it can.",
                  ],
                },
                verdicts: ["The Bridgehead Holds and the Panzers Cross", "The Crossing Stalls on the Far Bank"],
                verdictGrades: {
                  clean: "The infantry took the heights, the air attack kept the French quiet, and the bridge was up for the tanks in the dark, with every part of the corps' plan working at once.",
                  costly: "The bridgehead holds and the tanks cross, but every part of the corps paid more than the plan allowed for to get them there.",
                  marginal: "The infantry hold the far bank and the bridge goes up, but the day does not go to plan, and the French have hours of warning they should not have had.",
                  total: "The infantry cling to the far bank and the bridge is late, so the corps' plan runs a day behind, whatever it went on to achieve.",
                },
                counterattack: {
                  category: "bridging",
                  severity: { armourOnTheMove: 2, riverArtillery: 1, gapBetweenBunkers: 1, reservistsShaken: 1 },
                  warn: {
                    1: "French reserve units are probing towards the bridgehead from the south.",
                    2: "French tanks, the heavy Char B1s of X Corps, are moving up towards the heights above Sedan for a counterattack at first light.",
                  },
                  results: {
                    repulsed: "The French tanks are met at the heights and broken up before the bridgehead is in danger.",
                    heldAtCost: "The bridgehead holds against the French tanks, but the units that held it have been badly mauled.",
                    broke: "The French tanks break into the bridgehead, and the fight goes on at close quarters among the houses.",
                    gaveGround: "The bridgehead gives up the high ground and holds the river bank, rather than fight the tanks out on the heights.",
                  },
                },
              },
              uncertain: [
                {
                  weight: modWeight(70, meters.initiative),
                  title: "The bridgehead holds and the breakout runs",
                  setFlags: { sedan40Result: "crossed" },
                  impact: { manpower: 1, fuel: 0, initiative: 1 },
                  outcome:
                    "What happened, and still one of the boldest operations of the war. Seven panzer divisions were threaded through country that the French general staff had judged unsuitable for a major armoured thrust. They crossed the Meuse at Sedan by 13 May and reached the Channel coast by 20 May, encircling the Allied armies that had advanced into Belgium to meet a northern attack now revealed as the feint. France's defeat, six weeks after the campaign began, is substantially a consequence of this single operational decision.",
                },
                {
                  weight: 100 - modWeight(70, meters.initiative),
                  title: "The bridgehead is held but the crossing runs late",
                  setFlags: { sedan40Result: "contained" },
                  impact: { manpower: -1, fuel: -1, initiative: -1 },
                  outcome:
                    "The less likely result, and the day itself came closer to it than the tidy version suggests. The infantry get over the Meuse and cling to the far bank, but the bridge comes up late and the tanks wait on the near bank for hours longer than planned. The French counterattack arrives to find a bridgehead that is held but not yet secure. The breakout still comes, because French command hesitates in every version of this day, but it runs a day slower than it did in fact, and the armies in Belgium use the extra day to begin falling back on the Channel before the panzers can close behind them.",
                },
              ],
            },
            {
              label: "Hold to the original plan: the main weight advances through Belgium as OKH intended",
              advisor: { name: "Halder", position: "Manstein's plan is either the boldest stroke in modern military history or the way the panzer arm is lost in the Ardennes traffic jam of the century, and staking France on the answer is uncomfortable until it is known which." },
              setFlags: { caseYellow: "original" },
              favor: 1,
              impact: { manpower: -1, fuel: 0, initiative: -1 },
              next: "caseYellowOriginal40",
              outcome:
                "The plan Germany shelved. It was dropped partly because a version of it had already been compromised in January, when a courier aircraft came down in Belgium with a copy on board. Advancing where French and British planners expected the main blow meets their best-prepared mobile forces head-on rather than catching them from an unguarded direction; most staff assessments, then and since, judge this version of the campaign slower and considerably more costly, without the encirclement that made the historical six-week collapse possible.",
            },
          ],
        };
        },
        get caseYellowOriginal40() {
          return {
          date: "JUNE 1940",
          title: "The Cost of Caution",
          historicalRecord: false,
          situation:
            "With the Ardennes gambit set aside, the campaign OKH drafted before Manstein's plan ever reached Hitler's desk unfolds on its own schedule. Army Group B's main weight grinds forward through Belgium's fortified river lines and canal country, exactly where French and British planners positioned their best mobile reserves to meet it. There is no armoured dash through terrain the Allies judged impassable, and no cutting behind armies advancing to meet a feint, because there is no feint. By early June the front looks something like the real campaign, but it has been slower and far more costly. Belgium's forts and the Dyle–Breda line have taken a toll the real six-week collapse never paid, and no encirclement has trapped the BEF or the French First Army as the thrust through the Ardennes did.\n\nHistorians who have studied this question split on where it goes from here. One school holds that France still falls in 1940 whatever happens. Its army and doctrine were outmatched however the attack came, and only the cost and the date are different. The other holds that a campaign without the shock of encirclement gives the French command the one thing it never had in the real war, enough warning to react to a crisis it can see coming, so a slower campaign is not certain to win, only certain to take longer.",
          choices: [
            {
              label: "Press everywhere: trade casualties for tempo, and make up in force what the plan no longer has in surprise",
              advisor: { name: "Bock", position: "There is no clever answer left. Fight them where they expect the attack, in the strength they expect, and make the difference with guns and will instead of geography." },
              setFlags: { caseYellowOriginal40: "press" },
              impact: { manpower: -2, fuel: -1, initiative: 1 },
              next: "compressedInvasionWindow40",
              outcome:
                "The attack keeps coming rather than pausing to regroup, and it works, in the sense that the line keeps bending. Belgium's defences are ground down rather than bypassed, and the French army's cohesion breaks under sustained pressure through June and into July rather than in a single encircling stroke in May. The French government asks for terms in early August, about six weeks later than the real armistice, after much heavier losses among the units that did the fighting. The BEF gets away too, but through an ordinary phased embarkation under far less pressure than the historical Dunkirk pocket ever applied. No miracle of improvised small craft was ever needed, because no trap ever closed tight enough to require one.",
            },
            {
              label: "Consolidate and regroup: accept a two-phase campaign, autumn's decision rather than summer's",
              advisor: { name: "Halder", position: "It is better to win in October with the army intact than in June, and to find out next year in Russia what June cost." },
              setFlags: { caseYellowOriginal40: "consolidate" },
              impact: { manpower: 0, fuel: 0, initiative: -2 },
              next: "channel",
              outcome:
                "The divisions halt to rest and refit instead of pressing a line that is not breaking. The French use the same weeks to fall back to the Somme and the Aisne in good order, a warning the speed of the real campaign never gave them. The autumn offensive looks more like the historical second phase, Case Red, than a summer blitz. It is slow, methodical and heavy on ammunition. France still falls, but months after the real armistice, and the panzer divisions are spared the wear of a headlong summer campaign.",
            },
          ],
        };
        },
        get compressedInvasionWindow40() {
          return {
          date: "AUGUST 1940",
          title: "A Shorter Summer to Work With",
          historicalRecord: false,
          situation:
            "France's surrender didn't come until early August on this timeline, six weeks past the actual armistice, and every one of those weeks came directly out of whatever margin existed for a cross-Channel operation before autumn weather closes the Strait to anything the barge fleet could survive. The historical planning window was already uncomfortably tight starting from a headstart six weeks longer than this one. Nothing else in the figures has improved to make up for it. Fighter Command's reported strength has been wrong all summer, always in the same optimistic direction, and the barge conversions Kriegsmarine needs for any invasion fleet at all still don't exist in the numbers a real crossing would require.",
          choices: [
            {
              label: "Compress the invasion timetable: rush what the shortened season still allows",
              advisor: { name: "Raeder", position: "A fleet that did not exist in June cannot exist by September just because Paris took six extra weeks to fall. Barges can be produced on that timetable, but not the training and the weather to go with them." },
              checkLabel: "Matériel",
              disabledReason: meters.fuel <= -3 ? "insufficient fuel and shipping capacity left to rush an invasion fleet together on a compressed timetable" : undefined,
              setFlags: { compressedWindow40: "rushed" },
              impact: { manpower: -1, fuel: -2, initiative: 1 },
              next: "channel",
              uncertain: [
                {
                  weight: modWeight(40, meters.fuel),
                  title: "The scraped-together fleet is real, for whatever that's worth",
                  setFlags: { compressedWindowResult: "assembled" },
                  impact: { manpower: 0, fuel: -1, initiative: 1 },
                  outcome:
                    "The rush produces a barge fleet and a landing timetable by the time this desk has to answer the invasion question in earnest. It is an option this autumn, as the real version six weeks earlier was too, for whatever a fleet of barges under tow across a contested Channel was ever really worth. Having the fleet assembled doesn't resolve whether using it is wise; it only means the choice ahead is a real one rather than a formality.",
                },
                {
                  weight: 100 - modWeight(40, meters.fuel),
                  title: "The rush produces a fleet that isn't actually ready",
                  setFlags: { compressedWindowResult: "unready" },
                  impact: { manpower: -1, fuel: -1, initiative: -1 },
                  outcome:
                    "The barges are converted without proper trials and the crews are trained on a syllabus cut to fit the calendar, not the task. What is assembled by the autumn is an invasion fleet in name only, and it could not survive the crossing it was built for. The six weeks bought less than they cost.",
                },
              ],
            },
            {
              label: "Write off any 1940 invasion outright: the season was always this tight, six weeks or not",
              advisor: { name: "Halder", position: "It is better to tell Berlin plainly that the season is gone than to spend a fleet's worth of effort discovering it in September, with the Channel already turning." },
              favor: 1,
              setFlags: { compressedWindow40: "writeOff" },
              impact: { manpower: 1, fuel: 0, initiative: -1 },
              next: "channel",
              outcome:
                "This is the blunter view, and probably the fairer one. A campaign that has already cost six extra weeks cannot spend more finding out what the real planners already suspected about the odds this season. Whatever this autumn's Channel Question turns out to require, it goes into that decision already having decided invasion isn't happening in 1940, which changes the argument, even if the historical outcome and this one may not end up looking very different.",
            },
          ],
        };
        },
        get dunkirk() {
          return {
          date: "MAY 1940",
          title: "The Halt at Dunkirk",
          historicalRecord: true,
          situation:
            "German panzers have driven the British Expeditionary Force and remnants of the French First Army into a shrinking pocket around Dunkirk. Tank serviceability in the lead divisions is reported anywhere between 50 and 70 per cent, and the whole force is needed intact for the coming push south into France.\n\nIntelligence estimates of the pocket's strength vary widely, from 300,000 to 450,000 Allied troops, and nobody can say how many can still fight or how fast the Royal Navy could really lift them off a beach under fire. No evacuation on that scale has ever been attempted." +
            // Round 21 (Sedan echo): the crossing's result and what the battle left behind.
            (flags.sedan40Result === "contained"
              ? " The Meuse crossing cost a day more than the plan allowed, and the armies in Belgium used it. The pocket closing around Dunkirk is looser than the staff expected."
              : "") +
            keyBattleEcho("sedan40", flags),
          choices: [
            {
              label: "Order the halt: let armour rest, let the Luftwaffe finish the pocket",
              advisor: { name: "Göring", position: "Leave it to the Luftwaffe. The panzers need not bleed for a beach that can be bombed into the sea." },
              historical: true,
              setFlags: { dunkirk: "halt" },
              impact: { manpower: 0, fuel: 1, initiative: -1 },
              next: "channel",
              outcome:
                "The three-day halt (24–26 May) let a defensive perimeter form, and Göring's promise collapsed against RAF fighter cover and low cloud. The Royal Navy (with an improvised fleet of destroyers, ferries, and small civilian craft) lifted roughly 338,000 troops in nine days, at the high end of anything your staff thought possible. Churchill cautioned that wars aren't won by evacuations, but the trained core of Britain's future army got out, and that mattered for years.",
            },
            {
              label: "Press the attack: push armour into the pocket immediately",
              advisor: { name: "Guderian", position: "The enemy is beaten and boarding ships, and every hour of rest sends England's next army home." },
              setFlags: { dunkirk: "push" },
              favor: 1,
              impact: { manpower: 1, fuel: 0, initiative: 0 },
              next: "channel",
              // Hidden-information choice: the situation text above deliberately withholds a real
              // number ("intelligence estimates... vary widely: somewhere between 300,000 and
              // 450,000") rather than the odds this choice is actually contested at — concealRoll
              // keeps that gap real by suppressing the pre-choice percentage badge too, with the
              // true odds revealed only on the OutcomeScreen after the choice resolves.
              concealRoll: true,
              uncertain: [
                {
                  weight: modWeight(55, meters.fuel),
                  title: "The perimeter bends but holds",
                  setFlags: { dunkirkResult: "held" },
                  impact: { manpower: 0, fuel: 0, initiative: 0 },
                  outcome:
                    "It goes the way the sceptics predicted. The Flanders canals channel the armour into killing grounds, the RAF contests every hour of daylight over the beaches, and the evacuation goes ahead anyway, slower and bloodier, but most of the BEF still gets out. Worn panzer divisions take losses attacking prepared perimeter defences that they'll miss in the French campaign's second act. Historians who doubted the attack option get to say they told you so.",
                },
                {
                  weight: 100 - modWeight(55, meters.fuel),
                  title: "The perimeter cracks early",
                  setFlags: { dunkirkResult: "shattered" },
                  impact: { manpower: 2, fuel: 0, initiative: 0 },
                  outcome:
                    "The armour keeps pressing and the perimeter collapses days before the evacuation can finish. Perhaps half as many men get away as did historically. Britain loses many of the regular officers and NCOs it rebuilt its army around, and it will feel their absence for the rest of the war. The panzer divisions pay for it too, and go into the drive on Paris more worn than they did in 1940.",
                },
              ],
            },
          ],
        };
        },
        get channel() {
          return {
          date: "AUGUST 1940",
          title: "The Channel Question",
          historicalRecord: true,
          situation:
            (flags.dunkirk === "push"
              ? "Whatever the exact toll at Dunkirk, Britain's home-defence manpower is measurably thinner than it would otherwise be, though the naval and air constraints on any Channel crossing haven't changed at all. "
              : "France has fallen and the evacuated BEF is rebuilding at home. ") +
            "The RAF has not broken after weeks of daylight raids. Luftwaffe intelligence keeps reporting Fighter Command down to its last two or three hundred aircraft, yet the interceptions come up at full strength, so either the estimates are wrong or British production is far higher than believed. (It was both.)\n\nThe Kriegsmarine is blunt. No invasion can survive without command of both the air and the sea. The Home Fleet is several times your surface strength, " +
            (flags.navyStrength === "gutted"
              ? "and further ahead still after the losses at Narvik"
              : "even with the fleet that Norway's limited landings preserved") +
            ". You have neither, and the invasion fleet is river barges under tow." +
            (flags.compressedWindow40 === "rushed"
              ? (flags.compressedWindowResult === "assembled"
                ? " The barge fleet this desk rushed together over the summer's lost six weeks exists, for whatever a rushed fleet is worth against everything else on this list."
                : " The barge fleet this staff rushed together in the six weeks lost over the summer exists mostly on paper. Its crews and craft never had the trials a real crossing would need.")
              : flags.compressedWindow40 === "writeOff"
              ? " This desk already wrote off a crossing in 1940 once, before anyone had formally asked."
              : ""),
          choices: [
            {
              label: "Commit fully to Sea Lion: press Göring, build the invasion fleet",
              advisor: { name: "Jodl", position: "England must be made to feel that the war is lost before America and Russia can make it otherwise." },
              setFlags: { sealion: "commit" },
              impact: { manpower: flags.dunkirk === "push" ? 0 : -1, fuel: 0, initiative: 0 },
              next: "tannenbaum40",
              outcome:
                flags.dunkirk === "push"
                  ? "A thinner British home defence makes a landing look slightly less suicidal, but it does nothing about the Kriegsmarine's real objection, which is the Home Fleet and a Luftwaffe that never won control of the air. The intelligence picture that mattered, RAF strength, stayed wrong all summer, always underestimating Fighter Command. Sea Lion was postponed indefinitely on 17 September 1940, in this timeline as in the real one."
                  : "This is the direction Hitler leaned through summer 1940. But Luftwaffe losses in daylight forced a shift to night bombing by September. The intelligence estimates of RAF strength were always far too low, so the enemy that was 'almost broken' kept coming back. The barge fleet had no margin for Channel weather. Sea Lion was postponed indefinitely on 17 September 1940 and was never revived.",
            },
            {
              label: "Shift to attrition: Blitz and U-boats, quietly begin planning east",
              advisor: { name: "Raeder", position: "An army cannot be landed across a sea that is not controlled. The convoys should be strangled instead, the one war that can be fought." },
              historical: true,
              setFlags: { sealion: "attrition" },
              impact: { manpower: 1, fuel: 0, initiative: 0 },
              next: "tannenbaum40",
              outcome:
                "Close to what happened. Sea Lion faded without a formal cancellation announcement, the Blitz continued through Britain's winter, and Barbarossa planning began that same autumn. British civilian morale was strained by the bombing but never came near the collapse the air staff kept predicting, and once again the estimate was wrong in the same hopeful direction.",
            },
            {
              label: "Begin Barbarossa planning now: treat Britain as contained",
              advisor: { name: "Halder", position: "England's hope is Russia. Remove Russia, and the island is a spectator to its own defeat." },
              setFlags: { sealion: "east" },
              impact: { manpower: 0, fuel: 0, initiative: 1 },
              next: "tannenbaum40",
              outcome:
                "Barbarossa study had, in fact, already begun in parallel with invasion prep by July 1940. This was never a clean either/or. Choosing this skips the Battle of Britain's costly air campaign entirely, forfeiting even the outside chance Fighter Command breaks, in exchange for an earlier, better-resourced start east.",
            },
            {
              label: "Launch Sea Lion in September regardless: order the crossing over every objection",
              advisor: { name: "Göring", position: "The RAF is finished, as the weekly reports confirm, and the army need only ferry across a Channel the Luftwaffe already owns." },
              setFlags: { sealion: "launched" },
              impact: { manpower: -2, fuel: -2, initiative: 1 },
              next: "sealionDisaster40",
              outcome:
                "This is the order the real postponement of 17 September was issued to avoid. Every Kriegsmarine study, and most later war games including the well-known Sandhurst exercise of 1974, reach the same verdict about what happens next. You are about to find out which shape the verdict takes.",
            },
          ],
        };
        },
        get tannenbaum40() {
          return {
          date: "OCTOBER 1940",
          title: "The Tannenbaum Question",
          historicalRecord: false,
          situation:
            {
              commit: "With Sea Lion still formally alive (the invasion fleet Jodl argued for is still being assembled, whatever the Kriegsmarine's own private doubts about it) and",
              attrition: "With Sea Lion shelved and",
              east: "With Sea Lion never seriously pursued past the planning stage, Barbarossa already the larger claim on staff attention, and",
              launched: "With Sea Lion attempted and broken against the Channel this September, whatever version of that story the newspapers were finally told, and",
            }[flags.sealion] +
            " the Balkans not yet urgent, OKW looks again at Switzerland, a smaller matter that has been on staff desks since the fall of France. General Wilhelm Ritter von Leeb has drafted the invasion study at Hitler's standing request. Fall Tannenbaum sends eleven divisions in from three directions, though no order to carry it out has ever been given. There are reasons to do it. Switzerland is now surrounded on every side by territory the Reich controls, its precision industry and the rail tunnels under the Alps have obvious military value, and the men running this war have never liked a neutral that does business with both sides.\n\nThere are reasons not to, and General Henri Guisan has made sure everyone knows them. Under the Réduit National the army gives up the lowland cities without a fight and withdraws into the Alps, where it could hold out for months after the cities have fallen. Swiss neutrality is also worth more intact than conquered. Gold, foreign currency and intelligence move through Zurich and Bern because both sides can still use the country as a neutral.",
          choices: [
            {
              label: "Leave Fall Tannenbaum in the drawer: Switzerland stays neutral",
              advisor: { name: "Ribbentrop", position: "A neutral is not a rival but a door that stays open whoever else has stopped speaking to Germany, and closing it loses more than it gains." },
              historical: true,
              setFlags: { tannenbaum40: "shelved" },
              impact: { manpower: 0, fuel: 0, initiative: 0 },
              next: "balkans",
              outcome:
                "What happened. The study stayed on file, taken out now and then and never ordered. For the rest of the war Swiss neutrality was worth more as a working arrangement than as a conquest, a channel for gold, currency and information that both sides kept using because neither controlled it.",
            },
            {
              label: "Execute Fall Tannenbaum: eleven divisions, three axes, before winter closes the passes",
              advisor: { name: "von Leeb", position: "The plan was drawn because orders required it, and executing it is not recommended. The terrain does not care whose staff study was more thorough." },
              checkLabel: "Matériel",
              disabledReason: meters.fuel <= -3 ? "insufficient fuel and transport left to move eleven divisions across three Alpine axes before the passes close" : undefined,
              setFlags: { tannenbaum40: "invade" },
              impact: { manpower: -1, fuel: -1, initiative: 1 },
              next: "balkans",
              uncertain: [
                {
                  weight: modWeight(35, meters.manpower),
                  title: "The lowlands fall fast; the Réduit does not",
                  setFlags: { tannenbaumOutcome: "quagmire" },
                  impact: { manpower: -2, fuel: -1, initiative: -1 },
                  outcome:
                    "Zurich, Bern, and Geneva fall within the first week, roughly on von Leeb's schedule. Then comes the war the plan could not allow for. A Swiss army that gave up the cities on purpose is dug into Alpine positions prepared for years against exactly this, and every valley costs time and men that were meant for the east. Switzerland is occupied in the sense that matters for a map. It is not pacified, and the divisions tied up finding that out are divisions Barbarossa's planners will notice are missing.",
                },
                {
                  weight: 100 - modWeight(35, meters.manpower),
                  title: "Faster than the doctrine promised",
                  setFlags: { tannenbaumOutcome: "swift" },
                  impact: { manpower: -1, fuel: -1, initiative: 0 },
                  outcome:
                    "The Réduit counted on advantages the mountains do not fully give. In country this small the defenders can be cut off from their supplies as easily as the attackers, and organised resistance collapses sooner than Guisan planned. It still costs more than the Low Countries did and gains less. Germany gets the precision industry and the Alpine rail tunnels, and pays in men, fuel and an autumn's work by eleven divisions that Barbarossa's planners had already pencilled in for something else.",
                },
              ],
            },
            {
              label: "Coerce without invading: demand transit rights and economic concessions under threat",
              advisor: { name: "Göring", position: "Why occupy a bank when it can be made to do business on German terms? Threaten it properly and Bern will find the paperwork for whatever is needed." },
              setFlags: { tannenbaum40: "coerce" },
              impact: { manpower: 0, fuel: 0, initiative: 0 },
              next: "balkans",
              outcome:
                "Bern gets a blunter version of the pressure it absorbed historically, over rail transit, credit and precision-arms contracts, and this time the threat of invasion is spoken aloud. Switzerland gives enough to avoid Tannenbaum, but it never becomes quite the open channel it was for both sides in the real war. Germany gains a little, and the Swiss are now more careful with what they used to provide without being asked.",
            },
          ],
        };
        },
        get balkans() {
          return {
          date: "APRIL 1941",
          title: "The Balkans Problem",
          historicalRecord: true,
          directive: true,
          meanwhile:
            "MEANWHILE IN LONDON: Churchill has ordered troops to Greece over his own generals' objections. He, too, is trading a main effort for a flank.",
          situation:
            {
              commit: "Sea Lion's failure cost trained divisions, landing craft, and months you won't recoup. ",
              launched: "The Channel catastrophe cost the army divisions it will never stop missing, and the prestige loss echoes through every capital in Europe. ",
              attrition: "The Blitz grinds on without a decisive result, and the planners have turned east. ",
              east: "Barbarossa planning has been under way since autumn, a head start most staffs won't have. ",
            }[flags.sealion] +
            "Mussolini is being routed in Greece by a much smaller Greek army, and a coup in Belgrade has just flipped Yugoslavia out of the Axis orbit. British troops (strength estimates run anywhere from 50,000 to 100,000) have landed to defend the Greek mainland, within bombing range of the Ploiești oil fields that supply the majority of the Reich's crude. Your planners can't tell you how hard the Yugoslavs will fight, or whether British bombers based in Greece would really reach Ploiești in strength. What they can tell you is that every week spent here comes off the Barbarossa timetable." +
            (flags.tannenbaumOutcome === "quagmire" ? " The divisions still tied down in the Alps are divisions this Balkan question can't call on." : flags.tannenbaum40 === "invade" ? " At least the Swiss precision-arms contracts are no longer a negotiation." : ""),
          choices: [
            {
              label: "Full intervention: invade Yugoslavia and Greece before Barbarossa",
              advisor: { name: "List", position: "Given the mountain corps and five weeks, there will be no southern flank left to worry about." },
              historical: true,
              setFlags: { balkans: "full" },
              impact: { manpower: -1, fuel: -1, initiative: 1 },
              next: "crete41",
              outcome:
                "What happened, and the doubts were settled in Germany's favour. Yugoslavia's half-mobilised army collapsed in about eleven days, and Greece in about three weeks, both at low cost. But it pushed the start of Barbarossa from May to 22 June, a five-week delay that became one of the most argued-over facts of the war. Historians still disagree about whether it mattered. Spring mud might have held up an earlier start anyway, but nobody disputes that the campaigning season got shorter.",
            },
            {
              label: "Ignore the Balkans: launch Barbarossa on the original schedule",
              advisor: { name: "Halder", position: "The calendar is the enemy that never retreats, and every division sent south is two that winter sends back in December." },
              setFlags: { balkans: "skip" },
              impact: { manpower: 0, fuel: -1, initiative: 0 },
              next: "hessFlight41",
              outcome:
                "Leaves Italy to collapse alone and a hostile British force within range of the oil supply the whole Ostheer depends on, and the low-end estimates of that threat may not hold. Riskier flank, but it preserves the original May timeline and several extra weeks of campaigning season before the Russian winter arrives. This is the purest time-for-risk trade in the early war.",
            },
            {
              label: "Limited intervention: commit minimal force to the Balkans",
              advisor: { name: "Jodl", position: "A reinforced corps can stiffen the Italians without unhinging the eastern timetable, so both can surely be done by halves." },
              setFlags: { balkans: "minimal" },
              impact: { manpower: -1, fuel: 0, initiative: 0 },
              next: "hessFlight41",
              outcome:
                "Splits the difference, but risks securing neither objective. No serious plan considered a lighter Balkan campaign. A partial force risks a slower and costlier result there while still suffering most of the delay. The staff estimate is blunt. This buys the risks of both other options and the benefits of neither.",
            },
          ],
        };
        },
        get hessFlight41() {
          return {
          date: "MAY 10, 1941",
          title: "The Hess Flight",
          historicalRecord: true,
          situation:
            "Rudolf Hess, Deputy Führer, has flown a Messerschmitt alone to Scotland, apparently to broker peace with Britain on his own initiative. Hitler is reportedly incandescent. It is too late to stop him. He has already gone. Explaining it is." +
            (flags.crete41 === "assault"
              ? (flags.crete41Result === "failed" ? " Crete was not taken, and the airborne arm is spent for nothing." : "") + keyBattleEcho("crete41", flags)
              : ""),
          choices: [
            {
              label: "Declare him insane: a lone act, disowned entirely",
              advisor: { name: "Goebbels", position: "A madman flew a plane. That is the whole statement, and the only one to be given." },
              historical: true,
              setFlags: { hess41: "insane" },
              impact: { manpower: 0, fuel: 0, initiative: -1 },
              next: "bismarckBreakout41",
              outcome:
                "Berlin's official line was immediate and total. Hess had acted alone, under delusion, with no authority. Britain got a minor propaganda gift and a confused prisoner; the war's actual trajectory didn't move an inch.",
            },
            {
              label: "Say nothing officially: let the silence do the work",
              advisor: { name: "Ribbentrop", position: "Every explanation offered is a question admitted to exist, so none should be offered." },
              historical: false,
              setFlags: { hess41: "silent" },
              impact: { manpower: 0, fuel: 0, initiative: -1 },
              next: "bismarckBreakout41",
              outcome:
                "Silence reads, to a watching world, as confirmation that something real was attempted and failed. It costs nothing militarily and something diplomatically, since speculation fills the gaps that the story of insanity would have closed.",
            },
            {
              label: "Own it: publicly frame the flight as a sanctioned peace overture, not a rogue act",
              advisor: { name: "Bormann", position: "The Führer's fury is real and also beside the point. Call it madness and it was madness; call it policy and the British must answer a policy. It comes down to which costs them more sleep." },
              historical: false,
              setFlags: { hess41: "embraced" },
              impact: { manpower: 0, fuel: 0, initiative: 0 },
              next: "bismarckBreakout41",
              uncertain: [
                {
                  weight: 8,
                  title: "London treats it as a genuine signal",
                  impact: { manpower: 0, fuel: 1, initiative: 1 },
                  outcome:
                    "The near-impossible happens. Enough of the British establishment thinks the overture worth exploring in private that contact through the back channel goes on past the point at which Berlin expected it to die. It changes nothing about the war's shape yet, but 'yet' is doing real work in that sentence, and it wasn't true an hour ago.",
                },
                {
                  weight: 92,
                  title: "The regime looks unstable, not statesmanlike",
                  impact: { manpower: 0, fuel: 0, initiative: -1 },
                  outcome:
                    "This is by far the more likely outcome, and every serious account of the real Hess flight supports it. Owning the flight in public looks like proof that talk of peace comes from confusion and division at the top, not from strength. If anything, Britain's resolve hardens. A regime that lets its deputy leader fly off unbriefed to conduct his own diplomacy is not one whose terms deserve to be taken seriously.",
                },
              ],
            },
          ],
        };
        },
        get crete41() {
          return {
          date: "MAY 1941",
          title: "Mercury: Crete from the Air",
          historicalRecord: true,
          situation:
            "With the Balkan campaign over, Crete sits off the southern flank. It has a British garrison, it is within air range of the Romanian oilfields, and it is the last Allied position in the Aegean. Student's XI Air Corps proposes to take it in the boldest way an island has ever been attacked, entirely from the air, with gliders and paratroops seizing the airfields before the seaborne follow-up arrives. The garrison is battered from the Greek evacuation but larger than intelligence believes, and, unknown to the planners, expecting the attack. British codebreaking has read the operation's outline. The airborne arm is the Reich's sharpest specialist instrument, and this plan proposes to stake all of it on one morning." +
            (flags.sealion === "launched"
              ? " The Royal Navy that would contest any seaborne follow-up here is the same fleet that spent September sinking barges in the Channel, and it has lost none of its appetite for the work."
              : flags.sealion === "east"
              ? " A Royal Navy never seriously tested by an actual Channel crossing is a fleet this operation's seaborne follow-up has to assume is at full confidence."
              : ""),
          choices: [
            {
              label: "Launch Mercury: take Crete from the air",
              advisor: { name: "Student", position: "No one has ever taken an island by air alone, which is the very argument for doing it, because the defence cannot rehearse what has never happened." },
              historical: true,
              setFlags: { crete41: "assault" },
              impact: { manpower: -1, fuel: 0, initiative: 0 },
              next: "hessFlight41",
              keyBattleSubgame: {
                id: "crete41",
                title: "Order of Battle: Operation Mercury",
                flavor: "Student's XI Fliegerkorps has the whole airborne arm of the Reich committed to one island. Paratroops and gliders go in on 20 May against the airfields at Maleme, Rethymno and Heraklion, mountain troops follow by air as soon as a field is held, and a sea convoy of caiques comes behind them if the Royal Navy can be kept away. The garrison is stronger than the planners believe, and British decrypts have told it where the blows will fall. The corps' strength has to be shared between the paratroops who go in first, the Luftwaffe that has to break the defence from the air, the sea convoys, and the mountain troops who land once a field is taken.",
                categories: [
                  { id: "paratroops", name: "The Paratroop Drop", meter: "manpower" },
                  { id: "air", name: "Luftwaffe Support", meter: "fuel", strand: "oil" },
                  { id: "sea", name: "The Sea Convoys", meter: "fuel", strand: "ship" },
                  { id: "mountain", name: "Mountain Troops by Air-Landing", meter: "manpower" },
                ],
                effectiveness: { paratroops: 2.7, air: 2.2, sea: 1.6, mountain: 2 },
                phases: ["The airdrop of 20 May", "Maleme and the sea convoys"],
                conditions: "An island with only a few airfields and ports, where everything depends on holding one of them, and where the Royal Navy controls the sea around it.",
                terrainModifiers: { sea: 0.8 },
                terrainNotes: { sea: "the Royal Navy controls the sea around the island" },
                attrition: [
                  { category: "paratroops", atLeast: 3, meter: "manpower", delta: -1, reason: "Heavy casualties among the first-wave paratroopers" },
                ],
                categoryContext: {
                  paratroops: "The paratroops and the glider troops go in first, onto three airfields held by a garrison that has been warned. Each commitment here puts more of them into the first morning's drop.",
                  air: "The Luftwaffe has 280 bombers, 150 dive-bombers and 180 fighters to break the defence and keep the Royal Navy off. Each commitment here puts more of it over the drop zones and the sea lanes.",
                  sea: "A flotilla of caiques with Italian escorts is to carry the heavy equipment, and every ship in it can be sunk by the Royal Navy. Each commitment here makes the crossing stronger and better covered.",
                  mountain: "The 5th Mountain Division is to land on an airfield as soon as one is held. Each commitment here puts more of it ready to fly in when the field is taken.",
                },
                flashups: {
                  paratroops: [
                    "A stick of paratroopers drops onto an olive grove full of New Zealanders.",
                    "A glider lands on the edge of the airfield under fire.",
                    "A company of the Assault Regiment fights its way across the dry riverbed at Maleme.",
                    "A group of paratroopers digs in on the edge of a field and waits for a relief that does not come.",
                    "A platoon takes a house on the road and holds it until dark.",
                  ],
                  air: [
                    "Stukas dive on the defenders' positions along the coast road.",
                    "Bombers attack the ships off the north coast.",
                    "A fighter group strafes the drop zone as the paratroopers land.",
                    "Dive bombers go after a cruiser steaming north in the afternoon.",
                    "The bombers return to Greece to refuel for another wave.",
                  ],
                  sea: [
                    "A flotilla of caiques leaves for Crete with a single torpedo boat as escort.",
                    "A convoy turns back in the night when warships appear on the horizon.",
                    "A caique loaded with mountain troops is sunk by a cruiser's guns.",
                    "Italian torpedo boats lay smoke between the convoy and the cruisers.",
                    "The convoy's remaining boats creep towards the coast under the cover of darkness.",
                  ],
                  mountain: [
                    "Transports queue to land on the captured end of the airfield.",
                    "A mountain battalion comes in under fire and fights its way off the field.",
                    "The first of the mountain troops lands among the wrecks of the Ju 52s.",
                    "A company of mountain troops moves inland along the hills.",
                    "A mountain regiment is flown in as soon as the runway is clear.",
                  ],
                },
                reportTimes: {
                  open: "0800",
                  contact: "0830",
                  cats: ["1000", "1215", "1630", "1730"],
                  contact2: "2000",
                  reserve: "2100",
                  counter: "0600",
                },
                idleLines: {
                  paratroops: [
                    "The paratroops are not dropped on the three airfields. The defenders are left alone.",
                    "No assault goes in on the first morning, and the island has time to prepare.",
                  ],
                  air: [
                    "The Luftwaffe does not fly over the drop zones or the sea. The garrison moves freely.",
                    "No bomber is committed to the defence, and the guns on the hills are untouched.",
                  ],
                  sea: [
                    "No convoy sails. The heavy equipment stays on the mainland.",
                    "The caiques stay in port, and nothing goes by sea.",
                  ],
                  mountain: [
                    "The mountain troops wait on the mainland airfields. There is no one to reinforce.",
                    "No air-landing is planned, and the mountain division stays in Greece.",
                  ],
                },
                verdicts: ["Crete Falls to the Airborne", "The Assault Fails"],
                verdictGrades: {
                  clean: "The paratroops, the Luftwaffe, the convoy and the mountain troops worked together, and a field was held in time.",
                  costly: "Crete falls, but the airborne arm spent far more than it could afford to take it.",
                  marginal: "A foothold is held on the airfield, but by the narrowest of margins, and at a price the corps will not forget.",
                  total: "The assault breaks up on the drop zones and the sea, with nothing held at nightfall.",
                },
                counterattack: {
                  category: "paratroops",
                  severity: { navyHunts: 2, malemeGap: 1, largerGarrison: 1, asBriefed: 1 },
                  warn: {
                    "1": "The defenders are counterattacking towards the edge of the airfield.",
                    "2": "A strong counterattack is going in on the airfield, and the paratroopers there are short of ammunition.",
                  },
                  results: {
                    repulsed: "The counterattack is beaten off, and the mountain troops go on landing.",
                    heldAtCost: "The paratroopers hold the edge of the airfield, but the units that held it are almost gone.",
                    broke: "The defenders break into the airfield, and the landings stop under fire.",
                    gaveGround: "The paratroopers give up the edge of the airfield and fall back on the hill.",
                  },
                },
                orderOfBattle: {
                  paratroops: {
                    units: [
                      "The 7th Flieger Division",
                      "Group West (Comet) under Meindl at Maleme, Group Centre (Mars) under Süssmann, and Group East (Orion) under Bräuer at Heraklion",
                    ],
                    real: "A company of III Battalion, 1st Assault Regiment lost 112 killed out of 126 men, and 400 of the 600 men in III Battalion were killed on the first day. No objective was secure by nightfall on 20 May.",
                  },
                  air: {
                    units: ["VIII Fliegerkorps (Richthofen)", "About 280 bombers, 150 dive-bombers and 180 fighters"],
                    real: "The Luftwaffe lost 284 aircraft in the battle, and its aircraft sank the cruisers Gloucester and Fiji and the destroyers Greyhound, Kelly and Kashmir.",
                  },
                  sea: {
                    units: [
                      "Two flotillas of about twenty caiques each, escorted by the Italian torpedo boats Lupo and Sagittario",
                      "Opposed by Force D (Glennie) and Force C (King) of the Royal Navy",
                    ],
                    real: "On the night of 21/22 May Force D destroyed most of the first convoy. About 2,000 Germans were lost and only about 113 reached Crete.",
                  },
                  mountain: {
                    units: [
                      "The 5th Mountain Division (Ringel), brought in by air and sea",
                      "Air-landed once the airfield at Maleme was in German hands",
                    ],
                    real: "On the night of 20/21 May the 22nd New Zealand Battalion withdrew from Hill 107 after a misunderstanding, leaving Maleme airfield open to German reinforcement.",
                  },
                },
                hardRule: { text: "The Führer's directive fixes the plan. The assault goes in on all three objectives as laid down.", lockApproach: "spreadThree" },
                decisions: [
                  {
                    id: "theWeightToMaleme",
                    time: "2030",
                    title: "Where the weight goes",
                    prompt: "Night falls on 20 May with no objective secure. The paratroopers are scattered, the mountain troops have yet to land, and Maleme airfield is still under fire from the edge of the hill beside it. Student has to decide where the weight goes tomorrow.",
                    options: [
                      {
                        id: "allToMaleme",
                        name: "Put everything into Maleme and land the mountain troops on the airfield under fire",
                        note: "The bold choice, and the one that depends on the hill being given up.",
                        bonus: 0,
                        bonusByPosture: { malemeGap: 5, navyHunts: 1 },
                        reportLine: "Student orders everything to Maleme, and the transports are sent in under fire.",
                      },
                      {
                        id: "holdThePlan",
                        name: "Keep to the plan and reinforce all three drop zones",
                        note: "A balanced effort, and a thin one everywhere.",
                        bonus: 0,
                        bonusByPosture: { malemeGap: -2, navyHunts: 1 },
                        reportLine: "Student keeps to the plan, and each of the three drop zones is reinforced.",
                      },
                      {
                        id: "airOnly",
                        name: "Hold the sea convoys back and use only the air transports",
                        note: "Costs Matériel, and keeps the convoys out of the navy's way.",
                        bonus: 0,
                        bonusByPosture: { navyHunts: 4 },
                        meters: { fuel: -1 },
                        costReason: "Extra sorties flown to replace the convoys",
                        reportLine: "The convoys are held back, and the whole reinforcement is flown in.",
                      },
                    ],
                  },
                ],
              },
              uncertain: [
                {
                  weight: modWeight(55, meters.initiative),
                  title: "Crete falls to the airborne",
                  setFlags: { crete41Result: "taken" },
                  impact: { manpower: -1, fuel: 0, initiative: 0 },
                  outcome:
                    "Crete fell in ten days, and the victory ended German large-scale airborne operations forever. The defenders, forewarned and far stronger than estimated, shot the first waves out of the sky and onto pre-registered drop zones; Maleme airfield was taken by a margin of one withdrawn hill. Fallschirmjäger casualties ran near a quarter of the force committed, and Hitler told Student the day of the paratrooper was over. The airborne arm won its greatest prize and was used up as a strategic weapon in doing so, which will matter next year when the question of Malta comes up.",
                },
                {
                  weight: 100 - modWeight(55, meters.initiative),
                  title: "The assault fails",
                  setFlags: { crete41Result: "failed" },
                  impact: { manpower: -3, fuel: -1, initiative: -1 },
                  outcome:
                    "The less likely result, and the defenders came closer to it than the legend admits. The airfield is never taken, the hill is held, and the second convoy goes down with the first. The mountain troops who were to land never do, and by the third day Mercury is called off, with the paratroopers' casualties spent for nothing. Student's corps survives, but as a warning and not as an instrument, and the airborne arm's reputation ends before the island does.",
                },
              ],
            },
            {
              label: "Pass on Crete: the Aegean flank can be watched, not owned",
              advisor: { name: "Halder", position: "An island garrison that is bypassed costs reconnaissance flights, while an airborne corps spent taking it costs the only one there is." },
              setFlags: { crete41: "pass" },
              // The bomber base stays within range of Ploiesti (round 25 review: passing beat Mercury by more than four points when Initiative was short).
              impact: { manpower: 1, fuel: 0, initiative: -1 },
              next: "hessFlight41",
              outcome:
                "Speculative, and the restraint the airborne arm's own future would have argued for. Crete stays British, a bomber and naval base on the flank of the Aegean within range of Ploiești and a real, continuing nuisance, and XI Air Corps stays intact, unbloodied and available. What an intact airborne corps is worth depends entirely on whether anything later asks for one. Something will.",
            },
          ],
        };
        },
        get bismarckBreakout41() {
          return {
          date: "MAY 1941",
          title: "The Bismarck Sails",
          historicalRecord: true,
          situation:
            "Bismarck, the newest and most powerful battleship afloat, lies ready in the Baltic with the heavy cruiser Prinz Eugen for Operation Rheinübung, a breakout into the Atlantic to hunt the convoys that keep Britain fed. Naval doctrine says that a ship this size, operating alone against convoy escorts and the full weight of the Royal Navy, is exactly the kind of risk the losses of Weserübung should have taught the navy to avoid" +
            (flags.navyStrength === "gutted"
              ? ", and the fleet is thinner for it, because the full commitment in Norway used up the destroyers this operation would want to screen it through the Denmark Strait."
              : flags.navyStrength === "preserved"
              ? ", though Norway's limited landings left more of that screening force intact than the historical operation had."
              : "") +
            (flags.sealion === "launched"
              ? " The Kriegsmarine's written objections to Sea Lion are recent enough that Raeder's pressing for another venture with the surface fleet, so soon after the last, is a small act of nerve in itself."
              : "") +
            " Raeder wants the sortie anyway. One capital ship loose in the Atlantic forces the Royal Navy to pull battleships from every other theatre just to hunt it down.",
          choices: [
            {
              label: "Launch the breakout: send Bismarck and Prinz Eugen into the Atlantic",
              advisor: { name: "Raeder", position: "One ship, correctly used, ties down a fleet. That has been true since the age of sail and is no less true now." },
              historical: true,
              setFlags: { bismarck41: "launched" },
              impact: { manpower: 0, fuel: -1, initiative: 0 },
              next: "barbarossa41",
              uncertain: [
                {
                  weight: modWeight(45, meters.fuel),
                  title: "The hunt runs long",
                  impact: { manpower: 0, fuel: 1, initiative: 0 },
                  outcome:
                    "The disputed naval venture goes better, and lasts longer, than it did historically. Bismarck evades the pursuing Royal Navy force for days longer than the real three, sinking a good deal more tonnage before a scouting aircraft finds her again. The diversion of British capital ships from other theatres, the actual strategic point of the sortie, is worth correspondingly more.",
                },
                {
                  weight: 100 - modWeight(45, meters.fuel),
                  title: "The Hood, then the reckoning",
                  impact: { manpower: 0, fuel: -1, initiative: 0 },
                  outcome:
                    "What substantially happened. Bismarck sank the battlecruiser Hood with a single salvo in the opening engagement (one of the Royal Navy's worst single losses of the war, all but three of her 1,418 crew killed) and the shock of it triggered a pursuit by every heavy unit the Royal Navy could spare. A torpedo strike crippled Bismarck's steering two days later; she was sunk on 27 May, having sailed for barely a week. The diversion of British ships was real but brief, and the Kriegsmarine's remaining capital ship strength shrank by one of its two most powerful units.",
                },
              ],
            },
            {
              label: "Hold Bismarck in port: the risk of losing the fleet's newest capital ship outweighs the diversion it buys",
              advisor: { name: "Dönitz", position: "A battleship sunk in the Atlantic ties down nothing once it has sunk, and the U-boats can do without fuss what one conspicuous ship is about to try loudly and briefly." },
              setFlags: { bismarck41: "held" },
              impact: { manpower: 0, fuel: 1, initiative: 0 },
              next: "barbarossa41",
              outcome:
                "This was the more cautious case that Dönitz and others made at the time. Keeping the fleet's newest and most powerful ship in port avoids a repeat of the Graf Spee's fate, cornered and scuttled instead of lost in glory, and keeps her as a standing threat that ties down British planning just by existing, without ever having to survive a real chase. The Royal Navy still has to account for Bismarck's presence in the Baltic; it just never has to really hunt her.",
            },
          ],
        };
        },

        get sealionDisaster40() {
          return {
          date: "SEPTEMBER 1940",
          title: "The Channel Crossing",
          historicalRecord: false,
          situation:
            "The order stands, over the Kriegsmarine's written protest, and the barge fleet sails for the beaches of Kent and Sussex. This is speculation into ground the real war refused to enter. Sea Lion was postponed because every serious staff study reached the same verdict. The first waves are crossing at eight kilometres an hour in converted river barges, under an air battle that has not been won, towards a coast the Royal Navy can reach from three directions within a day.\n\nThe only uncertainty is the shape of the failure, and how much of the landing force can be recovered from it.",
          choices: [
            {
              label: "Press the landings home: establish the beachhead whatever the cost",
              advisor: { name: "Raeder", position: "The objection is in writing so that history knows the navy's opinion, and the navy will now be lost proving it." },
              impact: { manpower: -3, fuel: 0, initiative: 1 },
              next: "sealionAftermath40",
              uncertain: [
                {
                  weight: modWeight(70, meters.manpower),
                  title: "Annihilation on the beaches",
                  setFlags: { sealionSeverity: "annihilation" },
                  impact: { manpower: -3, fuel: 0, initiative: -1 },
                  outcome:
                    "Every staff study reaches the same end. The Home Fleet arrives within forty-eight hours, the barge fleet is destroyed in the Channel behind the waves already landed, and the beachhead, cut off from supply, armour and retreat, is reduced over two weeks. The equivalent of a dozen first-rate divisions and most of the invasion transport are simply gone, along with any myth of German invincibility. Every campaign after this one is fought by an army that left its best assault infantry on English shingle. What happens to the men who gave that order is the next question.",
                },
                {
                  weight: 100 - modWeight(70, meters.manpower),
                  title: "The Dunkirk mirror",
                  setFlags: { sealionSeverity: "evacuation" },
                  impact: { manpower: -2, fuel: 0, initiative: -1 },
                  outcome:
                    "The kinder variant, and it is only kinder. The beachhead survives long enough for a humiliating evacuation by night, Germany's own Dunkirk, run the other way under the guns of the Royal Navy. Perhaps half the landed force returns without its equipment. The strategic result is identical (Britain unconquered, the invasion fleet spent, the army wounded) merely with more survivors to remember it, and to answer for it.",
                },
              ],
            },
            {
              label: "Abort at sea: recall the fleet mid-crossing",
              advisor: { name: "Halder", position: "There is nothing left to save in this operation except the men. Recall them while most of them are still alive." },
              setFlags: { sealionSeverity: "aborted" },
              impact: { manpower: -1, fuel: 0, initiative: -1 },
              next: "sealionAftermath40",
              outcome:
                "The least bad way out. A recall under air attack costs barges, some of the units already embarked and whatever standing the operation had in Berlin, but the army survives. The autumn is spent explaining the fiasco to allies and neutrals instead of exploiting anything, and the planning in the east that historically began without fuss this season begins here after a visible failure. Explaining it, and to whom, is the next question.",
            },
          ],
        };
        },
        get sealionAftermath40() {
          return {
          date: "OCTOBER 1940",
          title: "What the Channel Cost",
          historicalRecord: false,
          situation:
            {
              annihilation: "A dozen divisions and the invasion fleet are gone, and Berlin has to explain it to a public that was told this war was winning itself. This is far beyond the record, because no version of the real war ever had to answer this question, but the politics of a regime absorbing a catastrophic defeat that cannot be denied are not speculative at all. Someone will be blamed. The only real question is who, and how publicly.",
              evacuation: "Half a landing force came home without its equipment, in the dark, under naval gunfire, and no press office can tell that as a victory. This is far beyond the record, since the real war never let this operation sail at all, but a regime managing a visible military humiliation with half the world watching is familiar ground for propaganda. What's still open is how much of the truth survives contact with the story Berlin decides to tell.",
              aborted: "No divisions were lost to enemy action, but three hundred barges, a great deal of fuel and the whole purpose of the operation went into recalling a fleet that never reached its beaches. In the real war Sea Lion was cancelled in the planning offices months earlier, before anything sailed. Calling it off with the invasion already at sea is a more public failure, and it has to be managed.",
            }[flags.sealionSeverity || "aborted"],
          choices: [
            {
              label: "Name it plainly: a failed operation, reported with the losses attached",
              advisor: { name: "Goebbels", position: "Resolve can be sold, but not a lie this size, to a public that will count the empty barracks within the month. Tell them enough of the truth that the rest of it holds." },
              setFlags: { sealionAftermath: "honest" },
              favor: 1,
              impact: { manpower: 0, fuel: 0, initiative: -1 },
              next: "tannenbaum40",
              outcome:
                "This costs more now and lasts longer. The losses are admitted in terms grim enough that the foreign press cannot credibly claim a cover-up, which hurts morale at home but keeps the regime's public statements roughly in line with what its own soldiers know happened. What it buys, mostly, is that the next real setback doesn't compound this one with a second, discovered lie.",
            },
            {
              label: "Bury it: reassign the survivors quietly, control the story completely",
              advisor: { name: "Hitler", position: "This did not happen the way the navy's memoranda say it happened, and the newspapers must understand the difference." },
              setFlags: { sealionAftermath: "buried" },
              favor: -1,
              impact: { manpower: 1, fuel: 0, initiative: 0 },
              next: "tannenbaum40",
              outcome:
                "Officially the operation was a reconnaissance in force, now concluded. The men who were there know better, as does every intelligence service that has counted the troop movements and the lost barges. By October 1940 that is most of the general staffs in Europe, and none of them believes the story.",
            },
            {
              label: "Make Raeder the story: the Kriegsmarine's objections become the official explanation",
              advisor: { name: "Raeder", position: "The objection was written but the order was not, and if a name is needed for this it should at least be a true one." },
              setFlags: { sealionAftermath: "scapegoat", raederStanding: "damaged" },
              impact: { manpower: 0, fuel: 0, initiative: 0 },
              next: "tannenbaum40",
              outcome:
                "This is the convenient choice, and its cost lasts beyond this moment. The navy's own written objection, which foresaw the disaster, becomes the official explanation for a defeat the order itself caused, protecting the decision at the expense of the man who tried hardest to prevent it. Raeder's standing with the naval staff, and his willingness to put objections in writing again, will not be the same going forward.",
            },
          ],
        };
        },
        get barbarossa41() {
          return {
          date: "MAY – JUNE 1941",
          title: "The Eastern Decision",
          historicalRecord: true,
          situation:
            "Directive 21 was signed in December. More than three million men, the largest invasion force in history, now stand ready from Finland to Romania. The reasoning behind it is the reasoning behind the whole war. Britain fights on because it hopes for Russia, so remove Russia and the war is won. Your economics staff points to what that would cost. Under the 1940 commercial agreements Soviet trains deliver grain, oil, manganese and rubber shipped across from Asia, on schedule, every week. The Reich's war economy runs partly on the goodwill of the state you are about to attack.\n\nFHO is confident about the Red Army. Its officer corps was gutted by the purges, its tanks are obsolete, and it is a colossus of clay that will collapse in a season. Cancelling now means the invasion never starts, and the war becomes something no German staff has seriously planned for, a long siege of Britain paid for by trade with Moscow." +
            (flags.raederStanding === "damaged"
              ? " The strongest voice for that siege war belongs to a man whose standing with this staff hasn't been the same since the Channel. Raeder's written objection to Sea Lion was accurate, and being right in writing about a disaster that got his name attached to it anyway has not made anyone at headquarters more inclined to listen to his next argument."
              : ""),
          choices: [
            {
              label: "Launch Barbarossa as planned",
              advisor: { name: "Halder", position: "The Wehrmacht is at its peak and the Red Army at its nadir, and history does not hold doors open but slams them." },
              historical: true,
              setFlags: { barbarossa: "launched" },
              impact: { manpower: -3, fuel: 0, initiative: 0 },
              next: "japanDirection41",
              outcome:
                "What happened, on 22 June 1941. Everything else in the war hangs on this decision. The colossus-of-clay assessment was half right for exactly one summer. The encirclement victories were real and enormous, and then the reserves FHO said didn't exist arrived in front of Moscow in December. The war this launched consumed roughly four of every five German soldiers killed in the entire conflict.",
            },
            {
              label: "Postpone one year: invade in May 1942 with deeper preparation",
              advisor: { name: "Jodl", position: "A year buys trucks, winter equipment and trained replacements, and the assessments say it buys the enemy less." },
              setFlags: { barbarossa: "postponed" },
              favor: 1,
              impact: { manpower: 1, fuel: -2, initiative: -1 },
              next: "pearlHarbor",
              outcome:
                "Speculative. This is the road not taken, and most historians judge it the worse one. The assessments Jodl relies on were wrong in the dangerous direction. Soviet tank and aircraft production was already outpacing Germany's and accelerating; the officer corps was rebuilding; the T-34 was entering mass production. A year of German preparation buys a year of faster Soviet preparation. You will discover in 1942 which staff was right.",
            },
            {
              label: "Cancel Barbarossa outright: there will be no eastern war",
              advisor: { name: "Raeder", position: "The enemy is in London, not Moscow. Strangle the island, take the Mediterranean, and let Stalin sell the oil to do it." },
              setFlags: { barbarossa: "cancelled", pathVariant: "noBarbarossa" },
              favor: 2,
              impact: { manpower: 2, fuel: 1, initiative: -2 },
              next: "armedTruce41",
              outcome:
                "From here on everything is speculative. No serious German planning document maps this war, because the whole ideology of the regime pointed east. This much is clear. The army and the fuel that history spent in Russia both stay intact. In exchange the Reich accepts lasting dependence on Soviet deliveries, a siege war against an Anglo-American alliance whose industry it cannot reach, and an eastern neighbour whose army grows every quarter the truce holds. Cancelling the war's central catastrophe does not buy victory. It buys a completely different road to the same destination, and that road is worth walking to see why.",
            },
            {
              label: "Delay Barbarossa: resource a full Mediterranean campaign this summer, launch east in autumn",
              advisor: { name: "Raeder", position: "I argue for a different order, not for cancelling. Take Suez while the desert is thinly held, then turn east with the season's gains and the Mediterranean closed behind us." },
              setFlags: { barbarossa: "medFirst" },
              favor: 2,
              impact: { manpower: 0, fuel: -1, initiative: 1 },
              next: "suezFirst41",
              outcome:
                "No German staff seriously proposed this mixture, because Hitler's ideological priorities made it almost impossible even to ask about the order of campaigns. But it tests something the plain choice between cancelling and launching does not, which is whether the problem was the size of the war or the order in which it was fought. Every division and fuel ton sent south this summer is a division and fuel ton Barbarossa's June launch will not have.",
            },
          ],
        };
        },
        get suezFirst41() {
          return {
          date: "SUMMER 1941",
          title: "The Mediterranean First",
          historicalRecord: false,
          situation:
            "Speculative. The invasion force massed on the Soviet border sits idle while its fuel and air support are sent south. Rommel, astonished to receive an army rather than a corps, drives on Suez with resources the historical desert war never gave him. Every week gained here is a week Barbarossa's June window loses, and your logisticians are unanimous that whatever happens in the desert, the eastern invasion does not launch this year on the historical calendar.",
          choices: [
            {
              label: "Commit fully: take Suez this summer, whatever it costs the autumn campaign east",
              advisor: { name: "Rommel", position: "Given the whole summer and the fuel that was going to Russia, the Canal can be delivered before the leaves turn." },
              setFlags: { suez41: "taken" },
              impact: { manpower: -1, fuel: 1, initiative: 0 },
              next: "barbarossaAutumn41",
              outcome:
                "Speculative, and the most hopeful case. A fully supplied summer campaign may well deliver Suez and the Middle Eastern oil route that Rommel never had the strength to reach historically. The cost still comes when it was due. The eastern invasion this buys starts in October, in a season when no army has ever attacked Russia and come through the following winter well.",
            },
            {
              label: "Partial effort: improve the desert position without full commitment",
              advisor: { name: "Halder", position: "Take what the desert gives easily, and do not trade the whole eastern calendar for a canal, however tempting." },
              setFlags: { suez41: "partial" },
              impact: { manpower: 0, fuel: 0, initiative: -1 },
              next: "barbarossaAutumn41",
              outcome:
                "The middle course brings real gains in the desert without Suez itself, and an autumn start to the invasion that is late but not disastrously so. It splits the difference between the two strategies without committing fully to either, as so many choices about allocation have since 1939, and this time far more depends on it.",
            },
          ],
        };
        },
        get barbarossaAutumn41() {
          return {
          date: "OCTOBER 1941",
          title: "Barbarossa, Out of Season",
          historicalRecord: false,
          situation:
            "The invasion of the east finally begins, four months late, straight into the rasputitsa, the mud season that in the real war only came after the summer advance had already run down. There is no summer of great encirclements in this war, no Kiev and no long advance before autumn. The campaign starts out already fighting the conditions that ended the real Typhoon offensive. Your staff's assessment is the shortest and bluntest of the war. This is close to the worst possible calendar on which to begin this campaign.",
          choices: [
            {
              label: "Launch anyway: the ideological commitment cannot be delayed further",
              advisor: { name: "Halder", position: "Every version of this calendar has been run, none is good, and this is the one that is left." },
              setFlags: { eastFront: "lateAutumn" },
              impact: { manpower: -2, fuel: -1, initiative: 2 },
              next: "rostov41",
              outcome:
                "This is the worst possible start. There is no summer offensive and there are no great encirclements, only mud and then snow, for an invasion force that has gained none of the advantages the real June start built up before winter came. The same December Soviet counteroffensive that stopped the historical Typhoon twenty miles from Moscow now hits a force that has covered a fraction of the historical distance.",
            },
            {
              label: "Stand down for this year: hold the Mediterranean gains, revisit next spring",
              advisor: { name: "Raeder", position: "The season is gone and pretending otherwise will not bring it back. Take what the desert gave and wait for a calendar that does not guarantee failure." },
              setFlags: { barbarossa: "delayed2", pathVariant: "noBarbarossa" },
              favor: 2,
              impact: { manpower: 1, fuel: 0, initiative: 0 },
              next: "armedTruce41",
              outcome:
                "Folds into the armed-truce war a year late, having spent the season on the Mediterranean instead of the border. Reordering the war bought real gains in the desert and cost the invasion of Russia its only workable season, which answers the question this plan was meant to test.",
            },
          ],
        };
        },
        get japanDirection41() {
          return {
          date: "JULY 1941",
          title: "Pressing Tokyo",
          historicalRecord: true,
          situation:
            "With Barbarossa a month old, Ribbentrop presses the case he has made to Tokyo for a year. Japan should strike the Soviet Far East now, while Stalin's attention and reserves are taken up in the west, and the two of them can finish the Soviet Union between them. Japan's own Kwantung Army has war-gamed this under the codename Kantokuen. But the decision was never really Berlin's to make. Defeat at Nomonhan in 1939 left the Imperial Army wary of the Red Army's mechanised strength, the Navy's weight in Tokyo favours resources over ideology, and an American oil embargo is making the Dutch East Indies look far more urgent than Siberia.\n\nYour ambassadors can press. What Tokyo's Imperial Conference decides on 2 July is, by every serious account, almost entirely outside German control.",
          choices: [
            {
              label: "Press Tokyo hard for Kantokuen: a northern strike against Siberia",
              advisor: { name: "Ribbentrop", position: "Every division Japan pins in Manchuria is one that does not detrain in front of Moscow in December. Tokyo has been told so and will be told again." },
              setFlags: { japan: "pressNorth" },
              impact: { manpower: 0, fuel: -1, initiative: 1 },
              next: "moscowKiev",
              uncertain: [
                {
                  weight: 15,
                  title: "Tokyo obliges",
                  setFlags: { siberianReserves: "diverted" },
                  impact: { manpower: 2, fuel: 0, initiative: 0 },
                  outcome:
                    "The least likely outcome of the war, against a decision that was never seriously Berlin's to make. The Kwantung Army faction wins the argument in Tokyo, and Japan moves against the Soviet Far East. The result is huge and specific. The Siberian divisions that in the real war got off their trains west of Moscow in December, and saved the city, are fighting Japan in Manchuria instead. Whatever happens at Typhoon this winter, it will not be stopped by reserves that no longer exist to arrive.",
                },
                {
                  weight: 85,
                  title: "Tokyo goes south regardless",
                  impact: { manpower: 0, fuel: 0, initiative: 0 },
                  outcome:
                    "What happened. The Imperial Conference of 2 July 1941 committed Japan to the south, towards the oil of the Dutch East Indies and the resource-rich colonies that the embargo had suddenly made indispensable, and German pressure had almost no measurable effect on the decision. Nomonhan's lesson held, the Navy's institutional weight held, and the Siberian divisions Moscow will need this December remain exactly where the historical record placed them.",
                },
              ],
            },
            {
              label: "Let Tokyo choose freely: spend no diplomatic capital pressuring an ally's strategy",
              advisor: { name: "Weizsäcker", position: "Tokyo's general staff can no more be ordered than Berlin's can, so the favours owed should be saved for a request Japan can grant." },
              setFlags: { japan: "noPress" },
              impact: { manpower: 0, fuel: 0, initiative: -1 },
              next: "moscowKiev",
              outcome:
                "The realist's choice, and it changes nothing about Tokyo's decision, which was never much influenced by Berlin's preferences to begin with. It does, at least, avoid spending goodwill on a request that was always going to be refused.",
            },
          ],
        };
        },
        get moscowFalls41() {
          return {
          date: "DECEMBER 1941",
          title: "Moscow Falls",
          historicalRecord: false,
          situation:
            "With the Siberian divisions fighting Japan instead of detraining west of the capital, the December counteroffensive that saved Moscow in the real war never gathers its strength. The German spearheads that stalled twenty miles short historically fight their way into the outskirts and then the city itself in the last days of the year.\n\nNo German army came this far in the real war, and the capture settles less than Berlin expects. Most of the government departments and the foreign embassies left for Kuibyshev on the Volga in October, and the factories have been moving east of the Urals since the summer. The loss of Moscow was planned for. The war goes on from a new capital, supplied by those factories and by a Lend-Lease pipeline that the fall of one city does nothing to close." +
            (flags.forkMoscowHolds
              ? " Whatever thinned the reserves behind the city this time, it was real. The city fell weeks earlier than even the planners' own timetable."
              : ""),
          choices: [
            {
              label: "Press on towards the Volga: pursue the relocated government",
              advisor: { name: "Guderian", position: "The head has been taken, but a war that grows a new one each time one is taken cannot be trusted." },
              setFlags: { moscowCaptured: true, pursuit: "volga" },
              impact: { manpower: -2, fuel: -1, initiative: 0 },
              // Round 25 review: the declaration on the United States (11 December) comes next, then the winter of 1942 (germanAfterPearlHarbor).
              next: "pearlHarbor",
              uncertain: [
                {
                  weight: modWeight(25, meters.fuel),
                  title: "The pursuit finds only space",
                  impact: { manpower: -2, fuel: -1, initiative: 0 },
                  next: "pearlHarbor",
                  outcome:
                    "Speculative. A pursuit deeper into a country that only grows larger and colder further east achieves nothing that the failed pursuit after Typhoon had not already shown. This war was never going to end with the loss of one city. Chasing a government that can move again only repeats the overextension that has failed everywhere else.",
                },
                {
                  weight: 100 - modWeight(25, meters.fuel),
                  title: "The pursuit overreaches badly",
                  setFlags: { pursuitOverreached: true },
                  impact: { manpower: -3, fuel: -1, initiative: 0 },
                  next: "pearlHarbor",
                  outcome:
                    "The overextension the staff kept warning about comes at the worst possible moment. Winter, distance and a supply line already stretched beyond Moscow turn a fruitless advance into a crisis. The spearheads that pushed east are the ones now in the most danger of not coming back at all.",
                },
              ],
            },
            {
              label: "Consolidate: hold Moscow, declare the symbolic victory, let winter set the pace",
              advisor: { name: "Bock", position: "The headline has been won, and the army should not be lost proving the headline true." },
              setFlags: { moscowCaptured: true, pursuit: "consolidate" },
              impact: { manpower: 1, fuel: 0, initiative: -1 },
              next: "pearlHarbor",
              outcome:
                "This is the sober choice, and it is clear about what was won. Germany has taken a capital city, not a war. The Soviet state continues to function from the Volga, continues to receive American trucks and British tanks by convoy, and continues to out-produce Germany in tanks and aircraft every quarter from here forward. Moscow's fall becomes the war's most dramatic headline, and, in every way that mattered to the war's outcome, nothing more than that.",
            },
          ],
        };
        },
        get volgaOverreach42() {
          return {
          date: "JANUARY 1942",
          title: "The Pursuit That Went Too Far",
          historicalRecord: false,
          situation:
            "The spearheads reaching for Kuibyshev are now the most exposed formations of the war. They are further east than any real German advance, in weather no army in this theatre has been equipped for, at the end of a supply line that was already failing at Moscow. What began as a pursuit has become a question of whether the war's most successful campaign is about to produce its worst disaster, in the same winter, for the same reasons the historical Typhoon already demonstrated once.",
          choices: [
            {
              label: "Order an immediate withdrawal to defensible winter lines: cut losses now",
              advisor: { name: "Guderian", position: "Pursuit was what was asked for, not Napoleon's weather as well. The army should be pulled back before the choice is made for it." },
              historical: false,
              setFlags: { volgaOverreach42: "withdraw" },
              // Pulling back gives up the pursuit's momentum (round 25 review: pressing on was five points worse with nothing to weigh against it).
              impact: { manpower: 1, fuel: 0, initiative: -1 },
              next: "sovietFracture42",
              outcome:
                "Pulling back costs the pursuit its remaining momentum but saves the divisions that made it. Moscow stays taken. The deeper objective the pursuit was reaching for is given up before it can cost what the same country cost Napoleon.",
            },
            {
              label: "Press on regardless: the government is close enough to be worth the risk",
              advisor: { name: "Hitler", position: "Halting now would make the whole advance since June theatre, so what the pursuit began must be finished." },
              historical: false,
              setFlags: { volgaOverreach42: "press" },
              impact: { manpower: -3, fuel: -1, initiative: 0 },
              next: "sovietFracture42",
              outcome:
                "The real pattern repeats on its largest scale. The spearheads that pressed on found the same cold, the same distances and the same lack of supply that broke every other overreach in this war, only further from home and with less of an army left to withdraw when the end comes.",
            },
          ],
        };
        },
        get sovietFracture42() {
          return {
          date: "JANUARY – FEBRUARY 1942",
          title: "The State Behind the Urals",
          historicalRecord: false,
          speculative: true,
          situation:
            "Moscow has fallen, and every armchair version of this war now has to answer the same question rather than assume it. The historians' answer comes first, because it sets the odds. The strong consensus is that the Soviet state does not collapse. The government functions from Kuibyshev, the relocated factories are already producing, and Lend-Lease flows through Archangel and Persia. The historical state survived losses in 1941 that no prewar theory said any state could survive.\n\nAgainst that consensus stands a minority argument, that Moscow was not just a city but the hub of every railway and every ministry, and of the myth that the regime could not be beaten, and that there is some level of catastrophe past which even that state breaks. Anything built on that argument is speculation beyond what the evidence supports." +
            (flags.moscowRace41 === "committed"
              ? " The city fell to a command that spent everything to reach it instead of stopping to secure the flank first. Whatever this state's real breaking point turns out to be, it was the all-out approach that found it, not the cautious one."
              : "") +
            (flags.pursuit === "volga"
              ? " This command didn't stop at the fallen capital either. The government that left was chased towards the Volga instead of being left to regroup at a distance. That is the kind of decision that would push a cracking state towards the threshold this argument is about, if such a threshold exists at all."
              : ""),
          choices: [
            {
              label: "Press the political collapse: demand capitulation in the east while the shock is total",
              advisor: { name: "Ribbentrop", position: "States are ideas held together by belief. With the capital gone and the leader governing from a river town, belief is what winters like this one are for breaking." },
              impact: { manpower: -1, fuel: 0, initiative: 1 },
              next: "fractureResolution42",
              uncertain: [
                {
                  weight: modWeight(15, meters.manpower),
                  title: "The state fractures",
                  setFlags: { sovietState: "fractured", speculativePath: true },
                  impact: { manpower: 1, fuel: 0, initiative: 0 },
                  outcome:
                    "The minority argument came to pass, against the longest odds of the war. Regional commands begin treating Kuibyshev's orders as advisory; a Far Eastern grouping opens its own channel to Tokyo; and by late winter the state's ability to compel a unified war effort is visibly breaking. What Germany does with an enemy that is coming apart is now a live question, and nothing in the scholarly record supports any of it from here on.",
                },
                {
                  weight: 100 - modWeight(15, meters.manpower),
                  title: "Kuibyshev holds",
                  setFlags: { sovietState: "holds" },
                  impact: { manpower: 0, fuel: 0, initiative: 0 },
                  outcome:
                    "Most historians would have predicted this. The Soviet state was never a snake that dies when its head is cut off. The government works from the Volga, the factories in the Urals speed up, and the demand for capitulation is answered, as your staff privately predicted, with silence and then with the winter counter-offensive that was coming anyway. The war continues, now against an enemy that has absorbed the worst single blow Germany could deliver and remained a state.",
                },
              ],
            },
            {
              label: "No demands: consolidate the winter line and let the capture speak militarily",
              advisor: { name: "Bock", position: "The capital has been taken, and asking the enemy to notice louder will not improve the road conditions or the temperature." },
              setFlags: { sovietState: "holds" },
              impact: { manpower: 1, fuel: 0, initiative: 0 },
              next: germanAfterDeclaration(flags),
              outcome:
                "This is a soldier's answer to a political question. Dig in, hold what was taken, and wait for 1942. The state behind the Urals holds, as the consensus always said it would, and the eastern war continues from a forward line history never reached, against an enemy no less determined for the loss of its capital.",
            },
          ],
        };
        },
        get fractureResolution42() {
          return {
          date: "SPRING 1942",
          title: flags.sovietState === "fractured" ? "The Eastern Armistice" : "The Winter Answer",
          historicalRecord: false,
          speculative: flags.sovietState === "fractured",
          situation:
            flags.sovietState === "fractured"
              ? "Speculative, and far beyond anything the evidence supports. Emissaries come through Stockholm with terms from a leadership in Kuibyshev that can no longer hold the Soviet war together. What they offer is an armistice in the east, on a line roughly along the Volga with a reduced Soviet state behind it. It is not a surrender and it is not a peace.\n\nYour staff's annex to the terms says what no one in Berlin will say aloud. An armistice frees the regime to carry out its plans for the East, and its own planning documents spell out what that means, which is dispossession, enslavement and mass death on a continental scale. This is not a happy ending. It moves the catastrophe from the front line to the occupied East."
              : "The demand for capitulation was answered with silence, and then with artillery. The winter counter-offensive from the Kuibyshev government's reserves falls on your forward positions around the captured capital. It is weaker than the historical December blow, the Siberian divisions are in Manchuria, but it is unmistakably the answer to the political question. The state holds, and it is still fighting.",
          choices:
            flags.sovietState === "fractured"
              ? [
                  {
                    label: "Accept the Volga armistice: the eastern war ends on the line where it stands",
                    advisor: { name: "Halder", position: "We have watched this army bleed for a year waiting for a decision. If one is really on offer, take it before winter, while there is still an army to make it stick." },
                    setFlags: { pathVariant: "eastArmistice" },
                    impact: { manpower: 2, fuel: 1, initiative: 0 },
                    next: "volgaAftermath42",
                    outcome:
                      "The armistice is signed on the speculative page it lives on. It ends the shooting war in the east and nothing else. The war against Britain and America goes on, the occupied East passes to a regime whose plans for it are written down and monstrous, and in the New Mexico desert a programme started with Germany in mind runs on to its own timetable. What this command does with an army suddenly freed from a two-front war is the last real question left.",
                  },
                  {
                    label: "Reject the terms: press beyond the Volga for total collapse",
                    advisor: { name: "Jodl", position: "A fractured state can re-set, and half a decision in the east is how this war came to need one." },
                    setFlags: { pathVariant: "eastOverreach" },
                    impact: { manpower: -2, fuel: -2, initiative: 0 },
                    next: germanAfterDeclaration(flags),
                    outcome:
                      "Overreach again, even in this speculative branch. Pressing on past the Volga into a state that is breaking up but still vast gives up a signed line for an endless problem of occupation, across distances that broke the real army when that state was united. The collapse partly reverses under the pressure of invasion, because nothing reunites a breaking state like an enemy refusing its surrender, and the eastern war starts again, deeper and thinner, without the armistice that was briefly and only speculatively within reach.",
                  },
                ]
              : [
                  {
                    label: "Hold the forward line at Moscow through the winter",
                    advisor: { name: "Kluge", position: "It was taken and it is held, and an army that captures a capital and then leaves it has explained something to both sides." },
                    setFlags: { winterCrisis: "holdMoscow" },
                    impact: { manpower: -1, fuel: 0, initiative: 0 },
                    next: germanAfterDeclaration(flags),
                    outcome:
                      "The forward positions hold through a brutal winter against a counteroffensive running on less than its historical strength. The capital stays taken, a fact of enormous symbolic weight and, as the spring assessments will confirm, of strikingly little strategic consequence. The state functions from the Volga; the war continues.",
                  },
                  {
                    label: "Pull back to a prepared winter line west of the city",
                    advisor: { name: "Rundstedt", position: "The city was the prize of 1941 and need not be the graveyard of 1942." },
                    setFlags: { winterCrisis: "withdrawMoscow" },
              favor: 1,
                    impact: { manpower: 1, fuel: 0, initiative: -1 },
                    next: germanAfterDeclaration(flags),
                    outcome:
                      "Moscow, taken at such risk, is given up within weeks because it cannot be supplied through the winter. The same shortages of fuel, rail capacity and winter clothing that stopped Typhoon twenty miles short in the real war now hand the city back. The army comes through the winter in better order for it. Moscow becomes the most dramatic episode of the war and one of the least decisive.",
                  },
                ],
        };
        },
        get volgaAftermath42() {
          return {
          date: "SPRING 1942",
          title: "What an Army Freed From One War Does With the Other",
          historicalRecord: false,
          speculative: true,
          situation:
            "Speculative, for one more page. After this the story returns to the historical record. The eastern war has stopped. What that means, in practical terms this staff has never had to plan for, is a war Reich has fought on two fronts since 1939 suddenly needing to decide what a one-front war is for. The army east of the Volga line is not disbanding (the armistice holds a front, it doesn't dissolve one) but the divisions that spent a year grinding towards Kuibyshev are, for the first time in this war, available for something else. No real command ever had an army like this to move whole, so history never had to ask what it would do with one.",
          choices: [
            {
              label: "Turn the freed divisions west: concentrate everything against Britain and the coming American buildup",
              advisor: { name: "Jodl", position: "The whole war has been fought against two enemies with strength meant for one. For the first time one enemy can be fought with strength meant for two, and what that does should be found out before the Americans finish arming." },
              historical: false,
              setFlags: { volgaAftermath42: "west" },
              favor: -1,
              impact: { manpower: -1, fuel: -1, initiative: 1 },
              next: "END",
              outcome:
                "Speculative. A concentrated build-up in the west, using an army no real Reich ever had free, tests the true strength of the Atlantic Wall against a defender with nothing else to fight. It does not stop the clock running in New Mexico, and it does not un-write what this government's own documents say about the East it now administers rather than fights across. At most it is a longer interval, bought with the one asset this armistice produced, and spent finding out whether a longer interval is worth anything against an enemy with an atomic bomb and the time to finish building it.",
            },
            {
              label: "Hold everything in place: consolidate the diminished war rather than escalate a different one",
              advisor: { name: "Weizsäcker", position: "An armistice is not a victory, and one this speculative survives as long as nobody tests what it is worth. It is better to administer what exists than to risk it finding out." },
              historical: false,
              setFlags: { volgaAftermath42: "hold" },
              favor: 1,
              impact: { manpower: 1, fuel: 0, initiative: -1 },
              next: "END",
              outcome:
                "Consolidating treats the armistice as a pause won against long odds, not a base for a wider war. It does nothing to slow the American atomic programme, and nothing Germany could do would. What it does is keep the army from spending its one real gain on a contest whose end was being decided elsewhere.",
            },
          ],
        };
        },
        get east42Launch() {
          return {
          date: "MAY 1942",
          title: "Barbarossa, One Year Late",
          historicalRecord: false,
          situation:
            "The postponed invasion is ready, better equipped, provisioned for winter and with a year's more production behind it. The Red Army has not wasted the year either. FHO's revised order of battle shows it much deeper than the 1941 estimate, with T-34s and KVs arriving in numbers the 1941 files never showed. Warned by the open German build-up last spring, it no longer keeps its border armies forward in the exposed peacetime positions that made the great encirclements of the real 1941 possible.\n\nThe staff argument of last May has to be settled in the field. Has the year helped the attacker who prepared, or the defender who recovered? More likely the defender, but nothing is certain, and the decision is yours.",
          choices: [
            {
              label: "Launch the 1942 invasion",
              advisor: { name: "Halder", position: "Germany is stronger than it was, though it is no longer certain that this is the right comparison." },
              setFlags: { east42: "launched" },
              impact: { manpower: -2, fuel: -1, initiative: 0 },
              next: "blackMay",
              uncertain: [
                {
                  weight: modWeight(30, meters.fuel),
                  title: "The prepared blow lands",
                  impact: { manpower: -1, fuel: -1, initiative: 0 },
                  outcome:
                    "Better supply and winter kit keep the 1942 offensive together later into the year than the real one managed in 1941. The opening battles are won clearly, if less spectacularly, because an army deployed in depth cannot be encircled at the border. The war in the east has begun all the same, a year late and against a stronger enemy, with the same imbalance of men and factories behind it. From here it moves back towards the course of the real war, without that war's first year of easy victories.",
                },
                {
                  weight: 100 - modWeight(30, meters.fuel),
                  title: "The recovered army holds",
                  impact: { manpower: -3, fuel: -1, initiative: 0 },
                  outcome:
                    "This is far more likely. The Red Army of 1942, deployed in depth, partly re-equipped and warned by a year of open preparations, absorbs the opening blow without the catastrophic encirclements of the real 1941. The invasion grinds forward for weeks, not months, before it stops far short of the Dnieper, and Germany has taken on the whole eastern war without any of its easy opening victories. That settles the staff argument. The year favoured the defender, and decisively.",
                },
              ],
            },
            {
              label: "Refuse the throw: stand the invasion down permanently",
              advisor: { name: "Raeder", position: "A year ago this was a risk, and today it is a gift. Keep the army and let the truce keep Germany." },
              setFlags: { east42: "cancelled", pathVariant: "noBarbarossa" },
              favor: 2,
              impact: { manpower: 1, fuel: 0, initiative: -1 },
              next: "bomberWar43",
              outcome:
                "The invasion force breaks up into garrisons again, and the war becomes the armed truce after all, but a year late, and the year cost a great deal. The Mediterranean opening that Raeder's strategy needed closed while three million men sat in Poland proving nothing. The moment for Gibraltar, Franco's brief uncertainty and the year the British were thin in the desert have all gone. The truce war begins here with the strategic initiative already leaking away west.",
            },
          ],
        };
        },
        get armedTruce41() {
          return {
          date: flags.barbarossa === "delayed2" ? "AUTUMN 1941" : "SUMMER – AUTUMN 1941",
          title: "The Armed Truce",
          historicalRecord: false,
          situation:
            "Speculative from here on. The invasion armies break up into garrisons and the East becomes a frontier, the most closely watched frontier in the world. Your diplomats read relief in Moscow, and suspicion, and faster rearmament. The deliveries continue, because Stalin has every reason to feed a Germany facing west, and behind them Soviet factories that never had to move run at full peacetime pace.\n\nThe war that remains is the one Raeder always wanted and the army never planned for. Britain is unbeaten, America is arming her openly, and for one more season British strength in the Mediterranean is thin enough to challenge. Your economics staff sums it up in one sentence. The Reich is a continental fortress living on its enemy's patience and its neighbour's exports.",
          choices: [
            {
              label: "Commit to the siege of Britain: U-boats, air pressure, and time",
              advisor: { name: "Dönitz", position: "Given the boats that Barbarossa's steel would have eaten, the tonnage war can be shown as it looks when it is funded." },
              setFlags: { truce41: "siege" },
              impact: { manpower: 0, fuel: 0, initiative: 1 },
              next: "pearlHarbor",
              outcome:
                "Speculative, with a real edge. A U-boat arm paid for with the steel the cancelled eastern campaign would have used is much larger than the real one, and 1941–42 in the Atlantic goes that much harder for Britain. The limit is where it always was, because once American shipbuilding gets going it launches more than any likely rate of sinking, but in this war Britain's import crisis runs deeper and longer before it eases.",
            },
            {
              label: "Prepare the Mediterranean strategy: the periphery is now the war",
              advisor: { name: "Raeder", position: "Take Gibraltar, Malta and Suez. Close the sea at both ends and the British Empire becomes two empires, neither of which can reach Germany." },
              setFlags: { truce41: "mediterranean" },
              impact: { manpower: 0, fuel: -1, initiative: 0 },
              next: "pearlHarbor",
              outcome:
                "This is the plan Raeder actually proposed in 1940 and 1941, with the means at last to carry it out. With no eastern front to feed, the Mediterranean can be sent an army instead of a corps. The strategy's known dependencies come with it (Gibraltar needs Franco, who historically refused; the desert needs supply across a sea Malta contests) but for the first time in any timeline, those problems can be attacked with the Wehrmacht's full weight. The season for it is now; windows like this close.",
            },
          ],
        };
        },
        get mediterranean41() {
          return {
          date: "1942",
          title: "The Middle Sea",
          historicalRecord: false,
          situation:
            "With the East quiet, the Mediterranean is the one active front, and for the first time it is supplied as a main effort, which it never was in the real war. The staff sees three possible objectives and is frank about the obstacle to each. Gibraltar would close the western end but needs Spain in the war, and Franco's price goes up every time he is asked. Suez would close the eastern end but has to be reached across a desert, along a supply line that Malta still cuts. And the Atlantic staff keeps repeating that Britain's real lifeline runs round the Cape and across the ocean, where no victory in the Mediterranean can reach it." +
            (flags.usWar === "declared"
              ? " America's entry into the war hangs over every calculation. Time, which was generous in 1941, is now plainly running out."
              : flags.usWar === "withheld"
              ? " The withheld American declaration buys this theatre breathing room. Washington arms Britain but has not yet arrived, and every month of that delay is a month this strategy can use."
              : ""),
          choices: [
            {
              label: "Operation Felix: bring Spain in and take Gibraltar",
              advisor: { name: "Jodl", position: "The Rock falls to siege artillery and mountain corps in a month, as every study agrees, and the only fortification that matters is Franco's signature." },
              setFlags: { med41: "gibraltar" },
              impact: { manpower: -1, fuel: -1, initiative: 1 },
              next: "bomberWar43",
              uncertain: [
                {
                  weight: modWeight(40, meters.fuel),
                  title: "Franco signs",
                  impact: { manpower: -1, fuel: 1, initiative: 1 },
                  next: "iberianQuestion42",
                  outcome:
                    "The disputed diplomacy works. With no eastern war using up German credit, and a Reich that is plainly winning on his border, Franco's price of grain, oil and Morocco is met, and Felix goes ahead much as its planners studied it. Gibraltar falls; the western Mediterranean closes; Malta withers on a cut vine. But the victory has its limits. Britain's Atlantic lifeline never ran through Gibraltar, and what really decides the war, American industry, has not moved at all. What Franco really wants for the signature is its own negotiation, separate from the siege.",
                },
                {
                  weight: 100 - modWeight(40, meters.fuel),
                  title: "Franco waits you out",
                  next: "gibraltarStalled42",
                  impact: { manpower: 0, fuel: 0, initiative: -1 },
                  outcome:
                    "This is the more likely result, and the real one. Franco, whose country is starving and whose coasts lie at the mercy of the Royal Navy, smiles, raises his price and signs nothing. Months of diplomatic capital and staged siege trains are spent on a door that never opens. What that stalled weight does next, rather than sitting idle at the Pyrenees indefinitely, is the next real question.",
                },
              ],
            },
            {
              label: "The Suez axis: an army, not a corps, into North Africa",
              advisor: { name: "Rommel", position: "Every battle fought here was won or lost by a supply column. Give a real army with a real fleet behind it, and Cairo becomes a staging area, not a dream." },
              setFlags: { med41: "suez" },
              impact: { manpower: -1, fuel: -1, initiative: 1 },
              next: "suezHorizon42",
              outcome:
                "Speculative. With several corps in the theatre and enough aircraft to neutralise Malta at last, the 1942 drive does what the real one, run on a shoestring, could not. It reaches Alexandria and the Canal and threatens the oil route to Basra. It is the most complete regional victory Germany wins anywhere, and it changes little. The Empire's shipping goes round the Cape, the American build-up continues untouched, and the Reich has taken a periphery while the industrial and Atlantic centre of the war stays where it was. What to do with the Middle East comes next.",
            },
            {
              label: "Neither: hold the truce lines everywhere and dare the Allies to come to you",
              advisor: { name: "Rundstedt", position: "Europe is held from the Pyrenees to the Bug, and the enemy can study the problem of assaulting it. The study has been made, and the assignment would not be enjoyed." },
              setFlags: { med41: "fortress" },
              impact: { manpower: 1, fuel: 1, initiative: 0 },
              next: "bomberWar43",
              outcome:
                "The pure fortress strategy, with the most strength kept and no initiative at all. Continental Europe under German garrison is a monstrous military problem for any invader, but sitting inside it hands the Western Allies the two wars they most want, the bomber war against your industry and the blockade against your imports. They can step up both indefinitely, and you cannot answer either at a distance. Fortresses do not lose quickly. They also do not win.",
            },
          ],
        };
        },
        get gibraltarStalled42() {
          return {
          date: "MID-1942",
          title: "The Weight That Went to Spain",
          historicalRecord: true,
          situation:
            "The siege trains are staged, the mountain corps is ready, and none of it matters without a Spanish signature that isn't coming. Franco's actual historical calculation hasn't changed just because this Reich looks stronger at his border than the real one did. His country still can't feed itself without grain the Royal Navy could cut off in a season, and a dictator who survived his own civil war by being cautious isn't spending his regime's survival on someone else's war, however well it seems to be going. What this command does with a corps-sized force staged for an operation that isn't happening is now the actual decision.",
          choices: [
            {
              label: "Redirect the staged weight south: feed it into the Suez axis instead",
              advisor: { name: "Rommel", position: "Spain's door is closed and Egypt's is not. Send what waited on the wrong side of the Pyrenees and every division of it will find a use." },
              historical: false,
              setFlags: { gibraltarStalled42: "redirect" },
              favor: 1,
              impact: { manpower: 0, fuel: -1, initiative: 1 },
              next: "bomberWar43",
              outcome:
                "The forces of a stalled Gibraltar operation need not sit idle at the Pyrenees for ever when a desert theatre is short of exactly this kind of reinforcement. Redirecting it costs the time the move takes and gives up Gibraltar without ceremony, but it turns a diplomatic dead end into real strength somewhere the door is open.",
            },
            {
              label: "Keep the pressure staged: Franco's calculation can still change",
              advisor: { name: "Ribbentrop", position: "Franco has not said no but not yet, and a staged corps on his border is the most persuasive diplomatic instrument this office has ever been given, one it intends to keep using." },
              historical: true,
              setFlags: { gibraltarStalled42: "wait" },
              impact: { manpower: 0, fuel: -1, initiative: 0 },
              next: "bomberWar43",
              outcome:
                "What happened. Franco did not change his mind in 1941, in 1942 or at any later point in the war. Pressure was never going to move a man whose caution was the reason he had survived long enough to be pressured. The divisions held ready for Gibraltar stand idle in front of a closed frontier, unavailable to any front that could have used them, and Madrid's answer is the one Franco gave the first time he was asked.",
            },
          ],
        };
        },
        get iberianQuestion42() {
          return {
          date: "LATE 1942",
          title: "Franco's Actual Price",
          historicalRecord: false,
          situation:
            "The siege guns worked; the diplomacy now has to be paid for. Franco's price for Gibraltar was never really grain and oil. Those were the opening terms. What Madrid wants is Morocco's French colonial territory folded into Spain outright, and a formal alliance that ends Spanish neutrality for good rather than the convenient fiction it's been. Granting it buys a fully committed Mediterranean partner. Refusing it risks the one diplomatic success this theatre has produced souring into resentment the moment the siege guns stop being useful leverage.",
          choices: [
            {
              label: "Pay Franco's full price: Morocco, and a real alliance, not a favour owed",
              advisor: { name: "Ribbentrop", position: "He wants an empire, not a thank-you note. Give it, and Spain stops being a neutral to be bribed and becomes an ally to plan around." },
              historical: false,
              setFlags: { iberianQuestion42: "payFull" },
              impact: { manpower: -1, fuel: 1, initiative: 0 },
              next: "bomberWar43",
              outcome:
                "Franco gets his empire and Spain becomes an Axis partner instead of a neutral owed favours. Germany gains the Iberian ports and resources, and the western Mediterranean stays closed by more than the momentum of a siege. It also means a new colonial administration, a new set of French grievances, and a partner whose loyalty was bought with territory and not earned by sharing the risk. That is not the same thing as an alliance.",
            },
            {
              label: "Pay the minimum: grain and oil as promised, decline the territorial ask",
              advisor: { name: "Jodl", position: "A fortress was paid for, not an empire, and handing over Morocco makes an enemy of every French colonial administrator who might otherwise have stayed quiet." },
              setFlags: { iberianQuestion42: "payMinimum" },
              impact: { manpower: 1, fuel: -1, initiative: 0 },
              next: "bomberWar43",
              outcome:
                "Franco gets what was actually promised and nothing more, which spares Vichy's colonial administration a fresh grievance that the real war never had to manage. The relationship cools measurably, the one clean diplomatic win in this whole theatre ages into a transaction rather than a partnership, but the western Mediterranean stays closed on the terms paid for, and no new colonial question opens to complicate it.",
            },
          ],
          };
        },

        get suezHorizon42() {
          return {
          date: "LATE 1942",
          title: "How Far East a Conquered Suez Reaches",
          historicalRecord: false,
          situation:
            "The Canal is held and Alexandria is a port under German administration, and your economic staff have done the one calculation that matters now. None of it feeds the war unless the oil route to Basra is more than a line on a map. Abadan's refinery, on the Persian side of the Gulf, is one of the largest in the world, and it is roughly a thousand kilometres of contested desert and a British-garrisoned Iraq away from a Wehrmacht that has just spent a full campaigning season taking Egypt. The Suez victory bought a position. Whether it gains fuel is a separate and harder question, and your own staff admits that the further this goes, the more it repeats the lesson of the eastern campaign on a small scale. Victory over distance is not victory over supply.",
          choices: [
            {
              label: "Push for Basra and the Persian oil fields: spend the momentum while it exists",
              advisor: { name: "Rommel", position: "More has been taken with less all along. Give the fuel this theatre has finally earned, and the result will show what a supply line does when it is not fed to another front." },
              setFlags: { suezHorizon42: "push" },
              impact: { manpower: -2, fuel: -2, initiative: 0 },
              next: "bomberWar43",
              uncertain: [
                {
                  weight: modWeight(25, meters.fuel),
                  title: "Abadan is reached, briefly",
                  impact: { manpower: -1, fuel: 2, initiative: 0 },
                  outcome:
                    "Speculative, and the most disputed case in the Mediterranean. The drive reaches Abadan before Anglo-Indian reinforcements arrive in strength, and for a season the refinery is a German prize instead of a British one. What that prize is worth is harder to say. The tankers that would carry Persian oil to a Reich still fighting a naval war it cannot win are the same tankers the U-boat arm already cannot spare, and the pipelines to move it overland do not exist and cannot be built under the air attacks a position this exposed invites. A real strategic asset, and one nobody can promise will feed the war effort that took it.",
                },
                {
                  weight: 100 - modWeight(25, meters.fuel),
                  title: "The desert answers the way it usually does",
                  impact: { manpower: -2, fuel: -1, initiative: -1 },
                  outcome:
                    "This is the likelier result, and the theatre's oldest lesson repeated over a greater distance. A thousand kilometres of contested supply line is no easier to hold than the shorter one of the real desert war, and Anglo-Indian forces defending their own approaches to Iraq are closer to their reinforcements than this drive is to its own. The push runs out well short of Basra, in country that burns fuel faster than any convoy can replace it. It is Rommel's old complaint, on the scale his staff warned was coming.",
                },
              ],
            },
            {
              label: "Consolidate at the Canal: Egypt is the prize, and it's a real one without Persia",
              advisor: { name: "Kesselring", position: "The Suez Canal is held, and the fact deserves one full season of enjoyment before it is asked to be the start of a second desert war further from home than the first." },
              setFlags: { suezHorizon42: "consolidate" },
              favor: 1,
              impact: { manpower: 1, fuel: 0, initiative: -1 },
              next: "bomberWar43",
              outcome:
                "The army holds the Canal and the ground already won instead of chasing oil that the logistics staff cannot promise to deliver in usable form. It is a smaller result than Abadan would have been, a fortified outpost and not an answer to the fuel shortage. But it is the version of this victory the Reich can sustain, given how little of a distant conquest it can turn into anything useful at home.",
            },
          ],
        };
        },
        get bomberWar43() {
          return {
          date: "1943",
          title: "The War That Comes Anyway",
          historicalRecord: false,
          situation:
            "The truce has taught its main lesson, as expected. A Germany that attacks no one is still at war with the two powers it cannot reach. " +
            (flags.usWar === "withheld"
              ? "Even with the American declaration withheld into 1942, Washington's entry came (provoked, funded, and inevitable) merely months later than history's version. "
              : "") +
            "The Combined Bomber Offensive builds over the Reich as it did historically, but against a Luftwaffe that is, in this war, larger. No eastern front has been devouring its squadrons. The raids grow anyway; American production makes that argument mathematically. Meanwhile the blockade tightens the squeeze your economists warned of in 1941. The Reich's imports depend on Soviet goodwill, and every quarter the truce holds, Moscow's terms of trade get harder. The fortress is intact, besieged, and being photographed from thirty thousand feet.",
          choices: [
            {
              label: "Fighter-first: turn the Luftwaffe into a defensive weapon and make the sky unaffordable",
              advisor: { name: "Galland", position: "Given the fighters and the fuel, daylight over the Reich becomes a place American crews write home about with dread." },
              setFlags: { bomber43: "fighters" },
              favor: 1,
              impact: { manpower: 1, fuel: 0, initiative: -1 },
              next: "uranverein43",
              outcome:
                "Speculative. Galland's argument is adopted in full. A Luftwaffe built around its fighters, and not diverted to anything else, makes the 1943–44 daylight offensive very expensive, and losses like Schweinfurt's become normal rather than exceptional. The trend still runs one way. The long-range escort fighters arrive, American training replaces losses faster than the German fighters can inflict them, and Germany still loses control of its skies, but months later than it did historically.",
            },
            {
              label: "Retaliate: vengeance weapons and a renewed Blitz against British cities",
              advisor: { name: "Göring", position: "They will stop burning German cities when theirs burn brighter. Terror can be paid back in kind, and Germany should not be the only one paying." },
              setFlags: { bomber43: "retaliation" },
              impact: { manpower: -1, fuel: -1, initiative: 0 },
              next: "uranverein43",
              outcome:
                "Retaliation bombing did not break British production or morale in 1940–41, and it does not now. Every bomber and V-weapon built is a fighter not built, the same trade the real Reich made and lost by. The raids make headlines and cost the air defence of the Reich its margin.",
            },
            {
              label: "Go underground–disperse and harden industry against a bombing war measured in years",
              advisor: { name: "Speer", position: "The factories the enemy can see, he will destroy. The proposal is factories he cannot see." },
              setFlags: { bomber43: "dispersal" },
              impact: { manpower: 0, fuel: 0, initiative: -1 },
              next: "uranverein43",
              outcome:
                "Speculative. The real Reich began this programme in desperation in 1944, and here it begins deliberately and early. Dispersal and hardening blunt the effect of the bombing on production, at a heavy cost in efficiency and strain on transport. Instead industry survives only to be strangled by the blockade. The imports the factories need still come by Soviet rail or not at all, and no tunnel can protect a trade agreement.",
            },
          ],
        };
        },
        get uranverein43() {
          return {
          date: "LATE 1943",
          title: "The Uranium Club",
          historicalRecord: false,
          situation:
            "A funding request from the Reich Research Council reaches the desk, and what it describes needs stating exactly.\n\nThe Uranverein is real, and by this date it is also, in the historical record, effectively finished as a weapons programme. It was reviewed in June 1942, judged unable to produce anything decisive within the likely length of the war, and redirected without fuss towards reactor research at a scale of a few million Reichsmarks. There are structural reasons behind that verdict and none of them are money. Bothe's 1941 graphite measurement was contaminated and wrongly ruled out the moderator the Americans went on to use, committing German work to heavy water and therefore to Vemork, which the Allies have been methodically destroying. No German reactor has gone critical. There is no isotope-separation plant, and there is no design for one at industrial scale.\n\nWhat the submission asks for is the chance to change that with resources this command, uniquely in this war, still has." +
            (flags.bomber43 === "fighters"
              ? " The same reserves that could fund it are the ones currently keeping Galland's fighter arm at strength."
              : ""),
          choices: [
            {
              label: "Fund it at scale: a German Manhattan, whatever it costs the rest of the budget",
              advisor: { name: "Heisenberg", position: "The physics permits a reactor, but the calendar does not permit a weapon. Whoever wants a reactor can have one, and whoever wants a weapon should ask someone willing to promise a year that cannot be delivered." },
              setFlags: { uranverein43: "committed" },
              favor: -1,
              impact: { manpower: -2, fuel: -2, initiative: 1 },
              next: "invasionQuestion44",
              outcome:
                "There is no reward here, and the history does not support inventing one. Money was never the binding constraint on the German programme and pouring it in from late 1943 does not buy back the two years already lost. The separation plants do not exist, the plant to build the plants does not exist, and the moderator error has already routed years of work through a heavy-water supply the Allies are systematically dismantling. What the commitment does buy is real and entirely negative. Skilled labour, precision engineering and transport are pulled out of the armaments economy just when the bombing is testing it hardest. The war gets measurably harder to fight, in exchange for a programme that will still be years from a device when the war ends, by whatever means it ends.",
            },
            {
              label: "Fund the reactor work only: keep the physics alive, spend nothing on a weapon that isn't coming",
              advisor: { name: "Speer", position: "Heisenberg was asked in June what he needed and how long, and the care of his answer on deadlines said everything, because a man who wants a weapons programme does not answer that carefully. Fund the science and arm with what exists." },
              historical: true,
              setFlags: { uranverein43: "reactorOnly" },
              impact: { manpower: 0, fuel: 0, initiative: 0 },
              next: "invasionQuestion44",
              outcome:
                "What happened, and by any measure the right call on the information available. The programme went on at a modest scale as reactor research, first under the Army and then under the Reich Research Council, and never came close to a weapon. Speer's own account has him concluding from the physicists' evasiveness about timelines that there was nothing here to win the war with. The armaments economy keeps the engineers and the machine tools it would otherwise have surrendered, and the Reich's actual defence is built out of things that can be built.",
            },
            {
              label: "Shut it down entirely: release every physicist and every gram of heavy water to conventional work",
              advisor: { name: "Speer", position: "Half a programme pays twice for a thing. Either it wins the war or it is a laboratory, and a laboratory can wait for peace." },
              setFlags: { uranverein43: "shutDown" },
              impact: { manpower: 1, fuel: 0, initiative: 0 },
              next: "invasionQuestion44",
              outcome:
                "This goes further than the real war did, though in the same direction. The real programme was starved of resources, not cancelled, and it cost the war effort very little because it was so small. Closing it outright frees a few skilled men and ends research that a post-war Germany would have wanted, if there is a post-war Germany. The immediate military effect is slight and positive. Nobody in Berlin can know the irony. The programme being shut down was never a threat to anyone, and fear of it was at that moment the strongest spur to the American one.",
            },
          ],
        };
        },
        get invasionQuestion44() {
          return {
          date: "1944",
          title: "The Fortress Tested",
          historicalRecord: false,
          situation:
            "This is the deepest military question of the whole war, and the analysis comes before the choices. About four out of five German soldiers killed in the real war died on the eastern front, which also took most of the Wehrmacht's combat divisions for four straight years. None of that happened here. The army defending France in this war is not the real Westheer, which was worn thin, its best formations bled white in Russia and its replacements boys and convalescents. It's close to the full Wehrmacht, rested, at something near peak strength, with every mobile reserve the East would have consumed still sitting in France, Belgium, and the Reich itself.\n\nSHAEF's planners are not blind to this. Allied intelligence follows the German order of battle as carefully as FHO follows theirs, and it shows a defender two or three times as dense as the real one, with reserves of a kind the real Normandy campaign never had to face. Air reconnaissance over Britain in the spring of 1944 shows the build-up going ahead anyway. An invasion fleet is assembling. Whether it is an attempt or an enormous piece of theatre aimed at pinning German divisions in the West while the real war stays a bombing campaign is the question this command has to answer before the fleet sails, not after.",
          choices: [
            {
              label: "Meet it at the water: full Atlantic Wall doctrine, the intact army forward on every likely beach",
              advisor: { name: "Rommel", position: "For once the request is not to risk everything on the first day, but to use an army large enough that the first day was never going to be the only one that mattered." },
              setFlags: { invasionQuestion44: "waterline" },
              impact: { manpower: -1, fuel: -1, initiative: 0 },
              next: "easternQuestion44",
              uncertain: [
                {
                  weight: modWeight(6, meters.manpower),
                  title: "The narrowest possible case: a real lodgment, briefly",
                  next: "lodgmentReduction44",
                  impact: { manpower: -2, fuel: -1, initiative: -1 },
                  outcome:
                    "This is the least likely outcome of all, and a narrow one. Naval gunfire and complete command of the air still favour any landing enough that a foothold is made, briefly, in one sector. It does not survive contact with what waits behind it, but what 'does not survive' looks like, on the ground, over the days that follow, is the next question.",
                },
                {
                  weight: 100 - modWeight(6, meters.manpower),
                  title: "The overwhelming case: the water line holds",
                  impact: { manpower: 1, fuel: 0, initiative: 1 },
                  outcome:
                    "The balance of forces was always going to produce this. A defence far denser than the real Atlantic Wall meets a landing force built to overcome the real one, not this. The military conclusion is plain. This was very likely never a workable operation in this war, and the fleet's losses confirm it before evening. Continental Europe remains what it was before the attempt, a fortress that no cross-Channel invasion could responsibly try again against a Wehrmacht with nothing else to fight.",
                },
              ],
            },
            {
              label: "Hold the intact army as a mobile reserve: let any lodgment happen, then destroy it inland",
              advisor: { name: "Guderian", position: "Let them spend their navy putting men on a beach that was never going to be held at the waterline anyway. It is better to destroy an army than a landing craft." },
              setFlags: { invasionQuestion44: "reserve" },
              favor: 1,
              impact: { manpower: 1, fuel: 0, initiative: -1 },
              next: "easternQuestion44",
              outcome:
                "This is a doctrine an intact army can afford, which the real Westheer never could. Accept the landing, let it consolidate briefly, then commit the reserves in force the moment the beachhead's supply, not its perimeter, becomes the target. Whether the Allies test this fortress at all is now the more interesting question than whether the test succeeds, and reconnaissance over Britain in the following weeks suggests SHAEF's planners reached the same conclusion this command did, on their side of the same order-of-battle math. The invasion fleet stands down, uncommitted. Continental Europe remains a fortress no cross-Channel invasion has been able to responsibly attempt against an undistracted Wehrmacht.",
            },
          ],
        };
        },
        get lodgmentReduction44() {
          return {
          date: "1944: 72 HOURS LATER",
          title: "What Reduction Actually Looks Like",
          historicalRecord: false,
          situation:
            "The beachhead cannot break out and it cannot hold. Reserves that the real Normandy campaign never had to face have arrived in enough strength to finish it, and what is left to decide is how it ends for the several thousand Allied troops inside the perimeter. They hold a shrinking line with naval gunfire support that can slow the reduction but not reverse it. There is a precedent, and nobody at the conference pretends otherwise. In 1940 it was a British army with its back to the Channel.",
          choices: [
            {
              label: "Press the reduction to unconditional surrender: no evacuation permitted",
              advisor: { name: "the OKW staff", position: "A negotiated withdrawal becomes the story Britain tells about this attempt, and an unconditional end becomes the story Germany tells." },
              setFlags: { lodgmentReduction44: "total" },
              favor: -1,
              impact: { manpower: -1, fuel: 0, initiative: 1 },
              next: "easternQuestion44",
              outcome:
                "The perimeter is pressed in without a pause for talks, and the beachhead ends in mass surrender instead of an evacuation by sea under truce. It is the plainer warning to any planner in London that this coast cannot be tried again. It also costs more lives to prove what the failure at the water's edge had already proved.",
            },
            {
              label: "Allow a negotiated evacuation: let the Royal Navy pull what's left off the beach",
              advisor: { name: "Rommel", position: "They will remember that the landing force was let leave. It is doubtful that this costs anything the historical record had not already decided, and it certainly costs fewer German men to find out." },
              setFlags: { lodgmentReduction44: "evacuation" },
              favor: 1,
              impact: { manpower: 1, fuel: 0, initiative: 0 },
              next: "easternQuestion44",
              outcome:
                "Dunkirk the other way round. There is a pause for talks and an evacuation by sea under truce, and the attempt ends as a lesson taught, not a massacre carried through. The strategic facts are unchanged. The fortress held, the attempt failed, and there will be no second front in the west in this war. But how the end of this failure is told, on both sides of the Channel, matters a good deal.",
            },
          ],
        };
        },
        get easternQuestion44() {
          return {
          date: "1944",
          title: "The Question in the East",
          historicalRecord: false,
          situation:
            "After three years of armed truce, FHO's annual assessment of the Red Army is the most alarming document your staff produces. Untouched by war, Soviet industry has equipped a force larger and better armed than the one Barbarossa was meant to destroy, and it is still growing. The deliveries continue, with a price rise each time, and each one is a reminder of who needs whom.\n\nMost of the evidence says Stalin wants no war with Germany, and that the build-up is deterrence seen from the other side of the wire. A minority of your analysts think he is waiting for a moment of weakness. That is possible but unlikely, and from this side of the border nobody can know. The uncertainty is now the central fact of German strategy.",
          choices: [
            {
              label: "Strike first: launch the eastern war now, before the imbalance grows worse",
              advisor: { name: "Jodl", position: "The assessments worsened with every year of waiting, and no version of 1946 in the folder is better than 1944. That is the entire argument." },
              setFlags: { eastern44: "preempt" },
              impact: { manpower: -2, fuel: -2, initiative: 2 },
              next: "atomicReckoning45",
              outcome:
                "The assessment is grim, and generous at that. Attacking the fully built and fully deployed Red Army of 1944, with no purges behind it, no exposed forward deployment and a superiority in matériel the files of 1941 never imagined, means fighting the eastern war at the greatest possible disadvantage. The front that forms is closer to Warsaw than Smolensk within the year. The only strategic problem this solves is the uncertainty. You now know what the Red Army was for.",
            },
            {
              label: "Fortify and deter: build the eastern wall and hold the truce at gunpoint",
              advisor: { name: "Heinrici", position: "What Stalin intends cannot be known, but his general staff's estimate of the cost can be made so large that intentions stop mattering." },
              setFlags: { eastern44: "deter" },
              impact: { manpower: 1, fuel: 0, initiative: -1 },
              next: "atomicReckoning45",
              // Hidden-information choice: the situation text says outright that whether Stalin
              // actually intends war is "unknowable from your side of the border" — concealRoll
              // keeps that unknowability real for the player too, revealing the true odds only on
              // the OutcomeScreen after the choice resolves.
              concealRoll: true,
              uncertain: [
                {
                  weight: modWeight(80, meters.manpower),
                  title: "The truce holds",
                  impact: { manpower: 1, fuel: 0, initiative: 1 },
                  outcome:
                    "Deterrence holds, and for the reason it usually does, it works because it was never truly being tested, Stalin's buildup insures against you, not towards you, and a hardened border with nothing behind it worth attacking stays quiet. The eastern question settles into a cold and permanent armed standoff, and Germany turns its full attention back to the war it already has, the bombers, the blockade and the year 1945.",
                },
                {
                  weight: 100 - modWeight(80, meters.manpower),
                  title: "The border catches fire",
                  impact: { manpower: -1, fuel: 0, initiative: 0 },
                  outcome:
                    "Against the odds, friction along two thousand kilometres of armed border (a reconnaissance plane shot down, a quarrel over a railway, a local commander acting on his own) grows into an open border war that neither capital planned for this year. It is contained, at cost, along the fortified line built for this; but the truce is dead as a system, the deliveries stop, and the blockade your economists warned about in 1941 is now total.",
                },
              ],
            },
            {
              label: "Pay the price: deepen the economic settlement and buy the truce outright",
              advisor: { name: "Ribbentrop", position: "Moscow sells the means to survive and Berlin sells Moscow time. It is an ugly arrangement between open enemies, and the most stable kind." },
              setFlags: { eastern44: "appease" },
              favor: 2,
              impact: { manpower: 0, fuel: 1, initiative: 0 },
              next: "atomicReckoning45",
              outcome:
                "Speculative. Bigger concessions, including technology transfers, a redrawn Balkan settlement and terms of trade written in Moscow, keep the deliveries coming and the border quiet. The fuel arrives, and nobody can pretend any longer about what it means. The Reich's war economy pays a ransom every year to the power whose army it fears, and that army grows whether the ransom is paid or not.",
            },
          ],
        };
        },
        get atomicReckoning45() {
          return {
          date: "1945",
          title: "The Reckoning",
          historicalRecord: false,
          situation:
            "This long speculation ends at the fact that was always waiting for it. The Manhattan Project ran on its own clock, driven from the beginning by fear of a German bomb, and in this war, with no eastern front bleeding the Reich towards collapse, there is no Allied army in Germany to make the question moot. " +
            (flags.invasionQuestion44 === "waterline"
              ? "Continental Europe is a fortress that has been tested once, at real cost to the force that tried, and found to hold against a Wehrmacht with nothing else to fight. Since then the war has gone back to what it was before the attempt, bombers, blockade and stalemate."
              : "Continental Europe is a fortress no cross-Channel invasion has been able to responsibly attempt against an undistracted Wehrmacht; the war is bombers, blockade, and stalemate.") +
            (flags.bomber43 === "fighters" && (meters.fuel || 0) >= 1
              ? "\n\nOne column of the accounts reads differently in this war. A weapon of this kind is delivered by a single aircraft flying very high, alone, a long way, and the historical delivery problem was solved against a Japan whose fighter defence had effectively ceased to exist by August 1945. The Reich's has not. Galland's arm is intact, jet-equipped at altitude, and sitting under the approach to every target worth using it on."
              : "") +
            "\n\nIn July, in the New Mexico desert, the stalemate ends as a concept. Intelligence fragments (a silence around certain physicists, a signature in Allied signals your cryptographers cannot parse) suggest something has changed in Washington's tone. The ultimatum, when it comes, will demand unconditional surrender, as Casablanca always did. All that is left to decide is what Germany does in the shadow it cannot yet see.",
          choices: [
            {
              label: "Seek terms now: end the war before the new weapon speaks",
              advisor: { name: "Speer", position: "Every report on the German atomic programme has been read, which is how the fear of the enemy's came. A war that cannot be won at any speed should end at the fastest one." },
              setFlags: { atomic45: "terms" },
              favor: 2,
              impact: { manpower: 1, fuel: 0, initiative: 0 },
              next: "END",
              outcome:
                "This is the least catastrophic ending left, and it is still surrender. Since Casablanca the Allies have refused a negotiated peace, so 'terms' means unconditional capitulation with the fortress intact. Occupation, dismantling and the end of the regime come without the last year of fire. This war spared more German lives and cities than the real one did, and it ended in the same place.",
            },
            {
              label: "Fight on: the fortress has withstood everything else",
              advisor: { name: "Keitel", position: "The fortress holds. Whatever new bomb they have built, cities have burned before and the Reich stands, and Germany does not surrender to a rumour." },
              setFlags: { atomic45: "fightOn" },
              impact: { manpower: -2, fuel: 0, initiative: -1 },
              next: "END",
              outcome:
                "The bomb was first conceived as a weapon against Germany, and a Germany still fighting after the summer of 1945 meets it. One city is destroyed, then there is a pause, then another, at the same terrible pace as August 1945 in Japan, until the capitulation. The cost of the fortress strategy falls on German cities, not on concrete.",
            },
            {
              label: "Race for parity: everything into the German atomic programme, and hold out for a balance of terror",
              advisor: { name: "Heisenberg", position: "Years are being asked for and months offered. The funding will be taken, but not responsibility for the calendar." },
              setFlags: { atomic45: "race" },
              impact: { manpower: -1, fuel: -1, initiative: 0 },
              next: "END",
              outcome:
                "The physics and the record agree, and neither is kind. The historical German programme was years behind by 1942 (starved, fragmented, and pointed partly down a dead end) and no 1945 crash effort closes a gap measured in reactor-years and isotope-separation plants that do not exist. The race buys nothing but delay under the bombs, conventional and then otherwise, until the same capitulation arrives with a scientific footnote attached. The balance of terror was never available to the side that started looking last.",
            },
          ].concat([
              {
                label: "Contest the delivery: everything the fighter arm has, held at altitude, for the single aircraft nobody can afford to let through",
                disabledReason: flags.bomber43 === "fighters" && (meters.fuel || 0) >= 2 ? undefined : "Requires a reserved fighter arm and Matériel +2: jets held at altitude need fuel nobody else is getting",
                advisor: { name: "Galland", position: "Two years of being told the jets were bombers have given way to a request that they intercept, at forty thousand feet, one aircraft that cannot be identified in advance, on a day that will not be announced. It is the only mission of the war worth attempting, and one that cannot be planned for." },
                setFlags: { atomic45: "contestDelivery" },
                impact: { manpower: -1, fuel: -3, initiative: -2 },
                next: "END",
                // Hidden-information choice: Galland's own quote says it plainly — "one aeroplane
                // we cannot identify in advance, on a day we will not be told about." concealRoll
                // withholds the odds until the post-hoc reveal on the OutcomeScreen.
                concealRoll: true,
                uncertain: [
                  {
                    weight: modWeight(35, meters.fuel),
                    title: "The window closes",
                    setFlags: { deliveryDelayed45: true },
                    impact: { manpower: -1, fuel: -3, initiative: 3 },
                    outcome:
                      "Contested. The people planning this mission disagreed at the time, so nobody can say what would have happened. Delivering the weapon means one unescorted aircraft at extreme altitude over defended airspace, with no second attempt possible that week. Over Japan in August 1945 that was almost unopposed. Against a jet fighter force held back for this purpose, American planners counted the loss of the aircraft, and of the bomb aboard it, as a real risk. The mission is postponed because of the weather, the lack of escort and an unwillingness to risk one of the very few bombs in existence. The war does not end in August. It runs on into a season nobody in Washington or Berlin had planned for, and the Reich gains months it has done nothing to earn and can do nothing useful with.",
                  },
                  {
                    weight: 100 - modWeight(35, meters.fuel),
                    title: "It gets through",
                    impact: { manpower: -3, fuel: -1, initiative: 0 },
                    outcome:
                      "This is the likelier result, and most studies would back it. Good interceptors do not solve the problem of interception. Knowing when and where does. The mission is flown on a day of the attacker's choosing, at an altitude and on a track the defence cannot pre-position against, and the fighter arm held back for this single purpose spends the war's last months on the ground waiting for a warning that arrives with the flash. After that, events run as they did in the real August 1945, on the same timetable, and the fuel spent holding a reserve for one interception is fuel the fortress had for nothing else.",
                  },
                ],
              },
            ]).concat([
              {
                label: "Disperse everything: evacuate the cities, bury the industry, make the fortress too diffuse for any single weapon to be decisive",
                disabledReason: (meters.manpower || 0) >= 5 && (meters.fuel || 0) >= 3 ? undefined : "Requires Manpower +5, Matériel +3: moving a country needs a country still able to move",
                advisor: { name: "Speer", position: "Aircraft production was moved underground while it was being bombed daily, and the rest can be moved too. What is offered is not a way to win or a way to survive but a way for this to take longer, paid for by people nobody will consult." },
                setFlags: { atomic45: "disperse", dispersedReich45: true },
                favor: 2,
                impact: { manpower: -2, fuel: -3, initiative: -3 },
                next: "END",
                outcome:
                  "The one answer to the weapon that the physics does not immediately refute, and it is not a good one. Dispersal was real German policy under Speer from 1943 onward, and it plainly worked. Armaments output rose under the heaviest bombing of the war. Extended to an entire society by a Reich that, uniquely in this war, still has the reserves to attempt it, it produces a state with no centre left worth destroying with one bomb, and therefore no single moment at which the war visibly ends. What comes next is not victory, and no serious study would call it that. It is a longer war fought in a country deliberately taken apart, ending in the same capitulation later, with the difference paid for by a civilian population dispersed into the countryside ahead of a winter nobody planned rations for. Nobody involved would call it an achievement. It is simply what four years of husbanded surplus turns out to be convertible into.",
              },
            ]),
        };
        },
        get moscowKiev() {
          return {
          date: "AUGUST 1941",
          title: "Moscow or Kiev",
          historicalRecord: true,
          situation:
            {
              full: "Barbarossa launched five weeks late, on 22 June, after the southern flank was secured. Army Group Centre still built real momentum despite the delay. ",
              skip: "Barbarossa launched on the original May timetable, unencumbered by a Balkans campaign, but the British-backed force in Greece was never dealt with, and Ploiești has already taken a probing raid. ",
              minimal: "A limited Balkan effort secured neither aim cleanly. Barbarossa began in early June, still weeks late, with the southern flank only partly settled. ",
            }[flags.balkans] +
            "Army Group Centre stands about two hundred miles from Moscow and is still moving. To the south, Fremde Heere Ost puts the exposed Soviet force around Kiev at between 500,000 and 700,000 men in four to six armies. Air reconnaissance supports the higher figure, but FHO has been badly wrong about Soviet strength, in both directions, all summer.\n\nThe logisticians have their own doubts. Converting the railways to the German gauge is behind every forecast, truck losses are worse than planned, and nobody can promise that the supply system will carry a drive on Moscow and secure the flank at the same time.",
          choices: (() => {
            const base = [
              {
                label: "Press directly for Moscow: exploit the momentum now",
                advisor: { name: "Guderian", position: "Moscow is the head, the heart and the railway junction of everything, and Kiev is a detour dressed as a victory." },
                setFlags: { eastFront: "moscow" },
              favor: 1,
                impact: { manpower: -2, fuel: -1, initiative: 1 },
                next: "exposedFlank",
                outcome:
                  "Guderian argued for this in real time. But it leaves an enemy force of at least half a million men, possibly far more, intact beside your main axis of advance, and the logisticians' warnings were the accurate part of the intelligence picture. German supply was already past what rail-gauge conversion could sustain. There is no documented serious model where this ends well with that flank still live.",
              },
              {
                label: "Divert south: encircle and destroy the Kiev pocket first",
                advisor: { name: "Hitler", position: "The generals understand nothing of the economics of war. The grain of Ukraine and the industry of the Donets are what the war is for." },
                historical: true,
                setFlags: { eastFront: "kiev" },
                impact: { manpower: 3, fuel: 0, initiative: -1 },
                next: "rostov41",
                // Round 26 (item 1). The Kiev encirclement, 23 August to 26 September 1941. Facts checked 2026-10-08
                // (Wikipedia, Battle of Kiev (1941)): Hitler's directive of 21 August sent the 2nd Army and Panzer Group 2
                // south; Guderian crossed the Desna on 26 August at Novgorod-Seversky and had protested at being denied the
                // XLVI Motorized Corps; Kleist's Panzer Group 1 of Army Group South broke out of its bridgehead on the
                // Dnieper in September; the two met south of Lokhvitsa on 16 September, which the older comment on this
                // choice also records; Stalin had refused Zhukov's advice to leave Kiev and withdraw behind the Dnieper, and
                // had dismissed him from the General Staff; Kirponos, who commanded the Southwestern Front, was killed
                // trying to break out; 452,700 Soviet soldiers were trapped at first and only about 15,000 got out by
                // 2 October; the Soviet total was 616,304 killed, missing or captured; Soviet aircraft flew more than
                // 4,000 sorties against Panzer Group 2 between 29 August and 4 September; German supply columns averaged
                // 12 kilometres an hour and fuel was short; heavy rain turned the roads to mud.
                keyBattleSubgame: {
                  id: "kievPocket41",
                  title: "Order of Battle: The Kiev Pocket",
                  flavor:
                    "Hitler's directive of 21 August sends the panzer groups south, away from Moscow, to close a ring behind the Soviet armies at Kiev. Guderian has protested and obeyed. His Panzer Group 2 is coming down from the Desna, and Kleist's Panzer Group 1 is to come up from the Dnieper to meet it, with the infantry armies pressing the Soviet front from the west and the Luftwaffe over all of it. Stalin has refused to let the Southwestern Front withdraw, so the armies are still where they were put. The fuel is short, the rain has turned the roads to mud, and the two spearheads are a long way apart. What's decided here is how the weight is spread between the two pincers, the infantry that has to hold the ring once it is closed, and the aircraft that cover the gap.",
                  categories: [
                    { id: "northPincer", name: "Guderian's Panzer Group 2", meter: "fuel", strand: "steel" },
                    { id: "southPincer", name: "Kleist's Panzer Group 1", meter: "fuel", strand: "oil" },
                    { id: "infantry", name: "Infantry Armies", meter: "manpower" },
                    { id: "air", name: "Luftwaffe Support", meter: "initiative" },
                  ],
                  // The two pincers decide the battle and are equal; the infantry hold what they close; the aircraft least.
                  effectiveness: { northPincer: 2.4, southPincer: 2.4, infantry: 2.0, air: 1.6 },
                  orderOfBattle: {
                    northPincer: {
                      units: [
                        "Panzer Group 2 under Guderian, ordered south from the Desna by Hitler's directive of 21 August",
                        "The 2nd Army (Weichs) on its flank, coming south with it",
                      ],
                      real: "Guderian crossed the Desna on 26 August at Novgorod-Seversky, having argued against the order. His headquarters at Romny was nearly overrun by a Soviet breakout attempt in the middle of September.",
                    },
                    southPincer: {
                      units: [
                        "Panzer Group 1 under Kleist, in its bridgehead on the Dnieper at Kremenchug",
                        "The 17th Army (Stülpnagel) pressing along the river behind it",
                      ],
                      real: "Kleist broke out of the bridgehead and drove north, and his tanks met Guderian's south of Lokhvitsa on 16 September.",
                    },
                    infantry: {
                      units: [
                        "The 6th Army (Reichenau) in front of Kiev",
                        "The infantry corps that were to hold the ring when the panzers had closed it",
                      ],
                      real: "Some 452,700 Soviet soldiers were trapped at first, and only about 15,000 of them got out by 2 October.",
                    },
                    air: {
                      units: [
                        "Luftflotte 4 over the southern front",
                        "The aircraft of Army Group Centre's Luftflotte 2 that supported Panzer Group 2",
                      ],
                      real: "Soviet aircraft flew more than 4,000 sorties against Panzer Group 2 between 29 August and 4 September, and the Luftwaffe was not able to stop them.",
                    },
                  },
                  hardRule: { text: "The directive of 21 August stands as written. No part of the panzer groups is to be held back on the Moscow road, and both of them are to close the ring.", lockApproach: "closeTheRing" },
                  conditions: "The end of a wet summer on the black-earth plain, with roads that turn to mud under the supply columns, which are moving at about twelve kilometres an hour.",
                  terrainModifiers: { northPincer: 0.9, southPincer: 0.9 },
                  terrainNotes: { northPincer: "wheels and tracks in the mud", southPincer: "wheels and tracks in the mud" },
                  attrition: [
                    { category: "northPincer", atLeast: 3, meter: "fuel", delta: -1, reason: "A panzer group at the end of its fuel" },
                    { category: "southPincer", atLeast: 3, meter: "fuel", delta: -1, reason: "A panzer group at the end of its fuel" },
                  ],
                  // Field decision: the days before the two groups met. Facts: the groups met on 16 September; the Soviet
                  // armies then tried to break out through the ring, and Romny was nearly overrun on the 18th and 19th.
                  // The three answers are the real options for the panzer commanders at that point; the payoff against
                  // each Soviet setup is modeled.
                  decisions: [
                    {
                      id: "theLastGap",
                      time: "1430",
                      title: "The last gap",
                      prompt: "The two groups are a day's drive apart, with Soviet armies between them that have been told not to move. Guderian's flank is open to anything that breaks out, and Kleist's tanks are running low on fuel.",
                      options: [
                        {
                          id: "closeAtOnce",
                          name: "Drive both groups together at once",
                          note: "The fastest way to close the ring, and it leaves the flanks open.",
                          bonus: 0,
                          bonusByPosture: { orderToHold: 4, riverLine: -2, reserveOnPsel: 0 },
                          reportLine: "Both panzer groups are ordered to drive straight at each other, and the flanks are left to the infantry.",
                        },
                        {
                          id: "guardTheFlank",
                          name: "Halt the northern group to guard its flank first",
                          note: "Saves the headquarters, and costs a day.",
                          bonus: 0,
                          bonusByPosture: { orderToHold: -2, riverLine: 2, reserveOnPsel: 3 },
                          meters: { initiative: -1 },
                          costReason: "A day lost on the road",
                          reportLine: "The northern group turns to face its flank, and the ring waits a day.",
                        },
                        {
                          id: "infantryInFirst",
                          name: "Send the infantry in to close the gap",
                          note: "The foot divisions are slow, and they spare the tanks' fuel.",
                          bonus: 0,
                          bonusByPosture: { orderToHold: -3, riverLine: 4, reserveOnPsel: -1 },
                          reportLine: "The infantry divisions are ordered forward to take over the gap, and the tanks are held for the last drive.",
                        },
                      ],
                    },
                  ],
                  categoryContext: {
                    northPincer:
                      "Guderian's group is the northern jaw, coming south from the Desna with its flank open and its fuel short. Each commitment here puts more of its tanks and trucks into the drive, and fewer into guarding what it leaves behind.",
                    southPincer:
                      "Kleist's group is the southern jaw, with the Dnieper at its back and a long drive north. Each commitment here puts more of its tanks into getting out of the bridgehead fast and meeting the northern group on time.",
                    infantry:
                      "The infantry armies hold the western face of the pocket and have to hold the ring once it is closed. Each commitment here puts more divisions into the line and onto the roads behind the panzers.",
                    air:
                      "The Luftwaffe covers the gap between the two groups and attacks the columns that try to move. Each commitment here puts more aircraft over the pocket and the roads to it.",
                  },
                  flashups: {
                    northPincer: [
                      "A column of Panzer IIIs crosses the Desna on a bridge the engineers finished an hour before.",
                      "A panzer company halts in a village because its fuel truck is stuck in the mud five miles back.",
                      "The leading tanks of the group go through a Soviet rear area and do not stop.",
                      "A staff officer in a command car looks for the road to Romny.",
                      "A battalion of tanks turns off the road to deal with a Soviet column that has appeared on its flank.",
                    ],
                    southPincer: [
                      "Pioneers finish a pontoon bridge on the Dnieper and the first tanks go over it.",
                      "A panzer division drives north across open wheat fields at its best speed.",
                      "A tank company halts to refuel from cans carried on the back of the tanks.",
                      "The leading tanks come on a Soviet artillery regiment limbered up on the road.",
                      "A panzer regiment reports that the ground ahead is dry, and it is the only report of the day that says so.",
                    ],
                    infantry: [
                      "A division of foot infantry marches east along a road churned up by the tanks that went before.",
                      "Infantry dig in along the line of a stream to face a Soviet attack from inside the pocket.",
                      "A battalion takes the first houses of a village the panzers had bypassed.",
                      "Horse-drawn guns are pulled out of a ditch by their crews.",
                      "A regiment takes over a stretch of the ring from a panzer unit that has been ordered on.",
                    ],
                    air: [
                      "Stukas dive on a Soviet column at a river crossing, and the bridge goes down with it.",
                      "German fighters sweep the road and find Soviet bombers going home.",
                      "A reconnaissance aircraft reports the whole of the Soviet front moving east.",
                      "Bombers attack the railway junctions behind the pocket.",
                      "An airfield is bombed and strafed, and the Luftwaffe loses aircraft on the ground.",
                    ],
                  },
                  reportTimes: { open: "0500", contact: "0700", cats: ["0900", "1130", "1330", "1530"], reserve: "1730", counter: "1930" },
                  idleLines: {
                    northPincer: [
                      "Panzer Group 2 is not pushed. It moves south at the pace its fuel allows.",
                      "No more tanks go into the drive from the north, and the jaw closes slowly.",
                    ],
                    southPincer: [
                      "Panzer Group 1 stays in its bridgehead and the gap stays wide.",
                      "The southern jaw does not close, and the northern group is alone in the field.",
                    ],
                    infantry: [
                      "The infantry are left to follow at their own pace, and the panzers go on without them.",
                      "No more divisions are put into the ring, and it is held by whatever is already in it.",
                    ],
                    air: [
                      "No more aircraft go over the gap, and the roads are open to anyone who can reach them.",
                      "The Luftwaffe flies the missions it already had, and nothing more.",
                    ],
                  },
                  verdicts: ["The Ring Closes at Lokhvitsa", "The Pocket Leaks"],
                  verdictGrades: {
                    clean: "The two groups met on time, the infantry held the ring behind them, and the whole of the Southwestern Front was trapped.",
                    costly: "The ring closes and the pocket is taken, but the panzer groups have burned their fuel and their tanks to do it.",
                    marginal: "The ring is closed late and thin, and many of the Soviet armies get out through it before it holds.",
                    total: "The two groups do not meet in time, and the Soviet armies break out of the gap before it is closed.",
                  },
                  counterattack: {
                    category: "infantry",
                    severity: { orderToHold: 2, riverLine: 0, reserveOnPsel: 1 },
                    warn: {
                      1: "Soviet columns are massing inside the pocket and probing the ring at several points.",
                      2: "The trapped Soviet armies are attacking the ring in mass, and Kirponos's headquarters is among them.",
                    },
                    results: {
                      repulsed: "The breakout is thrown back along the whole of the ring and the pocket stays shut.",
                      heldAtCost: "The ring holds, at a heavy cost in the divisions that hold it.",
                      broke: "The Soviet armies break through the ring at one point, and the road behind the panzers is cut.",
                      gaveGround: "The ring gives way at its thinnest point, and thousands of men go through it.",
                    },
                  },
                },
                // Round 13 (Craig, relaying player feedback): the outcome text described the
                // encirclement as generically "the largest in military history" without naming
                // how it was actually sealed — reading as Army Group Center acting alone, which
                // is only half the pincer. Verified (Wikipedia, Battle of Kiev (1941), 2026-09-24):
                // Kleist's 1st Panzer Group, from Army Group SOUTH, forced a Dnieper crossing near
                // Kremenchuk on 31 August, then drove north; Guderian's 2nd Panzer Group (Army
                // Group Center) pushed south from the Desna the same day, its own headquarters
                // running through Romny by mid-September — nearly overrun by a Soviet breakout
                // attempt on the 18th-19th. The two pincers linked south of Lokhvytsia on 16
                // September, closing the ring. Named here rather than left as the generic
                // "envelopment" the reviewer's feedback flagged.
                outcome:
                  "What happened. The higher intelligence estimate was the closer one. Around 660,000 Soviet troops were killed or captured in the largest encirclement in military history, and Army Group Centre did not do it alone. Guderian's panzers drove south while Kleist's Panzer Group crossed the Dnieper far to the south at Kremenchuk and drove north to meet them. The pincers closed south of Lokhvytsia on 16 September. Two days later a Soviet breakout nearly overran Romny, where Guderian had his headquarters. When Army Group Centre resumed the advance on Moscow in October, Operation Typhoon still failed, stopped by mud, then cold, then fresh reserves that no intelligence estimate had found. Kiev probably did not cost Germany Moscow. Moscow was likely out of reach whatever was decided in August.",
                uncertain: [
                    {
                      weight: modWeight(75, meters.fuel),
                      title: "The ring closes at Lokhvitsa",
                      setFlags: { kievResult: "closed" },
                      impact: { manpower: 3, fuel: 0, initiative: -1 },
                      outcome:
                        "The historical result. Guderian's tanks coming south and Kleist's coming north met south of Lokhvitsa on 16 September, and the ring held. Some 452,700 Soviet soldiers were trapped and only about 15,000 of them were out by 2 October. Over the whole battle 616,304 were killed, missing or captured, and Kirponos was among the dead. It was the largest encirclement in the history of war, and not Army Group Centre's doing alone. But when Army Group Centre resumed towards Moscow in October (Operation Typhoon), it still failed, stopped by mud, then cold, then fresh reserves nobody's intelligence had placed.",
                    },
                    {
                      weight: 100 - modWeight(75, meters.fuel),
                      title: "The pocket leaks",
                      setFlags: { kievResult: "leaked" },
                      impact: { manpower: 1, fuel: -1, initiative: -1 },
                      outcome:
                        "Speculative. The two groups meet a few days late, and the ring is thin where the Soviet breakout strikes it. Kirponos's headquarters and a large part of three armies get out through the gap before the infantry can close it. The prisoners are still counted in the hundreds of thousands, but the Southwestern Front is not destroyed, and the divisions that got away are in front of Army Group South again within a month. The panzer groups' fuel and tanks are spent, as they were historically, and Moscow is as far away as it was.",
                    },
                ],
              },
              {
                label: "Split forces: partial support south, partial momentum towards Moscow",
                advisor: { name: "Bock", position: "If both objectives must be had, neither should be starved entirely, though half a spearhead has never been seen to pierce anything." },
                setFlags: { eastFront: "split" },
                impact: { manpower: -2, fuel: 0, initiative: 0 },
                next: "rostov41",
                outcome:
                  "Weakens both outcomes at once. A partial encirclement lets meaningful Soviet forces escape Kiev intact, trimming the historical prisoner haul by perhaps a third, while diverted panzers dilute whatever chance existed of reaching Moscow before autumn. No real-world staff study favoured this as anything but the worst of both options.",
              },
            ];
            if (flags.sealion === "east" && flags.balkans === "skip") {
              base.push({
                label: "Attempt both: encircle Kiev while sustaining a real secondary thrust on Moscow",
                advisor: { name: "Halder", position: "For once the calendar owes Germany weeks. The debt should be spent now while it exists, because it will not survive the winter." },
                setFlags: { eastFront: "doubleEnvelopment" },
                impact: { manpower: -1, fuel: -2, initiative: 0 },
                next: "doubleEnvelopment",
                outcome:
                  "This can only be reached by saving time twice, by skipping the build-up for Sea Lion in 1940 and the Balkan campaign this spring. Even so, this is speculative. Germany never had the spare supply capacity for a real offensive towards two objectives at this scale, however much time was saved. It's the strongest position Germany ever holds, which is why it is worth seeing where it leads rather than assuming it wins the war.",
              });
            }
            return base;
          })(),
        };
        },
        get doubleEnvelopment() {
          return {
          date: "SEPTEMBER 1941",
          title: "The Double Envelopment",
          historicalRecord: false,
          situation:
            "Time saved by two earlier decisions makes a push in both directions possible, for a while. The army could encircle the exposed armies at Kiev and still keep enough armour forward to fight for the approaches to Moscow before the autumn. The intelligence picture points both ways. The Soviet officer corps is still visibly recovering from the purges of the late 1930s, but FHO admits it has no reliable count of the reserves east of Moscow, and no confirmation of whether Japan's posture frees the Siberian formations for the west. You'd be committing to the largest simultaneous operation of the war on estimates your own intelligence staff won't put confidence intervals on.",
          choices: [
            {
              label: "Commit fully to both objectives at once",
              advisor: { name: "Guderian", position: "The impossible has been handed over together with the fuel to attempt it, and the temptation is not denied." },
              setFlags: { doubleEnvelopment: "committed" },
              impact: { manpower: 1, fuel: 0, initiative: 1 },
              next: "rostov41",
              outcome:
                "This is the best position Germany ever holds in the east, and it is speculative. It is built on two savings of time stacked together, not on a documented near miss. Converting the railway gauge and moving fuel still limit how far any of this force can operate, however much time was saved. The bonus here is real but modest, and Moscow still isn't reachable this year by any serious accounting. The reserves FHO couldn't count were real, and they were coming.",
            },
            {
              label: "Hedge: secure Kiev properly, accept a thinner secondary push",
              advisor: { name: "Bock", position: "Prudence is called for, because the advantage will keep." },
              setFlags: { doubleEnvelopment: "hedged" },
              impact: { manpower: 1, fuel: 0, initiative: -1 },
              next: "rostov41",
              outcome:
                "Playing it safe here just repeats the real sequence of Kiev and then Typhoon almost exactly, whatever time was saved. The lesson is real. Two advantages built up early are only worth having if you are willing to use them boldly later, and half-measures waste them. The advantage, it turns out, does not keep.",
            },
          ],
        };
        },
        get exposedFlank() {
          return {
          date: "AUGUST – SEPTEMBER 1941",
          title: "The Exposed Flank",
          historicalRecord: false,
          situation:
            "Pressing for Moscow left the Kiev force intact, and it hasn't stayed passive. Soviet armies are counterattacking into Army Group Centre's open southern flank and rear-area supply columns, the same columns already strained past their limit. Reports from the flank are fragmentary and contradictory. Some sectors report probing attacks and others assaults by several divisions, and your staff cannot build a clear picture of Soviet intentions from any of it.\n\nThis is speculation and not the historical record, since Germany never chose this course, but the supply figures underneath it are real.",
          choices: [
            {
              label: "Keep pushing for Moscow regardless: treat the flank as a secondary problem",
              advisor: { name: "Guderian", position: "Flank attacks are the price of every deep advance in history, and Moscow pays for them all." },
              setFlags: { winterCrisis: "pushed" },
              impact: { manpower: -1, fuel: -1, initiative: 0 },
              next: "moscowRace41",
              outcome:
                "Speculative. Whatever divisions you detach to guard the flank are not advancing on Moscow, so this does not keep the momentum. It produces a slower advance and an under-strength flank at the same time. Rear-area fuel and ammunition columns become the obvious target for a counterattacking force with nothing else to lose, and German logistics had no slack to absorb that on top of existing strain. The race for the capital is on regardless.",
            },
            {
              label: "Halt the Moscow drive to deal with the flank threat now",
              advisor: { name: "Halder", position: "The Kiev battle is being conducted after all, merely later, under fire, and on the enemy's terms." },
              setFlags: { winterCrisis: "divertedLate" },
              impact: { manpower: -1, fuel: 0, initiative: 0 },
              next: "pearlHarbor",
              outcome:
                "This is effectively the Kiev decision, made late and under fire. Some of the Soviet force is destroyed or scattered, but with less of it trapped than the historical encirclement achieved, since it's had time to disperse and dig in. Moscow's window, already tight, closes further than the five-week Balkans delay alone would have caused.",
            },
            {
              label: "Order a full withdrawal to consolidate a defensible line: abandon the offensive entirely",
              advisor: { name: "Rundstedt", position: "The only sound strategy left this year is one nobody at Rastenburg will say out loud. Stop." },
              setFlags: { winterCrisis: "withdrew", pathVariant: "staticEast" },
              impact: { manpower: 1, fuel: 0, initiative: 0 },
              next: "pearlHarbor",
              outcome:
                "The most cautious option, and one with no real precedent. Hitler would not have authorised a voluntary withdrawal at this stage. It preserves the army largely intact and avoids the flank disaster. But it also rules out everything the real eastern campaign of 1942 and 1943 was built around. With no offensive stance there is no Directive 45, no Case Blue and no Stalingrad. This closes off an entire chapter rather than just changing it.",
            },
          ],
        };
        },
        get moscowRace41() {
          return {
          date: "SEPTEMBER 1941",
          title: "The Race, With the Flank Still Open",
          historicalRecord: false,
          situation:
            "Here the eastern war departs furthest from the record. Germany never left the Kiev force intact while pressing on to Moscow at the same time, and the supply warnings from August have not gone away. But Army Group Centre's spearheads are real, forward, and closer to Moscow than they will ever be again before winter closes the question for everyone. Fremde Heere Ost still cannot build a coherent picture of the Soviet reserves east of the city, and that works both ways. The ignorance that made this drive possible is the same ignorance that could end it.\n\nWhat happens next depends on how much you're willing to spend finding out." +
            (flags.forkMoscowHolds
              ? " Fremde Heere Ost's latest, still-unconfirmed read is that the reserves behind the city are thinner than every earlier estimate assumed, if true, the ignorance this gambit depends on may be working in only one direction this time."
              : ""),
          choices: [
            {
              label: "Commit everything forward: armour, fuel, and air support, all of it, now",
              advisor: { name: "Guderian", position: "This is what was asked for throughout the campaign and refused until a better moment. There will be no better moment, so spend it." },
              setFlags: { moscowRace41: "committed" },
              favor: -1,
              impact: { manpower: -2, fuel: -2, initiative: 1 },
              next: "rostov41",
              uncertain: [
                {
                  // Historical Divergence Mode: the forkMoscowHolds fork doesn't force this
                  // outcome, it makes the existing rare path meaningfully more likely — a real
                  // mechanical stake, not just a flavor swap. See positionLabel's dedicated
                  // title, gated on this SAME outcome plus the fork flag together.
                  weight: modWeight(12, meters.fuel) + (flags.forkMoscowHolds ? 20 : 0),
                  title: "The long shot comes off",
                  impact: { manpower: -1, fuel: -1, initiative: 1 },
                  next: "moscowFalls41",
                  outcome:
                    "Against long odds, it works. Committed early, without the real delay at Kiev, the spearheads reach the outskirts of Moscow before the Siberian divisions FHO never counted can arrive in strength. It is the same destination the Japan-diplomacy path reaches by a completely different, equally improbable road, which is less a coincidence than a fact about how narrow the actual window for this outcome ever was.",
                },
                {
                  weight: 100 - (modWeight(12, meters.fuel) + (flags.forkMoscowHolds ? 20 : 0)),
                  title: "The flank collapses before the centre arrives",
                  impact: { manpower: -3, fuel: -1, initiative: 0 },
                  next: "rostov41",
                  outcome:
                    "Every serious staff study of the scenario comes to this. The exposed flank does not stay quiet while the centre makes its final push. Counterattacking Soviet forces cut into rear-area supply columns already running on fumes, and the spearheads reaching for Moscow arrive weaker and later than the undivided version of this same gambit needed. Typhoon, when it comes, starts from a worse position than the real one, because the diversion to Kiev at least secured the flank it was spent on.",
                },
              ],
            },
            {
              label: "Shore up the flank first, accept the delay: press for Moscow once it's secure",
              advisor: { name: "Halder", position: "An advance that outruns its own security is not an advance but an appointment with the counterattack that has not happened yet." },
              setFlags: { moscowRace41: "secured" },
              favor: 1,
              impact: { manpower: 1, fuel: 0, initiative: -1 },
              next: "rostov41",
              outcome:
                "Securing the flank first is the right military answer to the danger on the flank, and it spends the one thing a drive on Moscow needed most, which was time. The autumn mud and the winter cold do not wait for a secured flank any more than they waited for the real detour to Kiev. What the delay gains in safety it loses in the season.",
            },
          ],
        };
        },
        // Round 13 (Craig, relaying a player review's "railroading" complaint): every path
        // through the German 1941 campaign funneled straight from the August Moscow-or-Kiev fork
        // to December's "Typhoon Stalls" — eight separate `next: "typhoon"` sites, all of them
        // silent on Army Group South's own autumn. Verified (Wikipedia, Battle of Rostov (1941),
        // 2026-09-24): Kleist's 1st Panzer Army took Rostov-on-Don on 21 November; Timoshenko's
        // Southern Front hit its exposed flank on the 27th; Rundstedt ordered a withdrawal to the
        // Mius River rather than risk encirclement, Hitler countermanded it, and when Rundstedt
        // executed the withdrawal anyway, Hitler relieved him on 1 December — one of the war's
        // first dismissals over a retreat. His replacement, Reichenau, confirmed the identical
        // order within days, backed by Halder, and Hitler let it stand. Inserted here as a new
        // predecessor to `typhoon` (all eight sites above now point to this instead), so the
        // German campaign gets a real southern-front beat in the same autumn it forces Moscow's.
        get rostov41() {
          return {
          date: "NOVEMBER 1941",
          title: "The Rostov Crisis",
          historicalRecord: true,
          situation:
            "Nine hundred miles south of the argument still playing out in front of Moscow, Army Group South has just had its worst week of the war. Kleist's 1st Panzer Army took Rostov-on-Don on the 21st, the gateway to the Caucasus oilfields and the largest Soviet city to fall so far. Six days later Timoshenko's Southern Front hit the exposed northern flank of the spearhead with a force Fremde Heere Ost had not placed on its map, and the army that took the city is now at risk of losing it the hard way, by being encircled and not merely pushed out. Kleist is asking permission to fall back to the Mius River, forty miles west, before that stops being a choice available to him." +
            (flags.kievResult === "leaked"
              ? " The Kiev pocket closed late and thin, and the Soviet armies that got out of it are in front of Army Group South again."
              : flags.kievResult === "closed"
              ? " The Kiev pocket closed in the middle of September, and Army Group South has the prisoners to show for it, and has used up the time."
              : "") +
            keyBattleEcho("kievPocket41", flags),
          choices: [
            {
              label: "Authorise the withdrawal: trade Rostov for the army",
              advisor: { name: "Kleist", position: "The city was never the objective that mattered. The army left inside it is." },
              setFlags: { rostov41: "authorized" },
              impact: { manpower: 1, fuel: 0, initiative: 0 },
              next: "typhoon",
              outcome:
                "Not what happened. Hitler's first answer was no. Granting it here, before the argument that historically cost Rundstedt his command even starts, buys the identical retreat four days earlier and without the command crisis attached: 1st Panzer Army disengages in reasonable order, and nobody's career is spent proving what Kleist is already saying for free.",
            },
            {
              label: "Refuse: Rostov holds, no retreat authorised",
              advisor: { name: "Hitler", position: "Ground taken is ground defended, and an army was not sent to the Don to hand the city back on the strength of one bad week." },
              historical: true,
              setFlags: { rostov41: "refused", rundstedtRelieved41: true },
              impact: { manpower: -1, fuel: 0, initiative: -1 },
              next: "typhoon",
              outcome:
                "What happened. The withdrawal was refused, and Rundstedt ordered it anyway on his own authority rather than see the army encircled for the sake of a city. Hitler relieved him on 1 December, one of the first dismissals of the war over a retreat and far from the last. His successor, Reichenau, confirmed the same withdrawal within days, backed by Halder, and Hitler let it stand. Rostov was lost all the same. Refusing cost four days, part of the spearhead's strength and Rundstedt's command, and gained nothing the earlier answer would not have had for free.",
            },
          ],
        };
        },
        get typhoon() {
          return {
          date: "DECEMBER 1941",
          title: "Typhoon Stalls",
          historicalRecord: flags.eastFront === "kiev",
          meanwhile:
            "MEANWHILE AT STAVKA: Zhukov has signed the counteroffensive order. The Siberian divisions your intelligence never counted are detraining west of Moscow tonight, in white winter camouflage your army does not own.",
          situation:
            (flags.eastFront === "split"
              ? "The encirclement at Kiev was only partial. A good share of the Soviet force escaped east, so both the prisoner count and the losses inflicted on Soviet reserves fall well short of the real battle. "
              : "") +
            "German spearheads reach within twenty miles of Moscow, and then a Soviet winter counteroffensive hits, spearheaded by fresh, winter-equipped divisions your intelligence never placed. FHO's order of battle had the Red Army almost out of strategic reserves. Instead, formations brought from Siberia are attacking in a strength that reads like a whole new army.\n\nMeanwhile your own troops have no winter equipment, the campaign was planned to be over by now, and temperature reports from forward units are dropping past what weapons, engines, and men were prepared for.",
          choices: [
            {
              label: "Order an all-out final push for Moscow regardless of season",
              advisor: { name: "Bock", position: "The last battalion will decide it, theirs or ours, and the army is too close to stop being told it was close." },
              historical: true,
              setFlags: { winterCrisis: "push41" },
              impact: { manpower: flags.eastFront === "split" ? -1 : 0, fuel: 0, initiative: 0 },
              next: flags.siberianReserves === "diverted" ? "moscowFalls41" : "pearlHarbor",
              outcome:
                flags.siberianReserves === "diverted"
                  ? "The reserves that stopped this push in the real war were never put on the train. Japan's own decision, taken seven months ago on a diplomatic throw, is about to be felt in front of Moscow's gates."
                  : "Attempted historically into early December before being forced to stop. Tanks froze, men suffered severe frostbite in numbers that rivalled combat losses, and the Soviet counteroffensive of 5 December, built around the reserves FHO said didn't exist, drove Army Group Centre back as much as 150 miles in places.",
            },
            {
              label: "Halt and consolidate defensive lines for winter",
              advisor: { name: "Guderian", position: "The tanks are frozen, the men are in summer coats and the enemy has a new army, and permission is requested to fight the war that exists." },
              setFlags: { winterCrisis: "halt41" },
              favor: 1,
              impact: { manpower: 1, fuel: 0, initiative: 0 },
              next: "pearlHarbor",
              outcome:
                "This is close to what field commanders such as Guderian asked for. In the real war Hitler's 'stand fast' order, given after the first panic, may have prevented a rout. With or without it, an army without winter clothing paid a terrible price. Whatever was decided, the intelligence failure on Soviet reserves was complete, and it should colour how far you trust the next confident estimate you are given.",
            },
            {
              label: "Order a full withdrawal to a shorter, defensible line",
              advisor: { name: "Kluge", position: "A winter withdrawal under pressure is how Grand Armies become memoirs. It will be carried out if ordered, and ordering it is advised against." },
              setFlags: { winterCrisis: "retreat41" },
              impact: { manpower: -1, fuel: 0, initiative: 0 },
              next: "pearlHarbor",
              outcome:
                "Nobody seriously considered this at the time. Hitler would not accept any retreat, and a large voluntary withdrawal in midwinter, under pressure, risked the same collapse on the march that destroyed Napoleon's army in the same country 129 years earlier. An orderly withdrawal is the hardest manoeuvre in war, and it is hardest when it is most needed.",
            },
          ],
        };
        },
        get pearlHarbor() {
          return {
          date: "DECEMBER 11, 1941",
          title: "The American Question",
          historicalRecord: true,
          situation:
            "Four days ago Japan struck Pearl Harbor. The Tripartite Pact is defensive, and Japan attacked, so no treaty obliges Germany to declare war on the United States. But the undeclared naval war in the Atlantic is already being fought. Roosevelt's navy has been escorting convoys and attacking U-boats for months, and an American destroyer has been sunk.\n\nYour intelligence on American capacity is divided. Estimates of how fast American war production could grow run from 'two years before it matters in Europe' to figures your economists will not write down because they look absurd. (The absurd figures were closer to the truth.) Nobody has estimated what would happen in Washington if Germany did not declare war at all.",
          choices: [
            {
              label: "Declare war on the United States: unleash the U-boats now",
              advisor: { name: "Ribbentrop", position: "America is already at war with Germany in everything but ink, and a declaration lets Dönitz's boats feast on an unguarded coast." },
              historical: true,
              setFlags: { usWar: "declared" },
              impact: { manpower: 0, fuel: -2, initiative: 2 },
              next: germanAfterPearlHarbor(flags),
              outcome:
                "What happened, 11 December 1941. The immediate gain was real. The U-boats of Operation Drumbeat found American coastal shipping without escort or convoy, silhouetted against the lights of the seaside towns, in one of the most one-sided stretches of the Atlantic war. The long-term cost was the largest industrial economy on earth formally committed to a Germany-first strategy. The declaration may have been the most consequential decision Hitler took without being forced to. It solved Roosevelt's biggest political problem for him, because American opinion wanted war with Japan and not necessarily with Germany.",
            },
            {
              label: "Withhold the declaration: let Washington choose its own war",
              advisor: { name: "Weizsäcker", position: "Why relieve Roosevelt of his hardest argument? Let him spend a year convincing Ohio that Berlin, not Tokyo, bombed Hawaii." },
              setFlags: { usWar: "withheld" },
              favor: 1,
              impact: { manpower: 0, fuel: 0, initiative: -1 },
              next: germanAfterPearlHarbor(flags),
              outcome:
                "Without the declaration, Roosevelt must spend political capital to bring a Japan-focused public into the European war, and the U-boats stay leashed off the American coast. It delays American weight by months, not years, a real but modest gain bought by giving up the easy tonnage of Drumbeat.",
            },
            {
              label: "No declaration, but quietly authorise unrestricted U-boat attacks on American shipping anyway",
              advisor: { name: "Dönitz", position: "Give the operational order and spare the diplomacy, because tonnage does not read newspapers." },
              setFlags: { usWar: "defacto" },
              impact: { manpower: 0, fuel: 0, initiative: -1 },
              next: germanAfterPearlHarbor(flags),
              outcome:
                "The worst of both worlds, and it's worth seeing why. Sinking American ships without a declaration hands Roosevelt the exact provocation he needs (a formal US declaration follows within weeks, on Washington's terms and timing) while the interval was too short for Drumbeat-scale results. You've bought the full cost of American entry and almost none of the benefit of striking first.",
            },
          ],
        };
        },
        get staticEast() {
          return {
          date: "1942 – 1943",
          title: "A Static Eastern Front",
          historicalRecord: false,
          situation:
            "Withdrawing to consolidate in late 1941 rules out the offensives that followed in the real war. There is no Case Blue, no Stalingrad, and no Kursk as it really happened. The eastern front settles into static attrition rather than offence-then-collapse. That preserves the divisions history spent, and lost, chasing Stalingrad and the Caucasus.\n\nBut it also gives the Soviet Union two years without interference to rebuild for its own great offensives, and your intelligence can only guess at the scale. FHO's estimates of Soviet tank and aircraft production keep being revised upward, and each revision is still too low.",
          choices: [
            {
              label: "Hold the static line: husband all reserves for the coming second front in the west",
              advisor: { name: "Rundstedt", position: "The war will be decided where the Americans land, not where the steppes end, so a west worth defending must be built." },
              setFlags: { preservedReserve: true },
              impact: { manpower: 2, fuel: 1, initiative: -1 },
              next: "atlanticWall43",
              outcome:
                "The army is preserved here as it is nowhere else in the war. No eastern offensive means no offensive losses, and two years of undisturbed rebuilding gives the western front, where the war is eventually decided regardless, a materially stronger defending force than history's version had by June 1944. The price is written in the east. When the Soviet offensive finally comes, it comes against a line that never once disrupted its preparation.",
            },
            {
              label: "Use the quiet years to rebuild for a renewed eastern offensive in 1943",
              advisor: { name: "Manstein", position: "A static front is a loan against the future, with the Soviets collecting the interest, and the choice is to strike again or admit that it never will." },
              setFlags: {},
              impact: { manpower: 0, fuel: -1, initiative: -1 },
              next: "blackMay",
              outcome:
                "Rebuilding costs real time and fuel with nothing to show for it yet, but it does put a rebuilt Wehrmacht back on the offensive footing the historical 1943 Kursk debate assumed, just two years later and without the 1942 losses that historically preceded it.",
            },
          ],
        };
        },
        get atlanticWall43() {
          return {
          date: "1943",
          title: "Building the Western Fortress",
          historicalRecord: false,
          situation:
            "Speculative. Because the army in the east stood on the defensive and kept its strength, the west now has what the real Atlantic Wall never had, reserves in depth behind the concrete." +
            (flags.sealion === "commit"
              ? " Some of that depth is quite literal. The barge yards and the Organisation Todt labour that Sea Lion drew on through 1940 never really stood down, and much of the capacity built for the invasion fleet simply went into bunkers."
              : flags.sealion === "launched"
              ? " None of that depth comes from the failed September crossing. The barges are at the bottom of the Channel, and this fortress is built from scratch, not from salvage."
              : "") +
            "\n\nThe question the real Rommel and Rundstedt fought over arrives early, and with real resources behind it. Where does the strength go? Rommel's doctrine says the invasion must die on the beaches in its first twenty-four hours, before naval gunfire and air supremacy make movement impossible, so push everything forward. Rundstedt's says no wall holds everywhere, so hold a massive central reserve and destroy the landing after it shows its hand. Both doctrines are coherent. Both were historically half-implemented, which served neither.",
          choices: [
            {
              label: "Rommel's way: everything forward, defeat the landing on the sand",
              advisor: { name: "Rommel", position: "The reserves must be committed at the water line from the first hour, because nothing can be moved by day once the Allied air forces are overhead." },
              attested: { by: "Rommel", text: "The first 24 hours of the invasion will be decisive ... for the Allies, as well as Germany, it will be the longest day.", source: "Rommel to Captain Hellmuth Lang, 22 April 1944, as recorded in Cornelius Ryan, The Longest Day (1959)" },
              setFlags: { westDoctrine: "forward" },
              impact: { manpower: -1, fuel: -1, initiative: 0 },
              next: "vWeaponsProduction44",
              outcome:
                "Speculative. This is the doctrine Rommel preached. Forward defence means the landing is fought at its most vulnerable hour, but it also means guessing right about where, because strength placed forward cannot move under Allied air attack. The Fortitude deception now matters more than ever, since strength massed at the wrong beach is strength lost.",
            },
            {
              label: "Rundstedt's way: a powerful central mobile reserve, destroy the beachhead after it forms",
              advisor: { name: "Rundstedt", position: "Concrete does not counterattack. Let them land, let them show where the war is, and destroy it with everything at once." },
              setFlags: { westDoctrine: "reserve" },
              impact: { manpower: 1, fuel: flags.sealion === "commit" ? 1 : 0, initiative: 0 },
              next: "vWeaponsProduction44",
              outcome:
                "Speculative. This is the classic answer, with the known flaw Rommel kept pointing out. A central reserve has to move to matter, and it has to move under an air force that owns every road and bridge in France by day. The reserve arrives. What this doctrine stakes everything on is how much of it arrives, and how late." +
                (flags.sealion === "commit"
                  ? " What the converted barge capacity buys here is real but modest, a reserve that moves on slightly better roads than the real one had."
                  : ""),
            },
          ],
        };
        },
        get herkules42() {
          return {
          date: "SPRING 1942",
          title: "Malta or Egypt",
          historicalRecord: true,
          situation:
            "The Mediterranean supply war has a fulcrum, and it's a small island. British aircraft and submarines based on Malta are sinking a share of Rommel's supply convoys that varies from month to month between tolerable and catastrophic. In the worst months more than a third of everything shipped goes to the bottom. Operation Herkules, a joint German-Italian airborne and amphibious invasion of Malta, is planned and Kesselring is pushing hard for it.\n\nRommel wants the opposite. Tobruk has fallen, the British are reeling, and he believes Egypt and the Suez Canal are open for the taking if he attacks NOW. The airborne arm has not forgotten Crete. The last assault on an island succeeded, but at a cost in casualties that Hitler called unacceptable. Estimates of Malta's garrison run from 25,000 to over 30,000, dug into rock." +
            (flags.crete41 === "assault"
              ? " And Crete hangs over every planning session. The airborne arm that would lead this assault is the one Mercury bled, rebuilt since in name and untested. The Führer's own verdict that the day of the paratrooper is over is the biggest obstacle the plan faces."
              : flags.crete41 === "pass"
              ? " One thing makes this plan stronger than the real one. The airborne corps is intact, because Crete never happened in this war, and neither did the Führer's verdict against airborne operations that followed it."
              : "") +
            (meters.manpower <= -3
              ? " One option is gone before the conference begins. With replacements this thin, the trained paratroops and the assault shipping that Herkules needs no longer exist, and the island cannot be taken with what is left. The argument is now only about Egypt or a defensive line."
              : ""),
          choices: (() => {
            const assaultPossible = meters.manpower > -3;
            const base = [];
            base.push({
              checkLabel: "Manpower",
              disabledReason: assaultPossible ? undefined : "insufficient manpower for the airborne and assault-shipping lift",
              label: "Launch Herkules: take Malta, secure the convoy routes first",
              advisor: { name: "Kesselring", position: "Every ton Rommel will ever burn crosses a sea that Malta commands, and taking the island turns the desert war into sums that can be made to add up." },
              setFlags: { med42: "malta" },
              favor: 1,
              impact: { manpower: -1, fuel: 1, initiative: 0 },
              next: "heydrichReprisals42",
              uncertain: [
                {
                  weight: modWeight(65, meters.fuel),
                  title: "The island falls hard",
                  impact: { manpower: -1, fuel: 1, initiative: 0 },
                  next: "suezOpening42",
                  outcome:
                    "The assault goes the way most historians think it would have. Malta falls, at a cost in paratroops and landing craft that hurts but does not cripple. The convoy war changes completely. Losses on the supply run to North Africa fall to a bearable level for the rest of the campaign, and the fuel shortage that strangled every desert offensive in the real war eases a great deal. Kesselring's figures were right, and now Rommel has to decide what a properly supplied desert war looks like.",
                },
                {
                  weight: 100 - modWeight(65, meters.fuel),
                  title: "A second Crete",
                  impact: { manpower: -2, fuel: 1, initiative: 0 },
                  outcome:
                    "The assault goes badly. The garrison was at the top of the estimates, the rocky ground swallows the airborne drop, and the island falls only after the kind of casualties that ended the celebrations over Crete before they began. The strategic prize is still won and the convoys still get their protected route, but the airborne arm is finished as a strategic force for the rest of the war, and nobody says much about the 'victory'.",
                },
              ],
            });
            base.push({
              label: "Cancel Herkules: back Rommel's dash for Egypt while the British are broken",
              advisor: { name: "Rommel", position: "The enemy is running. Give the fuel earmarked for this island adventure and the Nile can be reached in four weeks." },
              historical: true,
              setFlags: { med42: "egypt" },
              impact: { manpower: -1, fuel: -1, initiative: 1 },
              next: "heydrichReprisals42",
              outcome:
                "After Tobruk fell in June 1942, Rommel's momentum argument won and Herkules was shelved. The pursuit into Egypt was spectacular for weeks, and then supply caught up with it. A 1,500-kilometre supply line from Tripoli, harassed all the way by a Malta still in action, was feeding an army at the very end of its tether. You'll face the consequences of this at El Alamein.",
            });
            base.push({
              label: "Neither: adopt a defensive Mediterranean posture, feed everything to the East",
              advisor: { name: "Halder", position: "The Mediterranean is a theatre for people who have forgotten that the war is in Russia, as it always was." },
              setFlags: { med42: "defensive" },
              impact: { manpower: 1, fuel: 0, initiative: 0 },
              next: "heydrichReprisals42",
              outcome:
                "Mussolini's regime staked its prestige on North Africa, and a visibly abandoned Italian war effort accelerates the Italian collapse you'll be managing in 1943 regardless.",
            });
            return base;
          })(),
        };
        },
        get suezOpening42() {
          return {
          date: "SUMMER 1942",
          title: "A Supplied Desert War",
          historicalRecord: false,
          situation:
            "Malta's fall changes the sums the real desert campaign never got to test. Convoys reach Tripoli and Benghazi at close to full strength for the first time in the war, and Rommel's constant complaint, that he always had almost enough fuel to finish what he started, has an answer he never had. Suez sits ahead, and the argument, unusually, isn't about whether the desert war can be supplied. It's about what to spend the supply on.",
          choices: [
            {
              label: "Drive for Suez immediately: the fuel is here, the British are still reeling from Tobruk",
              advisor: { name: "Rommel", position: "Two years have been spent asking for this much fuel, and this month will not be spent finding a reason to wait for more." },
              historical: false,
              setFlags: { suezOpening42: "drive" },
              impact: { manpower: -1, fuel: -1, initiative: 0 },
              next: "heydrichReprisals42",
              uncertain: [
                {
                  weight: modWeight(45, meters.fuel),
                  title: "The canal comes into range",
                  impact: { manpower: -1, fuel: 0, initiative: 1 },
                  outcome:
                    "This is the most a properly supplied Panzerarmee could hope for. The drive reaches Egypt's interior in strength history's fuel-starved version never had, and Suez itself becomes a live operational question rather than a wartime what-if. It does not end the war, but it is the closest this theatre ever comes to mattering at the war's actual scale.",
                },
                {
                  weight: 100 - modWeight(45, meters.fuel),
                  title: "Alam Halfa holds anyway",
                  impact: { manpower: -2, fuel: -1, initiative: 0 },
                  outcome:
                    "The fuel solved one problem but not the others. British defensive preparations, the reinforcements arriving for Montgomery and the plain geography of the position at Alam Halfa all argued against the desert war ending here, whatever the convoys carried. The real stalemate holds even with the real excuse for it removed, which is awkward for the theory that fuel alone was always the limit of the desert war.",
                },
              ],
            },
            {
              label: "Consolidate first: rebuild Panzerarmee's strength properly before spending this fuel on an offensive",
              advisor: { name: "Kesselring", position: "Never before has there been this much fuel and this little urgency to spend it badly, so the patience the convoys just bought should be used." },
              historical: false,
              setFlags: { suezOpening42: "consolidate" },
              impact: { manpower: 1, fuel: 0, initiative: 0 },
              next: "heydrichReprisals42",
              outcome:
                "Panzerarmee rebuilds to real strength instead of spending its first proper fuel surplus on an immediate attack. By the figures it is the sounder choice, and it is a patience the desert commanders seldom had the fuel for in the real war.",
            },
          ],
          };
        },

        get heydrichReprisals42() {
          return {
          date: "JUNE 1942",
          title: "Lidice",
          historicalRecord: true,
          situation:
            "Reinhard Heydrich (Reich Protector of Bohemia and Moravia, and the administrator who chaired the Wannsee Conference) died on 4 June of wounds from an ambush in Prague by Czechoslovak agents trained and inserted by British intelligence. What has already happened is not for this office to decide. On Hitler's direct order the village of Lidice was surrounded on 10 June, its men shot, its women deported and most of its children sent to their deaths at Chełmno. Ležáky followed days later. Neither village had any confirmed connection to the assassination. The target was never the specific resistance cell, but any population that might be sheltering one. That is settled, and nothing available here changes it. You now have to decide whether maximum, indiscriminate collective terror stays the standing response to resistance across the Protectorate, or whether the occupation's methods narrow from here.",
          choices: [
            {
              label: "Continue the doctrine of maximum collective terror: any resistance act answered with indiscriminate reprisal",
              advisor: { name: "K.H. Frank", position: "Lidice was not proportionate to what one man did, and that was the entire point. A population that fears total collective punishment need not agree to inform, only be afraid enough to stop protecting anyone." },
              historical: true,
              setFlags: { protectorate42: "terror" },
              impact: { manpower: 0, fuel: 0, initiative: 0 },
              next: "caseBlue",
              outcome:
                "In the real war the occupation of the Protectorate went on under a policy of maximum terror until 1945, with more reprisals of the same kind after each later act of resistance. Whether the policy suppressed resistance more than it hardened it is a question the occupation's own intelligence assessments argued both ways at the time, and post-war historians have not settled it either. What is not disputed, and never was, is the scale of what a policy built on that premise produced.",
            },
            {
              label: "Narrow the standing policy: future reprisal targets confirmed networks rather than entire populations",
              advisor: { name: "Daluege", position: "The argument is not made from mercy. It is made because a population with nothing left to lose stops being useful as an intelligence source and becomes a liability that still has to be fed and guarded." },
              setFlags: { protectorate42: "targeted" },
              impact: { manpower: 0, fuel: 0, initiative: 0 },
              next: "caseBlue",
              outcome:
                "This was not the real policy, and from here it departs from it. Future reprisals are limited to networks with some confirmed link to particular acts, instead of whole villages picked almost at random, as Lidice and Ležáky were. It does not undo either village, nothing available to this command does, and it does not end the occupation's brutality, only narrows its aim. There is no assurance in the record, real or projected, that a narrower terror produces less resistance rather than simply a different shape of it.",
            },
          ],
        };
        },
        get caseBlue() {
          return {
          date: "JUNE 1942",
          title: "Case Blue",
          historicalRecord: flags.eastFront !== "moscow",
          meanwhile:
            "MEANWHILE IN MOSCOW: Stavka reads the German build-up in the south and argues about whether it is the real blow or a feint towards Moscow.",
          situation:
            (flags.eastFront === "moscow"
              ? "The exposed-flank crisis of 1941 leaves the Wehrmacht entering the new campaigning season with less in reserve than the historical record shows. "
              : "") +
            "Directive 45 splits the summer offensive between Stalingrad, cutting the Volga supply artery, and the Caucasus oil fields at Maikop, Grozny, and Baku, simultaneously. Fuel is the argument behind all of it. The Reich's synthetic plants and Ploiești together cover present consumption with almost no margin, and every forecast of a longer war shows the line crossing into shortage.\n\nWhat your planners cannot tell you with any confidence is Soviet strength in the south. FHO's estimates of Red Army reserves behind the Don bend have been revised three times this spring, spanning a range of nearly two to one, and after last winter, nobody trusts the low end." +
            (meters.fuel <= -2
              ? " One thing has been settled before the conference opens. The fuel stocks rule out Directive 45 as written, because two diverging axes cannot be supplied at once from reserves this thin. Whatever is attempted this summer will be attempted on one axis."
              : "") +
            (flags.eastFront === "moscow"
              ? " Given how thin the reserve already is, staff officers are, atypically, openly asking whether a major offensive should be attempted at all this year."
              : "") +
            (flags.forkCaucasusThin
              ? " For once FHO's low estimate turns out to be the one to trust. Early interrogations of prisoners suggest the reserves in the Don bend are thinner than even the cautious planners assumed."
              : ""),
          choices: (() => {
            const afterCaseBlue = flags.med42 === "egypt" ? "elAlamein" : "torch42"; // round 25 review: Alamein (from July) before Torch (November)
            const twoAxisPossible = meters.fuel > -2;
            const base = [];
            base.push({
                label: "Pursue both objectives at once, as directed",
                advisor: { name: "Hitler", position: "Without the oil of Maikop and Grozny the war must end, so Germany will have the oil and the city that bears Stalin's name." },
              attested: { by: "Hitler", text: "If I do not get the oil of Maikop and Grozny, then I must end this war.", source: "Hitler to Army Group South staff, Poltava, 1 June 1942, per Joel Hayward, Hitler's Quest for Oil (1995)" },
                historical: true,
                setFlags: { caseBlue: "both" },
                // Open at any fuel level (round 25 review: the record's order is never gated). Short of fuel, the two drives cost a point more of it.
                impact: flags.eastFront === "moscow" ? { manpower: -1, fuel: twoAxisPossible ? -1 : -2, initiative: 0 } : { manpower: 0, fuel: twoAxisPossible ? 0 : -1, initiative: 0 },
                next: afterCaseBlue,
                outcome:
                  flags.eastFront === "moscow"
                    ? "Speculative. German staff officers already called the split of armour and air support between two diverging axes an overextension in the real campaign. Starting from thinner reserves, the same overstretch bites earlier and harder."
                    : "Splitting armour and air support between two diverging axes, the fronts end up hundreds of miles apart, stretched supply and combat power thin on both. German staff officers themselves cited this, after the war, as the critical overextension of the entire eastern campaign. The doubt was settled the wrong way too. Soviet reserves in the south were at the top of every estimate.",
              });
            base.push({
                label: "Concentrate fully on the Caucasus oil fields; hold Stalingrad's flank defensively",
                advisor: { name: "List", position: "The oil is the war and the city is a name on a river, and the army knows which of the two it can burn in its tanks." },
                setFlags: { caseBlue: "caucasus" },
              favor: 1,
                impact: flags.eastFront === "moscow" ? { manpower: -2, fuel: 1, initiative: 0 } : { manpower: 0, fuel: 1, initiative: 0 },
                next: afterCaseBlue,
                outcome:
                  "This deals with the real and worsening fuel shortage at the centre of the whole war economy, the one number in this decision that is not an estimate. But it likely leaves a strong Soviet position on the Volga able to threaten the entire southern front's rear, and if FHO's high-end reserve figures are right, 'defensively holding' that flank is riskier than the plan admits.",
              });
            base.push({
                label: "Concentrate fully on Stalingrad; hold the Caucasus defensively",
                advisor: { name: "Paulus", position: "Cut the Volga and the Caucasus oil cannot move north whether the wells are held or not. One objective, taken properly." },
                setFlags: { caseBlue: "stalingrad" },
              favor: 1,
                impact: flags.eastFront === "moscow" ? { manpower: -1, fuel: 0, initiative: 0 } : { manpower: 0, fuel: 0, initiative: 0 },
                next: afterCaseBlue,
                outcome:
                  "This secures the Volga crossing and the railway junction, but does nothing for the fuel shortage that was the reason for the offensive in the first place. It is a tactical win that leaves the strategic problem untouched. Every month the oil question goes unanswered, the margin for every future operation shrinks.",
              });
            if (meters.fuel >= 2)
              base.push({
                label: "A sequenced offensive: the Caucasus first, then the Volga with the oil already secured",
                advisor: { name: "Manstein", position: "The directive's error is not its ambition but asking one summer to do two things at once. Fuel like this buys what the historical plan never had, an order of operations." },
                setFlags: { caseBlue: "sequenced" },
              favor: 1,
                impact: { manpower: 0, fuel: 1, initiative: 1 },
                next: afterCaseBlue,
                outcome:
                  "Speculative, and possible only because you saved the fuel for it. A campaign in two phases is a luxury the real 1942, running on fumes, could never have planned. Taking the objectives in turn avoids the fatal split of Directive 45 and secures the oil first. The army still ends the year fighting on the Volga against the same deep Soviet reserves, in a better position, later in the year, with the same winter coming.",
              });
            if (flags.eastFront === "moscow" || meters.manpower <= -3) {
              base.push({
                label: "Cancel major offensive operations: hold a defensive line and conserve what's left",
                advisor: { name: "Halder", position: "The army for the plans on this table no longer exists, and someone here should say so before the maps do." },
                setFlags: { caseBlue: "defensive", preservedReserve: true },
              favor: 2,
                impact: { manpower: 1, fuel: 1, initiative: 0 },
                next: "blackMay",
                outcome:
                  "Speculative. Hitler would never have accepted giving up the offensive in 1942, but on its merits, preserving an army already thinned by the previous winter's crisis is what the situation supports best. It also means no Stalingrad pocket ever forms. There is no city to be encircled in if the army never advances on it.",
              });
            }
            return base;
          })(),
        };
        },
        get torch42() {
          return {
          date: "NOVEMBER 1942",
          title: "Torch and the Fleet at Toulon",
          historicalRecord: true,
          situation:
            "Anglo-American forces have landed across French North Africa. Vichy's forces there resist for barely two days before Admiral Darlan arranges a ceasefire and hands the territory to the Allies, a defection that ends the purpose for which Vichy's 'Free Zone' in metropolitan France was created. But one asset is still within reach. The French fleet lies at Toulon, some 200,000 tons of warships including capital ships, at anchor and waiting to see who reaches the harbour first." +
            (flags.forkTorchShift
              ? " The landing convoys themselves reportedly ran days behind their planned schedule (weather, by the same reports) which buys an unexpected few extra days for whatever happens at Toulon."
              : "") +
            (flags.forkCaucasusThin && flags.caseBlue === "both"
              ? " The southern front, for what it's worth this week, is still holding both axes it was never supposed to be able to supply at once. The thinner Soviet reserve FHO flagged in June hasn't yet forced the choice between Stalingrad and the Caucasus that the historical overextension eventually did."
              : ""),
          choices: [
            {
              label: "Occupy all of Vichy France immediately: Case Anton, as planned",
              advisor: { name: "Keitel", position: "The Free Zone served its purpose as a fiction, and the fiction has ended itself." },
              historical: true,
              setFlags: { vichy: "occupied" },
              impact: { manpower: 0, fuel: -1, initiative: 1 },
              next: flags.med42 === "malta" ? "maltaAftermath" : "stalingradPocket",
              outcome:
                "What happened. On 11 November 1942, three days after Torch, German and Italian forces moved into the Free Zone. The move brought about what it was meant to prevent. As German tanks reached the gates of Toulon on 27 November, French crews scuttled the fleet at anchor instead of surrendering it to either side. One of the most decisive self-inflicted losses of the war for the Axis Mediterranean position, and Vichy's occupation gained territory while losing the one asset in it worth having.",
            },
            {
              label: "Race for Toulon first: seize the fleet before it can be scuttled",
              advisor: { name: "Rundstedt", position: "Two hundred thousand tons of warships are deciding for themselves whether to exist tomorrow, and every hour of hesitation is their argument for scuttling." },
              setFlags: { vichy: "toulonRace" },
              impact: { manpower: 0, fuel: 1, initiative: 0 },
              next: flags.med42 === "malta" ? "maltaAftermath" : "stalingradPocket",
              uncertain: [
                {
                  weight: 20,
                  title: "The fleet is seized intact",
                  impact: { manpower: 0, fuel: 2, initiative: 0 },
                  outcome:
                    "Speculative, and the most hopeful case, a real near-miss of history made larger. The armour reaches the harbour before the scuttling charges are finished, and a good part of the fleet, including capital ships, falls into German hands, changing the naval balance in the Mediterranean overnight. The historical attempt was delayed by mere hours; this is what those hours were worth.",
                },
                {
                  weight: 80,
                  title: "The fleet burns anyway",
                  impact: { manpower: 0, fuel: 0, initiative: 0 },
                  outcome:
                    "The real result repeats despite the faster approach. French crews, drilled for exactly this, finish scuttling within minutes of the order, however quickly the tanks arrive. A rehearsed demolition rarely loses a race against speed alone.",
                },
              ],
            },
            {
              label: "Leave the Free Zone nominally Vichy: hold only strategic points, avoid forcing Darlan's hand",
              advisor: { name: "Weizsäcker", position: "Occupying the whole zone leaves Darlan no choice but to burn the fleet, while restraint costs the ore and grain of the south, which may still cost less than the ships." },
              setFlags: { vichy: "restrained" },
              favor: 1,
              impact: { manpower: 1, fuel: -1, initiative: 0 },
              next: flags.med42 === "malta" ? "maltaAftermath" : "stalingradPocket",
              outcome:
                "Speculative. Restraint keeps a diplomatic fiction alive and avoids forcing the scuttling at Toulon, but an unoccupied southern zone becomes a security problem of its own. Less is taken out of southern France, and officials who favour the Allies organise more freely with fewer Germans about, as do the resistance networks, much as the partisan war in Italy will a year from now.",
            },
          ],
        };
        },
        get maltaAftermath() {
          return {
          date: "AUTUMN 1942",
          title: "The Supplied Desert",
          historicalRecord: false,
          situation:
            "Speculative from here on. With Malta taken, the convoy war has been turned round. Rommel's Panzerarmee is receiving fuel and vehicles at rates the historical desert war never saw, and the question the historical record never got to ask arrives on your desk.\n\nEighth Army is digging in at El Alamein behind the same sea-and-depression bottleneck, being rebuilt via the Cape route regardless of anything happening in the Mediterranean, under a new commander who will not move until his superiority is overwhelming. A supplied Rommel is a different animal, but the bottleneck is still a bottleneck, and the British buildup clock still runs.",
          choices: [
            {
              label: "The supplied offensive: break the Alamein position before Montgomery's buildup completes",
              advisor: { name: "Rommel", position: "Two years of this war have been fought on captured petrol and promises. Give one battle with full tanks and see what it was always supposed to look like." },
              setFlags: { maltaPath: "offensive" },
              impact: { manpower: -1, fuel: -1, initiative: 1 },
              next: flags.dunkirkResult === "shattered" && flags.usWar !== "declared" ? "britishCrisis42" : "stalingradPocket",
              outcome:
                "Speculative. With full tanks, Panzerarmee fights Alam Halfa as a battle, not a lunge on empty, and may well break the position before Montgomery's advantage peaks. It would be the best result Germany gets in the desert in the whole war. But with reinforcements coming round the Cape, even a lost Alamein does not end British power in Egypt. It gains the theatre a year, not a decision, and every division winning here is a division the Eastern Front is bleeding without.",
            },
            {
              label: "Hold at Alamein supplied and fortified: make the desert a fortress, not a racetrack",
              advisor: { name: "Kesselring", position: "The island was taken so that this army could stop taking chances, and a supplied defence here costs the British two years and costs Germany almost nothing." },
              setFlags: { maltaPath: "fortress" },
              impact: { manpower: 1, fuel: 0, initiative: -1 },
              next: flags.dunkirkResult === "shattered" && flags.usWar !== "declared" ? "britishCrisis42" : "stalingradPocket",
              outcome:
                "Speculative. A properly supplied defensive line at the best natural bottleneck of the war is truly formidable, and Montgomery's methodical style obliges by taking the time to be overwhelming. The theatre settles down for a year or more at very little cost. It is the cheapest good result of the whole Mediterranean war, bought by an island assault that the real war never attempted.",
            },
          ],
        };
        },
        get britishCrisis42() {
          return {
          date: "AUTUMN 1942",
          title: "The Coalition Question",
          historicalRecord: false,
          speculative: true,
          situation:
            "Two of the least likely turns of the war have already happened. The pocket at Dunkirk was crushed, not evacuated, so Britain lost its field army, and the Mediterranean has been strangled since Malta fell. Historians are close to unanimous that Churchill's position was secure. The war cabinet crisis of May 1940 was the one moment the Halifax faction raised the question of terms, and it ended with negotiation politically dead. Even under this pressure Britain is battered, not broken. The Empire's supplies come round the Cape where no defeat in the Mediterranean can touch them, and America, not yet at war, arms her more heavily every quarter.\n\nA minority of historians argue that the lost army, the strangled sea and another winter of both could revive the faction that asked about terms once before. Everything that follows from that argument is speculation beyond the evidence, and it is marked as such." +
            (flags.hess41 === "embraced"
              ? " There is an awkward precedent already on file, a deputy Führer's unauthorised peace flight that was embraced in public instead of disowned. Whatever this desk proposes now through Stockholm inherits some of that episode's credibility problem before a single word is sent."
              : ""),
          choices: [
            {
              label: "Extend discreet feelers through Stockholm: offer an armistice while the strangle bites",
              advisor: { name: "Weizsäcker", position: "The offer is not defeat but the word pause, at the moment their newspapers have run out of other words, and diplomacy has been built on less." },
              impact: { manpower: 0, fuel: 0, initiative: 1 },
              next: "crisisResolution42",
              uncertain: [
                {
                  weight: modWeight(12, meters.manpower),
                  title: "The coalition cracks",
                  setFlags: { ukTerms: "crisis", speculativePath: true },
                  impact: { manpower: 0, fuel: 1, initiative: 0 },
                  outcome:
                    "Against long odds, the unlikely happens. It is a political outcome that the historical record gives little support for, however much military pressure is applied. A confidence crisis breaks the wartime coalition's unity; a new government, formed around the faction that asked about terms in May 1940, signals through Stockholm that an armistice conversation can occur. It is not a surrender, since Britain is unbeaten at home and unbeatable at sea, but an armistice, a 'pause' with everything still unresolved inside it.",
                },
                {
                  weight: 100 - modWeight(12, meters.manpower),
                  title: "Churchill holds",
                  setFlags: { ukTerms: "refused" },
                  impact: { manpower: 0, fuel: 0, initiative: 0 },
                  outcome:
                    "As most historians would expect, the feelers reach London and die there, like every real one. The coalition's answer to a lost army and a strangled sea is the answer of 1940 with more anger behind it, and the leaked fact of the approach hardens American opinion measurably. The war continues, with the Stockholm channel now burned for any future use.",
                },
              ],
            },
            {
              label: "No feelers: let military pressure alone do whatever talking gets done",
              advisor: { name: "Jodl", position: "Feelers that are refused are called weakness in every capital that hears of them, so the tonnage charts must make the argument or nothing will." },
              impact: { manpower: 0, fuel: 0, initiative: -1 },
              next: "stalingradPocket",
              uncertain: [
                {
                  weight: modWeight(30, meters.fuel),
                  title: "The pressure alone nearly does it",
                  setFlags: { ukTerms: "unsolicited" },
                  impact: { manpower: 0, fuel: 1, initiative: 0 },
                  next: "stalingradPocket",
                  outcome:
                    "No approach is made, and the question comes up anyway. There is no Stockholm channel to point to as proof of German weakness, but the blockade alone brings a harder-line case before the war cabinet and forces the question London avoided when the feelers were made. Formally it goes nowhere, because Churchill's position holds as the historians say it should. Berlin's planners still notice that pressure alone produced what a direct approach did not.",
                },
                {
                  weight: 100 - modWeight(30, meters.fuel),
                  title: "Nothing moves without a political opening",
                  impact: { manpower: 0, fuel: 0, initiative: 0 },
                  next: "stalingradPocket",
                  outcome:
                    "The pressure continues without a political dimension, and the moment, whatever it was or wasn't worth, passes without incident. The eastern war's autumn is waiting regardless, unaffected by a conversation that never happened.",
                },
              ],
            },
          ],
        };
        },
        get crisisResolution42() {
          return {
          date: "WINTER 1942",
          title: flags.ukTerms === "crisis" ? "The Western Armistice" : "The Answer From London",
          historicalRecord: false,
          speculative: flags.ukTerms === "crisis",
          situation:
            flags.ukTerms === "crisis"
              ? "Speculative, and beyond what the evidence supports. Historians agree that no military pressure produced a British government willing to sign anything. Even so, armistice terms are drafted for Stockholm. They propose an end to the fighting in the west and no occupation of Britain, which nobody could enforce anyway, and they leave the colonial and naval questions to a conference that both sides privately expect never to meet.\n\nYour staff's annex again says what no celebration will read aloud. An armistice in the west leaves the regime ruling occupied Europe, with everything its own documents say that means, while America, never attacked and now openly hostile, speeds up a weapons programme that began with Germany as its target. This is not a peace. It is an interval, and the time is running out."
              : "The feelers were made, refused, and, worse, published. Washington's rearmament debate shortens by months; London's coalition closes ranks around the refusal. The war continues with the political option not merely closed but seen to be closed.",
          choices:
            flags.ukTerms === "crisis"
              ? [
                  {
                    label: "Sign the armistice: the western war stops on the line where it stands",
                    advisor: { name: "Weizsäcker", position: "Sign it before someone in either capital thinks a week longer about what it does not say." },
                    setFlags: { pathVariant: "armisticeWest" },
                    impact: { manpower: 1, fuel: 1, initiative: 0 },
                    next: "westArmisticeAftermath42",
                    outcome:
                      "Signed, on the speculative page it lives on. The shooting in the west stops; nothing else does. The eastern war, already burning, continues alone; occupied Europe remains occupied by a regime whose intentions are documented and monstrous; and the American programme that will end every version of this war that lasts long enough runs on, now against a Germany that has handed it undivided attention. What this command does with a war suddenly halved is the last real question left.",
                  },
                  {
                    label: "Escalate the terms: demand naval limits and colonial concessions while London is weak",
                    advisor: { name: "Ribbentrop", position: "They came to the table, and tables are where things are taken." },
                    setFlags: { ukTerms: "overreached" },
                    impact: { manpower: 0, fuel: -1, initiative: 0 },
                    next: "stalingradPocket",
                    outcome:
                      "It is the oldest pattern of the war in a new setting. The crisis government's whole fragile mandate was 'an honourable pause', and demands that make the pause look like defeat bring it down overnight. The coalition re-forms around resistance, the armistice window shuts, and the approach's only lasting product is a harder Britain and a faster America.",
                  },
                ]
              : [
                  {
                    label: "Return to the war in silence: no comment, no attempt to spin the leak",
                    advisor: { name: "Halder", position: "The east did not pause while we argued, and it never does. Say nothing further and let the silence be the only dignity left in it." },
                    setFlags: { feelers42Outcome: "silent" },
                    impact: { manpower: 0, fuel: 0, initiative: -1 },
                    next: "stalingradPocket",
                    uncertain: [
                      {
                        weight: 70,
                        title: "The silence reads as discipline",
                        impact: { manpower: 0, fuel: 0, initiative: 0 },
                        outcome:
                          "Berlin says nothing more, and nothing more needs saying. A regime that does not dignify a refused approach with comment looks, to the home front and to neutral observers alike, like one still confident of its position. The autumn's eastern crisis is waiting regardless, but at least this quarter's silence cost nothing and bought a measure of the composure a war this long increasingly can't take for granted.",
                      },
                      {
                        weight: 30,
                        title: "The silence reads as nothing happened at all",
                        impact: { manpower: 0, fuel: 0, initiative: 0 },
                        outcome:
                          "The restraint meant to look like dignity mostly looks like absence. With nothing said for or against it, the Stockholm story fades within weeks, forgotten by a public that never heard Berlin's side and ignored by a home front given nothing to feel resolute about. The autumn's eastern crisis is waiting regardless, and this quarter leaves no mark on anything.",
                      },
                    ],
                  },
                  {
                    label: "Turn the refusal into propaganda: frame London's answer as proof the enemy wants annihilation, not peace",
                    advisor: { name: "Goebbels", position: "They were offered an end and chose more war, and every home front needs to hear that, in those words, before winter." },
                    setFlags: { feelers42Outcome: "propaganda" },
                    favor: 1,
                    impact: { manpower: 0, fuel: 0, initiative: 1 },
                    next: "stalingradPocket",
                    outcome: "At home the story becomes the refusal, not the approach. A war-weary home front is told the enemy chose annihilation over terms, which buys a season of resolve at the cost of a claim that is easily checked, and easily disbelieved once the war goes on going badly. The autumn's crisis in the east does not wait for the propaganda office to finish.",
                  },
                ],
        };
        },
        get westArmisticeAftermath42() {
          return {
          date: "WINTER 1942",
          title: "A War Suddenly Halved",
          historicalRecord: false,
          speculative: true,
          situation:
            "Speculative, for one more page. After this the story returns to the historical record. Six years of preparing for a two-front war, and this staff has never once had to plan what to do with a one-front one. The Royal Navy no longer needs answering; the Channel no longer needs defending; the divisions that garrisoned an invasion nobody was going to attempt are, for the first time in this war, free. The eastern war (the one this armistice didn't touch, the one still consuming men and fuel at the historical rate against a state that has absorbed everything and remained a state) is still there, still burning, still asking for what this freed strength could now provide. History never had to ask what a command would do with an army like this, because no real command ever had one.",
          choices: [
            {
              label: "Turn the freed divisions east: commit fully to finishing the eastern war outright",
              advisor: { name: "Halder", position: "The whole war has been fought on two fronts with strength meant for one and a half. For the first time there is strength meant for two aimed at a war still fought with one, and what that changes should be found out before the answer expires." },
              historical: false,
              setFlags: { westArmisticeAftermath42: "east" },
              favor: -1,
              impact: { manpower: -2, fuel: 0, initiative: 1 },
              next: "END",
              outcome:
                "For the first time an army the real Reich never had to spare goes east, and a fully reinforced front tests how much the government in Kuibyshev can really take, with the kind of concentration a war on two fronts never allowed. It does not undo what was conceded in the west to get here, and it does not stop the work in New Mexico. The most the reinforcement can give is a harder war in the east, not a won one, fought by a Reich that has spent its one western peace finding out whether the second front was ever really the problem.",
            },
            {
              label: "Hold the freed strength in reserve: consolidate the western peace instead of risking it in the east",
              advisor: { name: "Weizsäcker", position: "An armistice is not a victory, and one this speculative survives as long as nobody spends the peace testing what else it can buy. It is better to administer what exists than to risk it on a front it was never meant to help." },
              historical: false,
              setFlags: { westArmisticeAftermath42: "hold" },
              favor: 1,
              impact: { manpower: 1, fuel: 1, initiative: -1 },
              next: "END",
              outcome:
                "The numbers favour this choice. Keeping the freed strength in reserve treats the armistice in the west as what it is, a pause reached only after several unlikely breaks went Germany's way, and not a fund to spend on the one front still burning. The war in the east goes on as it did historically, with no help from a peace that was never made for its sake. What consolidation keeps is the one unusual thing this command achieved, a peace in the west, instead of risking it to find out whether a harder eastern war was worth it.",
            },
          ],
        };
        },
        get elAlamein() {
          return {
          date: "JULY – NOVEMBER 1942",
          title: "The End of the Tether",
          historicalRecord: true,
          situation:
            "Rommel's pursuit has reached El Alamein, sixty miles from Alexandria, and stopped. The position ahead is the one bottleneck in the whole desert, with the sea on one flank, the impassable Qattara Depression on the other, and no room for the sweeping manoeuvres that won every earlier battle.\n\nBehind you, supply is what the Malta decision made it. The convoys are losing tonnage at rates your quartermasters call 'unsustainable within weeks', fuel deliveries cover a fraction of what is used, and the captured British stocks that really fuelled the pursuit are running out. British reinforcement convoys are arriving via the Cape route in strength estimated anywhere from 'replacement level' to 'a wholly rebuilt army,' and a new British commander is reportedly refusing to attack until his buildup is overwhelming.",
          choices: [
            {
              label: "One more push: break through to Alexandria before the British rebuild",
              advisor: { name: "Rommel", position: "The army is sixty miles from ending the desert war forever, and armies this close to Alexandria do not turn around and call it wisdom." },
              historical: true,
              setFlags: { alamein: "push" },
              impact: { manpower: -1, fuel: -1, initiative: 0 },
              next: "torch42",
              outcome:
                "Close to what happened, in stages. Alam Halfa came in September, then a grinding defence until Montgomery's October offensive broke the position. The supply estimates proved right. Panzerarmee Afrika attacked prepared defences on fumes, and the higher estimates of British reinforcement were correct. The retreat that followed ran two thousand kilometres and hardly stopped until Tunisia, where the army was lost entirely in May 1943. A quarter of a million Axis prisoners were taken there, a second Stalingrad that history remembers less.",
              // Key Battle Subgame, battle #4 (round 15). Dev build only, same
              // KEY_BATTLE_SUBGAME_ENABLED-gated spread as Omaha/Stalingrad — shipped builds keep
              // this choice exactly as it already was (deterministic, straight to
              // stalingradPocket). Models the actual push, the Battle of Alam Halfa (30 August –
              // 5 September 1942) — the "in stages" the outcome text above already gestures at.
              // All facts verified 2026-09-24/25 (Wikipedia: Battle of Alam el Halfa,
              // Fliegerführer Afrika; historyofwar.org: Battle of Alam Halfa): Rommel's own
              // after-action message cited "lack of fuel, Allied air superiority and the loss of
              // surprise" for calling it off on 2 September — the same three pressures this
              // subgame's categories and postures are built around. Order of battle: 93 Panzer
              // III, 73 Panzer III Special (long 50mm), 10 Panzer IV, 27 Panzer IV Special (long
              // 75mm) in the two panzer divisions, 243 mostly-obsolete tanks in the two Italian
              // armoured divisions, 298 Luftwaffe + 460 Italian aircraft against a Desert Air
              // Force that flew 167 bomber and 501 fighter sorties on 2 September alone.
              concealRoll: true,
              ...(KEY_BATTLE_SUBGAME_ENABLED
                ? {
                    keyBattleSubgame: {
                      id: "elAlamein",
                      title: "Order of Battle: The Push to Alam Halfa",
                      flavor:
                        "Sixty miles from Alexandria, this is the ground that decides it. The sea is on one flank and the Qattara Depression on the other, and there is no room to go round the British line as every earlier battle in this desert allowed. The plan is a night march south around the minefields, then a hard turn north behind the Alam Halfa ridge before the sun comes up and the Desert Air Force owns the sky over open ground. Every vehicle in this army is already running on requisitioned and captured fuel that is not being replaced as fast as it burns. The staff has to decide how much of what is left drives, how much walks, what the Luftwaffe can put over the column, and how much is held back instead of being spent finding the gap.",
                      effectiveness: { divisions: 2.0, armour: 2.4, air: 1.4, supply: 2.8 },
                      orderOfBattle: {
                        divisions: {
                          units: [
                            "The Italian infantry corps under Navarini, holding the line the panzers cleared",
                            "The German 90th Light Division and the 164th Infantry Division",
                          ],
                          real: "The infantry's task was to hold the northern line while the mobile forces made the southern sweep.",
                        },
                        armour: {
                          units: [
                            "The Afrika Korps: 15th and 21st Panzer Divisions",
                            "The Italian XX Motorised Corps: the Ariete and Littorio armoured divisions",
                          ],
                          real: "The minefields proved deep. General von Bismarck of 21st Panzer was killed and General Nehring wounded, and the Axis forces turned north earlier than planned because of delays, heavy fuel use over bad going, and the fuel shortage.",
                        },
                        air: {
                          units: [
                            "Fliegerführer Afrika (Seidemann) and Italian air units",
                            "Against the Desert Air Force, which bombed the columns by day and by night",
                          ],
                          real: "Albacores and Wellingtons bombed the columns through the night of 31 August and 1 September.",
                        },
                        supply: {
                          units: [
                            "The tankers the Italian navy promised for the offensive",
                            "Fuel captured and requisitioned in the desert",
                          ],
                          real: "More than half of the supply ships sank, and only 1,500 tons of fuel arrived of the 6,000 requested.",
                        },
                      },
                      // Round 23: orders from above in the campaign's hard mode (modeled, not documented).
                      hardRule: { text: "Rome and OKW have promised fuel for one push only, so the fast approach is ordered.", lockApproach: "raceTheDawn" },
                      // Round 22. Verified 2026-10-05 (Wikipedia, Battle of Alam el Halfa): the minefields proved deep, the
                      // axis forces turned north earlier than planned because of delays, heavy consumption over bad
                      // going and fuel, 22nd Armoured Brigade (Grants and light tanks) was dug in on the ridge, and the
                      // Desert Air Force bombed the columns by night and by day. The three answers are the options at the
                      // turn; their payoffs against each British posture are modeled.
                      conditions: "Sixty miles from Alexandria, with the sea on one flank and the Qattara Depression on the other, soft going south of the British minefields, and the Desert Air Force overhead.",
                      terrainModifiers: { supply: 0.85, armour: 0.9 },
                      terrainNotes: { supply: "fuel burned on soft sand and detours", armour: "deep minefields and bad going" },
                      decisions: [
                        {
                          id: "theTurnNorth",
                          time: "1130",
                          title: "The turn north",
                          prompt: "The night march has cost more time and fuel than the plan allowed. The minefields were deep, the going is bad, and the British are hitting the column from the air. The wheel north towards the Alam Halfa ridge was to come further east. It has to be decided now where it comes.",
                          options: [
                            {
                              id: "turnNow",
                              name: "Turn north at once, towards the Alam Halfa ridge",
                              note: "Save fuel and time, and meet whatever is on the ridge.",
                              bonus: 0,
                              bonusByPosture: {deepMinefields: 3, hullDownLine: -4},
                              reportLine: "The column wheels north, short of the planned line, towards the Alam Halfa ridge.",
                            },
                            {
                              id: "sweepWide",
                              name: "Continue the wide sweep to the east before turning",
                              note: "As planned, and with fuel that is running short.",
                              bonus: 0,
                              bonusByPosture: {hullDownLine: 3, deepMinefields: -4, airSuperiority: -2},
                              reportLine: "The column holds its course east, further around the British line, before it turns.",
                            },
                            {
                              id: "haltForFuel",
                              name: "Halt, and call for fuel and fighters",
                              note: "Costs Matériel, and gives the British time.",
                              bonus: 0,
                              bonusByPosture: {airSuperiority: 3, hullDownLine: 1},
                              meters: {fuel: -1},
                              costReason: "A halt in the open for fuel and air cover",
                              reportLine: "The column halts in the open, calling for fuel and for fighters over the desert.",
                            },
                          ],
                        },
                      ],
                      categoryContext: {
                        divisions:
                          "Six divisions against their four sounds like advantage, until you count the Italian infantry formations lacking transport for a night march this fast. Navarini's corps can hold whatever the armour takes, provided it arrives in time to hold it.",
                        armour:
                          "Two hundred gun-armed tanks across both panzer divisions, including twenty-seven of the new long-barreled Panzer IV. Von Vaerst notes that the 75mm can open fire at ranges the British cannot yet answer, if the tanks themselves keep running.",
                        air:
                          "Two hundred ninety-eight Luftwaffe sorties possible, four hundred sixty more from the Italians, ranged against the Desert Air Force that has owned the sky since Gazala. Seidemann takes command of Fliegerführer Afrika this morning, the same morning the attack begins. A new commander inheriting a battle he didn't plan for, without promise he can hold it.",
                        supply:
                          "The quartermasters delivered half of what was requested. Whatever fuel sits in the tanks now is all this army has for the entire operation. Around minefields, each mile adds distance that won't be recovered from a depot that's already spread thin.",
                      },
                      flashups: {
                        divisions: [
                          "An Italian infantry column force-marches to keep the night schedule.",
                          "A motorised company stops to help tow a truck stuck to its axles in soft sand.",
                          "The line infantry digs in on ground the tanks have already crossed.",
                          "A forward company reports contact with a position that wasn't on the map.",
                          "Stragglers from a scattered platoon catch up with the column at first light.",
                        ],
                        armour: [
                          "The panzer spearhead probes the minefield's edge, looking for a lane already cleared.",
                          "A long-barreled Panzer IV opens fire at a range that catches the defenders off guard.",
                          "A tank runs dry short of the ridge and is left where it stopped.",
                          "The column loses an hour finding a way around ground that shouldn't have been mined.",
                          "Two tanks brew up in quick succession crossing the same stretch of open sand.",
                        ],
                        air: [
                          "A flight of Stukas works over the ridge ahead of the advance.",
                          "Fairey Albacores drop flares over the column, turning night into a lit target.",
                          "A dogfight breaks up high overhead without either side losing the sky.",
                          "Wellingtons work the column by the light the flares left behind.",
                          "Flak claims one of the escorting fighters on a low pass.",
                        ],
                        supply: [
                          "A fuel truck is drained into the tanks still capable of moving forward.",
                          "An ammunition column falls behind the pace the armour is setting.",
                          "Engineers lift a string of mines from a lane the column needs by dawn.",
                          "A water ration is cut in half for the men on the column's tail.",
                          "A quartermaster reports the reserve dump is already thinner than briefed.",
                        ],
                      },
                      reportTimes: { open: "1900", contact: "2130", cats: ["0100", "0430", "0730", "1000"], reserve: "1300", counter: "1500" },
                      idleLines: {
                        divisions: [
                          "The infantry corps stays on its start line. Nothing is following the armour forward.",
                          "No infantry moves up behind the spearhead. Whatever it takes, it holds alone.",
                        ],
                        armour: [
                          "The panzer reserve sits fuelled and idle behind the line. Nothing is finding the gap.",
                          "No armoured thrust goes forward. The night march has nothing leading it.",
                        ],
                        air: [
                          "Nothing flies over the column. Whatever finds it in the open finds it alone.",
                          "The airfields behind the line stay quiet through the advance.",
                        ],
                        supply: [
                          "Nothing extra is loaded before the march. The column carries only what it already had.",
                          "The reserve dump stays put, untouched, behind a line that needed it forward.",
                        ],
                      },
                      verdicts: ["The Ridge Falls", "The Attack Runs Dry"],
                      verdictGrades: {
                        clean: "Every arm reached the ridge together, and the line in front of it simply wasn't strong enough to hold.",
                        costly: "The ridge falls, but the fuel and the daylight it cost to take it are gone for good.",
                        marginal: "The column stalls short of the ridge. The plan held together; the ground and the clock didn't.",
                        total: "The column doesn't stall so much as burn out in the open, in full view of the Desert Air Force.",
                      },
                      counterattack: {
                        category: "armour",
                        severity: { deepMinefields: 1, airSuperiority: 1, hullDownLine: 2 },
                        warn: {
                          1: "British armour is massing behind the ridge, waiting rather than manoeuvring.",
                          2: "The whole of the ridge's dug-in armour and anti-tank line is waiting behind hull-down positions for the panzers to close the range.",
                        },
                        results: {
                          repulsed: "The panzer screen answers the fire and holds its ground; the ridge stays contested.",
                          heldAtCost: "The armour holds the ground it's on, barely, and half the tanks that held it won't move again today.",
                          broke: "The dug-in guns break the panzer spearhead before it ever closes the range.",
                          gaveGround: "The armour pulls back off the ridge's open ground rather than fight the gun line at close range.",
                        },
                      },
                    },
                    uncertain: [
                      {
                        // Slightly under a coin flip, matching Rommel's own after-action
                        // reasoning (fuel, air superiority, lost surprise) rather than the node's
                        // own "essentially what happened" framing a plain failure — the subgame
                        // exists to let a well-run plan beat those odds the way the historical
                        // attempt, with its accurate British estimates, could not.
                        weight: modWeight(45, meters.fuel),
                        title: "The Panzers Break the Ridge",
                        setFlags: { alameinPush: "breakthrough" },
                        impact: { manpower: 1, fuel: 0, initiative: 1 },
                        outcome:
                          "This is what Rommel's own plan called for, and what the real attempt, running on fumes against accurate British estimates, could not deliver. The ridge falls before the build-up Montgomery was counting on is complete. Sixty miles from Alexandria becomes the turning point of the war instead of its high-water mark. The retreat that in the real war ran two thousand kilometres to Tunisia never has to begin.",
                      },
                      {
                        weight: 100 - modWeight(45, meters.fuel),
                        title: "The Attack Runs Dry",
                        setFlags: { alameinPush: "stalled" },
                        impact: { manpower: -3, fuel: -2, initiative: -1 },
                        outcome:
                          "The fuel shortage Rommel reported in his own message after the battle stops this attempt exactly where it stopped the real one, short of the ridge, in the open, under a sky the Desert Air Force never stopped owning. After that comes the same retreat as with the other choice, two thousand kilometres, ending in Tunisia.",
                      },
                    ],
                  }
                : {}),
            },
            {
              label: "Halt and dig in at El Alamein: make the British come to you",
              advisor: { name: "Bayerlein", position: "The position is the best in Africa and the army the worst supplied in Africa, and those two facts should be left to fight each other while the ground can still be chosen." },
              setFlags: { alamein: "hold" },
              impact: { manpower: 1, fuel: 1, initiative: -1 },
              next: "torch42",
              outcome:
                "Rommel effectively tried a version of this after Alam Halfa, and the position's geography truly favoured defence. But holding at the end of a strangled supply line only puts off the reckoning. The British build-up grows every month while yours does not, and the eventual offensive comes with whatever superiority Montgomery decides to wait for. Defensible in the short term; the theatre is still lost on logistics.",
            },
            {
              label: "Withdraw to a supportable line in Libya: trade the conquest for the army",
              advisor: { name: "Westphal", position: "Every map in this headquarters shows how far the army came, and none shows how it is to be fed. That argues for the retreat everyone will hate." },
              setFlags: { alamein: "withdraw" },
              favor: 1,
              impact: { manpower: 1, fuel: 0, initiative: -1 },
              next: "torch42",
              outcome:
                "Fall back towards the supply ports until the line is sustainable, preserving Panzerarmee Afrika as a force in being. Politically explosive, abandoning Egypt after coming sixty miles from Alexandria, but it's the only option here that doesn't end with the army itself in Allied prisoner cages within a year. Sometimes the estimate everyone hates is the correct one.",
            },
          ],
        };
        },
        get stalingradPocket() {
          // Round 25 review: the early collapse after Stalingrad is the price of a war that has left the record and bled the army doing it
          // (historicity below 0.75, as for the projected end). A war fought on the record's own orders arrives here as drained as the real
          // one did (Manpower about -4 in measured play) and goes on as the real one did; before, 63% of record-following files ended here.
          const bled = meters.manpower <= -4 && CAMPAIGNS.german.historicity(flags).ratio < 0.75;
          return {
          date: "NOVEMBER 1942",
          title: "The Stalingrad Pocket",
          historicalRecord: flags.eastFront !== "moscow",
          meanwhile:
            "MEANWHILE AT STAVKA: Operation Uranus has closed faster than Vasilevsky's staff estimated. They are waiting to see what you do.",
          situation:
            (flags.eastFront === "moscow"
              ? "Entering this encirclement with less in reserve than history's version, "
              : "") +
            "Operation Uranus strikes the Romanian-held flanks north and south of Stalingrad and closes behind Sixth Army within days. The first reports of the strength inside the ring are chaotic. Staff estimates run from 200,000 to over 290,000 men, and the number you plan around decides everything.\n\nGöring is promising that the Luftwaffe can supply the pocket by air. The army's quartermasters calculate a minimum of 500 tons a day, more realistically 700. The Luftwaffe's own internal assessment, which is not the one being briefed to Hitler, puts what it can deliver in winter weather at a fraction of that." +
            (flags.med42 === "defensive"
              ? " The divisions saved from the Mediterranean this spring stand in the southern line, which is one reason the situation, bad as it is, is not worse."
              : "") +
            (bled
              ? " And the southern front's reserves are already so thin that, whatever happens to Sixth Army, there may not be enough left to hold the line."
              : ""),
          choices: [
            {
              label: "Order an immediate breakout attempt",
              advisor: { name: "Paulus", position: "Freedom of action is requested. The army can still fight its way west as an army, but in two weeks it will only be able to starve as one." },
              setFlags: { stalingrad: "breakout" },
              favor: 2,
              impact: { manpower: 1, fuel: 0, initiative: -1 },
              next: "reconstituted",
              outcome:
                "This is what General Paulus requested, and Hitler refused it, ordering the army to hold as a 'fortress' instead. Later war games suggest that a breakout tried before the ring hardened had a real chance of getting a good part of the force out. That chance was gone within days. The airlift numbers everyone would later argue about become irrelevant if the army simply isn't in the pocket.",
              // Key Battle Subgame, battle #3 (round 15). Dev build only, same
              // KEY_BATTLE_SUBGAME_ENABLED-gated spread as Omaha — shipped builds keep this choice
              // exactly as it already was (deterministic, straight to reconstituted). Built on
              // the counterfactual breakout Paulus actually requested and Hitler refused, in the
              // first days after Uranus closed — before the pocket's ring hardened, and weeks
              // before Manstein's real relief attempt (Operation Winter Storm) ran into the fuel
              // wall that later doomed it. All facts verified 2026-09-24 (Wikipedia: Operation
              // Winter Storm, Hans-Valentin Hube, Walther von Seydlitz-Kurzbach, Martin Fiebig):
              // Colonel Wilhelm Adam's own account of the December relief attempt records that
              // "the 6th Army tanks only had fuel for 30 km" before needing more flown in, against
              // a gap to Kirchner's LVII Panzer Corps that never closed below 48 km — the same
              // fuel arithmetic a breakout attempted here would face early rather than late.
              concealRoll: true,
              ...(KEY_BATTLE_SUBGAME_ENABLED
                ? {
                    keyBattleSubgame: {
                      id: "stalingrad",
                      title: "Order of Battle: The Breakout West",
                      flavor:
                        "The ring has closed, but it hasn't set. Staff estimates of the trapped strength still run from 200,000 upwards, the same uncertainty the airlift planners are about to build their own numbers on. For a breakout ordered now, in these first days, the harder number is fuel. Whatever is not already inside the pocket is not coming, and every kilometre west uses it up. The army has to move while it still can. The staff must settle how much of the panzer reserve leads the way west, how much of the infantry comes with it, what the Luftwaffe can fly in over the column, and how much fuel and ammunition is carried forward instead of destroyed in place before the retreat starts.",
                      effectiveness: { divisions: 2.0, armour: 2.2, air: 1.6, supply: 3.0 },
                      orderOfBattle: {
                        divisions: {
                          units: [
                            "LI Corps (Seydlitz-Kurzbach): three infantry divisions",
                            "The rest of Sixth Army's infantry inside the pocket, 200,000 men or more by the staff's estimate",
                          ],
                          real: "Seydlitz was among the generals who argued for a breakout. No breakout was ordered. Hitler refused, and the army stayed in the pocket.",
                        },
                        armour: {
                          units: [
                            "XIV Panzer Corps (Hube): the panzer strength that survived Uranus inside the pocket",
                          ],
                          real: "The pocket's tanks had fuel for only a short march, which was at the heart of the case against attempting a breakout.",
                        },
                        air: {
                          units: [
                            "VIII Fliegerkorps (Fiebig)",
                            "The transport groups of the airlift",
                          ],
                          real: "The airlift never delivered what the Luftwaffe had promised the pocket.",
                        },
                        supply: {
                          units: [
                            "The fuel and ammunition inside the pocket, with nothing more coming in",
                            "Depots to be stripped or destroyed before a march",
                          ],
                          real: "The pocket's supplies were spent in place, and the airlift fell far short of what the army needed.",
                        },
                      },
                      // Round 23: orders from above in the campaign's hard mode (modeled, not documented).
                      hardRule: { text: "Hitler's order is that the army holds what it holds. No ground is to be given on the march.", noGiveGround: true },
                      // Round 22. Deep winter on the open steppe. Field decision about the equipment the column cannot
                      // carry and still move; the payoffs against each Soviet posture are modeled.
                      conditions: "Deep winter on the open steppe: snow, hard frost and short days, with fuel enough for only a short march.",
                      terrainModifiers: { armour: 0.9 },
                      terrainNotes: { armour: "tracked vehicles in deep snow" },
                      decisions: [
                        {
                          id: "whatToCarry",
                          time: "1300",
                          title: "What the column carries",
                          prompt: "The breakout has begun, and the column is slower than the plan allowed. The heavy guns and vehicles use the fuel that the whole army needs to march on. The commanders have to decide what goes and what stays, before the Soviet cordon can close around the column.",
                          options: [
                            {
                              id: "marchLight",
                              name: "Destroy the heavy equipment and march light",
                              note: "A faster column, and an army without its guns.",
                              bonus: 0,
                              bonusByPosture: {deepWinter: 4, ringHardening: 1, softSpot: -1},
                              meters: {fuel: -1},
                              costReason: "Heavy equipment destroyed to speed the march",
                              reportLine: "The heavy guns and the vehicles that cannot keep up are destroyed, and the column moves on light.",
                            },
                            {
                              id: "carryGuns",
                              name: "Carry the heavy guns, and move at their pace",
                              note: "Slow, and able to fight its way through a hard ring.",
                              bonus: 1,
                              bonusByPosture: {ringHardening: 3, deepWinter: -3, softSpot: 1},
                              reportLine: "The column keeps its heavy guns and moves at the pace they allow.",
                            },
                            {
                              id: "tanksAhead",
                              name: "Send the tanks ahead to hold the gap open",
                              note: "Fast, if there is a gap, and a column without its screen if there is not.",
                              bonus: 0,
                              bonusByPosture: {softSpot: 4, ringHardening: -3, deepWinter: -2},
                              reportLine: "The tanks go ahead of the column to hold open whatever gap they find.",
                            },
                          ],
                        },
                      ],
                      categoryContext: {
                        divisions:
                          "Most of the army's remaining infantry divisions could march out under their own power, if movement happens before the ring tightens completely. The shortage of transport forces a choice. What the men can carry comes with them, and what they cannot is left where they stand.",
                        armour:
                          "Panzer strength that survived Uranus remains concentrated enough to lead westward, but fuel is absolute. Hube would rather spend it driving than watching captured tanks burn. Every kilometre driven is a kilometre not coming back from a supply line that can't resupply.",
                        air:
                          "VIII Fliegerkorps can cover a moving column the way it's covered the city. Fiebig made clear to Berlin that flying cargo into a static pocket is a different problem than providing cover for a column breaking out. Different problem. Different outcomes.",
                        supply:
                          "This calculation decides it, not enemy action. Every wagon, truck, fuel can loaded before the order becomes something this army carries on the march. Everything destroyed in place to deny the enemy is lost to this army a hundred kilometres from here.",
                      },
                      flashups: {
                        divisions: [
                          "A column of infantry forms up in the dark, packs as heavy as a man can carry.",
                          "A rearguard company digs in behind the retreating column's line of march.",
                          "Stragglers from a scattered platoon fall in with the nearest formed unit.",
                          "An officer redistributes ammunition from a company that's run short.",
                          "The column halts twice in an hour for men who can't keep the pace.",
                        ],
                        armour: [
                          "The panzer screen probes west, looking for the softest line to push through.",
                          "A tank runs dry a kilometre short of the fuel dump and is towed rather than abandoned.",
                          "The armoured spearhead brushes aside a blocking position without slowing.",
                          "Two tanks collide in the dark on a road never meant for a night march.",
                          "The lead company reports open ground ahead, for now.",
                        ],
                        air: [
                          "A flight of transports drops canisters near the marching column's last reported position.",
                          "Fighters sweep the column's line of march, looking for trouble before it arrives.",
                          "A supply drop scatters wide of the column in the dark and is only partly recovered.",
                          "Soviet aircraft find a stretch of open road and the column pays for it.",
                          "The airfield behind the line launches one more sortie than the schedule allows.",
                        ],
                        supply: [
                          "A fuel can is siphoned from a truck that won't be moving again to one that will.",
                          "Engineers rig the depot for demolition, then unrig half of it when the order changes.",
                          "A horse-drawn column falls behind the motorised one and is left to catch up on its own.",
                          "The last ammunition train west is loaded past its rated capacity and moves anyway.",
                          "A quartermaster argues, and loses, for five more minutes of loading time.",
                        ],
                      },
                      reportTimes: { open: "0500", contact: "0620", cats: ["0730", "0900", "1030", "1200"], reserve: "1400", counter: "1600" },
                      idleLines: {
                        divisions: [
                          "The infantry mass stays where it was briefed to stay. Nobody is marching yet.",
                          "No column forms up. The order hasn't reached the men who'd have to carry it out.",
                        ],
                        armour: [
                          "The panzer reserve sits fuelled and idle. Nothing is leading anybody west.",
                          "No armoured screen goes forward. The column, if there is one, moves without cover.",
                        ],
                        air: [
                          "Nothing flies over the line of march. Whatever finds the column finds it alone.",
                          "The airfields stay quiet. No cover, no resupply drop, nothing overhead at all.",
                        ],
                        supply: [
                          "Nothing extra is loaded before the march. The column carries only what it already had.",
                          "The depots are neither stripped nor destroyed. They're simply left, whole, behind the line.",
                        ],
                      },
                      verdicts: ["The Army Marches Out", "The Column Is Run to Ground"],
                      verdictGrades: {
                        clean: "Every arm moved together, and the ring wasn't hard enough yet to stop it.",
                        costly: "The army gets out, but the ground it crossed to do it cost more than the plan allowed for.",
                        marginal: "The column stalls short of open country. The plan held together; the ring, this time, held tighter.",
                        total: "The column doesn't stall so much as come apart on the march.",
                      },
                      counterattack: {
                        category: "divisions",
                        severity: { ringHardening: 2, softSpot: 1, deepWinter: 1 },
                        warn: {
                          1: "Soviet cavalry is probing the column's flank as it moves.",
                          2: "A Soviet mobile corps, freed up from closing the ring, is coming in against the column's flank and rear in strength.",
                        },
                        results: {
                          repulsed: "The flank guard throws the attack back and the column keeps moving.",
                          heldAtCost: "The flank holds, barely, and the rearguard that held it is nearly used up.",
                          broke: "The attack breaks into the column's rear before the flank guard can stop it.",
                          gaveGround: "The rearguard falls back into the column rather than fight it out, and the march loses its order doing it.",
                        },
                      },
                    },
                    uncertain: [
                      {
                        // Neutral base slightly better than a coin flip, matching the node's own
                        // outcome text ("real odds of extracting a meaningful fraction") without
                        // overstating it as a sure thing — the ring is soft, not absent.
                        weight: modWeight(55, meters.fuel),
                        title: "The army marches out",
                        setFlags: { stalingradBreakout: "escaped" },
                        impact: { manpower: 3, fuel: 0, initiative: 0 },
                        outcome:
                          "The order goes out before the ring has fully hardened, and it works, not cleanly, not without cost, but Sixth Army comes out of the pocket as an army rather than a surrender roll three months later. What Paulus requested, and was refused, here gets the chance the real war never tested it against.",
                      },
                      {
                        weight: 100 - modWeight(55, meters.fuel),
                        title: "The column is run to ground",
                        setFlags: { stalingradBreakout: "destroyed" },
                        next: "easternCollapse1943",
                        impact: { manpower: -4, fuel: -1, initiative: -1 },
                        outcome:
                          "The fuel shortage that would strand Manstein's own relief column three weeks later stops this breakout sooner and just as completely. A column in the open, without the pocket's perimeter to fall back on, is not obviously safer than a fortress that at least has walls. What is left of Sixth Army is hunted down in the snow instead of starved in the ruins, a worse end by a different road, and Army Group South loses the same divisions whichever way they die.",
                      },
                    ],
                  }
                : {}),
            },
            bled
              ? {
                  label: "Resupply by air; hold in place",
                  advisor: { name: "Göring", position: "The Luftwaffe will supply the fortress, and the Führer has been given his word." },
                  historical: true,
                  setFlags: { stalingrad: "airlift", pathVariant: "earlyCollapse" },
                  impact: { manpower: -2, fuel: -1, initiative: -1 },
                  next: "easternCollapse1943",
                  outcome:
                    "The historical choice, but arriving here with manpower already this depleted, the loss of Sixth Army isn't an isolated disaster the front can absorb the way it did historically. The airlift delivers what the Luftwaffe's own assessment predicted, a fraction of the minimum, and when the pocket falls, Army Group South's line goes with it. There's no scaled-back Kursk to fight this time; the eastern front effectively collapses in early 1943, more than two years ahead of the real war's ending.",
                }
              : {
                  label: "Resupply by air; hold in place",
                  advisor: { name: "Göring", position: "The Luftwaffe will supply the fortress, and the Führer has been given his word." },
                  historical: true,
                  setFlags: { stalingrad: "airlift" },
                  impact: { manpower: -2, fuel: -1, initiative: -1 },
                  next: "backhandBlow43",
                  outcome:
                    "The historical choice. Göring promised 500 tons a day; the airlift averaged closer to 100, against a stated minimum of 500-700, and the Luftwaffe lost nearly 500 transport aircraft trying, a fleet it never rebuilt. Sixth Army surrendered in February 1943. About 91,000 survivors of the quarter of a million encircled marched into captivity, and perhaps 5,000 of them ever came home. The estimate that mattered, deliverable tonnage, was known internally to be fantasy before the decision was made.",
                },
            {
              label: "Order an early withdrawal before the pocket forms",
              advisor: { name: "Manstein", position: "The Volga is not worth an army, nor is anything else on this map, and the army should be withdrawn while the word still means something." },
              setFlags: { stalingrad: "early" },
              favor: 2,
              impact: { manpower: 1, fuel: 1, initiative: -2 },
              next: "reconstituted",
              outcome:
                "This would mean abandoning Stalingrad before Uranus closes, politically unthinkable to Hitler given the city's name, but the military option that best kept Sixth Army as a fighting force for the rest of the war. Every option that needs Hitler to accept a visible retreat has the same flaw. It is right on the merits and impossible in the real chain of command.",
            },
          ],
        };
        },
        get easternCollapse1943() {
          return {
          date: "EARLY 1943",
          title: "The Eastern Front Collapses",
          historicalRecord: false,
          situation:
            "The compounding losses since 1941 leave Sixth Army's destruction the blow the front can't absorb. Army Group South's line falls apart faster than in any real retreat. This is not the slow grind of 1943 to 1945 but a rout, and the reports arriving every hour cannot even agree where the front now is. There is no Kursk to fight here and no long wait for Normandy as in the real war. The war in the east is lost more than two years before Berlin actually fell in 1945." +
            (flags.stalingradBreakout === "destroyed" ? keyBattleEcho("stalingrad", flags) : ""),
          choices: [
            {
              label: "Order a fighting withdrawal: try to shorten the line and save what's left",
              advisor: { name: "Manstein", position: "Where this ends can no longer be chosen, only whether an army or a mob arrives there." },
              setFlags: { finalStand: "withdraw" },
              impact: { manpower: 1, fuel: 0, initiative: 0 },
              next: "END",
              uncertain: [
                {
                  weight: modWeight(65, meters.fuel),
                  title: "The withdrawal holds its shape",
                  impact: { manpower: 1, fuel: 0, initiative: 0 },
                  outcome:
                    "This is the more defensible choice in the circumstances, though it changes little about the timing. The front has already lost the depth to steady itself anywhere short of Germany's own pre-war borders, and Soviet forces reach them far sooner than they did in the real war. What survives, at least, survives as an army.",
                },
                {
                  weight: 100 - modWeight(65, meters.fuel),
                  title: "The rout outpaces the order",
                  impact: { manpower: -2, fuel: 0, initiative: 0 },
                  outcome:
                    "The order for an orderly withdrawal reaches a front that has already stopped being one. Some formations make a real fighting retreat and others simply dissolve, and from Stavka's side of the map the two look the same by the time the reports come in. A rout this total doesn't wait for permission to be a rout.",
                },
              ],
            },
            {
              label: "Hold in place as ordered: no withdrawal",
              advisor: { name: "Keitel", position: "The Führer's order is clear. Every position is to be held." },
              setFlags: { finalStand: "hold" },
              impact: { manpower: -1, fuel: 0, initiative: 0 },
              next: "END",
              outcome:
                "This is how Hitler answered bad news on this front throughout the war. Every real order to stand fast from the actual retreat is applied here to a collapse that comes two years earlier and is total in a way the real withdrawal of 1943 to 1945 never was. There is no fighting withdrawal whose outcome is in doubt, because none was ordered. Encircled formations that cannot move are destroyed where they stand, army by army, on the real timetable brought forward. What ends here isn't a battle. It's the war in the east, roughly two years before Berlin in fact fell.",
            },
          ],
        };
        },
        // Round 26 (item 1): the German winter of 1943, which had no report between the end of Stalingrad and Kursk. Facts
        // checked 2026-10-08 (Wikipedia, Third Battle of Kharkov).
        get backhandBlow43() {
          return {
          date: "FEBRUARY – MARCH 1943",
          title: "The Backhand Blow",
          historicalRecord: true,
          situation:
            "Sixth Army has surrendered, and the Red Army has not stopped. Kursk, Belgorod and Kharkov have been retaken by spearheads that have run a long way ahead of their fuel and their reserves, and the divisions facing Manstein's army group average three or four thousand men. Hausser's SS Panzer Corps was ordered to hold Kharkov to the last man, and left it on 15 February rather than lose the corps, against Hitler's order. Hitler has come to Army Group South's headquarters, and has been shown a map. Manstein wants the freedom to give up ground, and then to strike the Soviet spearheads in the flank when their fuel is gone; the Führer's order is that no more ground is to be given at all. The thaw will come within weeks." +
            (flags.med42 === "defensive"
              ? " The divisions kept out of the Mediterranean last spring are in the southern line, and Manstein has more to work with than his predecessors in a winter like this one."
              : "") +
            (meters.fuel <= -2
              ? " The fuel for a counterblow is thin, and Manstein's own staff know it; whatever is attempted has to be done with what is already in the tanks."
              : ""),
          choices: [
            {
              label: "Give up ground, then strike the over-extended spearheads in the flank: the backhand blow",
              advisor: { name: "Manstein", position: "A front forbidden to bend can only break, and one that is allowed to give ground can be used to draw the Soviet armies on until they are out of fuel and then to cut them off." },
              historical: true,
              setFlags: { backhand43: "strike" },
              impact: { manpower: -1, fuel: -1, initiative: 2 },
              next: "blackMay",
              // Round 26 (item 1). The Third Battle of Kharkov, 19 February to 15 March 1943. Facts checked 2026-10-08
              // (Wikipedia, Third Battle of Kharkov): Manstein's "backhand" counterattack on the over-extended Soviet
              // spearheads; II SS Panzer Corps under Hausser (the 1st, 2nd and 3rd SS Panzer Divisions), Hoth's 4th Panzer
              // Army and Mackensen's 1st Panzer Army, 120,000 to 130,000 men and about 350 tanks against Soviet divisions
              // averaging 3,500 to 4,000 men; Hausser left Kharkov on 15 February against Hitler's order to hold it; the
              // 1st Panzer Army surrounded Popov's Mobile Group by 24 February; Fourth Air Fleet's sorties rose from an
              // average of 350 in January to 1,000 in February; the direct assault on Kharkov was ordered on 10 March,
              // with house-to-house fighting from the 11th to the 15th, when the Leibstandarte took it; Belgorod was
              // retaken the next day or soon after; the spring thaw (rasputitsa) and fuel shortages threatened the
              // operations of both sides.
              keyBattleSubgame: {
                id: "kharkovBackhand43",
                title: "Order of Battle: Manstein's Backhand Blow",
                flavor:
                  "The Soviet winter offensive has run out of fuel and men at the end of a long advance, and Manstein has been given the freedom to do what he always wanted, which is to give ground, let the Soviet spearheads run on, and strike them in the flank. Hausser's SS Panzer Corps has already left Kharkov against orders. Hoth's 4th Panzer Army and Mackensen's 1st are gathering to the south, and the Soviet divisions in front of them are down to three or four thousand men each. The thaw is a few weeks away. What's decided here is how the blow is shared between the SS divisions that will go for the city, the panzer armies that go for the flank, the infantry that hold the line while the panzers gather, and the aircraft that have to do the work of the missing artillery.",
                categories: [
                  { id: "ssCorps", name: "II SS Panzer Corps", meter: "manpower" },
                  { id: "panzerArmy", name: "The Panzer Armies", meter: "fuel", strand: "oil" },
                  { id: "infantry", name: "Infantry Holding the Line", meter: "manpower" },
                  { id: "air", name: "Fourth Air Fleet", meter: "initiative" },
                ],
                // The SS corps and the panzer armies carry the blow; the infantry hold the ground it is struck from; the aircraft least.
                effectiveness: { ssCorps: 2.6, panzerArmy: 2.6, infantry: 1.8, air: 1.8 },
                orderOfBattle: {
                  ssCorps: {
                    units: [
                      "II SS Panzer Corps under Hausser: the Leibstandarte, Das Reich and Totenkopf divisions",
                      "The corps' own reconnaissance and engineer battalions",
                    ],
                    real: "Hausser left Kharkov on 15 February against Hitler's order to hold it, and took the city back on 15 March, when the Leibstandarte entered it after five days of house-to-house fighting.",
                  },
                  panzerArmy: {
                    units: [
                      "The 4th Panzer Army (Hoth), with XLVIII Panzer Corps",
                      "The 1st Panzer Army (Mackensen), which had to strike the Soviet spearheads from the south",
                    ],
                    real: "The 1st Panzer Army surrounded Popov's Mobile Group by 24 February. Both armies were short of fuel, and the thaw was coming.",
                  },
                  infantry: {
                    units: [
                      "The infantry divisions on the line of the Donets, holding ground while the panzers gathered behind them",
                      "The security and rear-area units pulled forward to take over quiet stretches of the front",
                    ],
                    real: "The Soviet divisions in front of them averaged 3,500 to 4,000 men. The German line held in places and bent in others while Manstein got his armour into position.",
                  },
                  air: {
                    units: [
                      "Fourth Air Fleet over the southern front",
                      "The Ju 87 dive-bomber groups, which were often the only artillery the panzers had",
                    ],
                    real: "The Fourth Air Fleet's sorties rose from an average of 350 in January to 1,000 in February, and gave the Germans control of the air in the south.",
                  },
                },
                hardRule: { text: "Hitler's order of mid-February stands. Kharkov is to be held at all costs, and no ground is to be given on the way to the counterattack.", noGiveGround: true },
                conditions: "The end of a Ukrainian winter, with hard frost at night and the first thaw by day, and roads that are firm in the morning and mud by the afternoon.",
                terrainModifiers: { panzerArmy: 0.9 },
                terrainNotes: { panzerArmy: "the first thaw on the roads" },
                attrition: [
                  { category: "panzerArmy", atLeast: 3, meter: "fuel", delta: -1, reason: "The panzer armies run short of fuel in the thaw" },
                ],
                // Field decision: the way into Kharkov itself. Facts: the 4th Panzer Army ordered a direct assault on
                // the city on 10 March, and the fighting in the streets lasted from the 11th to the 15th. The three
                // answers are the options before the commanders; the payoff against each Soviet setup is modeled.
                decisions: [
                  {
                    id: "theCityItself",
                    time: "1500",
                    title: "The city itself",
                    prompt: "The Soviet spearheads have been cut off and the flank is open, and the SS divisions are at the edge of Kharkov. A direct assault will cost them dearly, and going round the city will give the garrison time to dig in.",
                    options: [
                      {
                        id: "straightIn",
                        name: "Storm the city from the north and west at once",
                        note: "Fastest, and the most expensive in men.",
                        bonus: 0,
                        bonusByPosture: { spearheadsSpent: 3, reservesComing: -3, moppingUp: 2 },
                        meters: { manpower: -1 },
                        costReason: "Street fighting for a city",
                        reportLine: "The SS divisions go straight into the city from the north and west.",
                      },
                      {
                        id: "goRound",
                        name: "Go round the city and cut it off from the east",
                        note: "Saves men, and needs fuel the panzers do not have.",
                        bonus: 0,
                        bonusByPosture: { spearheadsSpent: -1, reservesComing: 2, moppingUp: -2 },
                        reportLine: "The armour swings east of the city to cut the roads out of it.",
                      },
                      {
                        id: "waitForTheGuns",
                        name: "Hold at the edge and bring up the guns",
                        note: "A slower and surer assault, with the thaw getting nearer.",
                        bonus: 0,
                        bonusByPosture: { spearheadsSpent: 0, reservesComing: 3, moppingUp: -3 },
                        reportLine: "The assault is held at the edge of the city while the guns are brought up.",
                      },
                    ],
                  },
                ],
                categoryContext: {
                  ssCorps:
                    "The SS divisions are the best-equipped formations in the south, and they have already taken the decision to leave Kharkov once. Each commitment here puts more of them into the attack on the city and the flank, and fewer into holding what they have.",
                  panzerArmy:
                    "The panzer armies are to strike the Soviet spearheads from the south and cut them off from their own side. Each commitment here puts more tanks and fuel into the flank blow while the roads will still bear them.",
                  infantry:
                    "The infantry hold the line the blow is struck from, against Soviet divisions that are weak but still attacking. Each commitment here puts more of the divisions in the line and fewer of them behind it.",
                  air:
                    "The Fourth Air Fleet gives the panzers the cover and the fire the artillery cannot. Each commitment here puts more of its groups over the roads and the Soviet columns.",
                },
                flashups: {
                  ssCorps: [
                    "A battalion of Panzergrenadiers rides forward on half-tracks into the northern suburbs.",
                    "A Tiger company of the Leibstandarte clears a road block on the way into the city.",
                    "SS engineers blow a hole in the wall of a factory yard.",
                    "A Panzer IV is hit in a side street and its crew bails out under fire.",
                    "The 2nd SS Panzer Division takes the high ground to the west and looks down on the city.",
                  ],
                  panzerArmy: [
                    "A column of tanks turns north off the Donets road in the first light.",
                    "A tank company halts on a ridge to wait for its fuel truck.",
                    "The leading tank of a panzer regiment reports the Soviet column it has come on is out of fuel.",
                    "A panzer division crosses a frozen river just before the ice goes soft.",
                    "A staff car with a corps commander drives along the column and tells it to hurry.",
                  ],
                  infantry: [
                    "A company of infantry holds a village against a Soviet attack in the snow.",
                    "A battalion takes over a long stretch of the line from a division that has been ordered away.",
                    "A regiment digs in on the reverse slope of a ridge and waits.",
                    "A column of ammunition carts arrives at the line at dusk.",
                    "A platoon of infantry rides on the back of an assault gun into a village.",
                  ],
                  air: [
                    "Stukas dive on a Soviet tank column that has halted on the road.",
                    "German fighters drive off a flight of Il-2s heading for the panzers.",
                    "A reconnaissance aircraft finds a column of Soviet tanks without fuel.",
                    "A bomber group attacks the railway at a junction behind the Soviet spearhead.",
                    "A flight of Ju 52s drops supplies to a battalion cut off in a village.",
                  ],
                },
                reportTimes: { open: "0600", contact: "0800", cats: ["1000", "1200", "1400", "1600"], reserve: "1800", counter: "2000" },
                idleLines: {
                  ssCorps: [
                    "The SS divisions are held where they stand, and they are not sent into the city.",
                    "No more of the SS corps goes forward, and the attack is made with the divisions already committed.",
                  ],
                  panzerArmy: [
                    "The panzer armies are not pushed, and the Soviet spearheads are left to run on.",
                    "No more tanks go into the flank blow, and the roads are used by supply columns instead.",
                  ],
                  infantry: [
                    "The infantry are left to hold the line with what they have, and no more divisions are sent to them.",
                    "No reinforcements go to the front line, and its thin stretches are left thin.",
                  ],
                  air: [
                    "The Fourth Air Fleet flies what it was already flying, and nothing more.",
                    "No extra aircraft go over the roads, and the panzers move under whatever cover they have.",
                  ],
                },
                verdicts: ["Kharkov Is Retaken", "The Counterblow Runs Out of Road"],
                verdictGrades: {
                  clean: "The flank blow and the assault on the city went in together, and the Soviet spearheads were cut off and Kharkov was taken.",
                  costly: "Kharkov is retaken and the spearheads are cut off, but the SS divisions that did it are worn down.",
                  marginal: "The flank blow cuts off part of the Soviet force and the city is not taken before the thaw.",
                  total: "The counterblow does not reach the Soviet spearheads, and the thaw brings it to a halt in front of the city.",
                },
                counterattack: {
                  category: "infantry",
                  severity: { spearheadsSpent: 0, reservesComing: 2, moppingUp: 1 },
                  warn: {
                    1: "Soviet tanks that were thought finished are attacking the line from the east.",
                    2: "Fresh Soviet reserves have arrived on the Donets and are attacking the flank of the counterblow in strength.",
                  },
                  results: {
                    repulsed: "The Soviet attack on the flank is beaten off, and the counterblow goes on.",
                    heldAtCost: "The flank holds against the Soviet attack, at a heavy cost in the infantry that held it.",
                    broke: "The Soviet tanks break into the flank of the counterblow, and the panzers have to turn to meet them.",
                    gaveGround: "The line on the flank gives ground, and the counterblow has to be narrowed to protect it.",
                  },
                },
              },
              outcome:
                "What happened. Hitler agreed, and from 19 February the counterblow went in. The 4th and 1st Panzer Armies hit the Soviet spearheads from the south, and by 24 February the 1st Panzer Army had surrounded Popov's Mobile Group. The Fourth Air Fleet's sorties rose from an average of 350 in January to 1,000 in February. The SS divisions went into Kharkov on 10 March, after a direct assault was ordered, and the city was retaken on 15 March after five days of street fighting; Belgorod followed within two days. The Germans lost about 11,500 men in the SS corps alone and the Soviet side about 86,000. It was the last great German victory in the East, and the thaw ended it.",
              uncertain: [
                  {
                    weight: modWeight(70, meters.fuel),
                    title: "Kharkov is retaken",
                    setFlags: { kharkovResult: "retaken" },
                    impact: { manpower: -1, fuel: -1, initiative: 2 },
                    outcome:
                      "The historical result, on the plan Manstein wanted. From 19 February the 4th Panzer Army and the 1st Panzer Army hit the Soviet spearheads from the south, and the 1st Panzer Army had surrounded Popov's Mobile Group by 24 February. The SS divisions went into Kharkov on 10 March and the Leibstandarte took the city on 15 March, after five days of street fighting; Belgorod followed within two days. The Germans lost about 11,500 men in the SS corps and the Soviet side about 86,000. It was the last great German victory in the East, and the thaw ended it.",
                  },
                  {
                    weight: 100 - modWeight(70, meters.fuel),
                    title: "The counterblow runs out of road",
                    setFlags: { kharkovResult: "stalled" },
                    impact: { manpower: -2, fuel: -1, initiative: 1 },
                    outcome:
                      "Speculative. The blow on the flank cuts off part of the Soviet force and then stops. The panzers are short of fuel, the roads are going soft, and the SS divisions stand at the edge of Kharkov without the strength to take it before the thaw. The Soviet armies, which were out of fuel themselves, dig in on the line they have reached. The front is held, but the city stays in Soviet hands through the spring and the front that Manstein hoped to straighten is as crooked as it was.",
                  },
              ],
            },
            {
              label: "Hold every position, as the Führer orders: no more ground until the spring",
              advisor: { name: "Hitler", position: "Not another step is to be given, because the ground that is lost in the winter has to be paid for in the summer, and Kharkov has to be held." },
              setFlags: { backhand43: "hold" },
              impact: { manpower: -3, fuel: 0, initiative: -1 },
              next: "blackMay",
              outcome:
                "Not what happened. In the real war Hausser disobeyed the order. Here it is carried out, and the SS Panzer Corps is left in Kharkov with the Soviet armies on three sides. The panzer armies cannot gather for a flank blow because every division is tied to the line it was told to hold, and the Soviet spearheads, short of fuel as they are, are not given the opening that would have destroyed them. The corps is surrounded in the city, and what comes out of it is a fraction of what went in. The front south of Kharkov is held, and the army group has nothing left to hit back with.",
            },
          ],
        };
        },
        get blackMay() {
          return {
          date: "MAY 1943",
          title: "Black May in the Atlantic",
          historicalRecord: true,
          situation:
            "The Atlantic has turned, suddenly and completely. Forty-one U-boats have been lost in a single month, and the tonnage they sink no longer comes near to justifying it.\n\nDönitz's staff can count the losses exactly but can only guess at the cause. Escort carriers are closing the air gap in mid-Atlantic, the new centimetric radar cannot be detected by the boats, the escorts seem endless, and the convoys keep being routed round the wolfpacks with unsettling accuracy. (The last was Bletchley Park reading naval Enigma, a possibility B-Dienst examined and dismissed as impossible.) The U-boat arm is on its way to the worst casualty rate of any service of any nation in the war. About three in four of its men will not survive it." +
            (flags.usWar === "declared"
              ? " One thing stands against the gloom. Drumbeat's harvest off the American coast in early 1942, made possible by the December declaration, was the high point of the U-boat war. It is already a memory."
              : flags.usWar === "withheld"
              ? " And there is a bitter footnote to the declaration that was never made. The boats never had their season off the American coast, so the U-boat arm comes to this reckoning without even the tonnage of Drumbeat behind it."
              : ""),
          choices: [
            {
              label: "Withdraw from the North Atlantic: concede the convoy routes, preserve the crews",
              advisor: { name: "Dönitz", position: "The Battle of the Atlantic has been lost, and that will not be said in public or denied in this room." },
              historical: true,
              setFlags: { atlantic: "withdraw" },
              favor: 1,
              impact: { manpower: 1, fuel: 0, initiative: 0 },
              next: "vlasov43",
              outcome:
                "What Dönitz did on 24 May 1943, and one of the few clear-eyed loss-cutting decisions of the German war. The Battle of the Atlantic was decided that month. Allied shipping, men and matériel now cross to Britain as fast as American yards can build ships, and those yards are launching Liberty ships faster than any U-boat campaign could ever sink them.",
            },
            {
              label: "Continue wolfpack operations: the tonnage war must be won or the West is lost",
              advisor: { name: "Godt", position: "Every month the convoys are conceded, a million tons of war crosses unopposed. The boats exist to sink it or they exist for nothing." },
              setFlags: { atlantic: "continue" },
              impact: { manpower: -2, fuel: 0, initiative: 0 },
              next: "atlanticAttrition43",
              outcome:
                "This is probably where Dönitz's own logic leads when pushed past breaking point. He believed to the end that the tonnage war was the war. Continuing into the teeth of May 1943's conditions feeds trained crews into a technological mismatch the boats cannot survive. Every month of continuation is another cohort of the most experienced submariners lost, without moving the Allied buildup curve at all.",
            },
            {
              label: "Withdraw AND redirect the U-boat programme: everything into the new Type XXI boats",
              advisor: { name: "Dönitz", position: "The old boats are coffins in this new Atlantic. If the ocean must be left, the return should be in something that can live there." },
              setFlags: { atlantic: "typeXXI" },
              favor: 1,
              impact: { manpower: 1, fuel: 0, initiative: -1 },
              next: "kursk",
              outcome:
                "Speculative, a faster version of what partly happened. The Type XXI 'electro-boat' was revolutionary, but its historical programme was crippled by the industrial disruption and design-by-committee problems that a 1943 crash programme would face under intensifying bombing. Even a best-case acceleration puts meaningful numbers to sea in late 1944 at the earliest, against an anti-submarine system that has been improving the whole time. It keeps the crews alive and leaves a threat in being. It does not turn the battle round.",
            },
          ],
        };
        },
        get atlanticAttrition43() {
          return {
          date: "SUMMER 1943",
          title: "The Arm Bleeds Out",
          historicalRecord: false,
          situation:
            "The order to continue is obeyed, and the Atlantic gives the same answer it gave in May. The boats sail into an ocean that finds them with radar they cannot detect and aircraft that appear from nowhere over the mid-ocean gap. Losses through the summer run at rates the historical withdrawal was specifically issued to stop. Somewhere on Dönitz's staff the figures are being set beside his son's death aboard U-954 in May, a loss the Grand Admiral bore almost in silence and never once let show in a war conference." +
            (meters.manpower <= -4
              ? " There is a version of this staff meeting where the numbers alone would have ended it by now. This is not that version."
              : ""),
          choices: [
            {
              label: "Finally order the withdrawal: months later, and months more expensive",
              advisor: { name: "Dönitz", position: "This should have been said in May. It is being said now, without interest in an accounting of what the delay cost, which is already known." },
              historical: false,
              setFlags: { atlanticAttrition43: "withdrawLate" },
              favor: 1,
              impact: { manpower: -1, fuel: 0, initiative: 0 },
              next: "kursk",
              outcome:
                "The withdrawal that always had to come, arriving a full season late. The crews and boats lost in the meantime bought nothing that the earlier withdrawal did not achieve for free. It was a costly proof, if anyone needed one, that Godt's logic of the tonnage war had stopped describing the real war some time before the end of May.",
            },
            {
              label: "Hold course to the bitter end: the arm is spent trying to prove the doctrine right",
              advisor: { name: "Godt", position: "One catastrophic month is no reason to abandon the doctrine. It should be abandoned when it stops being the war's answer, and that has not yet been shown." },
              setFlags: { atlanticAttrition43: "holdCourse" },
              impact: { manpower: -2, fuel: 0, initiative: 0 },
              next: "kursk",
              outcome:
                "The doctrine is proved wrong in the only way a doctrine ever really is, by total exhaustion. By the time the boats stop sailing in numbers, there are simply not enough trained crews left to argue the point further. The U-boat arm's historical casualty rate, roughly three in four men lost, is not a ceiling in this war. It is closer to a floor.",
            },
          ],
        };
        },
        get reconstituted() {
          return {
          date: "1943",
          title: "A Reconstituted Southern Front",
          historicalRecord: false,
          situation: `Sixth Army was not lost at Stalingrad in this war. Its survivors, reorganised, give the southern front real divisions it never had at this point in the real war. Fuel reserves are ${
            meters.fuel <= -2 ? "critically low" : meters.fuel <= 0 ? "thin" : "holding steady"
          }. Two live problems compete for those divisions. One is the salient at Kursk, where air reconnaissance shows Soviet fortification on a scale nobody has seen before. The other is Italy, where every intelligence channel agrees an armistice is coming and the estimates differ only on whether it is weeks or months away.` +
            (flags.stalingradBreakout === "escaped" ? keyBattleEcho("stalingrad", flags) : ""),
          choices: [
            {
              label: "Reinforce Kursk: launch a larger Operation Citadel with the extra divisions",
              advisor: { name: "Zeitzler", position: "The salient is an invitation, and with the divisions saved from the Volga it becomes one that can finally be afforded." },
              setFlags: { southernFront1943: "reinforceKursk" },
              impact: { manpower: -1, fuel: -1, initiative: 0 },
              next: "vWeaponsProduction44",
              outcome:
                "Speculative. The defence in depth of the Kursk salient was built to absorb far more armour than Germany actually threw at it in the real war. Extra divisions likely raise Soviet losses somewhat, but the same minefields, anti-tank gun density, and reserves that stopped the historical Citadel don't stop existing just because more tanks arrive. This still ends as an attritional loss, only a larger one.",
            },
            {
              label: "Skip Kursk entirely: hold the extra divisions in elastic defence",
              advisor: { name: "Manstein", position: "One army was saved from one fortress, and it should not be fed into a minefield with better publicity." },
              setFlags: { southernFront1943: "elasticDefense", preservedReserve: true },
              impact: { manpower: 2, fuel: 1, initiative: -1 },
              next: "vWeaponsProduction44",
              outcome:
                "The strongest preservation option available here. No offensive means no offensive losses, and the rebuilt divisions sit in reserve instead of being spent, at the cost of handing the initiative to the Red Army even more completely than Citadel's real critics wanted.",
            },
            {
              label: "Redirect the divisions to pre-emptively secure Italy ahead of its expected armistice",
              advisor: { name: "Kesselring", position: "Italy will change sides and only the date is in dispute. Divisions positioned before the announcement are worth three sent after it." },
              setFlags: { southernFront1943: "italyRedirect" },
              impact: { manpower: 0, fuel: 0, initiative: -1 },
              next: "vWeaponsProduction44",
              outcome:
                "Historically, Germany did have to rush divisions into Italy after its September 1943 armistice (Operation Achse) to disarm Italian forces and hold the peninsula. Getting ahead of that here is plausible and addresses a real problem, but it does nothing for the eastern front, where Kursk proceeds at the historically reduced scale regardless.",
            },
          ],
        };
        },
        get vlasov43() {
          return {
          date: "1943",
          title: "The Vlasov Question",
          historicalRecord: false,
          situation:
            "Andrey Vlasov was captured after his army's collapse at Volkhov last summer, and by any fair judgment he is one of the more capable commanders the Red Army has had. He offers something no defector before him has, a political case for turning captured and disaffected Soviet soldiers into an army against Stalin. Real numbers of prisoners and deserters already exist to draw from" +
            (flags.eastFront === "kiev"
              ? ": the encirclement pocket the 1941 campaign chose to close at Kiev rather than push straight for Moscow is a meaningful share of this pool."
              : flags.eastFront === "moscow"
              ? ", though a smaller pool than the 1941 of great encirclements would have produced, because the drive on Moscow that autumn took ground and not prisoners in the numbers taken at Kiev."
              : "") +
            ". What doesn't exist yet is agreement inside this command about what Vlasov's movement should be. Himmler's doctrine holds that arming large Slavic formations at all is ideologically unthinkable regardless of the manpower math. Others argue the war has reached a point where that math is the only argument this staff can still afford to lose.",
          choices: [
            {
              label: "Keep Vlasov as propaganda only: a name and a newspaper, no real command of troops",
              advisor: { name: "Himmler", position: "Germany is not so desperate as to arm the very people the war was fought to subordinate. His face on a leaflet costs nothing, but at the head of a division it costs the point of fighting at all." },
              historical: true,
              setFlags: { vlasov43: "propaganda" },
              impact: { manpower: 0, fuel: 0, initiative: 0 },
              next: "kursk",
              outcome:
                "What happened, for most of the rest of the war. Vlasov's movement existed mainly on paper and in leaflets dropped over Soviet lines. Its troops were scattered in small units under German command, never assembled into anything like the army he had been promised. The Russian Liberation Army was not formed into proper divisions until November 1944, too late to matter militarily, and its men ended the war trying to surrender to the Americans. The cause was never put to the test in battle.",
            },
            {
              label: "Commit to Vlasov's army in earnest: real divisions, real equipment, real command authority",
              advisor: { name: "Vlasov", position: "Give the men already in the camps and deserting at the front, and they become formations that fight Stalin for reasons German troops have stopped believing in. Give nothing, and a resource neither side can afford to waste is wasted." },
              checkLabel: "Initiative",
              disabledReason: meters.initiative <= -3 ? "not enough political standing left to force a departure from doctrine this radical past Himmler's own security services" : undefined,
              setFlags: { vlasov43: "committed" },
              impact: { manpower: 1, fuel: -1, initiative: 0 },
              next: "kursk",
              outcome:
                "Not the historical policy, and a departure from Nazi racial doctrine that costs real political capital inside the regime to force through. Proper Russian Liberation divisions, formed now and not in the last months of the war, may well free German manpower elsewhere. How much of that gain survives the same ideological mistrust that shaped the real policy in the first place is a question this command's own security services never stop raising.",
              uncertain: [
                {
                  weight: modWeight(45, meters.initiative),
                  title: "The formations hold together under fire",
                  setFlags: { vlasovResult: "holds" },
                  impact: { manpower: 1, fuel: 0, initiative: 0 },
                  outcome:
                    "Whatever the security services warned, the new divisions fight. Soviet propaganda aimed at them has noticeably less effect than on ordinary Ostheer units, and the manpower freed elsewhere turns out to be real.",
                },
                {
                  weight: 100 - modWeight(45, meters.initiative),
                  title: "Himmler's doctrine gets its own vindication, quietly",
                  setFlags: { vlasovResult: "distrusted" },
                  impact: { manpower: 0, fuel: 0, initiative: -1 },
                  outcome:
                    "The formations are raised as promised, then stripped of their better officers, split into small units, and watched by security details that never stop treating them as a danger. The manpower gain this choice was supposed to buy mostly evaporates into the same mistrust that shaped the historical policy in the first place.",
                },
              ],
            },
          ],
        };
        },
        get kursk() {
          return {
          date: "1943",
          title: "Kursk: Strike Early or Wait",
          historicalRecord: true,
          situation:
            "A salient prepared by the Soviets sits in plain view at Kursk, and this time the intelligence problem is not finding the enemy but believing what you can see. Air reconnaissance and signals intercepts show fortifications deeper than anything met before. Minefields are estimated at up to 2,500 anti-personnel and 2,200 anti-tank mines per kilometre of front in key sectors, anti-tank guns are arranged in belts that support each other, and the defensive zones run back 100 kilometres or more.\n\nManstein wants to strike as soon as possible, before this system finishes maturing. Hitler wants to wait for new Panther tanks to reach strength first, but the Panthers arriving now are breaking down and catching fire in trials, and the workshops can't say when that will stop.\n\nOne thing troubles every estimate. The Soviets seem to be expecting this attack, and to know where and roughly when. If the plans are leaking, nobody has found the leak." +
            (flags.med42 === "malta"
              ? " One difference from the real war matters. With Malta taken and the convoy war won, fuel for the assault divisions is for once not the main worry."
              : "") +
            (meters.fuel <= -3
              ? " And the largest fact at this conference is the one nobody has written on the map. The fuel for a Citadel-scale armoured offensive is not there. A spring attack is out of the question, and a July attack would be fought on the stocks the defence will need, with the infantry paying for what the panzers cannot do."
              : "") +
            (flags.vlasovResult === "holds"
              ? " The Vlasov divisions committed this spring are, for whatever it is worth in a battle this size, one formation Soviet political officers can't fully rely on turning."
              : flags.vlasovResult === "distrusted"
              ? " The Vlasov divisions are formally on the order of battle somewhere behind this front, which is about the only thing that can truthfully be said about them."
              : "") +
            (flags.eastFront === "moscow"
              ? " Many of the panzer divisions massing on both shoulders of this salient are the ones the 1941 drive on Moscow used up, and this front has never recovered the depth that drive cost it."
              : flags.eastFront === "kiev"
              ? " The reserve this offensive draws on owes something to the choice in 1941 to take the southern prize first instead of staking everything on Moscow that autumn."
              : "") +
            (flags.forkPanthersFixed
              ? "\n\nOne mechanical problem goes the other way this time. The worst of the early Panther's engine fires have, unusually, been tracked down and fixed in the workshops before a single tank goes into action."
              : "") +
            (flags.backhand43 === "hold"
              ? " The SS Panzer Corps that was left to hold Kharkov in the winter is not on the order of battle for this offensive in any form worth the name."
              : flags.kharkovResult === "retaken"
              ? " Kharkov was retaken in March, and the salient this conference is looking at exists because that counterblow stopped where the thaw stopped it."
              : flags.kharkovResult === "stalled"
              ? " The counterblow at Kharkov ran out of road in March before the city was retaken, and the front south of the salient has not been straightened."
              : "") +
            keyBattleEcho("kharkovBackhand43", flags),
          choices: (() => {
            const offensivePossible = meters.fuel > -3;
            const base = [];
            base.push({
              checkLabel: "Matériel",
              disabledReason: offensivePossible ? undefined : "insufficient fuel for a Citadel-scale armoured offensive",
              label: "Strike now, in spring, with the tanks already on hand",
              advisor: { name: "Manstein", position: "Every week spent rehearsing is a week they dig. Attack in May and the defences are fought, attack in July and the finished fortress is." },
              setFlags: { kursk: "earlyStrike" },
              favor: 1,
              impact: { manpower: -2, fuel: -1, initiative: 1 },
              next: "kurskBreach43",
              // Hidden-information choice: the situation text says the Soviets "seem to be
              // expecting this" and that nobody has found the leak — concealRoll keeps that
              // compromised picture real for the player too, withholding the odds before the
              // choice. (Round 10: that line used to state the leak as fact, which the German
              // command couldn't have known; rewritten as the suspicion it would actually be.)
              concealRoll: true,
              // Key Battle Subgame prototype (KEY_BATTLE_SUBGAME_ENABLED only — see
              // BATTLE_ALLOCATION_CATEGORIES for the full design rationale, including round 2's
              // swap from Positioning & Intelligence to Supply). Mechanised Armour is the
              // strongest lever here, matching the node's own emphasis on Panther reliability and
              // armored tempo as the battle's real swing factor; Supply (breaching and sustaining
              // a push through the defensive belts' mine density, per the situation text above)
              // is the clear second-strongest, ahead of Air, with Divisions as the baseline.
              // categoryContext supplies the per-category "what does this represent" expansion
              // panel — see BattleAllocationScreen — sourced from the Battle of Kursk order of
              // battle and infobox figures (Wikipedia, cross-checked 2026-09-19); the mine-density
              // figure matches what the situation text above already states, not a new claim.
              // Round 3: these four values raised ~1.8x (see BATTLE_ALLOCATION_CATEGORIES comment)
              // to reach the new, higher clamp on a full commitment; relative ordering unchanged.
              keyBattleSubgame: {
                id: "kursk",
                title: "Order of Battle: The Kursk Salient",
                // Round 4 (Craig: "the opening battle paragraph needs to be more specific to
                // Kursk, maybe mention the weather"). Verified via Wikipedia (Operation Citadel,
                // Rasputitsa, 2026-09-19): the historical offensive was originally slated for
                // early May 1943, and "as the spring rasputitsa (mud) season came to an end in
                // 1943, both the German and Soviet commands considered their plans" — an early
                // strike lands in the tail of that thaw, not clear of it. The region's chernozem
                // soil is specifically what makes the mud so bad (it "acts as a sponge"), and
                // tanks are, factually, "less useful in spring and autumn" than in summer or
                // winter — which is exactly the real logistical tension this choice's own failure
                // branch already dramatizes ("spring ground conditions bog the assault
                // formations... mud and the breakdowns"). This isn't new content, just making the
                // opening paragraph state outright the same risk the mechanics already model.
                flavor:
                  "Early May, and the rasputitsa has only just loosened its grip. Weeks of thaw have turned this region's black chernozem into the kind of mud that swallows road wheels and tank tracks alike. Tanks are never at their best between winter's hard ground and summer's dry earth, and this order asks the panzer arm to move in that gap. Before it goes out, the staff wants to know where the weight falls. It means choosing which divisions lead, how much of the armoured reserve is committed while the mud still has a say, what the Luftwaffe can put over the breach, and how much ammunition and engineering effort is set aside just to open a path.",
                effectiveness: { divisions: 1.8, armour: 3, air: 2.2, supply: 2.6 },
                orderOfBattle: {
                  divisions: {
                    units: [
                      "Army Detachment Kempf: III Panzer Corps with two infantry corps, XI and XLII, six infantry divisions in all",
                      "The infantry corps of 4th Panzer Army behind the panzers",
                    ],
                    real: "Kempf's III Panzer Corps crossed the Northern Donets to protect 4th Panzer Army's eastern flank.",
                  },
                  armour: {
                    units: [
                      "4th Panzer Army (Hoth), the main armoured spearhead, with roughly 700 tanks committed",
                      "Panzerkeil formations: Tigers forward, Panzer IIIs, IVs and assault guns fanning to the flanks and rear",
                    ],
                    real: "Hoth had discussed with Manstein, since early May, turning towards Prokhorovka, because he expected large Soviet armoured reserves from the east.",
                  },
                  air: {
                    units: [
                      "Luftflotte 4, under Richthofen until later in 1943",
                      "The Hs 129 tank-busters of Schlachtgeschwader 1",
                    ],
                    real: "Three Soviet air armies, the 2nd, 16th and 17th, were committed, the 2nd and 17th on the southern face, and the Hs 129s inflicted heavy losses on Soviet tanks.",
                  },
                  supply: {
                    units: [
                      "Army engineers clearing mine lanes ahead of the assault, the only documented night activity, on 4/5 July",
                      "The railheads and the mud-bound roads behind the salient",
                    ],
                    real: "The Soviet belts were built around anti-tank ditches and gun emplacements, the Pakfront of mutually covering anti-tank groups, so the engineers' lanes led into prepared defences.",
                  },
                },
                // Round 23: orders from above in the campaign's hard mode (modeled, not documented).
                hardRule: { text: "Hitler insists on a Panzer-led attack with the new Tigers and Panthers in front.", lockApproach: "spearhead" },
                // Round 22. Conditions (the mud is already a terrainModifier below). Field decision: the turn
                // toward Prokhorovka, which Hoth had discussed with Manstein since early May (Wikipedia, Battle of
                // Prokhorovka, as noted on the commander roster). The payoff against each Soviet posture is modeled.
                conditions: "The spring thaw, the rasputitsa, has turned the roads to mud, and the Soviet defence has had months to dig in depth across the salient.",
                decisions: [
                  {
                    id: "prokhorovkaTurn",
                    time: "1200",
                    title: "The turn east",
                    prompt: "The southern pincer has fought its way through the first belts. Hoth has discussed with Manstein since early May whether the SS panzer corps should turn east, towards Prokhorovka, to meet the Soviet armour he expects from that direction, instead of pressing on north towards Oboyan and the link with the northern pincer. The decision cannot wait for a better map.",
                    options: [
                      {
                        id: "turnEast",
                        name: "Turn the SS panzer corps east towards Prokhorovka",
                        note: "Meet the Soviet armour in open ground, away from the strongest belts.",
                        bonus: 0,
                        bonusByPosture: {antiTankFirst: 3, reservesDeep: -3, airForward: 0},
                        reportLine: "The SS panzer corps swings east, towards Prokhorovka, with the Soviet armour somewhere ahead.",
                      },
                      {
                        id: "pressNorth",
                        name: "Keep pressing north on the original axis, through the belts",
                        note: "The plan as written, and the link with the northern pincer.",
                        bonus: 0,
                        bonusByPosture: {reservesDeep: 4, antiTankFirst: -4, airForward: -1},
                        reportLine: "The panzers keep their axis north, driving through the belts towards the link with the northern pincer.",
                      },
                      {
                        id: "haltForAir",
                        name: "Halt for a day to bring the flak and the fighters forward",
                        note: "Costs Matériel, and the Soviet reserves get a day.",
                        bonus: 0,
                        bonusByPosture: {airForward: 4, antiTankFirst: 1},
                        meters: {fuel: -1},
                        costReason: "A day's pause to bring up flak and fighters",
                        reportLine: "The advance halts for a day while the flak and the fighters are brought forward over the front.",
                      },
                    ],
                  },
                ],
                // Round 13, Craig's item #6 ("weather/terrain mechanically matters"). The opening
                // flavor paragraph above already states this as fact, sourced (Wikipedia,
                // Rasputitsa): the offensive lands in the tail end of the spring thaw, and tanks
                // are "less useful in spring and autumn" than on hard or frozen ground. Previously
                // that was scenery the mechanics never touched — Armour's effectiveness was 3,
                // full stop, mud or no mud. This is a static, KNOWN multiplier (unlike the hidden
                // enemy posture) applied in effectiveWeight() — the player can see and plan around
                // it the same way they can read the flavor text, rather than it being one more
                // hidden roll. 0.85 (a 15% cut) is deliberately mild: nowhere near the -0.5 an
                // approach's own tradeoff can apply, since the mud is a condition of the ground,
                // not a doctrine choice, and shouldn't be able to out-punish an actual plan. Omaha
                // gets no equivalent field — its weather cost is already the reason Air's base
                // effectiveness (1.6) is the lowest of that battle's four categories, so adding a
                // second, separate terrain penalty on top would double-count the same historical
                // fact. check-battle-balance.js's weightFor was updated to apply this too.
                terrainModifiers: { armour: 0.85 },
                terrainNotes: { armour: "slowed by the rasputitsa mud" },
                // Round 4 (Craig, mobile playtest: "should be done as a situation report and
                // written in the right perspective — Sir, we have..."). Rewritten as an
                // intelligence officer's spoken report to the commander rather than reference
                // prose — same sourced figures as round 2, word for word on every number, just
                // reframed as dialogue. One correction worth flagging: these are Soviet (enemy)
                // strength estimates, not German strength — "Sir, we have 1.9 million troops"
                // would misstate whose army that figure describes, so each line reports it as
                // "their" / "Soviet" strength, the way a staff officer actually would.
                categoryContext: {
                  divisions:
                    "Reconnaissance and signals intercepts put Soviet strength in the Central and Voronezh Fronts at about 1.9 million troops, before counting the reserve armies held right out of the first defence. They're positioned for counterattack after the initial German assault has spent itself, not to hold the line today.",
                  armour:
                    "Soviet armour reserves run to something like 4,900 tanks and self-propelled guns behind these lines. One-third lighter T-60s and T-70s; the rest mostly T-34. Much of it is already dug in as gun emplacements rather than held for manoeuvre.",
                  air:
                    "Nearly 2,800 Soviet aircraft are massed for this operation, almost the entire front-line strength of the VVS committed to one battle. The Luftwaffe should own the sky over the southern face when the attack opens. How long it holds it remains an open question.",
                  supply:
                    "Defensive belts 130 to 150 kilometres deep guard either side of the salient, backed by upward of 25,000 guns and mortars. Mine densities reach 2,500 anti-personnel and 2,200 anti-tank mines per kilometre of front, six times what lay in front of Moscow in 1941.",
                },
                // Round 6 (Craig: "two bars... move backward and forwards... doing flashups of
                // what may have happened"). Short battlefield vignettes drawn during
                // BattleSimulationScreen's animated reveal, weighted toward whichever category
                // the player actually put chits in — see that component. Deliberately a
                // different bar from categoryContext/situation text above: these are illustrative
                // texture for a few real, sourced details already established elsewhere in this
                // node (Tigers leading the wedge, the AT-gun "Pakfront" belts, the minefields, a
                // genuinely contested sky), not new individually-sourced claims — no unit numbers,
                // named officers, or specific events invented here, just plausible generic beats
                // consistent with what the node's own verified text already says.
                // Round 12 (Craig's item #5, "richer dispatch text"): expanded from 3 variants to
                // 5 per category so a replayed battle doesn't keep showing the same handful of
                // lines. Same rule as the original round-6 set: illustrative texture consistent
                // with what this node's own verified text already establishes (Tigers leading
                // the wedge, the Pakfront belts, the minefields, a contested sky) — no new unit
                // numbers, named officers, or specific events invented here.
                flashups: {
                  divisions: [
                    "The infantry pushes into the first trench line, yard by yard.",
                    "A forward company loses cohesion under artillery fire. The line holds anyway.",
                    "Reserves move up behind the lead battalions.",
                    "A trench changes hands twice in an hour before it holds.",
                    "Pioneers clear a communications trench room by room.",
                  ],
                  armour: [
                    "The armoured wedge grinds forward, drawing the Pakfront's fire onto its glacis.",
                    "A tank brews up in the antitank belt; the column presses on regardless.",
                    "The spearhead reaches the second defensive line.",
                    "A Tiger's frontal armour shrugs off two hits and keeps closing.",
                    "The column loses momentum picking a way around a minefield's edge.",
                  ],
                  air: [
                    "Stukas work over the gun line ahead of the advance.",
                    "A flight of Soviet ground-attack aircraft catches a column in the open.",
                    "The sky over the breach is contested. Neither side holds it for long.",
                    "A dogfight breaks up high overhead; nobody on the ground looks up long.",
                    "Flak claims one of the escort fighters on its second pass.",
                  ],
                  supply: [
                    "Engineers lift another string of mines from the lane ahead.",
                    "An ammunition column finally catches up to the forward companies.",
                    "A fuel truck goes up on a mine meant for something bigger.",
                    "A cleared lane is reseeded by Soviet engineers under cover of dark before dawn.",
                    "The forward dressing station is already short of morphine.",
                  ],
                },
                // Round 10 (Craig's items 2, 3, 5). reportTimes stamp each battle-report line as a
                // dispatch; idleLines replace round 7's out-of-world "No chits went to X" with what
                // an uncommitted arm actually looks like from headquarters; verdicts replace "The
                // Odds Broke Your Way" (game language — and the report no longer shows odds at
                // all, since a general wouldn't know the road not taken). counterattack: the
                // battle's second mid-battle decision. Sourced: Hoth "expected large Soviet
                // armoured reserve forces to arrive from the east" (Wikipedia, Battle of
                // Prokhorovka), and the flank east of his advance was exactly where Kempf's corps
                // was meant to cover him — so the counterattack tests Divisions (the infantry
                // holding the flank), not Armour. That also means the old all-armour plan is now
                // exposed on the flank, which is the point. Heavier when the Soviet armour was
                // held deep (reservesDeep), since that reserve IS the counterattack.
                reportTimes: { open: "0430", contact: "0515", cats: ["0600", "0730", "0900", "1100"], reserve: "1300", counter: "1500" },
                // Round 12: each idle line is now a small pool, not a single fixed sentence, so
                // an uncommitted arm doesn't read identically on every replay (see BattleSimulationScreen's
                // idleLine picker).
                idleLines: {
                  divisions: [
                    "No infantry behind the tanks. There's nobody to hold what they take.",
                    "The infantry stays in its jump-off trenches. Nothing moves behind the armour.",
                  ],
                  armour: [
                    "The panzers are still in their assembly areas. Nothing is breaking the gun line.",
                    "The tanks sit idling behind the start line, engines running, going nowhere.",
                  ],
                  air: [
                    "No Luftwaffe over the breach. Soviet aircraft have the sky to themselves.",
                    "The airfields behind the line stay quiet all morning.",
                  ],
                  supply: [
                    "No engineers at the minefields. The lanes stay closed.",
                    "The ammunition dumps stay put. Nothing moves forward to feed the attack.",
                  ],
                },
                verdicts: ["The Breach Is Open", "The Attack Bogs Down"],
                // Round 13, item #1: quality-graded subtitle under the verdict heading — see
                // computeBattlePlanCosts's grade comment for exactly what earns which label.
                verdictGrades: {
                  clean: "Every arm did its job at once, and the line simply gave way.",
                  costly: "The breach is open, but it cost more than the plan allowed for.",
                  marginal: "The attack stalls a yard short of the wire. The plan held up; the day didn't.",
                  total: "The attack doesn't stall so much as come apart.",
                },
                counterattack: {
                  category: "divisions",
                  severity: { antiTankFirst: 1, airForward: 1, reservesDeep: 2 },
                  warn: {
                    1: "Soviet tank brigades are coming in against the right flank of the breach.",
                    2: "The Soviet tank armies held back east of the salient are coming in against the right flank, in strength.",
                  },
                  results: {
                    repulsed: "The flank holds. The Soviet tanks are thrown back with heavy losses.",
                    heldAtCost: "The flank holds, just, and the infantry on it are badly cut up.",
                    broke: "The Soviet tanks break into the flank before anyone can stop them.",
                    gaveGround: "The flank pulls back and gives up ground to keep the line intact.",
                  },
                },
              },
              uncertain: [
                {
                  // Historical Divergence Mode: forkPanthersFixed nudges this same roll rather
                  // than adding a separate branch — the mud-and-breakdowns failure mode below
                  // explicitly cites Panther engine fires as part of what tips it, so a fixed
                  // reliability problem is a legitimate thumb on this exact scale. Same pattern
                  // established by forkEastAfricaSlow (italy).
                  weight: modWeight(50, meters.fuel) + (flags.forkPanthersFixed ? 15 : 0),
                  title: "The incomplete fortress",
                  setFlags: { kurskResult: "breach" },
                  impact: { manpower: 0, fuel: 0, initiative: 1 },
                  outcome: flags.forkPanthersFixed
                    ? "The spring attack catches the defensive system with its third belt unfinished and its armoured reserves not yet assembled, and, without the engine fires historically thinning the panzer regiments before they even reached contact, the salient's neck is pinched at costs the panzer force can bear. Not a war-turning victory, the Red Army's depth absorbs even this, but the panzer reserve survives the year as a fighting force, which the historical July attack cannot say. Manstein's clock argument, vindicated twice over, and now there is a real question of what to do with the opening it bought."
                    : "The spring attack catches the defensive system with its third belt unfinished and its armoured reserves not yet assembled, and the salient's neck is pinched at costs the panzer force can bear. Not a war-turning victory, the Red Army's depth absorbs even this, but the panzer reserve survives the year as a fighting force, which the historical July attack cannot say. Manstein's clock argument, vindicated, and now there is a real question of what to do with the opening it bought.",
                },
                {
                  weight: 100 - (modWeight(50, meters.fuel) + (flags.forkPanthersFixed ? 15 : 0)),
                  title: "The mud and the breakdowns",
                  setFlags: { kurskResult: "bogged" },
                  impact: { manpower: -2, fuel: 0, initiative: 0 },
                  outcome: flags.forkPanthersFixed
                    ? "The spring ground bogs down the assault formations, as those who wanted to wait had warned, and the 'incomplete' defences turn out to be complete enough. The engine repairs spare the panzers one kind of failure, but not the mud, and not the belts that were finished after all. The offensive is broken off with the panzer reserve bloodied for even less than the historical battle bought."
                    : "Spring ground conditions bog the assault formations as the wait-faction warned, the early-production Panthers shed engines and catch fire at rates even worse than their historical July debut, and the 'incomplete' defences turn out to have been complete enough. Historians who argue the early strike was a mirage, that ANY attack into that salient fails, get their evidence. The offensive is broken off with the panzer reserve bloodied for even less than the historical battle bought.",
                },
              ],
            });
            base.push({
              label: "Wait for the Panthers, launch in July as planned",
              advisor: { name: "Hitler", position: "The new weapons will decide it, so the attack must not fail and therefore must not go before the Panthers are ready." },
              historical: true,
              setFlags: { kursk: "attack" },
              // Open at any fuel level (round 25 review: the record's order is never gated). Short of fuel, the attack costs more men.
              impact: offensivePossible ? { manpower: -1, fuel: -1, initiative: 0 } : { manpower: -2, fuel: -1, initiative: 0 },
              next: "twoFires1943",
              outcome:
                "The wait let the Red Army deepen the most heavily mined and fortified defensive system it had ever built, and every week of delay made the reconnaissance photographs worse. Losses in armour and veteran crews were severe, dozens of the new Panthers were lost to breakdowns and fires before reaching the enemy, and the battle effectively ended German strategic offensive capacity in the east for the rest of the war.",
            });
            base.push({
              label: "Cancel the offensive entirely; shift to elastic defence",
              advisor: { name: "Guderian", position: "Whether Kursk is worth attacking at all this year is open to doubt, and he puts that to Hitler directly." },
              attested: { by: "Guderian", text: "How many people do you think even know where Kursk is?", source: "Guderian, Panzer Leader (1952), his account of the conference with Hitler in early May 1943" },
              setFlags: { kursk: "cancelDefend", preservedReserve: true },
              favor: 1,
              // Short of fuel there is none to save by calling the offensive off (round 25 review: keeps the open July order within four points of this one).
              impact: offensivePossible ? { manpower: 2, fuel: 1, initiative: -1 } : { manpower: 2, fuel: 0, initiative: -1 },
              next: "twoFires1943",
              outcome: offensivePossible
                ? "Guderian's actual argument, nearly verbatim. A pure defensive posture preserves the panzer reserve rather than spending it against prepared positions, at the cost of permanently ceding the initiative to the Red Army. Most commanders still argued for some version of the attack, which should be kept in mind when judging how 'obvious' the right answer looks from here."
                : "This is Guderian's argument, with the fuel returns behind it. On stocks this low the offensive could only have been fought with fuel the defence will need, so Citadel is called off before it can spend it. The panzer reserve is kept for the defensive battles to come, and the initiative in the East passes to the Red Army.",
            });
            return base;
          })(),
        };
        },
        get kurskBreach43() {
          return {
          date: "MAY 1943",
          title: "The Breach",
          historicalRecord: false,
          situation:
            (flags.kurskResult === "breach"
              ? "The salient's neck is pinched, its third defensive belt still unfinished when the panzer spearheads reach it. For a few days the attack has what the real July offensive never had. The ground is open, the defence is still building its depth, and the enemy reserves have not yet arrived. It will not last, since the Red Army's reserves are already moving to close the gap, but for now the choice is real. Push through while the gap exists, or take what has been won and pull back before those reserves arrive."
              : "The spring offensive is broken off. Mud, breakdowns and defences that proved complete enough settled the matter before it could really be tested. There is little left to decide here except how cleanly the withdrawal is managed.") +
            (flags.forkPanthersFixed && flags.kurskResult === "breach"
              ? " The panzer regiments in this exploitation are not the ones losing tanks to engine fires, as the early Panther units did in the real battle. Whatever this offensive runs out of first, it will not be armour lost to its own machinery."
              : "") +
            // Round 10 (item 8): how the Order of Battle was fought, if it was (dev build only).
            keyBattleEcho("kursk", flags),
          choices:
            flags.kurskResult === "breach"
              ? [
                  {
                    label: "Push through the gap: commit the reserve before it closes",
                    advisor: { name: "Manstein", position: "This is the entire argument for striking early, made physical. Not spending the opening now means the early strike was spent for nothing." },
                    setFlags: { kurskBreach: "exploited" },
                    impact: { manpower: -1, fuel: -1, initiative: 1 },
                    next: "twoFires1943",
                    uncertain: [
                      {
                        weight: modWeight(35, meters.fuel),
                        title: "The breach widens",
                        impact: { manpower: 1, fuel: -1, initiative: 1 },
                        next: "kurskAftermath43",
                        outcome:
                          "The push does better than the cautious estimate. The gap widens before Soviet reserves can seal it, and a meaningful slice of the salient's defenders are cut off rather than merely mauled. It is the best tactical result the eastern war reaches without help from diplomacy, and it was won by a general willing to spend a fragile advantage before it disappeared. What OKW does with an eastern success, a rare one, is its own question.",
                      },
                      {
                        weight: 100 - modWeight(35, meters.fuel),
                        title: "The reserves arrive anyway",
                        impact: { manpower: -2, fuel: 0, initiative: 0 },
                        outcome:
                          "The push runs into exactly what Soviet planning meant it to meet, fresh reserves arriving on time to seal a gap that their doctrine of defence in depth assumed would open somewhere. The exploitation costs more than the early strike's opening advantage was worth.",
                      },
                    ],
                  },
                  {
                    label: "Consolidate: take the win and withdraw before the reserves close the gap",
                    advisor: { name: "Model", position: "A window was given, not a door. Take the prisoners and the guns already in hand and be satisfied that the moment was chosen at all." },
                    setFlags: { kurskBreach: "banked" },
                    impact: { manpower: 1, fuel: 0, initiative: 0 },
                    next: "twoFires1943",
                    outcome:
                      "The early strike's tactical win is kept and not pushed further. The panzer reserve withdraws intact, and the offensive ends as a clear, moderate success instead of a toss-up for a bigger one. It is less dramatic than pushing on, and it is the kind of victory that can be repeated, which this war seldom offered.",
                  },
                ]
              : [
                  {
                    label: "Withdraw in good order: take the time to bring out the wounded and the salvageable equipment",
                    advisor: { name: "Manstein", position: "The attempt failed, which is not the same as failing to learn from it. Get the survivors out cleanly and everything worth keeping with them." },
                    setFlags: { kurskWithdrawal43: "clean" },
                    impact: { manpower: 1, fuel: -1, initiative: -1 },
                    next: "twoFires1943",
                    outcome:
                      "The slower course is a deliberate withdrawal. It costs fuel and time that neither side can spare, and in return it brings out wounded who would otherwise be left behind and equipment that would otherwise be abandoned to the mud. There is little drama in it, since mud and metallurgy decided the failed offensive before any commander's judgment came into it, but what comes out of this retreat is a formation, not a rout.",
                  },
                  {
                    label: "Break contact fast: leave the slower vehicles and the wounded transport behind",
                    advisor: { name: "Model", position: "A clean retreat and a fast one are different orders, and only one of them is affordable this month." },
                    setFlags: { kurskWithdrawal43: "fast" },
                    impact: { manpower: -1, fuel: 1, initiative: -1 },
                    next: "twoFires1943",
                    outcome:
                      "The faster course. A quick disengagement gets most of the force clear before Soviet reserves can interfere, but it leaves behind men and equipment that a few more hours of deliberate movement would have brought out. The mud and the metallurgy decided the offensive's failure. This decides who pays for the retreat from it.",
                  },
                ],
        };
        },
        get kurskAftermath43() {
          return {
          date: "JUNE 1943",
          title: "A Rare Eastern Confidence",
          historicalRecord: false,
          situation:
            "A tactical win at Kursk. On this front in 1943 that is rare enough to change the mood of the briefing room for a day, as well as the map. The temptation now is the one that has failed every time it was tried on a larger scale. Does a real local success justify pressing further east, or is the lesson that one good week does not change what three years of losses and production figures have already settled?",
          choices: [
            {
              label: "Press the advantage: commit towards a wider summer offensive while morale favours it",
              advisor: { name: "Manstein", position: "Two years of hearing the war cannot be won, and one week of a local victory. Test what the second fact is worth before the first reasserts itself." },
              historical: false,
              setFlags: { kurskAftermath43: "press" },
              favor: 1,
              impact: { manpower: -1, fuel: -1, initiative: 1 },
              next: "expandedOffensive43",
              outcome:
                "The tactical win buys one real thing before the old pattern returns, a choice about how far to spend it, instead of the instant overextension that this temptation has produced every other time. What that choice is worth is the next question.",
            },
            {
              label: "Take it and hold: treat the win as what it is, a good week and not a turning point",
              advisor: { name: "Model", position: "Two years have produced one good week, and it should be treated as one good week." },
              setFlags: { kurskAftermath43: "hold" },
              impact: { manpower: 1, fuel: 0, initiative: 0 },
              next: "twoFires1943",
              outcome:
                "The tactical win is kept without being made to mean more than it does. The line settles on better ground, and the front avoids the overreach that a less careful command would have found almost impossible to resist. It is the right answer nearly every time this temptation comes up, and it is seldom the one chosen.",
            },
          ],
          };
        },

        get expandedOffensive43() {
          return {
          date: "JULY 1943",
          title: "How Far a Good Week Reaches",
          historicalRecord: false,
          situation:
            "After Kursk the eastern war leaves the record further than anywhere else. Germany never had a tactical win here to use, so nothing that follows is documented. It is reasoned forward from the real order of battle of 1943. The panzer reserve that survived the early strike is real and well forward. So is everything that wore down every eastern offensive since 1941. There are Soviet reserves that intelligence never fully counts, a production gap that widens every quarter, and a supply system never built for an advance this deep. Those facts still hold. What is uncertain is how much ground a hard-won advantage gains before they tell.",
          choices: [
            {
              label: "Drive on Kursk's railhub approaches: turn a tactical win into an operational one",
              advisor: { name: "Manstein", position: "The argument is over spending an advantage that will be gone next week whatever we do, so spend it now while the numbers still allow the question." },
              setFlags: { expandedOffensive43: "drive" },
              impact: { manpower: -2, fuel: -2, initiative: 1 },
              next: "twoFires1943",
              uncertain: [
                {
                  weight: modWeight(20, meters.fuel),
                  title: "The rare case: the offensive outruns its own expiration date",
                  impact: { manpower: 1, fuel: -1, initiative: 1 },
                  outcome:
                    "This is the best case, and it is a narrow one. The fresh Soviet reserves are still assembling and not yet committed, and the drive gets well beyond what was expected, an operational gain and not only a tactical one. It does not change the war. The production totals and the reserves forming behind the gap see to that. What it gains is a better defensive line for the winter this front is always fighting towards.",
                },
                {
                  weight: 100 - modWeight(20, meters.fuel),
                  title: "The numbers tell, as expected",
                  impact: { manpower: -2, fuel: -1, initiative: 0 },
                  outcome:
                    "Every serious study of this scenario comes to the same conclusion. The Soviet reserves that stopped every eastern ambition since Moscow are already moving, whether or not this year's intelligence has found them, and one tactical win at Kursk was never going to change the balance of 1943. The drive stalls in the same overextension as every larger one before it, on a smaller scale.",
                },
              ],
            },
            {
              label: "Take the salient's shoulders and stop: a bounded gain, not an open-ended push",
              advisor: { name: "Model", position: "The whole summer was never asked for, only the ground immediately in front, taken cleanly, and then a line that can be held through the winter." },
              setFlags: { expandedOffensive43: "bounded" },
              impact: { manpower: 1, fuel: 0, initiative: 0 },
              next: "twoFires1943",
              outcome:
                "A limited objective is taken and then held, not pushed beyond what the supply lines and the Soviet reserves still forming would allow. It's a smaller story than the drive's best case, and a more repeatable one.",
            },
          ],
        };
        },
        get twoFires1943() {
          return {
          date: "SEPTEMBER 1943",
          title: "Two Fires at Once",
          historicalRecord: true,
          situation:
            "Italy has signed an armistice and left the Axis. Occupying the peninsula and disarming the Italian forces, Operation Achse, needs divisions, and the Dnieper line in Ukraine needs the same divisions if it is not to give way under the Soviet pressure that has not let up since Kursk. There is no reserve large enough to meet both in full.\n\nThis is not boldness against caution. It is a question of which of two real crises gets the next division, and it has to be decided on estimates. Nobody knows how fast the Italian units will resist or dissolve. Your army group commanders say the Dnieper can hold for weeks without reinforcement, and they have said that before." +
            (flags.vlasov43 === "committed"
              ? " The Russian Liberation divisions this command chose to organise in earnest are, this month, the kind of reserve that wasn't supposed to exist, not enough to make either fire fully answerable, but enough to make the choice between them slightly less brutal than it would otherwise be."
              : "") +
            (flags.kursk === "cancelDefend"
              ? " The panzer reserve Guderian argued for preserving rather than spending at Kursk is the only reason there's a real division to argue about sending either direction at all."
              : flags.kursk === "attack"
              ? " What's left of the armour that waited for the Panthers and then spent itself against Kursk's defences in July is not, this month, a reserve either crisis can draw on." +
                // Round 13, item #9 (dev build only): a second, later node reacting to HOW the
                // Order of Battle went at Kursk, not just that it happened — a clean breakthrough
                // left more intact by September than a costly one did, and a total collapse left
                // less than the base sentence above already assumes.
                (flags.kurskGrade === "clean"
                  ? " What did come out of the breach at least came out whole, so the cupboard is not quite as bare as it might have been."
                  : flags.kurskGrade === "total"
                  ? " What's left isn't much more than the divisions that never went in at all."
                  : "")
              : ""),
          choices: [
            {
              label: "Prioritise Italy first: secure the peninsula before reinforcing the east",
              advisor: { name: "Kesselring", position: "An unsecured Italy is an Allied highway pointed at the Reich's soft border. The Dnieper is a river and the Alps are a wall, but only if what stands in front of them is held." },
              historical: true,
              setFlags: { priority1943: "italyFirst" },
              impact: { manpower: -1, fuel: 0, initiative: 0 },
              next: "mussoliniRescue43",
              outcome:
                "Close to what happened. Forces placed in advance under Kesselring and Rommel disarmed most Italian units within days of the armistice, a German success. But it meant the Dnieper line got reinforced late, and Soviet forces advanced through Ukraine somewhat faster in the second half of 1943 than they would have with earlier eastern reinforcement.",
            },
            {
              label: "Prioritise the East first: stabilise the Dnieper, manage Italy with what's left",
              advisor: { name: "Manstein", position: "Italy defects with or without German divisions, while the Dnieper holds only with them, so the ranking is not difficult." },
              setFlags: { priority1943: "eastFirst" },
              impact: { manpower: 1, fuel: 0, initiative: -1 },
              next: "dnieperStabilized",
              outcome:
                "Not what happened. Germany's real response to the Italian armistice was fast and planned in advance. Slowing that down to reinforce Ukraine first plausibly firms up the Dnieper line somewhat, but leaves Italy's occupation less complete and more contested, a problem that lingers on the southern flank rather than being resolved quickly.",
            },
            {
              label: "Split reserves evenly between both fronts",
              advisor: { name: "Jodl", position: "Both fires are real, so half a fire brigade goes to each, and there is no other way to divide it." },
              setFlags: { priority1943: "split" },
              impact: { manpower: -1, fuel: 0, initiative: 0 },
              next: "vWeaponsProduction44",
              outcome:
                "The same lesson as Case Blue the year before, this time as a straight question of allocation and not an aggressive throw. A reserve too thin to meet either crisis in full ends up meeting neither.",
            },
          ],
        };
        },
        get mussoliniRescue43() {
          return {
          date: "SEPTEMBER 12, 1943",
          title: "Gran Sasso",
          historicalRecord: false,
          situation:
            "Mussolini has been under arrest since the Fascist Grand Council voted him out on 25 July, moved between locations by Badoglio's new government and currently held at a mountaintop hotel on the Gran Sasso massif, reachable only by cable car. Hitler wants him found and brought out. The man has no military value left; a rescued and reinstalled Duce is worth something as a political fact. He means continued Italian collaboration, a legal fiction of Fascist government in whatever part of the peninsula stays under German control, and an answer to Badoglio's armistice that is more than silence. Otto Skorzeny's commando unit has a plan (a glider assault directly onto the hotel's mountainside, no approach road to secure) that several officers here consider closer to a stunt than an operation.",
          choices: [
            {
              label: "Authorise the Gran Sasso raid: rescue Mussolini and install him as head of a reconstituted Fascist state",
              advisor: { name: "Skorzeny", position: "Give the gliders and he will be in Vienna by morning. Give a division instead and the gliders will still be needed." },
              historical: true,
              setFlags: { mussolini43: "rescued" },
              impact: { manpower: 0, fuel: 0, initiative: 0 },
              next: "italyPartisans",
              outcome:
                "What happened. A hundred or so commandos land by glider on the mountainside itself, and the Italian garrison guarding the hotel does not fire a shot. Mussolini is flown out in an overloaded light aircraft that barely clears the ridge on takeoff, delivered to Hitler within days, and installed as nominal head of the Italian Social Republic at Salò. It is a state with an army and its own money, and almost no authority of its own. German forces make the peninsula's military and security decisions, whatever Salò's ministries claim. Mussolini himself, by every account from those who see him afterwards, governs it as a diminished man performing a role rather than exercising power. What the rescue buys is a name to put on Italian collaboration. It does not buy back the Duce who existed before 25 July.",
            },
            {
              label: "Let him be: don't spend the operation, administer northern Italy directly instead",
              advisor: { name: "Rommel", position: "His signature is not needed on occupation orders, and the divisions this raid claims to free up will not be freed in any case, so the theatre can be skipped." },
              setFlags: { mussolini43: "abandoned" },
              impact: { manpower: 0, fuel: 0, initiative: 0 },
              next: "italyPartisans",
              outcome:
                "The commandos are not sent, and Mussolini stays where Badoglio's government put him, a prisoner, and later a prisoner of the Allies, his political life over from the day of his arrest. Northern Italy still gets occupied and administered as it does regardless of whether a puppet Duce sits nominally atop it; what's lost is the propaganda value of a reconstituted Fascist state and whatever collaborationist recruitment his name still carries in September 1943, which by most contemporary estimates was already thinner than Berlin wanted to believe.",
            },
          ],
        };
        },
        get italyPartisans() {
          return {
          date: "LATE 1943",
          title: "The Cost of a Secured Italy",
          historicalRecord: true,
          situation:
            "Italy was secured fast, but a fast occupation is not a quiet one. Organised partisan resistance is growing in the mountains and the industrial north, as it did in the real war. Estimates of partisan strength mean almost nothing. They range from a few thousand active fighters to fifty thousand or more, depending on how you count, and the number grows with every Allied supply drop. The direction is certain. It will keep drawing security divisions away from other fronts for the rest of the war, whatever is decided here." +
            (flags.mussolini43 === "rescued"
              ? " The Salò Republic's Black Brigades give this occupation something the alternative would not have had, Italian manpower willing to fight other Italians, though what they cost in reliability and local standing is a separate matter from what they add in numbers."
              : flags.mussolini43 === "abandoned"
              ? " With no restored Fascist government to provide even nominally Italian security forces, this occupation runs on German manpower alone. There are fewer problems of divided loyalty and local legitimacy, and also fewer men for the mountains."
              : ""),
          choices: [
            {
              label: "Commit dedicated security divisions to suppress it now",
              advisor: { name: "Kesselring", position: "Behind the front line there must be quiet or there is no front line, and the mountains must be dealt with." },
              historical: true,
              setFlags: { italyOutcome: "suppressed" },
              impact: { manpower: -1, fuel: 0, initiative: 0 },
              next: "italianLine43",
              outcome:
                "What happened. German operations against the partisans in Italy tied down real manpower through 1944 and into 1945, a steady drain on the western reserve that never quite goes away for the rest of the war, whatever else is decided.",
            },
            {
              label: "Rely on a minimal garrison; accept ongoing instability instead",
              advisor: { name: "Westphal", position: "Chasing bands through the Apennines is how divisions disappear without a battle to show for it. Garrison the roads and save the rest for a front that counts." },
              setFlags: { italyOutcome: "unstable" },
              impact: { manpower: 0, fuel: 0, initiative: -1 },
              next: "italianLine43",
              outcome:
                "A lighter garrison frees more manpower for the west sooner. But Italian partisan networks (increasingly supported by Allied liaison officers and supply drops, as they historically were) grow bolder under a thin occupation, and the divisions this choice tried to save get pulled back in eventually anyway, later and under worse terms.",
            },
          ],
        };
        },
        get dnieperStabilized() {
          return {
          date: "LATE 1943",
          title: "Holding the Dnieper",
          historicalRecord: false,
          situation:
            "Reinforcing the Dnieper line ahead of Italy bought real stability through the autumn, but the Red Army is testing it with a major crossing attempt near Kiev itself, the same city fought over two years earlier. Signals intelligence puts the crossing force at anything from two armies to a whole front, a range too wide to plan against, and that is the real finding. Meanwhile Italy's occupation, undermanned, is generating more organised partisan resistance than the historical record saw, tying down security forces that would otherwise be freed up." +
            (flags.kursk === "cancelDefend"
              ? " The mobile reserve available to answer this crossing exists in real strength for one reason. Kursk was never spent trying to break a salient this command's own tank general argued against attacking in the first place."
              : flags.kursk === "earlyStrike"
              ? " Whatever this line can commit to sealing the crossing is thinner for it. The early strike at Kursk used up armour this front could use now."
              : ""),
          choices: [
            {
              label: "Commit the last mobile reserve to seal the Dnieper crossing",
              advisor: { name: "Manstein", position: "A river line with a hole in it is not a line. Seal it now with everything, or begin drawing next year's maps further west." },
              setFlags: { dnieper: "sealed" },
              impact: { manpower: 1, fuel: 0, initiative: 0 },
              next: "firmestLine43",
              outcome:
                "Speculative. This is the firmest line Germany holds in the east at any point in the war, a real improvement on the autumn of 1943. It is paid for with the mobile reserve that would otherwise matter more later, in the west. A quiet eastern front is an unfamiliar thing, and it raises its own question about what the line is now for.",
            },
            {
              label: "Let the local crossing succeed; preserve the reserve for the west instead",
              advisor: { name: "Rundstedt", position: "The east is a wound being managed and the west is the verdict. Keep the reserve and spend it where the war is decided." },
              setFlags: { dnieper: "conceded", preservedReserve: true },
              impact: { manpower: -1, fuel: 0, initiative: 0 },
              next: "vWeaponsProduction44",
              outcome:
                "This accepts a real but local setback in the east to keep a reserve that will matter later, at Normandy and perhaps in the Ardennes, instead of spending it to seal a crossing that would soon be contested again anyway.",
            },
          ],
        };
        },
        get italianLine43() {
          return {
          date: "OCTOBER – NOVEMBER 1943",
          title: "Where Italy Is Held",
          historicalRecord: true,
          contested: true,
          situation:
            "With the peninsula occupied, it has to be decided where to defend it, and the two officers holding the file disagree completely.\n\nRommel, commanding in the north, wants southern and central Italy given up without a serious fight and the line drawn in the northern Apennines. It would be short and close to the Alps, it could be held by fewer divisions, and the divisions freed could go where the war is being decided. Kesselring wants the opposite, a forward defence south of Rome. He argues that the Italian terrain favours the defender so heavily that a determined stand costs the Allies far more than it costs the Reich, and that it keeps their bombers away from the southern approaches.\n\nBoth cases are serious and the record does not decide between them. Kesselring got his way historically, and his campaign is usually rated the most effective long delaying action of the war, twenty months from Salerno to the Po. Whether those months were worth what the divisions holding them might have done elsewhere is still argued in both directions.",
          choices: [
            {
              label: "Kesselring's line: forward defence south of Rome, and make them pay for every ridge",
              advisor: { name: "Kesselring", position: "The country was built for defence and Kesselring intends to present the bill. Give him the divisions and he will sell ground by the yard at a price no attacker has budgeted for." },
              historical: true,
              setFlags: { italianLine43: "forward" },
              impact: { manpower: -1, fuel: -1, initiative: 1 },
              next: "stockholmFeelers43",
              outcome:
                "This is what Hitler decided, and on its own terms it worked. One prepared line after another (the Volturno, the Gustav, the Gothic) held for twenty months, tying down large Allied forces in a theatre that never became decisive, and made Cassino and Anzio mean what they mean now. The bill is the one Rommel predicted and Kesselring's defenders still contest. Those divisions were in Italy, and therefore not in France in June or on the Vistula in July.",
            },
            {
              label: "Rommel's line: abandon the south, hold the northern Apennines, send the difference where the war is decided",
              advisor: { name: "Rommel", position: "Kesselring proposes to sell Italy slowly, and I want to know what the proceeds will buy, when the east is losing the war while we discuss ridges outside Naples." },
              setFlags: { italianLine43: "apennines", rommelLine43: true },
              impact: { manpower: 2, fuel: 1, initiative: -1 },
              next: "stockholmFeelers43",
              outcome:
                "Contested. This is Rommel's argument, and its consequences cut in two directions that no study has settled. The short northern line needs fewer divisions, and the divisions released are real ones going somewhere they may matter more. What is given up is just as real. Allied bombers on the southern airfields can reach targets the Reich had thought out of range, and Kesselring's twenty-month campaign no longer ties down the Allies in the south. Whether it pays depends entirely on how the released divisions are used.",
            },
          ],
        };
        },
        get stockholmFeelers43() {
          return {
          date: "SEPTEMBER – DECEMBER 1943",
          title: "The Stockholm Channel",
          historicalRecord: true,
          contested: true,
          situation:
            "A report arrives through the Ostministerium that the Foreign Office would prefer not to have in writing.\n\nPeter Kleist, an official with eastern-policy responsibilities, has been meeting Edgar Clauss, a Baltic German businessman in Stockholm with access to the Soviet legation, who says Moscow is willing to discuss terms. Contacts of this kind are real and documented. They run through 1943 and reach Alexandrov of the Central European desk at the Soviet foreign ministry, and Ribbentrop tolerated them without ever being allowed to pursue them, because Hitler refused.\n\nWhat is genuinely disputed is what Stalin was doing. One school has Moscow seriously testing a separate peace in a year when the second front kept failing to arrive and the Red Army was still taking enormous casualties. The other has the feelers as deliberate leverage, conducted loudly enough for London and Washington to hear, to extract commitments from allies Stalin did not trust. Nobody in Berlin can tell which it is." +
            (flags.rommelLine43
              ? " There is one difference. The divisions released from Italy make any line in the east offered here more credible, because this time there is something standing behind the offer."
              : ""),
          choices: [
            {
              label: "Authorise the channel: explore an eastern armistice seriously, whatever Berlin has to be told afterwards",
              advisor: { name: "Kleist", position: "These meetings have been described as accidental and they are not. The man across the table has a legation behind him, and he asks questions that only matter if someone intends to answer them." },
              setFlags: { stockholm43: "pursued" },
              favor: -2,
              impact: { manpower: 0, fuel: 0, initiative: 1 },
              next: "vWeaponsProduction44",
              uncertain: [
                {
                  weight: modWeight(20, meters.manpower),
                  title: "Moscow was listening",
                  setFlags: { stockholmSerious43: true },
                  impact: { manpower: 2, fuel: 1, initiative: 3 },
                  next: "vWeaponsProduction44",
                  outcome:
                    "SPECULATIVE: no separate peace happened, and the majority historical reading is that none was ever truly available. Here the minority reading is the true one. Moscow was testing rather than performing, and an approach willing to trade eastern territory for an end to the eastern war finds a counterparty prepared to talk. What that produces is not peace in any ordinary sense, and not yet an armistice. It is a channel that is now real, known to be real by the people in it, carrying terms that will have to be taken or dropped while the war goes on around them.",
                },
                {
                  weight: 100 - modWeight(20, meters.manpower),
                  title: "Leverage, and the file closes",
                  setFlags: { stockholmLeverage43: true },
                  impact: { manpower: 0, fuel: 0, initiative: 0 },
                  next: "vWeaponsProduction44",
                  outcome:
                    "This is what most historians expect, and what the documented contacts actually produced, which was nothing. The channel stays open as long as it is useful to Moscow, as something the Western allies can be permitted to hear about, and then goes quiet without ever having been a negotiation. Hitler's refusal to countenance the approach turns out to have cost nothing real, which is not the same as it having been correct. What the exploration does cost is standing, in a regime where the discovery that terms were discussed at all is not survivable for whoever discussed them.",
                },
              ],
            },
            {
              label: "Shut the channel down and report it: Casablanca demands unconditional surrender, and Berlin will hear of this regardless",
              advisor: { name: "Ribbentrop", position: "This has been allowed to run longer than the speaker's own position can bear. It stops now, with a paper trail showing who stopped it." },
              historical: true,
              setFlags: { stockholm43: "closed" },
              favor: 1,
              impact: { manpower: 0, fuel: 0, initiative: 0 },
              next: "vWeaponsProduction44",
              outcome:
                "What happened. The contacts were never authorised as negotiations, Hitler refused every approach on principle, and the matter was dropped with nothing gained and nothing risked. What was declined was never really on offer. Since Casablanca in January 1943 the Allies had jointly demanded unconditional surrender, and a separate armistice in the east would have required Stalin to break with that in public. He did not, and the weight of the evidence is that he never would have.",
            },
          ],
        };
        },
        get firmestLine43() {
          return {
          date: "WINTER 1943–44",
          title: "What a Firm Line Is For",
          historicalRecord: false,
          situation:
            "The Dnieper holds (truly, not as a propaganda phrase) and for the first time since 1941 the eastern staff has a front that isn't a running argument about where the next collapse happens. The mobile reserve spent sealing it is gone, but the line itself doesn't need defending hour to hour anymore, and a staff unused to that particular kind of quiet immediately starts arguing about what to do with it.",
          choices: [
            {
              label: "Treat it as an opportunity: probe for a local counterstroke while the line holds",
              advisor: { name: "Manstein", position: "A firm line is a base to strike from and not a gift to be admired, and the reserve was not spent sealing it just to stand politely behind it." },
              historical: false,
              setFlags: { firmestLine43: "probe" },
              impact: { manpower: -1, fuel: -1, initiative: 0 },
              next: "vWeaponsProduction44",
              outcome:
                "A local counterstroke is launched from the newly firm line, on the argument that a defensive success is wasted if it is only ever used for defence. It runs into the same production figures that every other eastern ambition has met. A firm line changes what can be done locally. It does not change the totals that have already decided the war.",
            },
            {
              label: "Keep it purely for defence: the stability itself is the win, so do not spend it chasing more",
              advisor: { name: "Rundstedt", position: "The reserve was spent to stop the argument about this front, so a new argument about it should not start at once." },
              setFlags: { firmestLine43: "bank" },
              impact: { manpower: 1, fuel: 0, initiative: 0 },
              next: "vWeaponsProduction44",
              outcome:
                "The line's stability is treated as the whole achievement and not as a springboard for something bigger. It holds through the winter almost undisturbed, which is rare for this front at this stage of the war. Nobody tests what a quiet eastern front might have been worth to the harder fight still to come in the west, and that is deliberate.",
            },
          ],
          };
        },

        get vWeaponsProduction44() {
          return {
          date: "SPRING 1944",
          title: "The Vengeance Weapons",
          historicalRecord: false,
          situation:
            "The V-1 flying bomb is weeks from being ready for use, the V-2 rocket not far behind, and Hitler wants both in full production, weapons of revenge for a public that has taken years of Allied bombing with no answer to point to. Speer's ministry has run the numbers and reached a conclusion he is not sure anyone here wants to hear. The V-2 programme alone consumes skilled labour and material on a scale that rivals the largest weapons project the Reich has undertaken. Each rocket carries less than one heavy bomber's load, and its accuracy is measured in miles rather than yards. What the same resources could buy in fighters or army equipment is not hypothetical. His ministry has already worked out the figure.",
          choices: [
            {
              label: "Commit to maximum V-weapon production: the retaliation programme as planned, resources found regardless",
              advisor: { name: "Hitler", position: "The German people have absorbed the bombing without an answer for too long, and will now have one. The workers and material must be found wherever they are." },
              historical: true,
              setFlags: { vWeapons44: "maximum" },
              impact: { manpower: -1, fuel: 0, initiative: 0 },
              next: "normandy",
              outcome:
                "What happened. Both programmes went ahead at full scale and took skilled labour and materials. For the V-2 much of the labour came from concentration camp prisoners at Mittelwerk, held in conditions that killed more people building the rockets than the rockets killed when they landed. In the last year of the war about 10,000 V-1s and 3,000 V-2s were launched at London and Antwerp, killing several thousand civilians. That is a real toll, and a fraction of what post-war studies concluded the same resources would have achieved as fighters or equipment for the army.",
            },
            {
              label: "Cap the programme: fund V-weapon development but redirect the bulk of the resources to fighter production",
              advisor: { name: "Speer", position: "The weapon itself is not opposed, only what it costs to build at the scale demanded. Every ministry has a number it would rather not have read aloud, and this is his." },
              setFlags: { vWeapons44: "capped" },
              impact: { manpower: 1, fuel: 0, initiative: 0 },
              next: "normandy",
              outcome:
                "This is the change Speer's own ministry argued for and never fully got in the real war, a smaller retaliation programme that still exists, beside a much larger output of fighters over the last year of the war. It does not change the course of the war, because by the spring of 1944 no single production decision can. By the ministry's own figures it is still the better use of an industry with nothing to spare.",
            },
          ],
        };
        },
        get normandy() {
          return {
          date: "JUNE 1944",
          title: "Normandy",
          historicalRecord: !preservedReserve,
          meanwhile:
            "MEANWHILE AT SHAEF: Eisenhower's weather officer has given him a thirty-six-hour window and he has taken it. The deception planners are watching Fifteenth Army at Calais, and noting with satisfaction that it is not moving.",
          situation:
            (preservedReserve && meters.fuel <= -3
              ? "This command kept an armoured reserve that the real June never had, and the fuel shortage has stranded it. This spring's allocations could not cover both the reserve's readiness and the front's daily needs, and a counterstroke that cannot reach the battle is a counterstroke in name only. The reserve exists on the map. It will not appear on this one. "
              : "") +
            (preservedReserve
              ? "Allied forces have landed in Normandy. Command debates whether this is the invasion or a diversion. Fifteenth Army remains held near Calais. Because armour was preserved rather than spent earlier in the war, you have more of a reserve to respond with than the historical record did. "
              : "Allied forces have landed in Normandy. Command debates whether this is the invasion or a diversion. Fifteenth Army remains held near Calais, awaiting what Allied deception has convinced them is the 'real' landing. ") +
            "\n\nThe intelligence picture is itself the trap. FHW's order of battle credits the Allies with 75 to 90 divisions in Britain, enough for Normandy to be a feint with a second and larger blow to come at Calais. The real figure is nearer 50. The phantom divisions, the fictional army group under Patton and the double agents who confirm it all mean that every source you trust gives you the same wrong number, which is exactly why it is convincing." +
            (flags.westDoctrine === "forward"
              ? " Your doctrine of forward deployment now meets its test. If the strength was placed at the right beaches, the landing is fought at the waterline. If Fortitude fooled the deployment too, it sits at Calais watching an empty sea."
              : "") +
            (flags.usWar === "withheld"
              ? " There is one difference in this war. Because America declared war late, the American build-up in Britain is months behind the historical pace, and while the force ashore is real, the formations meant to follow it are thinner than they were in 1944."
              : "") +
            (flags.italyOutcome === "unstable"
              ? " Security divisions that might have thickened this front remain tied down against the Italian partisan war a thin garrison bought."
              : "") +
            (flags.vWeapons44 === "capped"
              ? " The fighters that this spring's production decision kept out of the V-weapon programme are over Normandy this week instead of over England. Against total Allied air superiority it is a small difference, but a real one."
              : "") +
            (flags.dunkirk === "push"
              ? " The British sector facing Sword and Gold is held by formations still rebuilding the veteran officers and NCOs lost at Dunkirk four years ago, and they have less experience than the real ones had."
              : " The British sector, facing Sword and Gold beaches, includes formations with real combat experience from 1940, the reward of an evacuation at Dunkirk four years ago that brought most of the army home."),
          choices: (() => {
            const base = [
              {
                label: "Release Panzer reserves towards Normandy immediately",
                advisor: { name: "Rommel", position: "If this is the invasion, the war is decided today on those beaches before dark. Release everything, and wake him." },
                setFlags: { normandy: "release" },
              favor: 1,
                impact: { manpower: 0, fuel: 0, initiative: 1 },
                next: "normandyCounterattack44",
                // Hidden-information choice: the situation text says the order-of-battle assessment
                // is Fortitude's trap itself — "every channel you trust is feeding you the same
                // wrong number." Whether this is the real invasion is exactly what the room can't
                // know; concealRoll keeps the odds hidden until the OutcomeScreen's reveal.
                concealRoll: true,
                uncertain: [
                  {
                    weight: modWeight(20, meters.manpower),
                    title: "Woken in time",
                    setFlags: { hitlerWoken: true },
                    impact: { manpower: 0, fuel: 0, initiative: 1 },
                    outcome:
                      "For once someone on the staff finds the nerve to wake him. The authorisation comes before dawn instead of after it, and the reserve moves while the beachhead is still thin enough for that to matter. It did not happen that way. On the real morning nobody woke him at all. What a panzer counterattack arriving in time looks like is the next question, and it's a real one.",
                  },
                  {
                    weight: 100 - modWeight(20, meters.manpower),
                    title: "The historical paralysis, repeated",
                    impact: { manpower: -1, fuel: 0, initiative: -1 },
                    outcome:
                      "What happened. Nobody on the staff will wake him, the authorisation arrives hours late whatever order is given here, and the reserve moves out under an Allied air force that has had all morning to get ready for it. Ordering the release doesn't change who's willing to act on the order at 4 a.m.: a paralysis that was institutional, not a single man's decision to make differently.",
                  },
                ],
              },
              {
                label: "Hold reserves: wait for confirmation this isn't a feint towards Calais",
                advisor: { name: "Jodl", position: "Every assessment points to the main blow at Calais, so the strategic reserve is not spent on the diversion." },
                historical: true,
                setFlags: { normandy: "hold" },
                impact: { manpower: 0, fuel: 0, initiative: -2 },
                next: "normandyConsolidation44",
                outcome:
                  "What happened, and given the intelligence you had, perhaps the 'rational' choice, which is the most instructive thing about it. Operation Fortitude's phantom army held Fifteenth Army at Calais for WEEKS after D-Day, waiting for a second invasion that never existed. The wait let the beachhead consolidate before serious armoured counterattack. Sometimes the failure isn't the decision; it's the intelligence system the decision correctly trusted. Watching that consolidation happen, day by day, is the next thing this command has to do.",
              },
            ];
            if (flags.westDoctrine === "forward") {
              base.unshift({
                label: "The doctrine's moment: fight the landing at the waterline with the forward-deployed divisions",
                advisor: { name: "Rommel", position: "This is the twenty-four hours the whole coast was built for, and whatever stands on those beaches by dark decides the war." },
                setFlags: { normandy: "waterline" },
                impact: { manpower: -1, fuel: 0, initiative: 0 },
                next: "normandyConsolidation44",
                uncertain: [
                  {
                    weight: modWeight(45, meters.manpower),
                    title: "The strength was at the right beaches",
                    impact: { manpower: 0, fuel: 0, initiative: 2 },
                    outcome:
                      "Luck is with you. Enough of the strength deployed forward sits behind the beaches the Allies actually chose to make the first day murderous. Omaha's near-failure becomes the pattern rather than the exception, two beachheads link days late, and the lodgment that historically consolidated in a week takes a month to become secure. The landing still succeeds, naval gunfire and total air supremacy see to that, but at a cost in time and blood that echoes through the rest of 1944. The best D-Day outcome on offer; what happens in the weeks it buys is the next question.",
                  },
                  {
                    weight: 100 - modWeight(45, meters.manpower),
                    title: "Fortitude fooled the deployment too",
                    impact: { manpower: -2, fuel: 0, initiative: 0 },
                    outcome:
                      "The dice expose the known weakness of the doctrine. Putting the strength forward depends on guessing where the landing will come, and the deception made sure the guess was wrong. The weight of the coastal divisions is at Calais, watching an empty sea, while the real beaches in Normandy are held at about their historical strength. The result is worse than history's, because the forward doctrine stripped away the central reserve that the real defence could at least feed in late. Rommel's decisive twenty-four hours pass with the decisive divisions two hundred kilometres from the battle.",
                  },
                ],
              });
            }
            if (preservedReserve && meters.fuel > -3) {
              const massed = flags.westDoctrine === "reserve";
              base.push({
                label: massed
                  ? "The doctrine's moment: commit the massed central reserve against the beachhead as one blow"
                  : "Launch an immediate, fully-resourced counter-attack against the beachhead",
                advisor: massed
                  ? { name: "Rundstedt", position: "The war has now been shown where it is, so everything goes in at once before the beachhead becomes a front." }
                  : { name: "Rommel", position: "The reserve begged of history has been given, there is exactly one morning on which it purchases anything, and this is the morning." },
                setFlags: { normandy: "counterattack" },
                impact: massed ? { manpower: -1, fuel: -1, initiative: 1 } : { manpower: -1, fuel: -1, initiative: 0 },
                next: "bagration44",
                outcome: massed
                  ? "The Rundstedt doctrine is carried out as designed, and it cuts in two directions. The massed reserve, kept back for this, is the strongest armoured counterstroke the western war can produce, and it has to reach the battle across a France where Allied aircraft own every road, bridge and rail junction by day. Perhaps half of it arrives in fighting condition, late; that half hits harder than anything the historical campaign managed, pins the beachhead against the sea for weeks, and still cannot push it into it. The doctrine's answer, delivered, and the war's answer, unchanged."
                  : "This is a much heavier attempt than the thin counterattacks near Sword Beach in the real war, but it still runs into the same wall, Allied naval gunfire from offshore (a battleship's main guns reach 20 miles inland) and total Allied air supremacy over the battlefield. A better-resourced attack contests the beachhead a little longer and costs the Allies somewhat more, but doesn't reverse the landing.",
              });
            }
            return base;
          })(),
        };
        },
        get normandyCounterattack44() {
          return {
          date: "JUNE 6, 1944: AFTERNOON",
          title: "The Counterattack That Almost Wasn't",
          historicalRecord: false,
          situation: flags.hitlerWoken
            ? "This is the best that can happen on D-Day itself. A panzer reserve is moving while the beachhead is still only hours old, which the real morning of 6 June never produced. Allied naval gunfire and total air supremacy over every approach road haven't gone anywhere, and neither has the fact that this counterattack is still outnumbered and outgunned in the air by a wide margin. What's real is that it exists at all, moving, before the lodgment has time to consolidate."
            : "The reserve is moving now, hours later than it needed to, into a beachhead that has had the entire day to dig in, bring armour ashore, and call in naval gunfire on anything that approaches in daylight. This is close to what the real afternoon of 6 June looked like on the rare occasions a counterattack did reach the coast. It arrived to find that the moment it needed had already passed.",
          choices: flags.hitlerWoken
            ? [
                {
                  label: "Drive for the beach at Sword: split the British lodgment before it links with the others",
                  advisor: { name: "Rommel", position: "One armoured spearhead reaching salt water ends the argument about whether the invasion succeeds, and there are twelve hours, perhaps fewer, to make that argument in steel." },
                  checkLabel: "Matériel",
                  disabledReason: meters.fuel <= -3 ? "insufficient fuel left to run an armoured spearhead the length of the lodgment in a single push" : undefined,
                  setFlags: { normandyCounterattack: "drive" },
                  impact: { manpower: -2, fuel: -1, initiative: 0 },
                  next: "bagration44",
                  uncertain: [
                    {
                      weight: modWeight(15, meters.manpower),
                      title: "The narrowest possible case: the spearhead reaches the water",
                      impact: { manpower: -1, fuel: 0, initiative: 1 },
                      outcome:
                        "This is the best German result of D-Day anywhere, and it came against the odds. A panzer spearhead reaches the coast between two beach sectors before naval gunfire and air attack can mass against it. It does not undo the invasion, five sectors are ashore and the follow-on echelons keep coming regardless, but it costs the Allied buildup real time and forces a fight to reopen a corridor that historically never closed. The war's largest amphibious operation gets its one bad day.",
                    },
                    {
                      weight: 100 - modWeight(15, meters.manpower),
                      title: "The likelier case: the drive doesn't survive the daylight",
                      impact: { manpower: -3, fuel: -1, initiative: 0 },
                      outcome:
                        "Every account of Allied air supremacy over Normandy reaches the same conclusion. Armour moving in daylight against a beachhead with total naval and air support does not reach its objective. It ends as a line of burning columns well short of it. The reserve that moved faster than the historical record still arrives at the same conclusion the historical record reached, only at a higher cost, for having tried harder to avoid it.",
                    },
                  ],
                },
                {
                  label: "Hold the counterattack for dusk: attack under cover of darkness instead",
                  advisor: { name: "Guderian's doctrine, invoked by staff", position: "Send armour forward in daylight under that weight of naval gunfire and we will lose it. Wait for dark." },
                  setFlags: { normandyCounterattack: "dusk" },
                  favor: 1,
                  impact: { manpower: 1, fuel: 0, initiative: -1 },
                  next: "bagration44",
                  outcome:
                    "This choice gives up this afternoon's narrow window for a safer one that has gone by the time it comes. Waiting for dark keeps the reserve intact through the hours when naval gunfire rules, but the beachhead uses the same hours to consolidate, and the corridor that might have been split at 2 p.m. is fully joined by nightfall. The reserve survives the day. The day's one real opportunity does not survive with it.",
                },
              ]
            : [
                {
                  label: "Commit the reserve anyway: better late than not tried at all",
                  advisor: { name: "Rommel", position: "The reserve was asked for at dawn and handed over at dusk. It will be used regardless, since the alternative is explaining why it was requested and then left alone." },
                  setFlags: { normandyCounterattack: "lateCommit" },
                  impact: { manpower: -2, fuel: -1, initiative: 0 },
                  next: "bagration44",
                  outcome:
                    "The reserve moves against a beachhead that was secure hours ago, and the result matches the handful of real German counterattacks that reached the Normandy coast on 6 June. There are real losses, no corridor is reopened, and the panzer force would have mattered more if it had been held for the harder fighting still to come at Caen.",
                },
                {
                  label: "Stand the reserve down: the window that mattered is already gone",
                  advisor: { name: "Rundstedt", position: "No version of this order arrives in time now, so the divisions should be saved for the battle that can still be fought." },
                  setFlags: { normandyCounterattack: "stoodDown" },
                  favor: 1,
                  impact: { manpower: 1, fuel: 0, initiative: 0 },
                  next: "bagration44",
                  outcome:
                    "The window had closed hours before this order could act on it. The reserve stands down intact, preserved for the containment battle at Caen that's coming regardless of what happens this afternoon. Nothing about the invasion's first day changes. What does change is which divisions are still whole when the harder fighting starts.",
                },
              ],
        };
        },
        get normandyConsolidation44() {
          return {
          date: "JUNE 1944: WEEK ONE",
          title: "The Week the Beachhead Wins",
          historicalRecord: flags.normandy === "hold",
          situation:
            (flags.normandy === "waterline"
              ? "The first day's fighting is over, and it went as naval gunfire and complete command of the air always said it would. It was costly for the Allies, and the landing still succeeded. The forward doctrine gained time, not a different result. The time is real and so are the Allied losses, but at the end of the first week the beachhead is still going to stay. "
              : "Fifteenth Army is still at Calais, still waiting for a second invasion that Fortitude has made entirely convincing, and the historical week that let Normandy's beachhead consolidate almost undisturbed is unfolding here as it did in the real June 1944. ") +
            "Every division not committed to containing the beach could, in principle, still be moved. The roads are cratered and the Allied air forces own the daylight, but movement at night, in stages, remains possible for a few more days, until the lodgment's own perimeter makes it moot. What this command does with that shrinking window is the last real decision before this becomes a battle of position rather than manoeuvre.",
          choices: [
            {
              label: "Commit everything still mobile to one decisive counter-stroke, now, before the window closes",
              advisor: { name: "Rommel", position: "There is one week, perhaps fewer, before this stops being a battle that can be won or lost and becomes a siege that can only be managed. Spend everything mobile while the word decisive still means something." },
              historical: false,
              setFlags: { normandyConsolidation44: "strike" },
              favor: -1,
              impact: { manpower: -2, fuel: -1, initiative: 0 },
              next: "bagration44",
              outcome:
                "The boldest answer to a closing window. Committing every formation that can still move to one concentrated counterstroke is the last version of this battle that could fairly be called manoeuvre and not siege. Allied air interdiction makes daylight movement suicidal and night movement slow, and the odds of a concentrated blow landing coherently, this late, are worse than the ones a fresher army faced on 6 June itself. It is tried anyway, because the alternative, watching the window close without having tried, is its own kind of answer.",
            },
            {
              label: "Begin the deliberate fighting withdrawal to a shorter, more defensible interior line",
              advisor: { name: "Rundstedt", position: "The army could be spent finding out the window has already closed. Better to hold a line chosen than one the beachhead's own growth chose." },
              historical: true,
              setFlags: { normandyConsolidation44: "withdraw" },
              favor: 1,
              impact: { manpower: 1, fuel: 0, initiative: -1 },
              next: "bagration44",
              outcome:
                "This is closer to what happened than the alternative. The command accepts that the war of movement here is over and begins a deliberate withdrawal to ground of its own choosing, instead of ground the beachhead's growth dictates. It gives up the week's one real chance, and in return the army goes into the containment battle to come, the fight around Caen, with more of itself intact and in better order than an all-out counterattack would have left.",
            },
          ],
        };
        },
        get bagration44() {
          return {
          date: "JUNE 1944",
          title: "Where Will the Soviet Blow Fall",
          historicalRecord: true,
          meanwhile:
            "MEANWHILE IN MOSCOW: The maskirovka directorate reports that German reserves are watching the wrong front. The false radio nets in the south will keep transmitting until the guns make them unnecessary.",
          situation:
            "The Soviet summer offensive is coming, and everything depends on where. Fremde Heere Ost, now under Gehlen, is highly confident that the main blow will fall in the south, against Army Group North Ukraine, aimed at the Balkans and Romania's oil. The terrain favours it, the prize is obvious, and the signals intelligence seems to confirm it. Army Group Centre's sector, by contrast, is assessed as quiet. Its front bulges east in a salient that Hitler has ordered held by 'fortified places', cities designated to stand even if surrounded.\n\nFHO does not know that the Soviet deception effort for this offensive is the largest of the war. The radio traffic in the south is staged, and about 2.3 million men with overwhelming armour and air support are massing in secret against Army Group Centre's 800,000 or so. You are being deceived by professionals, and the assessment on your desk reads like the most reliable one of the war." +
            (preservedReserve
              ? " And unlike the historical June, a real armoured reserve exists to allocate, which makes this assessment matter even more than it did in the real war."
              : "") +
            (flags.suez41 === "taken" && flags.crete41 === "assault" && flags.japan === "pressNorth" && flags.siberianReserves === "diverted"
              ? " Three years on, the Mediterranean still shapes what is available here. Suez, Crete and the diplomatic push that briefly tied Soviet reserves down in Manchuria all drew on the reserve this front now needs most, and it is still short of the divisions that never came back from any of them."
              : flags.suez41 === "taken" && flags.med42 === "malta"
              ? " The desert war reaches this front too. Divisions that spent 1941 and 1942 in Africa and the central Mediterranean are veterans now, but of a theatre that has given nothing back to this one."
              : "") +
            (flags.eastFront === "moscow"
              ? " Army Group Centre's salient is the last visible shape of the 1941 drive straight for Moscow. Three years on, this is still the front that staked everything on that one autumn."
              : flags.eastFront === "kiev"
              ? " Army Group Centre's line owes its current position to a 1941 campaign that spent its opening momentum in the south, at Kiev, rather than driving on this sector first."
              : ""),
          choices: (() => {
            // As at Stalingrad (round 25 review): the 1944 collapse follows a war that left the record; on it, the front holds as it did.
            const collapses = meters.manpower <= -5 && CAMPAIGNS.german.historicity(flags).ratio < 0.75;
            const base = [
            {
              label: "Weight the reserves south, behind Army Group North Ukraine, as FHO assesses",
              advisor: { name: "Gehlen", position: "Every indicator points to the south, and no assessment has ever been signed with more corroboration behind it." },
              historical: true,
              setFlags: { bagration: "south" },
              impact: { manpower: -2, fuel: 0, initiative: 0 },
              next: collapses ? "collapse1944" : "july20Plot44",
              outcome:
                "What happened, and the worst German intelligence failure of the war. Operation Bagration hit Army Group Centre on 22 June, three years to the day after Barbarossa, and effectively destroyed it: 28 divisions gone, casualties estimated between 300,000 and 450,000, a hole torn in the front that never closed. The 'fortified places' doctrine turned retreating divisions into surrounded ones. By most measures this, not Stalingrad, was the single most destructive defeat the German army ever suffered.",
            },
            {
              label: "Hedge: distribute the reserves evenly across both army groups",
              advisor: { name: "Model", position: "When every indicator agrees this perfectly it suggests an author, not an enemy, so split the reserve and insult both possibilities equally." },
              setFlags: { bagration: "hedge" },
              impact: { manpower: -2, fuel: -1, initiative: 0 },
              next: collapses ? "collapse1944" : "july20Plot44",
              // Hidden-information choice: the situation text is explicit — "What FHO's confident
              // assessment doesn't know... You are being played by professionals, and the
              // assessment on your desk reads as your most reliable of the war." concealRoll keeps
              // that deception real for the player too, revealing the true odds only afterward.
              concealRoll: true,
              uncertain: [
                {
                  weight: modWeight(35, meters.manpower),
                  title: "The hedge earns its cost",
                  impact: { manpower: 0, fuel: 0, initiative: 0 },
                  next: "centerArmyPreserved44",
                  outcome:
                    "It goes well. The reserve, shared out and thin as it is, does enough to turn several of the real war's total encirclements into fighting withdrawals. Belarus is still lost, because the balance of forces never stopped meaning that, but Army Group Centre survives June 1944 as an army and not a casualty list, which the real version of this same hedge never quite managed. What that surviving army is really for is now someone's decision to make.",
                },
                {
                  weight: 100 - modWeight(35, meters.manpower),
                  title: "The hedge insults both fronts equally",
                  impact: { manpower: -2, fuel: 0, initiative: 0 },
                  outcome:
                    "Speculative, and more likely. Hedging against your own intelligence softens the blow without stopping it. Even with perfect warning, Army Group Centre faces odds of nearly three to one in men, and worse in armour and aircraft. Spreading the reserve weakens the southern sector against a feint while the central sector is overwhelmed anyway, only somewhat more slowly and at a higher cost to the Soviets.",
                },
              ],
            },
            {
              label: "Reject the assessment: weight Centre, and abandon the fortified-places doctrine for elastic defence",
              advisor: { name: "Busch", position: "The front is quiet the way a held breath is quiet. Something is out there whatever the assessments say, and the fortress orders will make graves of the divisions if it comes." },
              setFlags: { bagration: "center" },
              favor: 1,
              impact: { manpower: -1, fuel: -1, initiative: 2 },
              next: collapses ? "collapse1944" : "eastStand44",
              outcome:
                "Speculative, and the best case. Putting the weight on Centre and letting commanders trade ground for time saves a good part of the army group. The encirclements that destroyed whole corps historically become fighting retreats. But saving a part is as far as it goes. With the forces this unequal Belarus is lost whatever happens, and the only difference is whether Army Group Centre survives as an army or as a list of destroyed divisions. It is also true that rejecting your best-sourced intelligence assessment of the war on a hunch is not a method that can be repeated.",
            },
            ];
            if (meters.manpower >= 3 && meters.initiative >= 3) {
              base.push({
                label: "Spend the saved strength directly: reinforce Centre now, on top of rejecting FHO's assessment",
                advisor: { name: "Guderian", position: "Three years of husbanded divisions were saved for this morning, and if they cannot be spent here the morning worth more should be named." },
                setFlags: { bagration: "center", bagrationReinforced: true },
                favor: 2,
                impact: { manpower: 1, fuel: -1, initiative: 1 },
                next: collapses ? "collapse1944" : "eastStand44",
                outcome:
                  "Only a well-run war could offer this. Rejecting FHO's confident and wrong assessment is the best case on its own, and this command adds real reserves that the German army of June 1944 never had to give, the result of years spent not using up everything as soon as it arrived. Army Group Centre still gives ground, because 2.3 million attackers make sure of that. But it retreats as a reinforced army and not a thin one, and the difference shows in every fight left on this front.",
              });
            }
            return base;
          })(),
        };
        },
        get eastStand44() {
          return {
          date: "AUGUST 1944",
          title: "The Fighting Retreat",
          historicalRecord: false,
          situation:
            "The changes build on each other. Because the reserves were placed correctly and the fortress doctrine was dropped, Army Group Centre is retreating as an army instead of falling apart. It is still retreating, as 2.3 million attackers guarantee, but three hundred kilometres west of where the real rout ended there is a question the real summer never got to ask. Where does the fighting retreat come to rest, and can it turn?\n\nSoviet spearheads have outrun their supply as deep offensives always do; your commanders can see it happening. Estimates of how overextended they are range from 'vulnerable for a week' to 'vulnerable until the rains.'",
          choices: [
            {
              label: "Anchor on the Vistula river line: dig in behind the last great river before the Reich",
              advisor: { name: "Model", position: "Rivers neither run away nor need fuel. Put the army behind the Vistula and make Ivan solve a problem with no manoeuvre answer." },
              setFlags: { eastStand: "vistula" },
              impact: { manpower: 1, fuel: 0, initiative: -1 },
              next: "romaniaDefects44",
              outcome:
                "Speculative. The real Soviet offensive came to a halt on the Vistula anyway, out of fuel and ammunition. An army group that was kept intact meets it there and holds the line months earlier, and in far better order than the front scraped together in 1944. The war in the east goes on, but for the first time since Kursk the line is one Germany chose.",
            },
            {
              label: "The backhand blow: counterattack the overextended Soviet spearheads Manstein-style",
              advisor: { name: "Manstein", position: "Do Kharkov again on a larger scale. Let the flood overreach, then cut it off at the wrist, because their spearheads are further from home than any have ever been." },
              setFlags: { eastStand: "backhand" },
              favor: 1,
              impact: { manpower: -1, fuel: -1, initiative: 1 },
              next: "romaniaDefects44",
              outcome:
                "Speculative, and the most tempting option in the last phase of the eastern war. The Kharkov counterstroke of 1943 proved that the pattern can work. Against the Red Army of 1944 the result is smaller. The overextended lead elements are mauled, several tank corps' worth, and the offensive stops early, but this Red Army absorbs a Kharkov the way 1943's absorbed a bad week. A real tactical victory, purchased with fuel and armour the west will shortly be asking about.",
            },
            {
              label: "Trade Poland entirely: pull all the way back to the Reich's own border fortifications now",
              advisor: { name: "Guderian", position: "Every kilometre held out here is a kilometre of Germany that cannot be fortified. The war is coming home, and it should find the door locked." },
              setFlags: { eastStand: "reichLine" },
              favor: 2,
              impact: { manpower: 1, fuel: 1, initiative: -1 },
              next: "romaniaDefects44",
              outcome:
                "Speculative, and the coldest choice. Giving up Poland without a fight keeps the most strength and shortens the line the most, and it hands the Soviet Union months of advance it did not have to fight for, with everything that means for how far west the post-war map is drawn. Militarily the thriftiest option on this list; strategically, it concedes the very thing the extra strength was supposed to contest.",
            },
          ],
        };
        },
        get collapse1944() {
          return {
          date: "SUMMER – AUTUMN 1944",
          title: "The Front Comes Apart",
          historicalRecord: false,
          situation:
            "Bagration has landed on an army already bled past the point of absorption by the years of decisions behind it. The historical version of this catastrophe destroyed one army group and left the rest of the front standing; this version has no rest-of-the-front worth the name. Reports of Soviet spearheads now arrive from sectors the situation map still shows as German-held, the boundaries between army groups have stopped meaning much, and the western front, hearing all of it, is beginning to fight like men who know the east has already decided the war. This is a general collapse, roughly nine months ahead of the historical one, and the choices left are about its shape, not its fact.",
          choices: [
            {
              label: "Fight a general withdrawal: trade all of Poland for a line on the Oder",
              advisor: { name: "Model", position: "He has been called the Führer's fireman. There is no putting this out, but a fire brigade can still choose what it carries from the building." },
              setFlags: { finalStand: "oderLine", pathVariant: "collapse44" },
              impact: { manpower: 1, fuel: 0, initiative: 0 },
              next: "END",
              uncertain: [
                {
                  weight: modWeight(70, meters.fuel),
                  title: "The line holds together",
                  impact: { manpower: 1, fuel: 0, initiative: 0 },
                  outcome:
                    "It is a way of losing that can be defended. A steady fighting withdrawal keeps the formations whole, and whatever reaches the Oder arrives as an army and not as stragglers. It shortens the war by months compared to history, Soviet forces reach Germany's borders in autumn 1944 rather than spring 1945, but more of the army survives to surrender at the end of it.",
                },
                {
                  weight: 100 - modWeight(70, meters.fuel),
                  title: "The withdrawal partially unravels",
                  impact: { manpower: -1, fuel: 0, initiative: 0 },
                  outcome:
                    "The intent was orderly; the execution, under this much pressure with this little left to hold a line with, isn't fully. Pockets form anyway at the seams between retreating formations, even without a fortress order. A fighting withdrawal this late in so complete a collapse was always a hope that assumed a disciplined army still existed, not a guarantee.",
                },
              ],
            },
            {
              label: "Declare fortress cities across Poland: hold everywhere, yield nothing",
              advisor: { name: "Keitel", position: "The Führer has designated the fortress places, and they will hold to the last as ordered." },
              setFlags: { finalStand: "fortresses", pathVariant: "collapse44" },
              impact: { manpower: -1, fuel: 0, initiative: 0 },
              next: "END",
              outcome:
                "The fortified-places doctrine applied to a collapsing front, which is where it always led. Each 'fortress' becomes a pocket, each pocket a surrender, and the Soviet advance flows around them barely slowed. The war ends on nearly the same accelerated schedule (the fortresses buy days, not months) but far more of the army ends it in encirclements rather than on a line.",
            },
          ],
        };
        },
        get centerArmyPreserved44() {
          return {
          date: "JULY 1944",
          title: "What the Preserved Army Is For",
          historicalRecord: false,
          situation:
            "By this point in the war it is a rare thing to have, an intact field army in the east where the real war had only lists of the missing. Belarus is still lost and the front has still bent badly, but there is an army to bend it with, rather than a gap. Meanwhile Normandy has broken open in the west, and Berlin's staff maps now show two fronts each capable of using every division the army has managed to preserve.",
          choices: [
            {
              label: "Hold it in the east: the front that just nearly collapsed needs it more than the one that's merely losing",
              advisor: { name: "Model", position: "The west is losing a campaign while the east nearly lost the war outright three weeks ago, and it is clear which fire needs the fire brigade more." },
              historical: false,
              setFlags: { centerArmyPreserved44: "holdEast" },
              impact: { manpower: 1, fuel: -1, initiative: 0 },
              next: "july20Plot44",
              outcome:
                "This applies the logic of the eastern front with a resource the real war never had to spare. The army that was saved steadies a front that was one more bad turn from total collapse, and buys real time against the next Soviet push, at the direct cost of reinforcements the crumbling Normandy front must now do without.",
            },
            {
              label: "Transfer west: Normandy is the front that can still be argued about; the east is already decided",
              advisor: { name: "Rundstedt", position: "The east is a matter of numbers now whatever is sent to it, while the west might still be argued for a few more weeks." },
              historical: false,
              setFlags: { centerArmyPreserved44: "transferWest" },
              favor: 1,
              impact: { manpower: -1, fuel: -1, initiative: 1 },
              next: "july20Plot44",
              outcome:
                "This is the colder strategic view. An army saved in the east is spent on reinforcing the west, on the theory that no reserve Germany could find can now change the result in the east, while Normandy is still, for a little longer, a real fight. The transfer buys the western front real strength the historical summer never had. What it costs the east is a question for the rest of the war.",
            },
          ],
          };
        },

        get romaniaDefects44() {
          return {
          date: "AUGUST 23, 1944",
          title: "The Coup in Bucharest",
          historicalRecord: false,
          situation:
            "King Michael has had Marshal Antonescu arrested at the palace and announced by radio that Romania is changing sides, with immediate effect. Romanian troops are now ordered to fire on German units that an hour earlier were allies on their soil. The strategic damage is immediate. Romania's oilfields at Ploiești supply about a third of the Reich's crude oil, and since this morning's broadcast the road south into the Balkans, which this army group has spent three years securing, is held by no one friendly. German garrison forces in Bucharest are cut off, under fire, and asking what this headquarters wants them to do with the hours they have left before Soviet spearheads exploit the opening.",
          choices: [
            {
              label: "Order the Bucharest garrison to fight its way out: extract what can be saved",
              advisor: { name: "Friessner", position: "There are men in that city with no line back and a government that was an ally yesterday now shooting at them. Permission is asked to bring out whom can be brought before that stops being possible." },
              historical: true,
              setFlags: { romania44: "extract" },
              impact: { manpower: -1, fuel: -1, initiative: 0 },
              next: "july20Plot44",
              outcome:
                "Close to what happened. German forces in and around Bucharest fight a confused and costly withdrawal north, harried by Romanian units that were their allies days before. Most of the Ploiești fields' output is lost within weeks regardless of the fighting's outcome (the coup, not the withdrawal, is what decides that question) and the road into the Balkans that Romania's alliance secured for three years is simply gone, open now to whichever army reaches it first.",
            },
            {
              label: "Order the garrison to hold Bucharest and await relief: treat the coup as reversible",
              advisor: { name: "Guderian", position: "No relief column can arrive before the men in question are dead or captured, and ordering them to hold is ordering them to die for a position that cannot be reinforced." },
              setFlags: { romania44: "hold" },
              impact: { manpower: -2, fuel: -1, initiative: 0 },
              next: "july20Plot44",
              outcome:
                "By every sober staff assessment this order is the costlier and the less realistic. A garrison told to hold a capital that no relief column can reach in time is simply overrun instead of withdrawn, and the men an earlier order to pull out would have saved are lost with the position. This choice keeps the Ploiești fields no more than the alternative would. Romania's defection settled that the moment it was announced, whatever this garrison does in the days after.",
            },
          ],
        };
        },
        get july20Plot44() {
          return {
          date: "JULY 20, 1944",
          title: "The Blast at the Wolf's Lair",
          historicalRecord: true,
          situation:
            "A bomb has detonated in the briefing hut at the Wolf's Lair. The first reports reaching this headquarters are thin and contradictory. There has been a serious attempt on Hitler's life, the outcome is unclear, and the chain of command in Berlin does not yet know which version of the next hour it is living in. What happened in that hut, a heavy oak table leg positioned by chance between Hitler and the blast, is not something this command can influence or even confirm yet. What it can decide, in these first confused minutes, is how it responds while the answer is still unknown." +
            (flags.sealionAftermath === "buried"
              ? " Four years on, the pattern this regime set for handling its own bad news is still the one the officers here measure the first reports against, without saying so."
              : flags.sealionAftermath === "honest"
              ? " Whatever else has changed since 1940, this command's early habit of admitting its own failures is working in its favour this time. The confusion in these reports reads as real confusion, not as a story already being managed."
              : ""),
          choices: [
            {
              label: "Hold to the chain of command: await Berlin's confirmation before acting on anything",
              advisor: { name: "Jodl", position: "What happened an hour ago in a briefing hut four hundred kilometres away is not known. Act on confirmation, not rumour, whatever the rumour turns out to be." },
              historical: true,
              setFlags: { wolfsLair44: "wait" },
              impact: { manpower: 0, fuel: 0, initiative: 0 },
              next: "july20PlotFails44",
              uncertain: [
                {
                  weight: 100 - modWeight(10, 0),
                  title: "Confirmed: the Führer survives",
                  next: "july20PlotFails44",
                  impact: { manpower: 0, fuel: 0, initiative: 0 },
                  outcome:
                    "What happened. Hitler survived with fairly minor injuries, burst eardrums and some burns, and his shredded uniform was kept afterwards almost as a relic. The plot, and the reckoning that followed it, unfold from here as they did historically.",
                },
                {
                  weight: modWeight(10, 0),
                  title: "The narrowest possible case: the Führer does not survive",
                  next: "hitlerDead44",
                  impact: { manpower: 0, fuel: 0, initiative: 1 },
                  outcome:
                    "Hitler's margin of survival was a single piece of oak furniture and a decision, made hours earlier for unrelated reasons, to hold the briefing in a wooden hut with open windows instead of the concrete bunker nearby. The open hut dispersed the blast enough to let him live. This is the rare case where that margin runs the other way. What this headquarters does in the hours that follow is now the most consequential decision of the entire war.",
                },
              ],
            },
            {
              label: "Move to secure this headquarters' own position regardless of what Berlin confirms",
              advisor: { name: "a staff officer, unnamed in the record", position: "Whatever the truth, this command should control its own perimeter, rather than be told in an hour that it should have." },
              setFlags: { wolfsLair44: "secure" },
              favor: -1,
              impact: { manpower: 0, fuel: 0, initiative: -1 },
              next: "july20PlotFails44",
              uncertain: [
                {
                  weight: 100 - modWeight(10, 0),
                  title: "Confirmed: the Führer survives",
                  next: "july20PlotFails44",
                  impact: { manpower: 0, fuel: 0, initiative: 0 },
                  outcome:
                    "What happened, except that this headquarters spent the confused hour securing its own perimeter against a crisis that was already ending. Hitler survives with fairly minor injuries, and looking back, the headquarters' own security measures look either like proper caution or like a faintly suspicious expectation that the Führer was dead, when he was not.",
                },
                {
                  weight: modWeight(10, 0),
                  title: "The narrowest possible case: the Führer does not survive",
                  next: "hitlerDead44",
                  impact: { manpower: 0, fuel: 0, initiative: 1 },
                  outcome:
                    "The margin by which Hitler survived was measured in a single piece of oak furniture. This is the case, against real odds, where that margin runs the other way, and this headquarters, having already moved to secure its own position rather than wait on Berlin, is unusually well positioned for whatever the next few hours require of it.",
                },
              ],
            },
          ],
        };
        },
        get july20PlotFails44() {
          return {
          date: "JULY 1944",
          title: "The Plot Against Hitler",
          historicalRecord: true,
          situation:
            "A bomb explodes in the briefing hut at the Wolf's Lair. Hitler survives with minor injuries. By chance a heavy oak table support stood between him and the blast, and within hours Berlin is full of talk about fate and providence. As the conspiracy unravels over the next days it is found to reach deep into the officer corps, among men who concluded, after two more years of defeats, that only removing Hitler could end the war before total ruin.\n\nThe plot fails. There is no battle to fight now, only an internal reckoning, and it will cost the Wehrmacht some of its most experienced commanders however closely each was involved.",
          choices: [
            {
              label: "Support the purge in full, as ordered: every implicated officer, however senior",
              advisor: { name: "Keitel", position: "The Führer's order is unambiguous, as it was after Stalingrad and after every retreat since, and loyalty is tested when it is inconvenient." },
              historical: true,
              setFlags: { july20: "purge" },
              impact: { manpower: -1, fuel: 0, initiative: 0 },
              next: "caenAttrition", // round 25 review: rommelFate44 (October) now follows Arnhem
              outcome:
                "The People's Court convicted and executed thousands in the months that followed, a purge that reached deep into the most experienced ranks of the officer corps, quite apart from the moral weight of each case. One name on the implicated list belongs to a man whose actual degree of involvement remains debated by historians to this day, and whose public standing makes his case a decision of its own.",
            },
            {
              label: "Quietly shield essential commanders from the worst of the purge where possible",
              advisor: { name: "Model", position: "He did not sign the plot and will not sign every name handed to him either, since some of these officers are needed for the war that is still being fought." },
              setFlags: { july20: "shield" },
              favor: 2,
              impact: { manpower: 1, fuel: 0, initiative: 0 },
              next: "caenAttrition", // round 25 review: gestapoInquiry44 (October) now follows Arnhem
              outcome:
                "This is the narrow mercy that a real war effort under real pressure seldom allowed. A handful of officers the army cannot spare are reassigned or protected instead of being purged, at political risk to whoever arranges it. It does nothing to undo the purge's broader human cost, which nothing here minimises, but it keeps a few more experienced commanders in the field for whatever remains of the war. The Gestapo's investigation, in the actual historical record, did not stay closed for long.",
            },
          ],
        };
        },
        get rommelFate44() {
          return {
          date: "OCTOBER 1944",
          title: "The Emissaries to Herrlingen",
          historicalRecord: true,
          situation:
            "Field Marshal Rommel's name has surfaced in the widening inquiry. His actual degree of involvement in the plot is unclear, and the evidence against him is what other men have said under Gestapo interrogation. His standing is not in dispute. He is the most celebrated German commander of the war, a name the regime's own propaganda spent years building into a myth of clean, skilful soldiering set apart from the crimes of the SS. A public trial and disgrace of that name is not the same political event as trying any other implicated officer. The regime has to decide whether Rommel's case gets the same process as everyone else's, or a different one.",
          choices: [
            {
              label: "Offer Rommel a private arrangement: quiet suicide framed as natural death, his family protected",
              advisor: { name: "Burgdorf", position: "Nobody is proposing mercy. The proposal is that the regime cannot afford a public trial of a name like his, and Rommel understands that as well as any of us." },
              historical: true,
              setFlags: { rommelFate44: "quiet" },
              impact: { manpower: 0, fuel: 0, initiative: 0 },
              next: "ardennes",
              outcome:
                "What happened. On 14 October two generals arrive at Rommel's home in Herrlingen with the offer and its unspoken alternative. If he takes the cyanide, he receives a state funeral and an official death by heart failure, and his family keeps its pension and its safety. If not, he faces the People's Court, and whatever it decides for all three. Rommel chooses the former. The public is told the Desert Fox died of injuries from an earlier strafing attack, and Hitler sends an official wreath to the funeral of a man his own regime just had killed. The myth survives intact. The man does not.",
            },
            {
              label: "Treat Rommel identically to every other implicated officer: public inquiry, no private exception",
              advisor: { name: "Himmler", position: "Every exception for a famous name teaches every officer watching that reputation is its own kind of immunity, and losing the propaganda value is better than teaching that lesson twice." },
              setFlags: { rommelFate44: "trial" },
              impact: { manpower: 0, fuel: 0, initiative: 0 },
              next: "ardennes",
              outcome:
                "Not what happened, and the regime's own propaganda ministry argues hardest against it. Putting the war's most celebrated commander through the same process as every other implicated officer removes any look of favouritism, at the direct cost of the myth his name was built to sustain. Whether Rommel was more or less involved than the officers already convicted is a question a public trial would have to argue out instead of avoiding, and Goebbels's ministry spends real effort afterwards managing a story it no longer fully controls.",
            },
          ],
        };
        },
        get hitlerDead44() {
          return {
          date: "JULY 20, 1944: THE FOLLOWING HOURS",
          title: "Valkyrie, Actually Live",
          historicalRecord: false,
          situation:
            "This is the furthest this war departs from the record on either front. On the real 20 July, Hitler survived and spoke to Berlin by telephone. Major Remer, commanding the Guard Battalion, heard the voice, knew he was alive, turned on the plotters within the hour and had crushed Operation Valkyrie by evening. That telephone call, more than any mistake of the conspirators, is where the real plot failed, and it cannot happen here. Berlin's radio traffic carries two contradictory stories at once. One is Valkyrie's cover story, that the SS has moved against the state and the Replacement Army is restoring order. The other is a thinner stream of confusion from loyal officials who do not yet know which story is true. The serious studies of this moment agree that without Hitler's voice on the telephone Valkyrie had a real chance, though not a certain one. The officer corps took its oath seriously, but it had also watched the war turn against everything the oath was sworn to for four years.",
          choices: [
            {
              label: "Recognise the Replacement Army's authority: back the government seeking to end the war",
              advisor: { name: "Stauffenberg's own proclamation, relayed", position: "The proclamation declares the Führer dead and a new German government, under military authority, acting to save what can be saved, beginning with an end to a war that figures like yours have shown to be lost for two years." },
              historical: false,
              setFlags: { hitlerDead44: "backValkyrie" },
              favor: 2,
              impact: { manpower: 1, fuel: 0, initiative: -1 },
              next: "caenAttrition",
              uncertain: [
                {
                  weight: modWeight(35, meters.manpower),
                  title: "The plot's own goal, actually reached",
                  setFlags: { hitlerDead44: "valkyrieSucceeds" },
                  next: "valkyrieGovernment44",
                  impact: { manpower: 2, fuel: 1, initiative: 1 },
                  outcome:
                    "This is what the plotters set out to do, and it succeeds on odds that were real but never certain. Enough of the officer corps recognises the new government for Valkyrie to hold Berlin and the western military districts, and within weeks a military government opens contact with the Western Allies about an armistice. Stauffenberg, Beck and Goerdeler's circle never agreed on terms for after the war, but every conspirator shared one aim, to end the war before Germany was occupied. It is not the earliest way out of the war, since both armistices on other paths are signed two years sooner. But it is the only one that comes through a change of regime and not the same government deciding differently, and no planning document of the time ever foresaw it. It took a bomb, a table support and a toss of the coin that went the other way.",
                },
                {
                  weight: 100 - modWeight(35, meters.manpower),
                  title: "The oath holds anyway",
                  setFlags: { hitlerDead44: "valkyrieCrushed" },
                  next: "caenAttrition",
                  impact: { manpower: -1, fuel: -1, initiative: -1 },
                  outcome:
                    "This is the harder historical judgment, and most serious studies of the scenario favour it. Even without Hitler's voice on the telephone, the officers' oath of loyalty, four years of habitual obedience and plain confusion about which story to believe hold enough of the military machine in place for loyalists to isolate and crush the Berlin plotters, within days instead of hours. Himmler is foremost among them, moving fast to claim a succession his SS already gives him the means to enforce. The war continues, under a leadership now openly fractured between Himmler's SS apparatus and what's left of the Wehrmacht's own chain of command.",
                },
              ],
            },
            {
              label: "Refuse Valkyrie's authority: this headquarters answers to whoever the Party confirms, not a radio proclamation",
              advisor: { name: "a loyalist colonel, unnamed in the record", position: "An oath was taken to a man, and until a body or a Party-confirmed successor is shown, this command will not be handed to whoever spoke first on the radio." },
              historical: false,
              setFlags: { hitlerDead44: "loyalist" },
              impact: { manpower: 0, fuel: 0, initiative: -1 },
              next: "caenAttrition",
              outcome:
                "On balance, most serious counterfactual studies think this reasoning would carry the officer corps. Four years of oath and habit are a real force even after a bomb that could well have killed him, and this headquarters' refusal to recognise a proclamation before the succession is confirmed is copied widely enough that Valkyrie stalls outside Berlin. The war continues, but it continues under a leadership already visibly fractured, Himmler and the surviving party apparatus improvising an authority Hitler's own decree named but never expected to need this soon, on top of everything else the war has already cost.",
            },
          ],
        };
        },
        get valkyrieGovernment44() {
          return {
          date: "AUGUST 1944",
          title: "What the New Government Actually Does",
          historicalRecord: false,
          speculative: true,
          situation:
            "Speculative. Everything here follows from a coup that succeeded only in this war, and nothing below claims any historical basis beyond the best reasoning of the counterfactual studies about what a military government under Stauffenberg, Beck and Goerdeler would have done next. Berlin and the western military districts recognise the new government's authority. What that government never agreed on, in life or here, is what to do with it. Goerdeler's own circle intended a separate peace with the West alone, holding the eastern front while negotiating only with London and Washington. Every serious study of this question meets the same hard fact in the plan's way. The Casablanca declaration and Roosevelt's private assurances to Stalin bound the Western Allies against this kind of separate deal, to deny any future German government the stab-in-the-back myth that a separate peace would hand it.",
          choices: [
            {
              label: "Pursue Goerdeler's actual plan: hold the East, seek terms with the West alone",
              advisor: { name: "Goerdeler's own circle, relayed", position: "The one man no Allied government would negotiate with has been removed, and that was not done in order to ask three governments for terms when two of them were never going to answer." },
              historical: false,
              setFlags: { valkyrieGovernment44: "westOnly" },
              impact: { manpower: 0, fuel: 0, initiative: 0 },
              next: "caenAttrition",
              uncertain: [
                {
                  weight: modWeight(30, meters.initiative),
                  title: "A back-channel opens despite the declared policy",
                  setFlags: { valkyrieGovernment44Result: "westOpens" },
                  next: "END",
                  impact: { manpower: 1, fuel: 1, initiative: 1 },
                  outcome:
                    "The less likely result. Enough of the working-level contacts in Washington and London take the change of regime as real, and not as a negotiating trick, that armistice talks open for the western front alone, whatever Roosevelt has promised Stalin. The war in the east goes on unchanged. Only the western half of the war ends here.",
                },
                {
                  weight: 100 - modWeight(30, meters.initiative),
                  title: "The declared policy holds, exactly as it was designed to",
                  setFlags: { valkyrieGovernment44Result: "refused" },
                  impact: { manpower: -1, fuel: 0, initiative: -1 },
                  outcome:
                    "On the documentary record this is the likelier result. The Casablanca commitment against separate deals was made to prevent exactly this, and it holds. Washington and London refuse to deal with a government that removed Hitler but not the war on two fronts he started. A new regime in Berlin turns out not to mean an end to the war. The new government has real authority and nothing yet to use it on.",
                },
              ],
            },
            {
              label: "Seek terms on every front, East included, and accept that Moscow likely says nothing back",
              advisor: { name: "a Kreisau Circle voice, relayed", position: "A peace offered to two of three enemies is a calculation, not a principle, because it leaves out the enemy nearest the border. Ask everyone, and let the answer, or the silence, be a true one." },
              historical: false,
              favor: 2,
              setFlags: { valkyrieGovernment44: "allFronts" },
              impact: { manpower: 0, fuel: 0, initiative: 1 },
              next: "END",
              outcome:
                "The path that looked costlier turns out to be the steadier one. Stalin's well-documented fear of exactly this, a coup by Wehrmacht officers making a separate deal with the West against Soviet interests, never hardens into policy, because the new government never gives him grounds to accuse it of trying. Moscow doesn't answer, and the eastern war grinds on under whatever command structure survives the transition. But Washington and London watch a government make the harder and more exposed offer instead of the convenient one, and they extend a working trust that a peace with the West alone would never have earned. Every one of these armistices needed that trust, and none of them got it for nothing.",
            },
          ],
        };
        },
        get gestapoInquiry44() {
          return {
          date: "AUTUMN 1944",
          title: "The Inquiry Widens",
          historicalRecord: false,
          situation:
            "As in the real war, the Gestapo's investigation into the 20 July plot does not stop at the men who signed anything. Months later a name comes back with a question attached. An officer this headquarters moved out of the purge's way, instead of handing him over, is now the subject of a fresh inquiry, and the file makes it clear that the protection has not been forgotten as completely as it needed to be." +
            (flags.protectorate42 === "terror"
              ? " The security apparatus asking the questions is the one this command chose, two years ago, to run on maximum collective pressure instead of narrower targeting. A doctrine built to terrorise occupied populations turns out to work just as well on the officer corps it now investigates."
              : flags.protectorate42 === "targeted"
              ? " The inquiry at least reflects the narrower doctrine this command chose two years ago. The security service was built to follow specific threads instead of casting a net over everyone in reach, for whatever small mercy that is worth to the officer now under investigation."
              : ""),
          choices: [
            {
              label: "Protect them again: spend whatever standing is left to close the file a second time",
              advisor: { name: "Model", position: "He was not shielded once only to be abandoned when the account comes due again, and whatever this costs, it costs less than losing him now." },
              historical: false,
              setFlags: { gestapoInquiry44: "protectAgain" },
              favor: 2,
              impact: { manpower: 0, fuel: 0, initiative: -1 },
              next: "ardennes",
              outcome:
                "The mercy is spent twice, which is rarer and more expensive than spending it once. The inquiry is closed again without fuss, at a cost in standing that a headquarters this deep into the war can less afford than it could in July. The officer survives the war in the field rather than in a cell. What the second favour in truth bought, beyond that one fact, is not something anyone can price.",
            },
            {
              label: "Let the inquiry run its course: the risk of protecting them twice is no longer worth it",
              advisor: { name: "Keitel", position: "One mercy was permitted under the circumstances of July, and a second is not mercy but complicity, which the file will eventually say whatever the intention." },
              historical: false,
              setFlags: { gestapoInquiry44: "letRun" },
              impact: { manpower: -1, fuel: 0, initiative: 0 },
              next: "ardennes",
              outcome:
                "This is the harder choice, and the safer one for this headquarters. The inquiry goes ahead without further interference, and an officer the command once judged worth saving is not saved a second time. Whatever the war still needed from him, it does without, and the file records, without further comment, that the mercy shown in July had a limit, and this is where it was found.",
            },
          ],
          };
        },

        get caenAttrition() {
          return {
          date: "JULY 1944",
          title: "The Battle for Caen",
          historicalRecord: true,
          situation:
            "Six weeks since the landings, and the fighting in Normandy has settled into grinding attrition around Caen. Montgomery's forces have thrown three major offensives at the city (Epsom, then Charnwood, now Goodwood, over 400 tanks committed in a single push down the Orne valley) and the city is a ruin, mostly held, at a cost neither side is finished paying. The hedgerow country west of the city, the bocage, was made by nine hundred years of farmers and not by tacticians, and it eats infantry. It is where the American sector grinds forward a field at a time.\n\nRommel is not in this room. A strafing attack on his staff car two days ago left him in hospital. Kluge, recalled from the east to take Army Group B as well as the western command, has inherited the front and the argument Rommel spent six weeks making to a Berlin that kept putting it off. The armour concentrated in front of the British and Canadians at Caen is armour not watching the American sector, and an American breakout, if one comes, will come where the tanks are not." +
            (flags.normandy === "release" || flags.normandy === "counterattack" || flags.normandy === "waterline"
              ? " The reserve spent in the first week bought time then; there is less of it left to spend now."
              : " The reserve held back in the first week is still largely intact, worn down by six weeks of Allied air attack on anything that moves by day, but intact.") +
            (flags.dunkirk === "push"
              ? " The British and Canadian formations pressing on Caen are the same rebuilt divisions, short of veteran leaders since 1940, with replacements filling the gaps that experience used to fill."
              : ""),
          choices: [
            {
              label: "Commit everything to holding Caen: the city is the fight, and Montgomery must be made to pay for every street of it",
              advisor: { name: "Kluge", position: "He inherited this argument and not the army's choices before him. Hold Caen and the war's attention stays where it can still be afforded, since the numbers have not changed with the command." },
              historical: true,
              setFlags: { caen: "holdFull" },
              impact: { manpower: -2, fuel: -1, initiative: 1 },
              next: "falaiseGerman",
              outcome:
                "What happened, roughly. The defence of Caen used up the panzer divisions concentrated there through July, as in the real war, and on its own narrow terms it worked. Montgomery's tanks paid dearly for the ground won in Goodwood, and the city held beyond every Allied timetable for it. Holding bought time, not safety. The armour spent defending Caen is armour not covering the American sector at Saint-Lô, and Bradley's Operation Cobra is about to find out how thin that leaves the line it breaks.",
            },
            {
              label: "Thin Caen deliberately: shift armour west to where the real breakout risk sits",
              advisor: { name: "Rundstedt's staff", position: "Every division watching the British is one not watching the road to Avranches, and the man who ends this campaign quickly is Bradley, not Montgomery." },
              setFlags: { caen: "thinned" },
              favor: 1,
              impact: { manpower: -1, fuel: -1, initiative: 1 },
              next: "falaiseGerman",
              outcome:
                "A departure from the real war, and its cost is plain. Putting the weight in the American sector earlier does slow the Cobra breakout when it comes in late July, but Caen falls sooner and more cheaply than the real fight cost the British and Canadians. There is no version of this July where both sectors hold. This one assumes that stopping the more dangerous breakout is worth more than the more famous city, a choice the real German command never quite allowed itself to make in time.",
            },
            {
              label: "Fighting withdrawal from Caen's ruins: trade the city for a shorter line behind the Orne",
              advisor: { name: "Speidel", position: "A city is stone, and an army cannot be replaced on the same schedule. Better to explain why Caen fell than why the army defending it did not survive, and patience with orders that do not distinguish between the two is wearing thin." },
              setFlags: { caen: "withdraw" },
              favor: 2,
              impact: { manpower: 1, fuel: 0, initiative: -1 },
              next: "falaiseGerman",
              outcome:
                "Hitler's standing orders never allowed this. It is a deliberate, planned withdrawal to a shorter line, saving the army at the cost of the ground and of the political point that holding it was meant to make. Berlin's directive is explicit. There is to be no withdrawal without authorisation, and the authorisation does not come. What this command spends in defying that order, it recovers in an army that reaches August with more of itself intact than the historical version had.",
            },
          ],
          };
        },
        get falaiseGerman() {
          return {
          date: "AUGUST 1944",
          title: "The Pocket Closes",
          historicalRecord: true,
          situation:
            "The gap Patton's spearheads and the Canadians and Poles have been racing to close is nearly shut. Seventh Army and Fifth Panzer Army, the same formations that spent July " +
            (flags.caen === "holdFull"
              ? "burning strength to hold Caen"
              : flags.caen === "thinned"
              ? "split between Caen and the sector Cobra eventually broke"
              : "trading Caen for a line that didn't survive contact with Cobra either") +
            ", are streaming east through a shrinking neck under constant Allied air attack, the roads inside it already a byword among the men still on them. Hitler's standing order is to hold and counterattack towards Avranches, a directive several corps commanders are, at this hour, simply not transmitting further down their own chains of command.\n\nWhat is still open is how much of the army inside the pocket reaches the Seine before the neck closes for good, and whether it arrives in formation or as stragglers.",
          choices: [
            {
              label: "Order an immediate breakout: every formation for itself, east, now",
              advisor: { name: "Hausser", position: "No version of holding here ends with an army still existing tomorrow, and three divisions that can really attack are worth more than nine that can only apologise for not being ordered to." },
              historical: true,
              setFlags: { falaiseGerman: "breakout" },
              impact: { manpower: 1, fuel: -1, initiative: 0 },
              next: "arnhem44",
              outcome:
                "Substantially what happened, corps by corps rather than as one coordinated order. Historians put the pocket at between 80,000 and 100,000 men, of whom some 10,000 died and 50,000 were captured. Between 20,000 and 40,000 escaped east through the closing gap in the final days, many as disorganised remnants rather than units, and most of the heavy equipment was left behind. It is costly, and still the best result available. The cadres that escape are what the autumn's defence of the German border is built around.",
            },
            {
              label: "Hold and counterattack towards Avranches, as ordered",
              advisor: { name: "Hitler", position: "The pocket is not a trap but a staging area for the counterattack that reopens the whole front, so transmit the order again in full to every command that has failed to acknowledge it." },
              setFlags: { falaiseGerman: "holdOrdered" },
              // The loss is the two armies in the pocket (round 25 review: four points and more below both other orders at every meter state).
              impact: { manpower: -3, fuel: 0, initiative: 0 },
              next: "arnhem44",
              outcome:
                "The order is obeyed as given, against every corps commander's own judgment of the ground. The counterattack towards Avranches runs into an Allied force that outnumbers it many times over and owns the air over the whole battlefield. Almost nothing escapes. The pocket closes with most of two field armies still inside, the worst single loss the German army suffers in the west in the whole campaign, and Berlin's own order made it far worse than the encirclement alone would have.",
            },
            {
              label: "Staggered withdrawal: hold the shoulders open as long as possible, funnel formations through in sequence",
              advisor: { name: "Model", position: "Not everyone at once and not no one, but a funnel instead of a stampede. The shoulders hold while the centre empties, corps by corps, in the order given." },
              favor: 2,
              setFlags: { falaiseGerman: "staggered" },
              impact: { manpower: 2, fuel: -1, initiative: 1 },
              next: "arnhem44",
              uncertain: [
                {
                  weight: modWeight(45, meters.manpower),
                  title: "The funnel holds its order",
                  impact: { manpower: 1, fuel: 0, initiative: 0 },
                  outcome:
                    "The harder discipline pays. A staged withdrawal, with corps pulling out in turn while the shoulders hold, gets far more of the trapped force out as organised formations and not stragglers. That is the difference between an army that can be rebuilt behind the Seine and one that has to be raised again. It is not free, and the units left holding the shoulders pay for the extra time. But the pocket ends better than either the historical scramble or the ordered counterattack.",
                },
                {
                  weight: 100 - modWeight(45, meters.manpower),
                  title: "The funnel collapses into the scramble anyway",
                  impact: { manpower: -1, fuel: 0, initiative: 0 },
                  outcome:
                    "A plan like this rarely survives a closing pocket under constant air attack. The staged withdrawal breaks down into the same disorganised scramble as the real retreat, the shoulders give way before the centre empties, and the orderly funnel this command intended ends up close to what happened anyway.",
                },
              ],
            },
          ],
          };
        },
        get arnhem44() {
          return {
          date: "SEPTEMBER 1944",
          title: "The Corridor and the Estuary",
          historicalRecord: true,
          situation:
            "The Western Allies have thrown an entire airborne army at a single road. More than three divisions have been dropped along a sixty-mile corridor through Holland, to seize the Rhine bridge at Arnhem and turn the whole Westwall. By luck, II SS Panzer Corps is refitting near Arnhem itself, battered but still real armour, almost on top of the furthest drop zone.\n\nThe same map holds a second and less obvious question. The port of Antwerp fell intact days ago, but the Allies cannot use it while German forces hold the approaches through the Scheldt estuary. For every week Antwerp stays closed, the whole Allied advance runs on supply lines reaching back to Normandy." +
            (flags.normandy === "counterattack" || flags.normandy === "waterline"
              ? " The landing you fought in June gave this front its present shape. The Allied advance arrived here later and thinner than in the real September, which is part of why both these defensive options exist at all."
              : ""),
          choices: [
            {
              label: "Throw everything at the corridor: crush the airborne carpet and hold Arnhem",
              advisor: { name: "Model", position: "An army has been landed on top of the headquarters and strung along one road, and a road is a thing he knows how to cut." },
              historical: true,
              setFlags: { arnhem: "corridor" },
              impact: { manpower: 0, fuel: 0, initiative: 1 },
              next: flags.july20 === "purge" && !flags.rommelFate44 ? "rommelFate44" : flags.july20 === "shield" && !flags.gestapoInquiry44 ? "gestapoInquiry44" : "ardennes",
              outcome:
                "Close to what happened, and one of the last clear German defensive victories of the war. Model's improvised response cut the corridor again and again, and the British 1st Airborne Division at Arnhem was destroyed as a fighting force, with about three-quarters of it killed or captured. The Rhine was not crossed here until 1945.",
            },
            {
              label: "Contain the corridor economically: put the real weight into the Scheldt estuary garrisons",
              advisor: { name: "Student", position: "The bridge is dramatic, but the estuary is decisive, and an Allied army that cannot be supplied does not need to be defeated." },
              setFlags: { arnhem: "scheldt" },
              impact: { manpower: 0, fuel: 1, initiative: -1 },
              next: flags.july20 === "purge" && !flags.rommelFate44 ? "rommelFate44" : flags.july20 === "shield" && !flags.gestapoInquiry44 ? "gestapoInquiry44" : "ardennes",
              uncertain: [
                {
                  weight: modWeight(60, meters.fuel),
                  title: "The estuary holds past its historical date",
                  impact: { manpower: 0, fuel: 1, initiative: 1 },
                  outcome:
                    "The Scheldt garrisons held until November in the real war, keeping Antwerp closed and the Allied supply crisis alive for months. That may have mattered more than Arnhem. Weighting the estuary harder extends that closure further; an intact bridge at Arnhem matters less to the Allies when nothing can be supplied across it at scale.",
                },
                {
                  weight: 100 - modWeight(60, meters.fuel),
                  title: "The garrisons are outfought regardless",
                  impact: { manpower: -1, fuel: 0, initiative: 0 },
                  outcome:
                    "This time it goes the other way. The First Canadian Army's real campaign to clear the Scheldt was hard fought, and it succeeded against just this kind of reinforced garrison. Extra weight here delays the port's opening, but doesn't prevent it. Antwerp still opens, just later than the historical schedule rather than not at all.",
                },
              ],
            },
            {
              label: "Split between both: hold the corridor and the estuary with divided forces",
              advisor: { name: "Rundstedt", position: "Two vital points and one reserve means both will be defended adequately, which is to say neither sufficiently." },
              setFlags: { arnhem: "split" },
              impact: { manpower: -1, fuel: 0, initiative: 0 },
              next: flags.july20 === "purge" && !flags.rommelFate44 ? "rommelFate44" : flags.july20 === "shield" && !flags.gestapoInquiry44 ? "gestapoInquiry44" : "ardennes",
              outcome:
                "Splitting the reserve again, on a small scale, gives two half answers. The corridor battle grinds on longer without the concentrated counterattacks that historically broke it, and the Scheldt garrisons hold on the historical schedule rather than beyond it. Not a disaster, just the quiet, familiar cost of refusing to choose.",
            },
          ],
        };
        },
        get ardennes() {
          return {
          date: "DECEMBER 1944",
          title: "The Ardennes",
          historicalRecord: !preservedReserve,
          meanwhile:
            flags.arnhem === "scheldt"
              ? "MEANWHILE AT SHAEF: The supply conference has turned bitter. Antwerp, captured months ago, still unloads nothing while your garrisons hold the estuary, and every plan under discussion is starved for want of it."
              : "MEANWHILE AT SHAEF: Allied intelligence has noticed the radio silence in the Eifel and filed it as defensive redeployment.",
          situation:
            (meters.fuel <= -3
              ? "One last major western reserve remains in terms of men, but fuel reserves are too depleted to move it anywhere on the offensive. OKW's own logistics staff rule out any attack before it can even be proposed to Hitler; there simply isn't fuel to reach Antwerp or anywhere close to it."
              : (preservedReserve
                  ? "One last major western reserve remains, larger than the historical record thanks to divisions preserved earlier in the war. Hitler wants a single decisive offensive to split Allied lines and retake the port of Antwerp. "
                  : "One last major western reserve remains. Hitler wants a single decisive offensive to split Allied lines and retake the port of Antwerp. ") +
                "\n\nThe plan's own fuel annex gives it away. The attacking armies carry enough fuel for about half the distance to Antwerp, and the rest is to be captured from American dumps on the way, a supply plan that relies on the enemy's help. The weather is the other uncertainty. The offensive needs a long spell of low cloud to keep Allied aircraft on the ground, and the forecasters can promise days of it, not weeks.") +
            (flags.arnhem === "scheldt"
              ? " There is also an irony in the choice of target. Your garrisons on the Scheldt kept Antwerp closed for so long that the port this offensive is meant to retake has barely begun unloading for the enemy, so your own earlier success has made the prize worth less than the plan assumes."
              : "") +
            (flags.falaiseGerman === "holdOrdered"
              ? " The reserve still carries the cost of the summer. The ordered stand at Falaise, instead of a real breakout, cost this army most of two field armies, and in this war 'one last major reserve in the west' means something smaller and thinner than it did in the real December."
              : flags.falaiseGerman === "staggered"
              ? " The reserve is real, partly because of a disciplined choice made at Falaise. A staged withdrawal got much more of the pocket's strength out as formations instead of stragglers, and that is the strength this offensive is now spending."
              : "") +
            (flags.dunkirk === "push"
              ? " British XXX Corps, which in the real war helped seal the Meuse crossings against the northern shoulder of this offensive, draws on the same rebuilt formations that have been short of veteran leaders since Dunkirk. Four and a half years, and every decision since, have not quite closed that gap."
              : " British XXX Corps, which in the real war helped seal the Meuse crossings against the northern shoulder of this offensive, is built largely around units that go back to the evacuation of 1940, which got them out intact. That first decision of the war is still paying off."),
          choices: (() => {
            const fuelExhausted = meters.fuel <= -3;
            const base = [];
            {
              base.push({
                label: "Launch the Ardennes offensive",
                advisor: { name: "Hitler", position: "One blow through the Ardennes, as in 1940, will crack the enemy coalition along its seam, because wars are won by will." },
                historical: true,
                setFlags: { ardennes: "launch" },
                impact: { manpower: -3, fuel: -2, initiative: 1 },
                next: "hungaryGamble45",
                // Round 26 (item 1). The German side of the Ardennes offensive, from 16 December 1944. Facts checked
                // 2026-10-08 (Wikipedia, Battle of the Bulge): Unternehmen Wacht am Rhein, with Antwerp as its objective and
                // the Meuse to be reached between Liège and Dinant by the third day; Army Group B under Model, with the Sixth
                // SS Panzer Army (Dietrich), the Fifth Panzer Army (Manteuffel) and the Seventh Army (Brandenberger); 406,342
                // men, 557 tanks, 667 tank destroyers and assault guns and 4,224 anti-tank and artillery pieces at the start,
                // in 13 infantry divisions, 7 armoured divisions and an armoured brigade; the plan depended on capturing Allied
                // fuel, and on fog and low cloud grounding the Allied air forces; Kampfgruppe Peiper led the Sixth SS Panzer
                // Army's advance; Skorzeny's Operation Greif and the paratroop drop of Operation Stösser were part of the
                // plan; the siege of Bastogne was ended on 26 December by the lead of Patton's Third Army, and the offensive
                // was effectively broken by 27 December.
                keyBattleSubgame: {
                  id: "ardennesWacht44",
                  title: "Order of Battle: Watch on the Rhine",
                  flavor:
                    "Hitler's last offensive in the west is to go through the Ardennes in the dark of the year and reach Antwerp, splitting the Americans from the British, with the weather to keep the Allied aircraft on the ground. Model's Army Group B has three armies for it, the Sixth SS Panzer on the northern shoulder, Manteuffel's Fifth Panzer in the centre and Brandenberger's Seventh on the southern flank, and fuel for roughly half the distance, the rest to be taken from American dumps. The front they will hit is held by a few American divisions, some green and some tired. What's decided here is how the weight is spread between the two panzer armies, the infantry army that has to cover the southern flank, and the fuel columns and captured dumps the whole plan lives on.",
                  categories: [
                    { id: "sixthSS", name: "Sixth SS Panzer Army", meter: "fuel", strand: "steel" },
                    { id: "fifthPanzer", name: "Fifth Panzer Army", meter: "fuel", strand: "oil" },
                    { id: "seventhArmy", name: "Seventh Army", meter: "manpower" },
                    { id: "fuelColumns", name: "Fuel Columns and Captured Dumps", meter: "fuel" },
                  ],
                  // The two panzer armies carry the offensive, the northern a little more as the main effort; the flank army and the fuel least.
                  effectiveness: { sixthSS: 2.6, fifthPanzer: 2.4, seventhArmy: 1.7, fuelColumns: 1.9 },
                  orderOfBattle: {
                    sixthSS: {
                      units: [
                        "The Sixth SS Panzer Army under Dietrich, the main effort on the northern shoulder",
                        "Kampfgruppe Peiper, the armoured spearhead that led its advance",
                      ],
                      real: "Peiper's group was at the head of the advance and was held up by blown bridges and by the shortage of fuel.",
                    },
                    fifthPanzer: {
                      units: [
                        "The Fifth Panzer Army under Manteuffel, in the centre, aimed at the Meuse",
                        "The panzer divisions that had to take or bypass Bastogne",
                      ],
                      real: "Manteuffel's army surrounded Bastogne, and the siege was ended on 26 December by the lead elements of Patton's Third Army.",
                    },
                    seventhArmy: {
                      units: [
                        "The Seventh Army under Brandenberger on the southern flank",
                        "The infantry divisions that were to build a wall against an American counterattack from the south",
                      ],
                      real: "The Seventh Army had few tanks and little transport, and its job was to hold the shoulder while the panzer armies went through.",
                    },
                    fuelColumns: {
                      units: [
                        "The supply columns, carrying enough fuel for roughly half of the distance to Antwerp",
                        "The units detailed to capture and use American fuel dumps",
                      ],
                      real: "The captured fuel never came in the quantities the plan assumed, and fuel was a limit on the offensive from the first week.",
                    },
                  },
                  hardRule: { text: "Hitler's plan is not to be altered. The main weight stays with the Sixth SS Panzer Army on the northern route, and Antwerp is the only objective.", lockApproach: "northernWeight" },
                  conditions: "Winter in the Ardennes, with fog and low cloud, narrow roads in forest and valley, and snow beginning to fall.",
                  terrainModifiers: { sixthSS: 0.9, fifthPanzer: 0.95 },
                  terrainNotes: { sixthSS: "narrow roads and blown bridges", fifthPanzer: "narrow roads in forest and valley" },
                  attrition: [
                    { category: "sixthSS", atLeast: 3, meter: "fuel", delta: -1, reason: "An armoured spearhead burning its fuel on the way" },
                  ],
                  // Field decision: Bastogne. Facts: the Fifth Panzer Army surrounded the town on 20 December and it was
                  // not taken; the siege ended on 26 December. The three answers are the options before Manteuffel's
                  // commanders at the crossroads; the payoff against each American setup is modeled.
                  decisions: [
                    {
                      id: "theCrossroads",
                      time: "1330",
                      title: "The crossroads",
                      prompt: "The leading divisions have reached the road junction at Bastogne ahead of the Americans' reserves. A garrison is there already. The Meuse is a day and a half away, and the fuel will not last for much more than that.",
                      options: [
                        {
                          id: "takeTheTown",
                          name: "Storm the town at once",
                          note: "The roads are needed, and the garrison is thin for now.",
                          bonus: 0,
                          bonusByPosture: { thinAndGreen: 4, reserveNearby: -4, warnedInTime: -2 },
                          reportLine: "The leading divisions are ordered to storm the town before more Americans can reach it.",
                        },
                        {
                          id: "bypassIt",
                          name: "Leave a screen and go on to the Meuse",
                          note: "Saves time and fuel, and leaves a town behind the spearhead.",
                          bonus: 0,
                          bonusByPosture: { thinAndGreen: 0, reserveNearby: 3, warnedInTime: 1 },
                          reportLine: "A screen is left in front of the town and the panzer divisions turn on towards the river.",
                        },
                        {
                          id: "encircleIt",
                          name: "Surround the town and wait for the infantry",
                          note: "Slow and sure, and it gives the Americans a week.",
                          bonus: 0,
                          bonusByPosture: { thinAndGreen: -2, reserveNearby: 1, warnedInTime: 3 },
                          meters: { initiative: -1 },
                          costReason: "A week given to the Americans",
                          reportLine: "The town is surrounded on all sides, and the panzers wait for the infantry divisions to come up and take it.",
                        },
                      ],
                    },
                  ],
                  categoryContext: {
                    sixthSS:
                      "The Sixth SS Panzer Army is the main effort of the plan, on the northern shoulder, where the roads are narrowest and the Americans are strongest. Each commitment here puts more of its tanks and Panzergrenadiers into the first push.",
                    fifthPanzer:
                      "The Fifth Panzer Army has the best chance of getting through, on the ground the Americans hold lightly. Each commitment here puts more of its panzer divisions into the drive to the Meuse.",
                    seventhArmy:
                      "The Seventh Army is mostly infantry, and its task is to hold the southern flank against whatever the Americans bring up. Each commitment here puts more of its divisions on the line from which the panzers will be covered.",
                    fuelColumns:
                      "The fuel columns and the captured dumps are the thing the whole plan depends on. Each commitment here puts more trucks and more men into bringing fuel up behind the spearheads and into taking it where it lies.",
                  },
                  flashups: {
                    sixthSS: [
                      "A column of Panzer Vs and Panzer IVs pushes west along a forest road in the fog.",
                      "A Panzergrenadier company halts at a blown bridge while the engineers argue about the river.",
                      "Peiper's leading tank turns a corner and finds an American fuel dump burning.",
                      "A Tiger II halts on a hill road because its engine has run dry.",
                      "A tank is hit by a bazooka in a village street, and the column behind it halts.",
                    ],
                    fifthPanzer: [
                      "Manteuffel's leading panzers move through a village the Americans left in the night.",
                      "A panzer company drives west along a road that no map showed to be open.",
                      "A tank battalion halts because a column of American vehicles is burning across the road.",
                      "A staff car drives forward to a crossroads and finds the leading tanks already past it.",
                      "A reconnaissance battalion reports an unguarded bridge over a small river.",
                    ],
                    seventhArmy: [
                      "A division of infantry digs in on a ridge above the southern road.",
                      "A regiment wades a stream in the dark and takes a village without a shot.",
                      "A battalion attacks an American position in the forest and is thrown back.",
                      "Horse-drawn artillery halts on a slope because the road is blocked ahead.",
                      "A company takes a hundred prisoners from a headquarters in a farm.",
                    ],
                    fuelColumns: [
                      "A column of fuel trucks stands in a queue behind a broken bridge.",
                      "A fuel dump is taken intact by a leading company, and the tanks are filled from it within the hour.",
                      "A fuel dump is found burning, set alight by its American guard.",
                      "A staff officer counts the barrels in a depot and finds half of what the plan said.",
                      "A convoy loses its way in the forest roads and arrives a day late.",
                    ],
                  },
                  reportTimes: { open: "0530", contact: "0700", cats: ["0930", "1130", "1300", "1500"], reserve: "1700", counter: "1900" },
                  idleLines: {
                    sixthSS: [
                      "The Sixth SS Panzer Army is not pushed, and its tanks wait on the roads.",
                      "No more of the northern army goes into the first push, and it moves at the pace of its supply.",
                    ],
                    fifthPanzer: [
                      "The Fifth Panzer Army is not given more, and its divisions move slowly through the forest.",
                      "No more of the central army goes into the drive, and it goes on with what it had.",
                    ],
                    seventhArmy: [
                      "The Seventh Army is left to hold what it can, and the southern flank is covered thinly.",
                      "No more infantry go to the southern shoulder, and the line is left to the divisions already there.",
                    ],
                    fuelColumns: [
                      "No more fuel is brought forward, and the spearheads drive on what they carry.",
                      "The fuel columns are left to find their own way, and the dumps are not sought.",
                    ],
                  },
                  verdicts: ["The Meuse Is Reached", "The Offensive Runs Dry"],
                  verdictGrades: {
                    clean: "The armies went through together, the fuel kept pace with them, and the spearheads reached the Meuse in the time the plan allowed.",
                    costly: "The Meuse is reached, but the armies that reached it are spent, and the fuel is gone.",
                    marginal: "The offensive makes ground but stops short of the river, and the Allied reserves are coming up.",
                    total: "The offensive stops in the forest within sight of its start line, out of fuel and under the returning aircraft.",
                  },
                  counterattack: {
                    category: "seventhArmy",
                    severity: { thinAndGreen: 0, reserveNearby: 2, warnedInTime: 1 },
                    warn: {
                      1: "American armour is appearing on the southern flank in small groups.",
                      2: "The Third Army has turned north and is attacking the southern flank of the offensive in strength.",
                    },
                    results: {
                      repulsed: "The American attack on the southern flank is thrown back, and the shoulder holds.",
                      heldAtCost: "The southern flank holds against the Americans, at a heavy cost in the divisions that hold it.",
                      broke: "The Americans break through the southern flank, and the Fifth Panzer Army has to turn to meet them.",
                      gaveGround: "The southern flank gives ground, and the whole of the offensive is narrowed to protect it.",
                    },
                  },
                },
                outcome:
                  "Surprise, and bad weather that grounded Allied aircraft, produced early gains, and then both hopes failed on time. The plan to capture fuel yielded far less than was needed, and the skies cleared. The advance stalled well short of the Meuse, let alone Antwerp, and once Allied air power returned the offensive was broken within weeks. Germany's last mobile reserve in the west, spent for a bulge on a map.",
                uncertain: [
                    {
                      weight: modWeight(15, meters.fuel),
                      title: "The spearheads reach the Meuse",
                      setFlags: { ardennesResult: "meuse" },
                      impact: { manpower: -2, fuel: -2, initiative: 2 },
                      outcome:
                        "Speculative. The weather holds, the fuel from the first dumps is enough, and the leading panzers reach the Meuse between Liège and Dinant on the third day, as the plan required, with the bridges still standing. It does not take Antwerp. The plan never had the fuel or the men for that, and the Allied reserves are already moving. But it gives the offensive a week and a bridgehead the real one never had, at the price of every panzer division the army has left in the west.",
                    },
                    {
                      weight: 100 - modWeight(15, meters.fuel),
                      title: "The offensive runs dry",
                      setFlags: { ardennesResult: "stalled" },
                      impact: { manpower: -3, fuel: -2, initiative: 1 },
                      outcome:
                        "What happened. Surprise, and bad weather that grounded Allied aircraft, produced early gains, and then both hopes failed on time. The plan to capture fuel yielded far less than was needed, and the skies cleared. Bastogne held until Patton's lead elements reached it on 26 December, and the offensive was broken by the 27th, well short of the Meuse, let alone Antwerp. Germany's last mobile reserve in the west, spent for a bulge on a map, at a cost of between 63,000 and 104,000 casualties.",
                    },
                ],
              });
            }
            base.push({
              label: "Hold remaining reserves for defence of the Rhine",
              advisor: { name: "Model", position: "The plan does not have a leg to stand on, and that is said by the man ordered to make it march to Antwerp." },
              setFlags: { ardennes: "hold" },
              favor: 1,
              impact: { manpower: 1, fuel: 0, initiative: -1 },
              next: "hungaryGamble45",
              outcome: fuelExhausted
                ? "This is Model's verdict, and the fuel returns back it. There is not enough fuel stored to carry an offensive to the Meuse, let alone to Antwerp, and what is left is kept for the defence of the Rhine. The shortage that stalled the real offensive short of the Meuse is never put to the test."
                : "This is Model's own verdict on the plan, almost word for word, and militarily the sounder choice. It keeps the forces to slow the Allied advance into Germany itself, instead of throwing them into an offensive whose own planning papers admitted the fuel was not there.",
            });
            if (preservedReserve && !fuelExhausted) {
              base.push({
                label: "A reinforced combined-arms offensive, using the divisions preserved earlier in the war",
                advisor: { name: "Manteuffel", position: "With real strength behind it, the plan's first hundred kilometres are achievable, but nobody can be promised the second hundred." },
                setFlags: { ardennes: "reinforced" },
                impact: { manpower: -1, fuel: -2, initiative: 0 },
                next: "hungaryGamble45",
                outcome: `With fuel reserves ${
                  meters.fuel <= -2 ? "already critically low" : meters.fuel <= 1 ? "thin but present" : "in comparatively good shape"
                }, extra divisions push the spearhead further into Belgium than the real offensive managed. But the limit was always fuel, not manpower, and a bigger attack burns through what is left faster. It still stalls, only deeper into the advance and at a higher cost.`,
              });
            }
            return base;
          })(),
        };
        },
        get hungaryGamble45() {
          // Round 25 review: a drained army ends the war here only if the war has left the record; one fought on the record's orders
          // goes on to the Oder, as the real one did, and to Flensburg.
          const fightsOn = CAMPAIGNS.german.historicity(flags).ratio >= 0.75;
          return {
          date: "JANUARY – MARCH 1945",
          title: "The Last Reserve",
          historicalRecord: true,
          situation:
            "One decision remains that is truly yours, and it is the one the war began with. It is about oil. Sixth SS Panzer Army, the last coherent armoured reserve in the Reich, can go to one of two places. Guderian is close to shouting in conference. The Soviets are on the Oder, sixty kilometres from Berlin, and he wants every tank there.\n\nHitler wants Hungary. The Nagykanizsa oil fields near Lake Balaton are the last crude oil the Reich controls, the synthetic plants are rubble under bombing by day and night, and an army without fuel defends nothing. Both of them are right. Your fuel returns show a few weeks of mobile operations left at the present rate, and your intelligence estimate of Soviet strength on the Oder no longer gives a number. It says 'overwhelming'." +
            (flags.ardennes === "hold"
              ? " Because the Ardennes reserve was never spent, Sixth SS Panzer is not the last coherent formation, only the last one not yet committed. The argument is the same; the stakes are marginally less absolute."
              : "") +
            (flags.ardennesResult === "meuse"
              ? " The Meuse was reached in December, and the army that reached it has not been replaced."
              : "") +
            keyBattleEcho("ardennesWacht44", flags),
          choices: [
            {
              label: "Send Sixth SS Panzer Army to Hungary: hold the last oil, as ordered",
              advisor: { name: "Hitler", position: "Without the Hungarian oil there is no war to lose, so the army goes to Balaton and the discussion is over." },
              historical: true,
              setFlags: { lastReserve: "hungary" },
              impact: { manpower: -1, fuel: -1, initiative: 0 },
              next: flags.ardennes === "hold" ? "rhineDefense45" : (meters.manpower || 0) >= -1 ? "reichStand45" : fightsOn ? "oderDefense45" : "END",
              outcome:
                "Operation Spring Awakening, the last German offensive of the war, attacked at Lake Balaton in March 1945, into terrain the spring thaw had turned to marsh, and failed within two weeks. The oil fields were lost anyway, the last armoured reserve was spent hundreds of kilometres from Berlin, and Guderian was dismissed for continuing to object. The war's last major decision followed the pattern of a dozen before it. The argument about resources won, and the resources were lost anyway.",
            },
            {
              label: "Hold Sixth SS Panzer on the Oder: defend Berlin, concede the oil",
              advisor: { name: "Guderian", position: "The Eastern Front is a house of cards with the enemy sixty kilometres from this room. The oil being defended cannot even be refined anymore, and the army belongs here." },
              setFlags: { lastReserve: "oder" },
              favor: 2,
              impact: { manpower: 1, fuel: 0, initiative: -1 },
              next: flags.ardennes === "hold" ? "rhineDefense45" : (meters.manpower || 0) >= -1 ? "reichStand45" : fightsOn ? "oderDefense45" : "END",
              outcome:
                "Guderian argues that a full SS panzer army on the Oder makes the Soviet drive on Berlin slower and costlier, by weeks if not months. The fuel figures undercut the other side's case, since Hungarian crude could no longer be refined and distributed in quantity under the bombing anyway. Berlin still falls; the question this choice decides is how many soldiers die in the time bought, and whether the front holds long enough for more of the army and population to move west before the end.",
            },
            {
              label: "Split the army: a corps to Hungary, the balance to the Oder",
              advisor: { name: "Jodl", position: "A compromise formation sent to Hungary might satisfy the Führer while the mass remains in the east, and it has the virtue of being approvable." },
              setFlags: { lastReserve: "split" },
              impact: { manpower: 0, fuel: -1, initiative: 0 },
              next: flags.ardennes === "hold" ? "rhineDefense45" : (meters.manpower || 0) >= -1 ? "reichStand45" : fightsOn ? "oderDefense45" : "END",
              outcome:
                "This is the trap of dividing the reserve one last time, on the smallest scale yet. A single corps can neither hold the Hungarian oil region nor change the balance on the Oder.",
            },
          ],
        };
        },
        get rhineDefense45() {
          const fightsOn = CAMPAIGNS.german.historicity(flags).ratio >= 0.75; // as at hungaryGamble45
          return {
          date: "MARCH 1945",
          title: "The Rhine and the Bridge",
          historicalRecord: false,
          situation:
            "The Ardennes reserve was held back, so this winter is not the one the record filled with a doomed offensive. The Western Allies have reached the Rhine along its length, and at Remagen, astonishingly, the Ludendorff railway bridge has fallen into American hands intact. The bridgehead on the east bank grows by the hour.\n\nIn the real war this month was fought with the burnt-out survivors of the Bulge. You have something the real command did not, the western reserve, intact, fuelled and within striking distance. Your staff's estimates of the bridgehead's strength are out of date as soon as they are written. It was 'a regiment' this morning and 'a division with armour crossing' by tonight. Whatever you mean to do about Remagen, you have days to do it." +
            (meters.manpower <= -4
              ? " One option has gone before the briefing ends. The 'preserved reserve' that this month's whole plan depends on has been used up by everything that came before. There is no concentrated force left to counterattack with, only enough to man the defence in depth this staff was already going to recommend."
              : ""),
          choices: (() => {
            const reserveExists = meters.manpower > -4;
            const base = [];
            base.push({
              checkLabel: "Reserve",
              disabledReason: reserveExists ? undefined : "the preserved reserve has been spent down elsewhere",
              label: "Strike the Remagen bridgehead now with the preserved reserve: throw it back across the Rhine",
              advisor: { name: "Model", position: "A bridgehead is an infant to be killed in the cradle or raised as an enemy, and perhaps four days of cradle remain." },
              setFlags: { rhine45: "remagen" },
              impact: { manpower: -1, fuel: -1, initiative: 0 },
              next: (meters.manpower || 0) >= -1 ? "reichStand45" : fightsOn ? "oderDefense45" : "END",
              uncertain: [
                {
                  weight: modWeight(40, meters.fuel),
                  title: "The cradle blow lands",
                  impact: { manpower: -1, fuel: -1, initiative: 2 },
                  outcome:
                    "The reserve gets there first. It reaches Remagen before the bridgehead can dig in, and a concentrated armoured blow, which the real March of 1945 never managed, crushes the lodgement on the east bank against the river. The bridge itself, already bomb-damaged, is finally dropped. It's the last clear German operational victory of the war, and its price follows immediately. The Rhine is crossed elsewhere within weeks by deliberate assault, as it always would have been. A month bought, magnificently, and only a month.",
                },
                {
                  weight: 100 - modWeight(40, meters.fuel),
                  title: "The bridgehead wins the race",
                  impact: { manpower: -2, fuel: -1, initiative: 0 },
                  outcome:
                    "The Americans are faster. Their engineers throw pontoon bridges across beside the damaged span before the reserve can concentrate under an air force that owns every road in. The counterattack goes in against a bridgehead already in corps strength and dug in, and meets the same fate as the real counterattacks at Remagen, only with a bigger force to lose. The preserved reserve, husbanded across years of disciplined choices, is spent in a week against a river line already breached.",
                },
              ],
            });
            base.push({
              label: "Concede Remagen: build the defence in depth behind the Ruhr's approaches instead",
              advisor: { name: "Heinrici", position: "The river is lost the moment a single bridge stands, so fight them in the country beyond it, where their navy cannot follow and their engineers cannot help." },
              setFlags: { rhine45: "depth" },
              favor: 1,
              impact: { manpower: 1, fuel: 0, initiative: -1 },
              next: (meters.manpower || 0) >= -1 ? "reichStand45" : fightsOn ? "oderDefense45" : "END",
              outcome:
                "This is the careful course, and probably the right one. No counterattack in March 1945 changes whether the Rhine is crossed, only where the reserve dies. A defence in depth east of the river (mobile, elastic, never encircled) slows the Western advance more per division than any riverbank stand, and keeps the reserve existing as a force the enemy must plan around. The Ruhr is still lost; the army defending it, against the pattern, is not lost with it.",
            });
            base.push({
              label: "Stand in the Ruhr itself: the arsenal of the Reich must be held, whatever surrounds it",
              advisor: { name: "Keitel", position: "The Führer has declared the Ruhr a fortress. Its industry is the war and its loss is the end, so the army stays with the factories." },
              setFlags: { rhine45: "ruhrPocket" },
              impact: { manpower: -2, fuel: 0, initiative: 0 },
              next: (meters.manpower || 0) >= -1 ? "reichStand45" : fightsOn ? "oderDefense45" : "END",
              outcome:
                "It follows the course the real war already took. The defence of the Ruhr ended in April 1945 as the largest encirclement of the western war, with more than 300,000 men in the pocket. Model would neither surrender an army group nor preside over its destruction, so he dissolved it by order and walked into a forest with his pistol. Tying the reserve to fixed industry repeats the fortress mistake one last time, on the largest scale, in the final month of the war.",
            });
            return base;
          })(),
        };
        },
        get reichStand45() {
          return {
          date: "FEBRUARY 1945",
          title: "Where the Reich Stands",
          historicalRecord: false,
          situation:
            "This command still has an army worth placing, and for the first time since 1940 the biggest question of the war is truly open, which the real February 1945 never let anyone ask aloud. Soviet forces stand on the Oder and the Western Allies are closing on the Rhine. The Reich cannot hold both. The answer in the real war was to pretend otherwise and fight everywhere by standing order, while soldiers, and later whole commands, turned their weight east and hoped to surrender in the west.\n\nYour staff sets out the real choice. Choose the front. Every division facing one enemy is a division not facing the other, and the two occupations that follow this war will not be the same. There is also a third file, hardly opened since 1940. Festung Norwegen holds nearly 350,000 men, intact, garrisoning a Norway that nobody has invaded, the largest force the Reich still has that has never been used.",
          choices: [
            {
              label: "Weight the defence east: hold the Oder, let the western front thin",
              advisor: { name: "Heinrici", position: "Every soldier fights the enemy in front of him, but if we are asking where Germany's women and children need the line to hold longest, the answer is not the Rhine." },
              setFlags: { reichStand: "east" },
              impact: { manpower: -1, fuel: 0, initiative: -1 },
              next: "oderDefense45",
              outcome:
                "This follows the instinct that the last months of the war made almost official in practice, if never in orders. Resistance in the west thins until it is nominal, while everything that still holds together turns east. The Anglo-American advance accelerates across a dissolving front, and every mile it gains is a mile more of Germany that ends the war under western occupation, with everything the next forty years made that distinction mean.",
            },
            ...(meters.fuel > -3
              ? [
                  {
                    label: "Weight the defence west: hold the Rhine hard, accept the Oder cannot be held long",
                    advisor: { name: "Model", position: "The western armies are the ones that can still be manoeuvred against. The Rhine can be made expensive, but nobody here can make the Oder anything but brief." },
                    setFlags: { reichStand: "west" },
              favor: 2,
                    impact: { manpower: 0, fuel: -1, initiative: 0 },
                    next: "westWall45",
                    outcome:
                      "Put coldly, a mobile defence in the west is the more workable operation, and every week it succeeds, Soviet forces drive deeper into a thinning east. This choice trades ground in the direction the historical instinct spent the war's final months desperately trading away from. The armies can be ordered to do it. The map that results is the price.",
                  },
                ]
              : []),
            {
              label: "Activate Festung Norwegen: evacuate what can move to the northern fortress and stand there",
              advisor: { name: "Böhme", position: "A third of a million men have fired barely a shot since 1940. If the Reich intends to keep an army intact past the end, it already has one, in Norway." },
              setFlags: { reichStand: "north" },
              favor: 2,
              impact: { manpower: 1, fuel: -1, initiative: 0 },
              next: "fortressNorth45",
              outcome:
                "This is the strangest real file in the OKW's cabinet. The Norway garrison really was this strong, and it sat out the end of the war almost untouched. Hitler was fixed on a British invasion of Norway that never came, and he kept the garrison there through every crisis that cried out for it elsewhere. Sending more to it in 1945 means shipping across a Skagerrak the Royal Navy controls, at night, in whatever still floats.",
            },
            ...(meters.manpower >= 3
              ? [
                  {
                    label: "Contest both: the reserve this command has saved is big enough to hold pieces of each front at once",
                    advisor: { name: "Heinrici", position: "Nobody in this war has been able to say that sentence and mean it, and it can be said now only because of what was not spent to get here." },
                    setFlags: { reichStand: "both" },
                    favor: 3,
                    impact: { manpower: -2, fuel: -1, initiative: 1 },
                    next: "oderDefense45",
                    outcome:
                      "The choice no historical February 1945 could have written down, because the army it required didn't exist by then. This command still has that army. Years of decisions that did not spend everything the moment it arrived have left a reserve real enough to reinforce the Oder without formally giving up the Rhine. It does not change the balance of the war, and nothing left in 1945 does. But for once, the choice isn't forced by what's already gone.",
                  },
                ]
              : []),
          ],
        };
        },
        get westWall45() {
          return {
          date: "MARCH 1945",
          title: "The Western Stand",
          historicalRecord: false,
          situation:
            "No German command ever formally adopted this order of priority, and now it stands. The west is the main front. The mobile forces this command kept meet the Rhine crossings as a coherent defence, not the scattered burnt-out battlegroups of the real war, and every day the line holds, the reports from the east get worse. Soviet forces are across the Oder in strength against a defence that was thinned on purpose, and from their bridgeheads Berlin is a morning's drive against what is left in front of them.",
          choices: [
            {
              label: "Elastic defence of the Rhine: trade river lines for time, keep the army intact",
              advisor: { name: "Model", position: "Delaying actions have been fought since Rzhev, and leave is asked to fight this one properly, by giving ground where ground is all it costs." },
              setFlags: { westStand: "elastic" },
              favor: 1,
              impact: { manpower: 1, fuel: 0, initiative: -1 },
              next: "flensburg45",
              outcome:
                "This is the most professional version of it. An elastic defence makes the Rhine and every river behind it costly to cross without ever letting the army be pinned and destroyed, and it is the longest coherent resistance Germany ever puts up in the west. The consequence comes on time. Berlin falls to a Soviet assault while the best divisions in the west are three hundred miles away, facing the wrong enemy, by their own government's choice.",
            },
            {
              label: "Stand on the Rhine itself: no withdrawal from the river line",
              advisor: { name: "Kesselring", position: "The Rhine is the last terrain feature in Germany worth the word barrier. Behind it there is only geography, which has never stopped anyone." },
              setFlags: { westStand: "rigid" },
              impact: { manpower: -2, fuel: 0, initiative: 0 },
              next: "flensburg45",
              outcome:
                "The oldest lesson of the war repeats one last time, in its last month. A rigid river line held against an enemy with total air supremacy and endless bridging equipment holds until it is crossed somewhere, and then everything committed to holding it ends up in a pocket. The western priority is spent on the defence most likely to destroy the very army it was chosen to preserve.",
            },
          ],
        };
        },
        get fortressNorth45() {
          return {
          date: "APRIL – MAY 1945",
          title: "Festung Norwegen",
          historicalRecord: false,
          situation:
            "The northern fortress is ready. Norway's garrison of 350,000 men, with whatever the night convoys brought across the Skagerrak, stands intact as the Reich's last coherent army, defending a country nobody is attacking. The war on the continent goes on to its end without it. The fortress was never meant to answer the question that now arrives. What is an intact army for once the state it serves has ceased to exist?\n\nThe strategic assessment fits in one line. Norway's garrison can keep itself in existence, but it cannot prolong the war. No Allied planner needs to invade it. They need only accept its surrender a few weeks after everyone else's.",
          choices: [
            {
              label: "Hold the fortress past the continental surrender: the army capitulates last, intact, on its own terms",
              advisor: { name: "Böhme", position: "Surrender will come when ordered by a government that exists, to an enemy that has arrived, and until one of those conditions is met this command stands." },
              setFlags: { northStand: "held" },
              impact: { manpower: 1, fuel: 0, initiative: -1 },
              next: "END",
              outcome:
                "Largely what the real Festung Norwegen did, with this command's deliberate weight behind it. The garrison outlasted the Reich and surrendered intact and unbeaten in the field days after the capitulation on the continent, the largest German force to end the war without being defeated. It changed nothing, because an army that never fights decides nothing. The fortress kept its men alive and its powder dry while the war was decided elsewhere. Depending on the day, that is the emptiest result of the war or the most humane.",
            },
            {
              label: "Open surrender talks early: hand the intact army over cleanly before the continental collapse completes",
              advisor: { name: "Terboven's staff officer", position: "Every week of waiting is a surrender to a harder peace as a smaller footnote, while surrender now, intact and orderly, has the men home by autumn." },
              setFlags: { northStand: "early" },
              impact: { manpower: 1, fuel: 0, initiative: -1 },
              next: "END",
              outcome:
                "This is the cleaner way out. An early and orderly surrender of the northern fortress, before the surrender on the continent and not after it, gives the Allies an occupation they never had to fight for and gives 350,000 men the shortest road home. It renders the entire northern strategy retroactively pointless, which the staff officer proposing it would note was always going to be true; the only choice was whether to admit it early or late.",
            },
          ],
        };
        },
        get oderDefense45() {
          return {
          date: "APRIL 1945",
          title: "Seelow Heights",
          historicalRecord: true,
          situation:
            ((meters.manpower || 0) >= -1
              ? "The army you've husbanded is still coherent enough to fight a set-piece defensive battle this late, where the historical front was far more improvised. "
              : "What holds the Oder is what held it in the real April, burnt-out divisions filled out with Volkssturm, Luftwaffe ground crews and boys from the training schools, dug in on the Seelow Heights in front of Berlin. ") +
            "Zhukov's offensive across the Oder is coming, and for once the intelligence is precise. A captured Soviet soldier has given the exact hour of the attack, and Heinrici, the Wehrmacht's acknowledged master of defence, believes him.\n\nHis proposal is characteristic. Pull the infantry back from the first trench line hours before the attack, without a sound, and let the largest artillery bombardment of the war fall on empty positions. Then meet the assault from the second line, while Zhukov's searchlights, meant to blind the defenders, silhouette his own infantry against the night. Hitler's standing doctrine says the opposite, that no one takes a step back from the forward line.",
          choices: [
            {
              label: "Approve Heinrici's withdrawal trick: let the bombardment hit empty trenches",
              advisor: { name: "Heinrici", position: "Zhukov will spend a million shells killing empty dirt, and he will be allowed to." },
              historical: true,
              setFlags: { seelow: "heinrici" },
              favor: 1,
              impact: { manpower: 1, fuel: 0, initiative: -1 },
              next: (meters.manpower || 0) >= 1 && (meters.fuel || 0) >= 0 ? "berlinDefense45" : "finalWeek45",
              outcome:
                "This is what Heinrici actually did, and it worked. The opening bombardment fell mostly on empty positions, the searchlights lit the attackers from behind, and the Seelow Heights cost Zhukov several days and casualties usually put above thirty thousand, in a battle he expected to win in one morning. It changed the war's ending by days, not weeks, but it stands as the last demonstration that the army could still fight a battle on its own terms when its commanders were allowed to.",
            },
            {
              label: "Hold the forward line as doctrine demands: meet the bombardment in place",
              advisor: { name: "Krebs", position: "The Führer's standing order admits no withdrawals, anticipatory or otherwise, and the first line holds the first line." },
              setFlags: { seelow: "forward" },
              impact: { manpower: -1, fuel: 0, initiative: 0 },
              next: (meters.manpower || 0) >= 1 && (meters.fuel || 0) >= 0 ? "berlinDefense45" : "finalWeek45",
              outcome:
                "This follows doctrine to the letter, and the result comes quickly. The heaviest artillery concentration of the war, with Zhukov's guns massed at hundreds to the kilometre, falls on fully manned positions. The defence of the Heights is broken in the opening day rather than the fourth, and the troops lost in the bombardment are the same ones who historically made the delaying battle possible.",
            },
            {
              label: "Skip the Heights: pull everything back to Berlin's outer defence ring now",
              advisor: { name: "Weidling", position: "The Heights buy days, while the city could bleed them for weeks. Give him the divisions inside the ring while they are still divisions." },
              setFlags: { seelow: "berlinRing" },
              impact: { manpower: 0, fuel: 0, initiative: -1 },
              next: (meters.manpower || 0) >= 1 && (meters.fuel || 0) >= 0 ? "berlinDefense45" : "finalWeek45",
              outcome:
                "Urban defence in depth is the one fight where the attacker's artillery and air superiority matter least. But it gives up the delay the Oder line could buy for nothing in return, since Berlin's ring gets the same defenders, only sooner, and the days Seelow bought in the real war were days in which real people moved west. Time was the only thing left worth buying, and this choice sells it.",
            },
          ],
        };
        },
        get berlinDefense45() {
          return {
          date: "APRIL 1945",
          title: "Volkssturm and the Last Muster",
          historicalRecord: true,
          situation:
            "The ring around Berlin is closing, but this command has kept something most of the collapsing German war effort had lost by April 1945. It has enough organised strength that the defence of the city is a real question of allocation, not just improvisation. Goebbels, as the Reich Defence Commissioner for Berlin, has already ordered the Volkssturm (the last-ditch militia of Hitler Youth boys as young as twelve and men in their sixties, armed with whatever rifles and Panzerfausts remain) into the line alongside what's left of the regular Wehrmacht and SS. The choice in front of you is how far to lean on that militia rather than the trained forces this command has kept intact.",
          choices: [
            {
              label: "Commit the Volkssturm and Hitler Youth units to the perimeter alongside regular forces",
              advisor: { name: "Goebbels", position: "The Führer has asked Berlin to defend itself, and every rifle in the city answers that question, whoever is holding it." },
              historical: true,
              setFlags: { berlinDefense45: "volkssturm" },
              impact: { manpower: -1, fuel: 0, initiative: 1 },
              next: "finalWeek45",
              outcome:
                "What happened, and it is among the grimmest facts of the real battle for Berlin. Boys as young as twelve fought and died defending a perimeter built partly on their conscription, alongside men well past fighting age. It bought the defence real additional days, the ring held longer than its trained-troop strength alone would have managed, at a human cost the extra time does not offset.",
            },
            {
              label: "Limit the defence to trained regular forces: stand down the Volkssturm and Hitler Youth units",
              advisor: { name: "Weidling", position: "He commands soldiers, and did not become Berlin's defence commander to spend children buying days the war no longer has any use for." },
              setFlags: { berlinDefense45: "regulars" },
              favor: 1,
              impact: { manpower: 1, fuel: 0, initiative: -1 },
              next: "finalWeek45",
              outcome:
                "Not the historical order, but Weidling's own post-war testimony suggests real reservations about the militia's use that he never acted on at the time. Releasing the least-trained conscripts from the line shortens the perimeter's defence by some days. It is the one choice of the war that does not treat one more day of fighting as worth its cost.",
            },
          ],
        };
        },
        get finalWeek45() {
          return {
          date: "LATE APRIL 1945",
          title: "The Final Week",
          historicalRecord: true,
          situation:
            "Berlin is encircled, or days from it, and one formation is left with freedom of action, Wenck's Twelfth Army, west of the city, young and improvised but intact. The order from the bunker is to relieve Berlin.\n\nWenck's staff has done the sums and knows relief is impossible. They have also noticed what is possible. Their front touches the Elbe, where the Americans have halted, and every hour they hold a corridor open, soldiers and civilians stream west across it to surrender to an army that isn't the one they've spent four years fighting. This decision moves no lines on any map that will exist in a month. It is about people.",
          choices: [
            {
              label: "Order Twelfth Army to fight into Berlin: the relief attempt, as commanded",
              advisor: { name: "Keitel", position: "The Führer expects Twelfth Army in Berlin, and history is watching what German soldiers do with their capital." },
              setFlags: { finalWeek: "relief" },
              impact: { manpower: -1, fuel: 0, initiative: 0 },
              next: "flensburg45",
              outcome:
                "The order is carried out as given. Wenck's army spends itself against Soviet rings many times its strength, achieving nothing the maps in the bunker imagined. Historically, Wenck attacked just far enough towards Potsdam to open an escape route for troops trapped there, then deliberately stopped, because his real judgment was the other choice on this list.",
            },
            {
              label: "Hold the Elbe corridor open: cover the flight west for as long as the line lasts",
              advisor: { name: "Wenck", position: "The city can no longer be saved, but the people walking out of it still can, and that is the army's last mission whatever the last order says." },
              historical: true,
              setFlags: { finalWeek: "elbe" },
              favor: 1,
              impact: { manpower: 1, fuel: 0, initiative: 0 },
              next: "flensburg45",
              outcome:
                "Largely what Wenck did, and perhaps the last defensible order of the German war. Twelfth Army held its bridgeheads while a hundred thousand or more soldiers and countless civilians crossed the Elbe into American captivity before the front dissolved. It shortened nothing and won nothing, the war was already over in every sense but the signature, but it decided, at the very end, what the remaining hours were for.",
            },
          ],
        };
        },
        get flensburg45() {
          return {
          date: "MAY 1945",
          title: "The Flensburg Government",
          historicalRecord: true,
          situation:
            "Hitler is dead by his own hand in the Berlin bunker; his political testament names Grand Admiral Dönitz as his successor. What Dönitz inherits in a schoolhouse headquarters at Flensburg is not a government in any working sense. It is the authority to decide how the surrender happens, and nothing else.\n\nAt the Casablanca Conference in January 1943 the Allies declared that they would accept nothing short of unconditional surrender, a policy that was never aimed only at Hitler's regime. It applies to whichever government holds the authority to sign, this one included. The only real decision left is how that signature is arranged, and how many more people cross into Allied lines before it is.",
          choices: [
            {
              label: "Attempt a surrender to the Western Allies only: keep fighting the Soviets to buy time in the east",
              advisor: { name: "Dönitz", position: "Every day this can be held open in the west is a day more of the people walk out of the east instead of being caught in it, and the little authority left will be spent on that." },
              historical: true,
              setFlags: { surrenderPath: "westOnly" },
              impact: { manpower: 1, fuel: 0, initiative: 0 },
              next: "END",
              outcome:
                "What Dönitz really attempted. Eisenhower flatly refused a partial surrender and threatened to close the western front to any further German refugees unless the capitulation covered all fronts simultaneously. Dönitz's delegation signed at Reims on 7 May. In the days of partial surrenders before it (German forces in the Netherlands, northwest Germany and Denmark to Montgomery on 4 May, Army Group G on 5 May), a real if uncounted number of soldiers and refugees crossed west ahead of the Soviet advance. Stalin, unwilling to have his war formally ended in a French schoolhouse, insisted on a second signing in Soviet-occupied Berlin on 8–9 May, the ceremony now remembered as Karlshorst.",
            },
            {
              label: "Sign a full, simultaneous surrender on all fronts immediately",
              advisor: { name: "Jodl", position: "The partial surrender was always going to be refused, so sign the whole thing now and stop pretending to leverage that does not exist." },
              setFlags: { surrenderPath: "full" },
              impact: { manpower: 0, fuel: 0, initiative: -1 },
              next: "END",
              outcome:
                "This follows from a clearer view of the Allies' position. Instead of spending days on a partial surrender that was always going to be refused, capitulation is offered on every front at once from the start. The war ends a little sooner and with less last-minute confusion, and correspondingly fewer of the refugees and soldiers still east of the line have the extra days the historical delay bought them to reach the west instead.",
            },
            {
              label: "Order the government and remaining forces into the Alpine Redoubt: continue resistance from the mountains",
              advisor: { name: "Kesselring", position: "Bavaria and the Tyrol have mountains, tunnels and supply dumps stocked for a year, and the propaganda has called it a fortress. Let it be found out whether it is one." },
              setFlags: { surrenderPath: "redoubt" },
              impact: { manpower: -1, fuel: -1, initiative: 1 },
              next: "alpineRedoubt45",
              outcome:
                "The regime's own propaganda spent a year building the Alpine Redoubt into a fortress of fanatical last resistance, with mountain divisions, hidden factories and months of holding out. It was mostly a story, one Allied intelligence took seriously enough to divert real divisions guarding against a threat that barely existed. Ordering the retreat means finding out, in person, which version was true.",
            },
          ],
        };
        },
        get alpineRedoubt45() {
          return {
          date: "MAY 1945",
          title: "The Redoubt That Wasn't",
          historicalRecord: false,
          situation:
            "The mountains hold scattered supply dumps and disorganised units, not the fortress of the propaganda reels. There are no hidden factories, no mountain divisions waiting in prepared positions, no plan beyond the word 'redoubt' itself. Troops arriving in Bavaria and the Tyrol are, overwhelmingly, men who have already privately decided the war is over. The myth was always more useful to the regime as an idea than it was ever going to be as a defence.",
          choices: [
            {
              label: "Order the last resistance anyway, as the propaganda promised",
              advisor: { name: "Kesselring", position: "The order was given, and nobody here can pretend it will be obeyed the way an order once was." },
              setFlags: { redoubtOutcome: "attempted" },
              impact: { manpower: -1, fuel: 0, initiative: 0 },
              next: "END",
              outcome:
                "The myth collapses within days, as its own logistics always guaranteed it would. Most units surrender the moment Allied forces arrive. There is no supply to sustain a last stand, no fortified line to man, and almost no will left for either. The Alpine Redoubt's real historical function was as an American intelligence estimate, not a German defence; ordering it into being here only confirms which of those two things it was.",
            },
            {
              label: "Abandon the plan quietly: surrender with everyone else",
              advisor: { name: "Kesselring", position: "The mountains were always a better story than a fortress, and there is no shame in admitting it before more men die finding it out." },
              setFlags: { redoubtOutcome: "abandoned" },
              impact: { manpower: 1, fuel: 0, initiative: 0 },
              next: "END",
              outcome:
                "The clear-eyed recognition that the mountain fortress was always more valuable to the regime as an Allied fear than as a German asset. Standing it down without fuss costs nothing more and spares the last days of the war a final, pointless chapter.",
            },
          ],
        };
        },
      };

      return nodes[id];
    },
    historicity(flags) {
      const HIST = {
        dunkirk: "halt", sealion: "attrition", norway: "full", caseYellow: "manstein", balkans: "full", crete41: "assault", bismarck41: "launched", barbarossa: "launched", vichy: "occupied", july20: "purge", eastFront: "kiev",
        winterCrisis: "push41", usWar: "declared", med42: "egypt", caseBlue: "both",
        alamein: "push", stalingrad: "airlift", atlantic: "withdraw", kursk: "attack",
        priority1943: "italyFirst", italyOutcome: "suppressed", normandy: "hold",
        bagration: "south", arnhem: "corridor", ardennes: "launch", lastReserve: "hungary",
        seelow: "heinrici", finalWeek: "elbe", surrenderPath: "westOnly",
        backhand43: "strike",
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
      const M = MONTH_NAMES;
      if (flags.dismissed) {
        return { stamp: "PATTERN NOTICED", prose: "the pattern finally noticed", exact: false };
      }
      if (flags.pathVariant === "earlyCollapse") {
        const p = flags.finalStand === "withdraw" ? "autumn 1943" : "summer 1943";
        return { stamp: p.toUpperCase() + " (PROJECTED)", prose: p, exact: false };
      }
      if (flags.pathVariant === "collapse44") {
        const p = flags.finalStand === "oderLine" ? "February 1945" : "January 1945";
        return { stamp: p.toUpperCase() + " (PROJECTED)", prose: p, exact: false };
      }
      if (flags.pathVariant === "armisticeWest")
        return { stamp: "WINTER 1942 (SPECULATIVE)", prose: "the winter of 1942", exact: false };
      if (flags.pathVariant === "eastArmistice")
        return { stamp: "SPRING 1942 (SPECULATIVE)", prose: "the spring of 1942", exact: false };
      if (flags.hitlerDead44 === "valkyrieSucceeds" && flags.valkyrieGovernment44Result !== "refused")
        return { stamp: "AUGUST 1944 (SPECULATIVE)", prose: "August 1944", exact: false };
      if (flags.pathVariant === "noBarbarossa") {
        const p =
          flags.atomic45 === "terms"
            ? "summer 1945"
            : flags.atomic45 === "fightOn"
            ? "autumn 1945"
            : flags.atomic45 === "disperse"
            ? "spring 1946"
            : "winter 1945–46";
        return { stamp: p.toUpperCase() + " (PROJECTED)", prose: p, exact: false };
      }
      if (flags.dispersedReich45)
        return { stamp: "SPRING 1946 (SPECULATIVE)", prose: "the spring of 1946", exact: false };
      // OKW's end date is NOT derived from the initiative meter, unlike STAVKA's and SHAEF's.
      // For those two, pressing the tempo brings the end forward and the mapping is monotonic.
      // For Germany it is not: this command lengthens its war by yielding — depth, dispersal,
      // elastic defense — and shortens it by attacking, which early on meant winning sooner and
      // late on meant losing sooner. Initiative and duration are frequently opposed here and
      // sometimes aligned, so no single sign is correct across the campaign. Rather than encode
      // an incoherence, duration is read from the flags that actually record it — how the war
      // was ended, and how much depth was traded for time. Initiative stays what it says it is:
      // a measure of whether this command was setting the terms. The date stamp carries the
      // calendar on its own.
      const endurance = this.endurance(flags, meters);
      let idx = 64 + Math.max(-7, Math.min(7, endurance));
      idx = Math.max(57, Math.min(71, idx));
      const exact = idx === 64 && this.historicity(flags).ratio >= 0.75;
      if (exact) return { stamp: "MAY 8, 1945", prose: "8 May 1945", exact: true };
      const p = `${M[idx % 12]} ${1940 + Math.floor(idx / 12)}`;
      return { stamp: p.toUpperCase() + " (PROJECTED)", prose: p, exact: false };
    },
    // How long this war ran, as distinct from how much initiative was held. See the note in
    // projectedEnd: for OKW those are different questions and often opposed ones.
    endurance(flags, meters) {
      return (
        (flags.dispersedReich45 ? 3 : 0) +
        (flags.deliveryDelayed45 ? 2 : 0) +
        (flags.atomic45 === "fightOn" ? 1 : 0) +
        (flags.atomic45 === "terms" ? -2 : 0) +
        (flags.finalStand === "withdraw" ? 1 : 0) +
        (flags.finalStand === "oderLine" ? 1 : 0) +
        (flags.finalStand === "hold" ? -2 : 0) +
        (flags.finalStand === "fortresses" ? -1 : 0) +
        (flags.northStand === "held" ? 1 : 0) +
        (flags.northStand === "early" ? -1 : 0) +
        (flags.surrenderPath === "redoubt" ? 1 : 0) +
        (flags.surrenderPath === "full" ? -1 : 0) +
        (flags.stockholm43 === "pursued" ? -1 : 0) +
        // Manpower is the one meter that genuinely does buy duration for this command: an army
        // that still exists can keep conducting a defense, whatever posture it took to get there.
        Math.round((meters.manpower || 0) * 0.4)
      );
    },
    positionLabel(flags, meters) {
      // First match wins. Order is load-bearing and was measured against simulated playthroughs —
      // sorting these alphabetically or by narrative date makes most of the list unreachable.
      // Three tiers: (1) campaign-shape overrides that redefine the whole war, (2) endgame
      // outcomes, which should out-rank a mid-war choice when naming a run, (3) everything else
      // rarest-first, so the title names the most distinctive thing the player actually did.
      // Previously atomic45 and finalStand sat below broad mid-war flags and could never win
      // despite matching thousands of runs each.
      if (flags.dismissed) return "The Pattern, Noticed";
      // Historical Divergence Mode: only reachable when the moscowHolds fork fired AND Moscow
      // was actually captured through moscowRace41's own (still-uncertain) roll — the fork
      // doesn't force this outcome, it makes the existing rare path more likely and gives the
      // result flowing from it a distinct title. Placed this high because the combination is
      // rarer than anything else in this chain.
      if (flags.forkMoscowHolds && flags.moscowCaptured) return "The Winter That Wasn't Supposed to Happen";
      // Round 20: forkPanthersFixed nudges the same Kursk roll rather than forcing a result —
      // reachable only on the "breach" branch, the same rare-combination logic as forkMoscowHolds
      // above, so it sits at the same priority.
      if (flags.forkPanthersFixed && flags.kurskResult === "breach") return "Citadel, Fought With Tanks That Didn't Burn";
      // Round 20: forkCaucasusThin doesn't change what Case Blue's own choice produces — "both"
      // is a player choice available with or without the fork — it just makes the overextension
      // that historically followed less inevitable. Only reachable on that specific choice.
      if (flags.forkCaucasusThin && flags.caseBlue === "both") return "The Overextension That Didn't Bite";
      // Extreme meter states outrank the flag chain below — see the Soviet chain for the
      // reasoning. Moderate tiers stay at the bottom as fallbacks by design.
      // Only the POSITIVE extreme is promoted. A German army that finished the war essentially
      // intact is genuinely the most remarkable fact about such a run. The negative extreme is
      // deliberately NOT promoted: low-manpower runs are exactly the collapse endings, and those
      // already have specific titles (finalStand, atomic45) that describe them far better than a
      // meter reading would. Promoting it stole those endings — measured, then reverted.
      if ((meters.manpower || 0) >= 7) return "An army that barely resembles the historical one";
      // iberianQuestion42 was promoted once already (see the removed comment above) but a second
      // regression crept back in: reaching that node turned out to correlate at 100% with one of
      // the atomic45/finalStand/pathVariant/surrenderPath/northStand flags below also being set —
      // so it went dead again without ever moving in the source. Measured across 40,000 runs: 0/2,000
      // iberianQuestion42-set runs ever reached this check when it sat below that block. Promoted
      // a second time, now ahead of the whole endgame-outcomes tier rather than behind part of it.
      if (flags.iberianQuestion42 === "payMinimum") return "The Transaction, Not the Alliance";
      if (flags.iberianQuestion42 === "payFull") return "An Empire for a Signature";
      // atomic45 and finalStand are sub-outcomes NESTED INSIDE a pathVariant branch — measured
      // across simulated runs, atomic45 is only ever set on the noBarbarossa path and finalStand
      // only on the collapse path, both at 100% co-occurrence. So they must rank ABOVE their own
      // parent pathVariant: the specific way a war ended is a better title than the shape of the
      // war that contained it. The pathVariant labels below still catch runs that reached the
      // branch without resolving one of these endings.
      if (flags.stockholmSerious43) return "The Channel That Was Real";
      if (flags.stockholmLeverage43) return "A Conversation Moscow Wanted Overheard";
      if (flags.rommelLine43) return "Italy, Sold Cheaply and On Purpose";
      if (flags.deliveryDelayed45) return "The Mission That Was Not Flown";
      if (flags.atomic45 === "contestDelivery") return "The Interception Nobody Could Plan";
      if (flags.atomic45 === "disperse") return "A Country Taken Apart to Last Longer";
      if (flags.atomic45 === "terms") return "Surrender Without the Fire";
      if (flags.atomic45 === "fightOn") return "The Fortress Meets the Bomb";
      if (flags.atomic45 === "race") return "The Race Never Run";
      if (flags.finalStand === "oderLine") return "The Army That Reached the Oder";
      if (flags.finalStand === "fortresses") return "Pockets, Not a Line";
      if (flags.finalStand === "withdraw") return "The Retreat That Held Together";
      if (flags.finalStand === "hold") return "Destroyed in Place";
      if (flags.pathVariant === "earlyCollapse" || flags.pathVariant === "collapse44")
        return "Collapse ahead of schedule";
      if (flags.pathVariant === "noBarbarossa") return "The war that never went east";
      if (flags.pathVariant === "armisticeWest") return "The Western Armistice: Speculative";
      if (flags.pathVariant === "eastArmistice") return "The Volga Line: Speculative";
      if (flags.hitlerDead44 === "valkyrieSucceeds" && flags.valkyrieGovernment44Result !== "refused") return "The Bomb, The Table Leg, The Coin: Speculative";
      if (flags.surrenderPath === "redoubt")
        return flags.redoubtOutcome === "attempted" ? "The Redoubt That Wasn't" : "The Myth Stood Down";
      if (flags.surrenderPath === "westOnly") return "Flensburg: Signed Twice";
      if (flags.surrenderPath === "full") return "Reims, Once, in Full";
      if (flags.northStand === "held") return "The Untouched Army";
      if (flags.northStand === "early") return "The Fortress That Conceded";
      if (flags.volgaOverreach42 === "press") return "Napoleon's Weather, Repeated";
      if (flags.kurskAftermath43 === "press") return "The Good Week, Spent Anyway";
      if (flags.kurskAftermath43 === "hold") return "One Good Week, Left as One";
      if (flags.firmestLine43 === "probe") return "The Firm Line, Spent Trying for More";
      if (flags.firmestLine43 === "bank") return "The Quiet Winter";
      if (flags.centerArmyPreserved44 === "transferWest") return "Spent in Normandy Instead";
      if (flags.centerArmyPreserved44 === "holdEast") return "The Army That Held the East";
      if (flags.suezOpening42 === "consolidate") return "The Patience Fuel Bought";
      if (flags.suezOpening42 === "drive") return "The Canal in Sight";
      if (flags.atlanticAttrition43 === "withdrawLate") return "The Withdrawal, Delayed";
      if (flags.atlanticAttrition43 === "holdCourse") return "The Arm Bled Dry";
      if (flags.gestapoInquiry44 === "letRun") return "Where the Mercy Ended";
      if (flags.gestapoInquiry44 === "protectAgain") return "The Mercy Spent Twice";
      const h = this.historicity(flags);
      // This names how long the war ran, which for OKW is endurance rather than initiative.
      // A dispersed, yielding Reich lasts longest; an aggressive one ends sooner, whichever way
      // that ending goes. Keying it to the posture meter had it backwards for most runs.
      const dur = this.endurance(flags, meters);
      // The four POSITIVE-endurance titles that used to sit here (h.ratio-near-1/dur-near-0,
      // dur>=4, dur>=2, dur>=1) were measured out: endurance()'s positive contributions come
      // from dispersedReich45/deliveryDelayed45/atomic45=fightOn|terms/finalStand=withdraw|
      // oderLine — the exact flags checked with higher priority above. Any run with dur>=1 has,
      // by construction, already matched one of those and returned. 0/6,029 dur>=1 runs across
      // 40,000 simulated playthroughs ever reached this point. Deleted, along with the three of
      // their four ENDINGS_GALLERY entries that existed (the fourth was never listed there
      // either). The negative tier below has no such circularity — dur<=-4 can
      // and does arise from low manpower alone, which isn't checked earlier — and stays.
      if (dur <= -4) return "The Collapse That Came Early";
      if ((meters.initiative || 0) >= 6) return "The Command That Set the Terms";
      if ((meters.initiative || 0) <= -6) return "Answering, Never Asking";
      if (meters.manpower >= 7) return "An army that barely resembles the historical one";
      // "The Army That Came Home Whole" (manpower>=3) sat here and never fired: manpower this
      // positive almost always comes paired with one of the endgame-outcome flags above (finalStand
      // ="oderLine", northStand="held", centerArmyPreserved44, etc.) that already claimed the
      // title. 0/4,099 qualifying runs across 40,000 playthroughs reached this line. Deleted,
      // along with its ENDINGS_GALLERY entry.
      if (meters.manpower <= -6) return "An army that stopped existing as an army";
      if (meters.manpower <= -3) return "The Bill History Didn't Write";
      return "The Same War, Differently Accounted";
    },
    epilogue(flags, meters) {
      if (flags.dismissed) {
        return (
          "This campaign ends here, and not on any front. Spending political capital under Führer Mode was never the real danger. That was the game working as intended. The danger was always the pattern beneath the spending. An officer whose file shows this much independence, however each act was justified at the time, is not one this regime lets keep a command. There is no single order, no single refusal, that did this. There is only the sum of them, noticed all at once, the way these things were in truth noticed. The war continues under whoever replaces you. It does not pause to explain the replacement."
        );
      }
      const meterLine = `Final position: Manpower: ${
        meters.manpower > 0 ? "+" + meters.manpower : meters.manpower
      } · Matériel: ${meters.fuel > 0 ? "+" + meters.fuel : meters.fuel} · Initiative: ${
        meters.initiative > 0 ? "+" + meters.initiative : meters.initiative
      }.`;
      const end = this.projectedEnd(flags, meters);
      const hist = this.historicity(flags);

      // Name the road that led to a collapse ending.
      const causes = [];
      if (flags.eastFront === "moscow") causes.push("the drive on Moscow and the flank it exposed");
      if (flags.winterCrisis === "pushed") causes.push("the winter push that bled the army in the snow");
      if (flags.caseBlue === "both" && flags.eastFront === "moscow")
        causes.push("Directive 45's two diverging axes, funded from a reserve that could not pay for one");
      if (flags.alamein === "push") causes.push("the Egyptian overreach at the end of a strangled supply line");
      if (flags.atlantic === "continue") causes.push("the wolfpack crews fed into Black May's teeth");
      if (flags.bagration === "south" || flags.bagration === "hedge")
        causes.push("reserves watching the wrong front when the summer blow fell");
      if (flags.rundstedtRelieved41)
        causes.push("the command purge at Rostov, spent proving a retreat Berlin approved four days too late");
      const causeClause = causes.length
        ? ` The road here ran through ${causes.slice(0, 2).join(", and through ")}.`
        : "";

      if (flags.pathVariant === "armisticeWest") {
        return (
          "SPECULATIVE BRANCH: this ending lies beyond what historical evidence supports, reached only through consecutive low-probability breaks the scholarly consensus argues against at every step. The western armistice of 1942 stops the shooting between Germany and Britain and settles nothing. The eastern war burns on alone, eating up the army at the real rate, against a state that has absorbed everything and remained a state. Occupied Europe stays occupied, and there is no softening what that means. The regime's persecution and industrialised murder of Europe's Jews, and its documented plans for the peoples of the East, go on under the armistice as before, now with no western front to witness them. America, unattacked and openly hostile, accelerates a weapons programme that was conceived with Germany's name on it; every year the 'pause' holds, that clock runs. The armistice is not a victory. It is an interval won against long odds, in a war whose remaining roads still lead to the same reckoning, only later, larger, and by then perhaps atomic." +
          (flags.westArmisticeAftermath42 === "east"
            ? " The strength the armistice freed went east, to test what a fully reinforced eastern front could do, which the real war on two fronts never allowed. It made the war against Kuibyshev harder, not won, and it cost the one western peace that this command had needed three unlikely successes in a row to reach."
            : flags.westArmisticeAftermath42 === "hold"
            ? " The strength the armistice freed stayed in reserve, this command's last judgment that the peace was worth more intact than spent. It was the one choice that did not risk what the armistice had so unexpectedly gained."
            : "") +
          " " +
          meterLine
        );
      }
      if (flags.pathVariant === "eastArmistice") {
        return (
          "Speculative, and beyond anything the historical evidence supports. This ending needed Japan's unlikely turn north, the fall of Moscow, and a collapse of the Soviet state that historians firmly believe was never waiting on any military result. The Volga armistice ends the shooting war in the east and gives the regime what history never gave it, and the regime's own planning documents say plainly what that was for. Under this government the occupied East means dispossession, enslavement and mass death on a continental scale, and the signature of the armistice begins it. Meanwhile the war goes on. Britain is unbeaten, America is arming, and in the New Mexico desert a programme that was conceived with Germany as its target, and in this war still has it, is moving steadily towards the summer of 1945. The eastern armistice is the rarest outcome of the war and the darkest. It is not a German victory. The catastrophe has changed hands, and time is running out." +
          (flags.volgaAftermath42 === "west"
            ? " The army freed by the armistice turned west, and for the first and only time the Atlantic Wall was manned by a Germany with no other front. It bought a longer interval with the rarest asset this war produced, while time ran on regardless."
            : flags.volgaAftermath42 === "hold"
            ? " The army freed by the armistice stayed where it was, this command's last judgment that consolidation was worth more than a wider risk. It was the one choice that did not spend what three unlikely turns in a row had gained."
            : "") +
          " " +
          meterLine
        );
      }
      if (flags.hitlerDead44 === "valkyrieSucceeds" && flags.valkyrieGovernment44Result !== "refused") {
        return (
          "Speculative. This ending lies beyond what the historical evidence supports, and it is reached by a narrower door than either armistice. It does not come from a strategic choice building over years, but from a single afternoon's margin going the other way, on 20 July 1944. Hitler's actual survival came down to a table leg and a decision made hours earlier for unrelated reasons to hold a briefing in a wooden hut rather than the reinforced bunker nearby. Here, that margin didn't hold. The rest could plausibly have happened in the real war. Historians who have weighed it judge Valkyrie's chances without Hitler's telephone call to Berlin real but not decisive, and here the coin came down on the conspirators' side. A military government under Stauffenberg's circle holds Berlin and the western military districts and opens armistice contact with the Western Allies." +
          (flags.valkyrieGovernment44 === "allFronts"
            ? " That contact came the harder way too. This government asked Moscow for terms as well as London and Washington, met the silence that Stalin's well-known suspicion of this kind of coup made almost certain, and earned Western trust by not trying to play one side against the other."
            : " That contact came at the second attempt. The separate peace with the West alone that Goerdeler's circle intended was refused once, on the terms of the Casablanca policy, before a working channel opened after all.") +
          " It is not the earliest exit (both armistices are signed two years sooner, on their own separate roads), but it is the only ending reached through the regime itself changing hands rather than the same government simply choosing differently. It does not undo the eastern war or the occupied territories, and it does not stop the programme in the New Mexico desert, which never depended on who signed an armistice in the west. A different door, opened by the narrowest margin of the war, not a better one." +
          " " +
          meterLine
        );
      }
      if (flags.pathVariant === "noBarbarossa") {
        const medNote =
          flags.med41 === "suez"
            ? " The Suez axis delivered the most complete regional victory of the war and showed its own limit, since no conquest in the Mediterranean touched the Atlantic or the industry behind it."
            : flags.med41 === "gibraltar"
            ? " The move on Gibraltar staked the Mediterranean strategy on Franco's signature. The decisive battle of the campaign was diplomatic, and it was fought in Madrid."
            : flags.med41 === "fortress"
            ? " The pure fortress posture kept everything and contested nothing, and it handed the Western Allies the two growing wars that suited them best, bombing and blockade."
            : flags.truce41 === "siege"
            ? " The U-boat siege, properly funded, fought the Atlantic war harder and longer than the real one did, against the same shipbuilding figures, which it pushed back but never reversed."
            : "";
        const eastNote =
          flags.eastern44 === "preempt"
            ? " The pre-emptive strike of 1944 answered the eastern question by blowing it open. It was the invasion that cancelling Barbarossa had avoided, fought at the greatest possible disadvantage against a fully built Red Army."
            : flags.eastern44 === "appease"
            ? " The wider settlement with Moscow kept the trains running and made the dependence open. Each year the war economy negotiated its own ransom, while the army of the power it depended on grew."
            : flags.eastern44 === "deter"
            ? " The fortified truce held the eastern question at gunpoint. Deterrence became permanent, and a border war that never quite came defined a Europe armed right up to the line that divided it."
            : "";
        const bomberNote =
          flags.bomber43 === "fighters"
            ? " Galland's fighter-first defence made the daylight bombing offensive brutally expensive and bought the fortress its extra seasons"
            : flags.bomber43 === "dispersal"
            ? " Speer's early dispersal kept industry producing under the bombs and left it to be strangled by blockade instead"
            : " The retaliation campaign repeated the historical Reich's worst air-war trade, buying headlines with the fighters the defence needed";
        const ending =
          flags.atomic45 === "terms"
            ? `capitulation came around ${end.prose}, before the new weapon was used. It was unconditional surrender with the fortress intact, the way of ending the war that left the most German cities standing and the most people alive, and it was still total defeat.`
            : flags.atomic45 === "fightOn"
            ? `the fortress fought on into a shadow it could not see, and around ${end.prose} the weapon built with Germany in mind was used on Germany, on one city and then, after a wait, on another, until the same unconditional capitulation came by the worst road of all.`
            : `the atomic race used up the war's final year and closed nothing, because the gap was measured in reactor-years Germany did not have. Capitulation came around ${end.prose} under conventional and then atomic pressure, with a scientific footnote where a strategy should have been.`;
        return (
          "This was the war that never went east, the most speculative path of all. No German planning document ever seriously mapped it, because the regime's whole ideology pointed at the decision you cancelled. What followed was a siege, not a campaign. The army history destroyed in Russia stayed intact and unused; the Soviet Union grew stronger every uncontested quarter; and the Anglo-American war arrived anyway, by air and by blockade, against industry it could reach and imports it could throttle." +
          bomberNote +
          " but the strategic position never changed, because it could not. The fortress had no way to reach the powers besieging it." +
          medNote +
          eastNote +
          ` Finally, ${ending}` +
          " No turn of this war leads to a German victory or a negotiated peace either. Cancelling the eastern war removed the real road to defeat and showed the other roads that were always there beneath it. " +
          meterLine
        );
      }
      if (flags.pathVariant === "collapse44") {
        const shape =
          flags.finalStand === "oderLine"
            ? " The fighting withdrawal you ordered kept the army's shape even as it lost the ground that remained, and what reached the Oder surrendered as formations, not fragments."
            : " The order to hold cities as fortresses shaped the end as it always did, with pockets and encirclements, and an army that finished the war mostly behind Soviet wire instead of on a line.";
        return (
          `The front came apart in the summer of 1944. Bagration fell on an army that years of earlier decisions had already bled past the point of recovery, and this time there was no other part of the front to steady it. Soviet forces reached Germany's borders in the autumn of 1944 and its interior by winter, and the end comes around ${end.prose}, some three months earlier than in the real war.` +
          causeClause +
          shape +
          " Everything after the summer of 1944 in this war was reasoned speculation about a general collapse, not a record of events that took place. " +
          meterLine
        );
      }
      if (flags.pathVariant === "earlyCollapse") {
        const dunkirkAside =
          flags.dunkirk === "push"
            ? " This collapse came so early that even the Dunkirk decision of May 1940 never had the chance to matter as it does on longer roads. Some consequences only arrive, for better or worse, if the war lasts long enough to reach them."
            : "";
        return (
          `The eastern front collapses in early 1943, because the loss of Sixth Army at Stalingrad fell on reserves already too thin to absorb it. There is no Kursk to fight and no build-up to Normandy. The war ends around ${end.prose}, roughly two years before the real one, with Soviet forces deep inside Germany and the Western Allies racing to claim what they can before the armies meet.` +
          causeClause +
          " The war still ends in unconditional surrender, that was never in question, it simply ends far sooner and far more one-sidedly than it did. Everything after the Stalingrad decision in this war was reasoned speculation about failure piling on failure, not a record of events that took place." +
          dunkirkAside +
          " " +
          meterLine
        );
      }

      // ---- Main-path ending, composed from independent clauses ----

      // 1) When the war ends (time).
      let dateClause;
      const dur = this.endurance(flags, meters);
      if (dur >= 4) {
        dateClause = `Organised resistance goes on until around ${end.prose}, months after the real surrender, in one of the longest defences Germany could have mounted.`;
      } else if (dur >= 2) {
        dateClause = `The end comes around ${end.prose}, later than in the real war, because time was bought wherever it could be had.`;
      } else if (dur <= -2) {
        dateClause = `The end comes early, around ${end.prose}, and the lost months are the clearest cost of this command's decisions.`;
      } else if (end.exact) {
        dateClause =
          "Berlin falls to Soviet forces in late April, and Germany surrenders unconditionally on 8 May 1945. The war ends as it did historically, because the decisions weighed about as they did historically. The same rivers were crossed in the same months, the same signature was given at Reims on 7 May, and the next day came the second signing at Karlshorst in Berlin, because Stalin would not have his war end in a French schoolhouse.";
      } else if (hist.ratio < 0.6) {
        dateClause = `The end comes around ${end.prose}, close to the real timetable but by a very different road. This was a different war that reached a similar end, not the real one replayed.`;
      } else {
        dateClause = `The end comes around ${end.prose}, close to the real timetable.`;
      }

      // 2) The condition of the army at the end (manpower).
      let armyClause;
      if (meters.manpower >= 4) {
        armyClause =
          "By the standards of 1945 the army that surrenders is astonishingly intact. Formations with names, commanders and ammunition lay down their arms as units instead of dissolving as crowds.";
      } else if (meters.manpower >= 2) {
        armyClause =
          "The army ends the war worn but whole, thinner than it began, but still an army in every sense that mattered to the men in it.";
      } else if (meters.manpower >= -1) {
        armyClause = "The army ends the war much as it did in reality, exhausted and hollow, but still holding a shape.";
      } else if (meters.manpower >= -3) {
        armyClause =
          "The army that reaches the end is burnt down to battlegroups and stragglers, divisions in name and companies in fact.";
      } else {
        armyClause = "What surrenders at the end is less an army than a casualty list with a rear echelon.";
      }

      // 3) Whether it could still move (fuel, only when it defined the war).
      let fuelClause = "";
      if (meters.fuel >= 2) {
        fuelClause =
          " And it could still move. Fuel saved throughout the war meant the last battles were fought by a force that could manoeuvre, which the real army of 1945 could not do.";
      } else if (meters.fuel <= -2) {
        fuelClause =
          " And it ended unable to move. Whatever strength was left stood where it was, out of fuel, defending only what it could reach on foot.";
      }

      // 4) The occupation map.
      let occClause;
      if (flags.reichStand === "west") {
        occClause =
          "Putting the last defence in the west redrew the occupation map, which no German instinct of the time would have chosen. The Anglo-American advance was held while the thinned east gave way, and at the end Soviet forces stand that much deeper inside Germany. The border was moved by a decision, with everything that border came to mean in the decades that followed.";
      } else if (flags.reichStand === "east") {
        occClause =
          "Opening the west while fighting in the east redrew the occupation map the other way. Anglo-American forces crossed a western front that was dissolving and stand deeper inside Germany than the line where the Allies historically met, and far more soldiers and civilians ended the war on the western side of it. That is the map this command's last decision was made to draw.";
      } else if (flags.reichStand === "north") {
        occClause =
          "The occupation map on the continent falls close to the real lines, since the northern strategy moved men to Norway and not to the fronts that drew the zones. There is one oddity that the real war also produced, here on a larger scale, an intact German army in Norway that the occupiers had to receive instead of defeat.";
      } else if (flags.reichStand === "both") {
        occClause =
          "Fighting on both fronts at once, which only a saved reserve made possible, leaves the occupation map close to its real shape. Neither advance was ever going to be stopped, only slowed at the edges, and the final meeting line falls near where it always would have.";
      } else if (meters.manpower <= -5) {
        occClause =
          "So little organised force remained by the end that both Allied advances sped up unhindered, and the final meeting line falls wherever supply, not resistance, decided.";
      } else if (dur >= 2) {
        occClause =
          "The slower and costlier Soviet advance redraws the occupation map. The Western Allies could well stand on the Elbe months early and cross it, holding ground that the real war gave up, perhaps parts of Saxony and Thuringia. The ending is the same ending; who arrives where first, and what that means for forty years of post-war Europe, is not.";
      } else if (dur <= -2) {
        occClause =
          "The faster collapse redraws the occupation map the other way. Soviet forces are deeper inside Germany before Western troops can advance as far east as they did historically, and the difference would be measured in decades of peace, not months of war.";
      } else {
        occClause =
          "The occupation map falls close to the real lines, with the Elbe as the meeting place and the zones roughly as drawn.";
      }

      const atomicNote =
        dur >= 4
          ? " And a war that runs past the summer of 1945 raises one possibility the real Reich never faced. The first atomic bomb was conceived with Germany in mind, and a Germany still fighting in August 1945 might well meet it, and not Japan alone."
          : "";

      let divergenceNote = "";
      if (flags.pathVariant === "staticEast") {
        divergenceNote =
          " Your command closed off the whole offensive of 1942–43 in August 1941. Case Blue, Stalingrad and the real Kursk never happened in this war, and everything after that point was speculation, reasoned from known logistics, ground and strength.";
      } else if (flags.eastFront === "moscow") {
        divergenceNote =
          " Your command left the historical record at the Kiev decision in August 1941, and every stage after it was speculation grounded in known logistics, terrain and the balance of forces.";
      }

      // 5) Thread notes — surface the three or four decisions that defined THIS war.
      const notes = [];
      const add = (w, t) => notes.push({ w, t });
      if (meters.manpower <= -4 && flags.rhine45 === "depth")
        add(6, "By Remagen, manpower was too thin for a counterattack even to be offered. The choice fell to Heinrici's defence in depth by resource exhaustion, not deliberation.");
      if (flags.stockholmSerious43)
        add(10, "The Stockholm channel turned out to be a real one. On the weight of the evidence it should not have been, the documented contacts produced nothing and most readings hold that nothing was ever on offer, but this war found the minority case, and a conversation nobody was authorised to have became the only one that mattered.");
      if (flags.stockholmLeverage43)
        add(7, "Terms were explored in Stockholm and turned out to be what most historians think they always were, a conversation Moscow wanted the Western Allies to overhear. It cost nothing except the standing of everyone who took part, which in this regime was no small price.");
      if (flags.stockholm43 === "closed")
        add(5, "The eastern channel was closed and reported instead of explored. That was the real response, and it risked nothing, because on the balance of the evidence there was nothing there to risk.");
      if (flags.rommelLine43)
        add(8, "Southern Italy was given up without a serious fight and the line drawn in the northern Apennines, as Rommel argued and was overruled on. The divisions Kesselring would have spent selling ground by the yard went east instead, and the southern airfields went to the enemy, who flew bombers from them.");
      if (flags.italianLine43 === "forward")
        add(6, "Kesselring got Italy and did with it what he promised. He held for twenty months, through Cassino and Anzio, in a theatre that consumed Allied divisions without ever becoming the decisive one. The divisions holding those ridges were not available anywhere else, which was always the counter-argument and was never settled.");
      if (flags.uranverein43 === "committed")
        add(8, "The uranium programme was funded on a large scale in late 1943, pulling skilled labour, precision tools and transport out of an armaments economy already under the heaviest bombing, for a device that was never going to arrive in time. Money was never what that programme was short of. The bill came due in aircraft that were not built.");
      if (flags.uranverein43 === "shutDown")
        add(6, "The Uranium Club was closed outright, not merely starved. The military effect was slight, and nobody in Berlin could know the irony. Fear of that programme was the strongest spur to the American one.");
      if (flags.deliveryDelayed45)
        add(10, "The fighter arm was held at altitude for one aircraft on a day nobody would announce, and the mission was postponed rather than risked. The war ran past the summer into months no plan on either side had budgeted for, bought by a defence that could not be repeated and could not be spent on anything else.");
      if (flags.atomic45 === "contestDelivery" && !flags.deliveryDelayed45)
        add(9, "Everything the fighter arm had was held back to intercept a single aeroplane. It came at a time and on a track the defence could not pre-position against, and the reserve waiting for a warning received none until the flash.");
      if (flags.dispersedReich45)
        add(10, "The answer to the bomb was to stop being a target. Cities were evacuated, industry was buried, and the state was deliberately taken apart until no centre was left whose destruction would end anything. It worked, in the narrow sense that dispersal always worked for Speer, and it bought months measured against a civilian population moved into the countryside ahead of a winter for which nobody had planned rations. The longest war is also the one where the distance between a strategy succeeding and it being worth doing is widest.");
      if (flags.reichStand === "west")
        add(9, "The final defence was weighted towards the west. No German command of 1945 ever chose that on purpose, and this one chose it knowing which map of occupation it would draw.");
      if (flags.reichStand === "north")
        add(9, "Festung Norwegen was activated as the Reich's actual final strategy: 350,000 intact men defending a country nobody attacked, the war's strangest real file opened all the way.");
      if (flags.reichStand === "both")
        add(9, "Both fronts were contested at once in February 1945. No real German command had the reserve left to make that choice, and this one had it only because of what was not spent on the way.");
      if (flags.westStand === "elastic")
        add(6, "Model's elastic defence of the Rhine was the longest coherent resistance Germany ever put up in the west. It was professionally flawless, and its own government had pointed it at the wrong enemy.");
      if (flags.caseYellow === "original")
        add(10, "The Manstein Plan was set aside for the safer original plan, descended from Schlieffen's. It was the earliest divergence of all, and the one with the largest consequences, made before the war was six weeks old.");
      if (flags.caseYellowOriginal40 === "press")
        add(8, "Without the encirclement through the Ardennes, France was ground down instead of trapped. The collapse came six weeks later and cost more, no Dunkirk pocket ever formed, and the BEF walked home instead of being lifted off a beach under fire.");
      if (flags.caseYellowOriginal40 === "consolidate")
        add(8, "The pause after Belgium was real. Case Red came in the autumn instead of as a summer blitz, and France still fell, but months later and to a panzer force that had never suffered the wear of the real campaign.");
      if (flags.crete41 === "pass")
        add(6, "Crete was bypassed instead of assaulted. The airborne arm was never spent on Mercury, Hitler never turned against his paratroopers, and the force stayed intact for whatever came later.");
      if (flags.bismarck41 === "held")
        add(6, "The Bismarck never sailed. She was kept in port instead of being risked on the Atlantic breakout that in the real war cost the Royal Navy the Hood, and cost the Kriegsmarine the ship herself within a week.");
      if (flags.berlinDefense45 === "regulars")
        add(9, "Berlin's Volkssturm and Hitler Youth conscripts were stood down from the final defence instead of being committed. It was the one point in this war at which this command judged that prolonging it was not worth the cost.");
      if (flags.moscowCaptured)
        add(10, "Moscow itself fell in the winter of 1941, the rarest divergence of all, which needed Japan to strike north instead of south. It changed nothing that mattered. The government, the factories and the war carried on from the Volga, as the historians who doubt that taking Moscow would have ended it always said they would.");
      if (flags.surrenderPath === "westOnly")
        add(9, "Dönitz's actual attempt at a western-only surrender was made and refused, but the days it bought before the full capitulation at Reims and Karlshorst carried real people west ahead of the Soviet advance who otherwise would not have made it.");
      if (flags.surrenderPath === "redoubt")
        add(9, "The Alpine Redoubt was ordered into being instead of being dropped without a word, and the regime's own propaganda was tested against a reality with almost nothing behind it.");
      if (flags.july20 === "shield")
        add(6, "After the July plot, commanders the army could not spare were shielded and not purged, a narrow mercy that the real chaos of 1944 seldom allowed.");
      if (flags.vichy === "toulonRace" && flags.med42)
        add(9, "The race for Toulon was run. Whichever way it went, it was the sharpest what-if of the Mediterranean war, a fleet that could have turned the naval balance, decided by a few hours.");
      if (flags.kurskBreach === "exploited")
        add(8, "The breach at Kursk was pushed on, not held. It was the boldest tactical throw the late eastern war allowed, using up a fragile advantage before it could close.");
      if (flags.barbarossa === "medFirst")
        add(9, "Putting the Mediterranean first answered a question no German staff seriously asked. The desert gained real strength, and the invasion of the east lost the only season that ever gave it a chance.");
      if (flags.norway === "limited")
        add(5, "The limited landings in Norway saved the surface fleet that Weserübung would otherwise have spent, and that fleet shaped the whole question of the Channel that followed.");
      if (flags.japan === "pressNorth" && flags.siberianReserves !== "diverted")
        add(3, "Tokyo was pressed hard towards Siberia and went south anyway. Not every diplomatic effort was going to change the decision it aimed at.");
      if (flags.med42 === "malta")
        add(8, "Taking Malta changed the balance in the Mediterranean for the rest of the war. It was the one theatre where a single island really did hold the weight its advocates claimed.");
      if (flags.usWar === "withheld")
        add(8, "The declaration of war withheld in December 1941 shaped everything after it. American strength arrived months late, one of the few long-range trades of the war that went Germany's way, though it delayed the same ending and did not prevent it.");
      if (flags.bagration === "center")
        add(8, "Rejecting FHO's confident assessment in the summer of 1944 saved a good part of Army Group Centre. It was the biggest single improvement on the real war available, and the least repeatable, since it meant overruling your best-sourced intelligence on instinct.");
      if (flags.rhine45 === "remagen")
        add(8, "The strike at Remagen, throwing the western reserve against the bridgehead, was the boldest hour of this war, however it turned out. It was the one moment the strength so carefully kept was asked to do more than delay.");
      if (flags.eastFront === "moscow")
        add(7, "The Kiev refusal in August 1941 was the great divergence of this war. Every eastern battle after it was fought on a projected map.");
      if (flags.eastFront === "doubleEnvelopment")
        add(7, "The double envelopment of 1941, possible only by saving time twice over, was the best-resourced risk this war allowed.");
      if (flags.stalingrad === "breakout" || flags.stalingrad === "early")
        add(7, "Sixth Army left the Volga as an army, the largest body of men that any single decision moved from the list of the dead to the living.");
      if (flags.dunkirk === "push")
        add(7, "One thread runs the whole length of the war back to May 1940. Pressing the attack at Dunkirk cost Britain many of the veteran officers and NCOs it historically rebuilt its army around, and a dozen decisions later the British sector still feels it.");
      if (flags.normandy === "waterline")
        add(7, "Rommel's doctrine of fighting at the waterline met its one morning in Normandy, a whole coastline built for twenty-four hours, with everything staked on where.");
      if (flags.rhine45 === "ruhrPocket")
        add(7, "The order to hold the Ruhr as a fortress repeated the war's oldest mistake on the largest possible scale. An intact reserve, saved over years, was encircled with the factories it was chained to.");
      if (flags.lastReserve === "oder")
        add(7, "Holding the last panzer reserve on the Oder instead of spending it in Hungary made the final defence of Berlin slower and costlier for the attackers. The war's last decision went against the way it went in reality.");
      if (flags.usWar === "defacto")
        add(6, "The half-measure of December 1941, sinking American ships without declaring war, brought the full cost of American entry with almost none of the tonnage Drumbeat sank in return. Grey options between war and peace rarely stay grey.");
      if (flags.atlantic === "continue")
        add(6, "The wolfpacks were kept in the North Atlantic after Black May, and the tonnage war was lost twice, the second time with the crews.");
      if (flags.kursk === "earlyStrike")
        add(6, "Kursk was struck early, on Manstein's timetable, one of the few decisions in the war where luck and not numbers had the final word.");
      if (flags.eastStand === "backhand")
        add(6, "The backhand blow of 1944 gave the eastern war one last Kharkov, a tactical masterpiece that changed nothing in the strategic totals.");
      if (flags.ardennes === "hold")
        add(6, "The Ardennes offensive was never launched in this war. The Bulge remains a forest, and the reserve it historically consumed lived to fight the war's final winter.");
      if (flags.rhine45 === "depth")
        add(6, "Giving up Remagen to fight in depth beyond the Rhine was the right heresy of this war's last winter. The reserve was saved one last time, and was worth more for it.");
      if (flags.seelow === "heinrici")
        add(6, "At the Seelow Heights, Heinrici's trick of the empty trenches bought the last days of the war at Zhukov's expense, and it was possible at all only because this command kept an army whole enough to fight a set-piece battle in April 1945.");
      if (flags.finalWeek === "elbe")
        add(6, "The last order given in this war was Wenck's real one. The corridor to the Elbe was held open while the war ended around it, a decision that moved no lines and still mattered.");
      if (flags.caseBlue === "defensive")
        add(6, "Cancelling the 1942 offensive closed the Stalingrad chapter before it opened, and the most famous pocket of the war never formed.");
      if (flags.maltaPath === "offensive")
        add(5, "The supplied desert offensive was the best Germany did in North Africa, and still bought the theatre a year, not a verdict.");
      if (flags.maltaPath === "fortress")
        add(5, "The supplied fortress at Alamein became the best-value theatre of the war, paid for by an assault on an island that most versions of this war never attempted.");
      if (flags.alamein === "withdraw")
        add(5, "Walking back from Egypt saved Panzerarmee Afrika from the prison cages of Tunisia. The retreat everyone hated was proved right.");
      if (flags.kursk === "cancelDefend")
        add(5, "Citadel was cancelled outright. Guderian had asked whether anyone even knew where Kursk was, and this command answered by never fighting there.");
      if (flags.atlantic === "typeXXI")
        add(5, "The U-boat arm was pulled back and rebuilt around the Type XXI: a threat-in-being preserved instead of crews spent.");
      if (flags.normandy === "counterattack")
        add(5, "The saved reserve was spent against the Normandy beachhead in its first days, the strongest counterstroke the western war could produce, and still not enough.");
      if (flags.westDoctrine === "reserve")
        add(5, "The west was built to Rundstedt's doctrine, a massed reserve held back for one annihilating blow, delivered under skies the enemy owned.");
      if (flags.arnhem === "scheldt")
        add(5, "Putting the weight on the Scheldt instead of Arnhem kept Antwerp closed longer than in the real war. The estuary was worth more than the famous bridge.");
      if (flags.eastStand === "vistula")
        add(5, "Anchoring the fighting retreat on the Vistula gave the eastern war a chosen line for the first time since Kursk.");
      if (flags.eastStand === "reichLine")
        add(5, "Trading Poland without a fight preserved the most strength, and drew the post-war map further west than any battle would have.");
      if (flags.finalWeek === "relief")
        add(5, "Twelfth Army was spent against the rings around Berlin as ordered, the last reserve obeying the last order to the letter.");
      if (flags.ardennes === "reinforced")
        add(5, "The reinforced Ardennes offensive drove deeper into Belgium than the real one, and ran out of fuel just the same, only further from home.");
      if (flags.balkans === "skip")
        add(4, "Skipping the Balkans saved five weeks at the price of a live threat to Ploiești. Of all the early war's trades of risk for time, it was the plainest, and it was made.");
      if (flags.caseBlue === "sequenced")
        add(6, "The 1942 offensive was run in sequence, the Caucasus first and then the Volga. That was a luxury of supply, possible only on a path that had saved the fuel the real Directive 45 never had.");
      if (flags.caseBlue === "caucasus")
        add(4, "Concentrating on the Caucasus answered the fuel problem that the real split never did.");
      if (flags.priority1943 === "eastFirst")
        add(4, "The Dnieper got its divisions before Italy did, putting the east first at the price of a contested peninsula.");
      if (flags.dnieper === "sealed")
        add(4, "The Dnieper crossing was sealed with the last mobile reserve, and it made the firmest line in the east of the whole war.");
      if (flags.dnieper === "conceded")
        add(4, "The crossing at Kiev was given up to save the reserve for the west, a local defeat accepted on purpose.");
      if (flags.bagration === "hedge")
        add(4, "The reserves of 1944 were split against FHO's advice, and the blow was softened but not stopped.");
      if (flags.seelow === "berlinRing")
        add(4, "Skipping Seelow for the ring round Berlin traded the days the Oder could have bought for an earlier siege, and time was the last thing left to spend.");
      if (flags.lastReserve === "split")
        add(4, "The last reserve was split between Hungary and the Oder, and the old trap of dividing it closed one last time, on the smallest possible scale.");
      if (flags.sealion === "launched")
        add(8, "Sea Lion was launched, the September crossing every staff study warned against, and the army fought the rest of the war missing the assault divisions it left on English shingle.");
      if (flags.barbarossa === "postponed")
        add(8, "Barbarossa was put off for a year, which settled the great staff argument by force. The year favoured the defender who was recovering, and the eastern war began without its easy opening victories.");
      if (flags.sealion === "commit")
        add(3, "The Sea Lion summer cost trained divisions and a season preparing an invasion that was never survivable against the Home Fleet.");
      if (flags.sealion === "east")
        add(3, "Turning east early saved a season the real war spent over the Channel, and that time shaped everything 1941 could attempt.");
      if (flags.italyOutcome === "unstable")
        add(3, "The thin Italian garrison saved divisions in 1943 and paid them back with interest as the partisan war grew.");
      if (flags.dunkirk === "halt")
        add(1, "One thread runs back to May 1940. The halt at Dunkirk let Britain's army escape intact, and every later British formation was built on it, as in the real war.");
      if (flags.bagrationReinforced)
        add(9, "Army Group Centre got more than the right call against FHO's assessment. It got real reserves behind that call, years of saved strength spent on the single morning that mattered most. The retreat that follows is still a retreat. It is not a rout.");
      if (flags.east42 === "launched")
        add(8, "The postponed invasion was launched anyway, a year late instead of never, settling the staff's argument by force. The extra year of preparation bought a coherent opening. It could not buy back the easy victories that only the unprepared defender of the real 1941 had to give.");
      if (flags.southernFront1943 === "reinforceKursk")
        add(6, "Sixth Army's survivors went into Kursk instead of a grave, and Citadel absorbed them the same way it absorbed everything else thrown at that salient, a larger attritional loss rather than a different result.");
      if (flags.southernFront1943 === "elasticDefense")
        add(6, "The divisions saved from the Volga were kept instead of being spent at Kursk. There was no offensive and so no offensive losses, and the southern front gave up the initiative on purpose instead of by attrition.");
      if (flags.southernFront1943 === "italyRedirect")
        add(6, "The rebuilt southern divisions went to Italy before its armistice instead of into the Kursk salient. They got ahead of Achse by a season and did nothing at all for the eastern front, where the real bleeding was done.");
      if (flags.romania44 === "extract")
        add(6, "When Bucharest changed sides overnight, the garrison was ordered out instead of being held. The withdrawal was costly and chaotic, but the men who came out of it were alive, and not names added to the losses of a position that was lost whatever the garrison did.");
      if (flags.romania44 === "hold")
        add(6, "The Bucharest garrison was ordered to hold a capital with no relief column able to reach it. Ploiești was never going to stay German, and in this version the order cost the men as well as the oil.");
      if (flags.normandyCounterattack === "drive")
        add(7, "The panzer reserve didn't wait for dusk on 6 June. It drove for Sword in daylight, into naval gunfire and total air supremacy, on the theory that one afternoon was the only window this invasion was ever going to leave open.");
      if (flags.normandyCounterattack === "dusk")
        add(6, "The panzer reserve waited for dark on 6 June rather than drive into daylight naval gunfire, and by the time dusk arrived, the corridor it might have split at 2 p.m. was already closed. The reserve survived the day. The day's one opening did not survive with it.");
      if (flags.normandyCounterattack === "lateCommit")
        add(5, "The reserve was committed hours late anyway, against a beachhead that was already secure, for the same reason as most of the real German counterattacks that reached the Normandy coast on 6 June. Ordering something and explaining why it was not tried carry different costs, and this command chose the first.");
      if (flags.normandyCounterattack === "stoodDown")
        add(5, "The reserve was stood down instead of being spent on a chance that had already gone by the time the order could take effect. It was kept for the fight to contain the beachhead at Caen, which was coming whatever happened on the afternoon of 6 June.");
      if (flags.kurskWithdrawal43 === "clean")
        add(5, "The failed offensive at Kursk was followed by a deliberate withdrawal. It was slower and it cost fuel neither side could spare, but what came out of that retreat was a formation and not a rout, and it brought its wounded with it.");
      if (flags.kurskWithdrawal43 === "fast")
        add(5, "After the failed offensive at Kursk, the army broke contact quickly instead of in good order. Most of the force got clear before the Soviet reserves could interfere, at a cost in men and equipment that a few more hours of deliberate movement would have spared.");
      if (flags.wolfsLair44 === "secure")
        add(4, "In the confused hour after the explosion at the Wolf's Lair, this headquarters moved to secure its own position instead of waiting for confirmation from Berlin. Afterwards that looked either like proper foresight or like a faintly suspicious readiness for the death of a Führer who was not dead after all.");
      if (flags.feelers42Outcome === "silent")
        add(5, "London's answer to the Stockholm approach was met with official silence instead of spin. It was the cheaper kind of dignity, and it cost nothing, because by the autumn there was nothing left to spend it on.");
      if (flags.feelers42Outcome === "propaganda")
        add(5, "At home the story was the refusal in Stockholm, not the approach. It bought a season of resolve with a claim that was easily checked, and easily disbelieved once the war went on going badly.");
      notes.sort((a, b) => b.w - a.w);
      const threadText = notes
        .slice(0, 4)
        .map((n) => n.t)
        .join(" ");

      // 6) The ceiling, stated plainly.
      let closing;
      if (flags.pathVariant === "staticEast") {
        closing =
          "No version of this war was ever going to end in a German victory or a negotiated peace. Saving an army changes how the war ends, never whether it does.";
      } else if (hist.ratio >= 0.75) {
        closing =
          "None of these paths was ever going to end in a German victory or a negotiated peace. By 1943 the combined advantage of the Allied and Soviet war effort in industry, manpower and matériel was not something choices at OKW could overcome.";
      } else {
        closing = [
          "However far this war departed from history, where it ended never moved. No version of it reaches a German victory or a negotiated peace, because the industrial weight of the Allied and Soviet war effort was never something OKW's decisions could touch.",
          "Every road bends towards defeat, not around it. What changed was never whether, only when and at what cost.",
          "OKW could shape the shape of the loss. It was never in a position to change the fact of it.",
        ][Math.abs((meters.manpower || 0) + (meters.fuel || 0) + (meters.initiative || 0)) % 3];
      }

      const werwolfNote =
        end.exact || (meters.initiative || 0) > -4
          ? " One last point that the regime's propaganda would not have wanted written down. The 'Werwolf' resistance it promised for the occupation never came to anything as an organised insurgency. It was mostly a broadcast, and by 1945 that was the difference between what the regime could still claim and what it could still do."
          : "";

      return [dateClause, armyClause + fuelClause, occClause + atomicNote + divergenceNote, threadText, closing + werwolfNote]
        .filter(Boolean)
        .join(" ");
    },
    // Second stage of the multi-stage ending: roughly twelve months past the date named in
    // epilogue(). Deliberately kept to broad national-level context — occupation, the emerging
    // war-crimes process, the first cracks in the wartime alliance — rather than any individual's
    // fate, which is the "where they ended up" stage's job (drawn from ADVISOR_DOSSIERS.fate).
    oneYearLater(flags, meters) {
      if (flags.dismissed) {
        return "The war this command no longer ran ends as it was always going to, in unconditional surrender, under whoever took over the file. A year on, the tribunal now sitting at Nuremberg has no seat reserved for an officer removed from command before the end. Dismissal was no defence in that court for the men who did stay, and it would hardly have counted for much here either.";
      }
      if (flags.pathVariant === "armisticeWest") {
        return "Speculative. A year after the western armistice, the truce still formally holds, but it is fraying underneath. The eastern war has consumed another year of men and rolling stock regardless of what quiet the west bought, and the programme in the New Mexico desert is twelve months closer to a test it was never contingent on Berlin's western signature to reach. Nothing about the pause has become permanent. It has only become older.";
      }
      if (flags.pathVariant === "eastArmistice") {
        return "Speculative. A year after the Volga armistice, the occupied East is run as the regime's own planning documents said it would be, and the western war is unresolved, with Britain unbeaten, America fully mobilised and a weapon a year closer to ready. Whatever this armistice bought, it was never a year of safety. It was a year of the same clock running on a different front.";
      }
      if (flags.hitlerDead44 === "valkyrieSucceeds" && flags.valkyrieGovernment44Result !== "refused") {
        return "Speculative. A year after 20 July 1944, the military government that took Berlin is still an open question. No Allied government fought a war for unconditional surrender with a firm doctrine ready for a German regime that had removed its own head of state. Some of Stauffenberg's circle are at the negotiating table; the harder argument, a year on, is still whether the men the Western Allies are talking to are being treated as a government or as defendants who haven't been arrested yet." +
          (flags.valkyrieGovernment44 === "allFronts"
            ? " Moscow has still not answered the offer this government made a year ago. Silence was always the only reply to expect."
            : "");
      }
      if (flags.pathVariant === "noBarbarossa") {
        return flags.atomic45 === "terms"
          ? "A year after the capitulation, occupied Germany looks more like the real post-war photographs than in any other ending. Surrender was sought and accepted before the new weapon was used in anger, so more cities are left standing to be occupied, and more people are left to govern in peace."
          : flags.atomic45 === "fightOn"
          ? "A year after the atomic strikes that finally ended the fortress war, the occupied ground is governed around craters the real Germany never had. It is a peace built on the one use of the weapon that cancelling the eastern war never prevented, only put off."
          : "A year after a capitulation that came through plain exhaustion, with an atomic bomb at the end of it, the post-war administration is taking shape over a Germany whose last year was a siege and not a front. Its damage is different from the real war's, and no lighter.";
      }
      if (flags.pathVariant === "collapse44") {
        return "A year after a surrender that came about three months earlier than in reality, occupied Germany is already through its first winter under occupation. The denazification tribunals sit on the same accelerated timetable as everything before them, and the records of the Reich's crimes reached Allied hands with less time to be scattered or destroyed than in the real war.";
      }
      if (flags.pathVariant === "earlyCollapse") {
        return "A year after a surrender about two years earlier than the real one, the post-war world looks like nothing the historians of 1945 ever had to describe. The occupation zones are settling over Europe while the war in the Pacific, untouched by any of this, is still years from its end. Germany's war and the wider world war have come apart.";
      }
      const dur = this.endurance(flags, meters);
      const admin =
        dur >= 4
          ? "The occupation, coming months later than the real one, inherits a Germany with less time between the last shot and the first tribunal, the paperwork as fresh as the rubble."
          : dur <= -2
          ? "The occupation comes early enough that its first year runs alongside fighting elsewhere in Europe, so government and combat overlap in a way the real ending, with its tidier sequence, mostly avoided."
          : "The occupation follows close to the real sequence, with four zones, a shared administration in Berlin already showing friction that will hardly stay inside Germany, and a tribunal being assembled at Nuremberg to try the leaders this command answered to.";
      return `${admin} Within the year, war-crimes trials open against the surviving political and military leaders, and the advisor dossiers already follow the men this command dealt with into them. Sooner than that, the occupation zones agreed at Yalta harden into the division that will shape Europe for the next half-century, which no German choice was ever in a position to prevent.`;
    },
  },

