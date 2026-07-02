const CATEGORIES = ["All", "Regulatory", "Warning", "Pedestrian", "School", "Work", "Guide"];

const SIGN_ASSETS = Object.freeze({
  "yield": "assets/signs/yield.svg",
  "stop": "assets/signs/stop.svg",
  "speed-limit": "assets/signs/speed-limit.svg",
  "do-not-enter": "assets/signs/do-not-enter.svg",
  "wrong-way": "assets/signs/wrong-way.svg",
  "one-way": "assets/signs/one-way.svg",
  "no-left-turn": "assets/signs/no-left-turn.svg",
  "no-right-turn": "assets/signs/no-right-turn.svg",
  "no-u-turn": "assets/signs/no-u-turn.svg",
  "left-turn-only": "assets/signs/left-turn-only.svg",
  "keep-right": "assets/signs/keep-right.svg",
  "no-parking": "assets/signs/no-parking.svg",
  "disabled-parking": "assets/signs/disabled-parking.svg",
  "hov": "assets/signs/hov.svg",
  "stop-for-peds": "assets/signs/stop-for-peds.svg",
  "yield-here-peds": "assets/signs/yield-here-peds.svg",
  "railroad-crossbuck": "assets/signs/railroad-crossbuck.svg",
  "railroad-ahead": "assets/signs/railroad-ahead.svg",
  "ped-crossing": "assets/signs/ped-crossing.svg",
  "school-crossing": "assets/signs/school-crossing.svg",
  "school-speed": "assets/signs/school-speed.svg",
  "bike-crossing": "assets/signs/bike-crossing.svg",
  "signal-ahead": "assets/signs/signal-ahead.svg",
  "stop-ahead": "assets/signs/stop-ahead.svg",
  "yield-ahead": "assets/signs/yield-ahead.svg",
  "curve-right": "assets/signs/curve-right.svg",
  "sharp-turn-left": "assets/signs/sharp-turn-left.svg",
  "winding-road": "assets/signs/winding-road.svg",
  "slippery": "assets/signs/slippery.svg",
  "hill": "assets/signs/hill.svg",
  "deer": "assets/signs/deer.svg",
  "merge": "assets/signs/merge.svg",
  "added-lane": "assets/signs/added-lane.svg",
  "lane-ends": "assets/signs/lane-ends.svg",
  "divided-highway": "assets/signs/divided-highway.svg",
  "two-way": "assets/signs/two-way.svg",
  "low-clearance": "assets/signs/low-clearance.svg",
  "road-work": "assets/signs/road-work.svg",
  "flagger": "assets/signs/flagger.svg",
  "detour": "assets/signs/detour.svg",
  "road-closed": "assets/signs/road-closed.svg",
  "no-passing": "assets/signs/no-passing.svg",
  "hospital": "assets/signs/hospital.svg"
});

const signAssetImages = new Map();

const signs = [
  {
    id: "yield",
    name: "Yield",
    code: "R1-2",
    category: "Regulatory",
    shape: "Downward triangle",
    color: "Red and white",
    visual: "yield",
    label: ["YIELD"],
    purpose: "Assigns right-of-way without requiring a full stop when the way is clear.",
    driver: "Slow down, scan all conflict points, stop if needed, and enter only when other road users do not need to brake or swerve.",
    pedestrian: "Expect vehicles to slow but keep watching for drivers who misjudge the gap.",
    recognition: "The only common U.S. sign shaped like an upside-down triangle.",
    scenario: "yield",
    risk: 0.68
  },
  {
    id: "stop",
    name: "Stop",
    code: "R1-1",
    category: "Regulatory",
    shape: "Octagon",
    color: "Red and white",
    visual: "stop",
    label: ["STOP"],
    purpose: "Requires a complete stop before the stop line, crosswalk, or intersection.",
    driver: "Come to a full stop, yield to people walking and traffic with right-of-way, then proceed when safe.",
    pedestrian: "Use the crosswalk if present and confirm vehicles have actually stopped.",
    recognition: "Red octagon. Shape alone identifies it even when snow or distance obscures the word.",
    scenario: "stop",
    risk: 0.72
  },
  {
    id: "speed-limit",
    name: "Speed Limit",
    code: "R2-1",
    category: "Regulatory",
    shape: "Vertical rectangle",
    color: "Black and white",
    visual: "speed",
    label: ["SPEED", "LIMIT", "50"],
    purpose: "Sets the legal maximum speed for normal conditions.",
    driver: "Travel at or below the posted speed and reduce further for weather, traffic, pedestrians, or curves.",
    pedestrian: "Posted speed helps estimate stopping distance, but a speeding driver may need much more room.",
    recognition: "Tall white rectangle with black text and a number in miles per hour.",
    scenario: "speed",
    risk: 0.44
  },
  {
    id: "do-not-enter",
    name: "Do Not Enter",
    code: "R5-1",
    category: "Regulatory",
    shape: "Square or rectangle",
    color: "Red and white",
    visual: "doNotEnter",
    label: ["DO NOT", "ENTER"],
    purpose: "Marks a roadway or ramp that traffic must not enter from that direction.",
    driver: "Do not turn in. Choose another route before reaching the restricted entrance.",
    pedestrian: "Watch for confused drivers near ramps, parking lots, and one-way streets.",
    recognition: "Red circle with a white horizontal bar above words.",
    scenario: "wrongWay",
    risk: 0.78
  },
  {
    id: "wrong-way",
    name: "Wrong Way",
    code: "R5-1a",
    category: "Regulatory",
    shape: "Horizontal rectangle",
    color: "Red and white",
    visual: "redRect",
    label: ["WRONG", "WAY"],
    purpose: "Warns that the driver is traveling against the legal direction of traffic.",
    driver: "Stop safely, do not continue, turn around only when it is safe, or pull over and call for help.",
    pedestrian: "Move away from the curb and do not assume drivers in the lane are moving predictably.",
    recognition: "White words on a red rectangular sign, often paired with Do Not Enter.",
    scenario: "wrongWay",
    risk: 0.82
  },
  {
    id: "one-way",
    name: "One Way",
    code: "R6-1R",
    category: "Regulatory",
    shape: "Horizontal rectangle",
    color: "Black and white",
    visual: "oneWay",
    label: ["ONE", "WAY"],
    purpose: "Shows the only legal direction of travel on that street or ramp.",
    driver: "Turn only in the arrow direction and check for cyclists or pedestrians crossing from either side.",
    pedestrian: "Look both ways anyway; wrong-way traffic and bicycles can still appear.",
    recognition: "Black rectangle with a large white arrow pointing in the legal travel direction.",
    scenario: "wrongWay",
    risk: 0.46
  },
  {
    id: "no-left-turn",
    name: "No Left Turn",
    code: "R3-2",
    category: "Regulatory",
    shape: "Square",
    color: "Black, white, and red",
    visual: "noLeft",
    label: ["NO", "LEFT"],
    purpose: "Prohibits left turns at the signed location.",
    driver: "Continue straight or use a legal alternate route. Do not turn across traffic.",
    pedestrian: "Still watch turning traffic; some drivers ignore turn restrictions.",
    recognition: "Left-turn arrow crossed by a red circle and slash.",
    scenario: "turn",
    risk: 0.54
  },
  {
    id: "no-right-turn",
    name: "No Right Turn",
    code: "R3-1",
    category: "Regulatory",
    shape: "Square",
    color: "Black, white, and red",
    visual: "noRight",
    label: ["NO", "RIGHT"],
    purpose: "Prohibits right turns at the signed location.",
    driver: "Do not turn right; continue to a legal turn or follow the posted route.",
    pedestrian: "Do not rely on the sign alone. Make eye contact before stepping into the crosswalk.",
    recognition: "Right-turn arrow crossed by a red circle and slash.",
    scenario: "turn",
    risk: 0.48
  },
  {
    id: "no-u-turn",
    name: "No U-Turn",
    code: "R3-4",
    category: "Regulatory",
    shape: "Square",
    color: "Black, white, and red",
    visual: "noUTurn",
    label: ["NO", "U TURN"],
    purpose: "Prohibits making a U-turn at the signed point.",
    driver: "Continue ahead and find a legal place to turn around.",
    pedestrian: "Watch for sudden wide turns from drivers trying to reverse direction.",
    recognition: "Curved U-turn arrow with a red slash.",
    scenario: "turn",
    risk: 0.5
  },
  {
    id: "left-turn-only",
    name: "Left Turn Only",
    code: "R3-5L",
    category: "Regulatory",
    shape: "Vertical rectangle",
    color: "Black and white",
    visual: "onlyLeft",
    label: ["ONLY"],
    purpose: "Requires traffic in the marked lane to turn left.",
    driver: "If you are in that lane, signal and turn left when permitted. Change lanes before the solid line if you need to go straight.",
    pedestrian: "Expect vehicles in the lane to turn, even if the through signal is green.",
    recognition: "Black turn arrow with the word ONLY.",
    scenario: "turn",
    risk: 0.38
  },
  {
    id: "keep-right",
    name: "Keep Right",
    code: "R4-7",
    category: "Regulatory",
    shape: "Vertical rectangle",
    color: "Black and white",
    visual: "keepRight",
    label: ["KEEP", "RIGHT"],
    purpose: "Directs traffic to pass to the right of a median, island, or obstruction.",
    driver: "Steer to the right side of the object and avoid crossing into opposing traffic.",
    pedestrian: "Traffic should split around the island; use marked refuge space when available.",
    recognition: "Diagonal arrow around an obstruction with KEEP RIGHT.",
    scenario: "lane",
    risk: 0.42
  },
  {
    id: "no-parking",
    name: "No Parking Anytime",
    code: "R7-1",
    category: "Regulatory",
    shape: "Vertical rectangle",
    color: "Red, black, and white",
    visual: "parking",
    label: ["NO", "PARKING", "ANY", "TIME"],
    purpose: "Prohibits parking at any time where stopping would block movement, sight lines, or emergency access.",
    driver: "Do not leave the vehicle parked in the restricted zone. Check arrows, days, and times on plaques.",
    pedestrian: "Clear curbs and sight lines make it easier for drivers and walkers to see each other.",
    recognition: "White regulatory sign with red NO PARKING ANY TIME legend.",
    scenario: "parking",
    risk: 0.2
  },
  {
    id: "disabled-parking",
    name: "Reserved Parking (Accessible)",
    code: "R7-8",
    category: "Regulatory",
    shape: "Vertical rectangle",
    color: "Blue and white",
    visual: "accessible",
    label: ["RESERVED", "PARKING"],
    purpose: "Reserves spaces for vehicles with proper disability parking credentials.",
    driver: "Use the space only with valid authorization and keep access aisles clear.",
    pedestrian: "Access aisles are part of the route; do not block them with carts, bikes, or standing groups.",
    recognition: "Reserved parking text paired with the blue wheelchair accessibility symbol.",
    scenario: "parking",
    risk: 0.18
  },
  {
    id: "hov",
    name: "HOV Lane",
    code: "R3-10",
    category: "Regulatory",
    shape: "Vertical rectangle",
    color: "Black and white",
    visual: "hov",
    label: ["HOV", "2+"],
    purpose: "Limits a lane to vehicles with the posted number of occupants or approved vehicles.",
    driver: "Enter only if eligible and obey the posted access points and times.",
    pedestrian: "High-occupancy lanes can carry faster traffic; use bridges, signals, and marked crossings.",
    recognition: "Diamond symbol, HOV text, and an occupancy number such as 2+.",
    scenario: "lane",
    risk: 0.32
  },
  {
    id: "stop-for-peds",
    name: "Stop for Pedestrians",
    code: "R1-6a",
    category: "Pedestrian",
    shape: "In-street paddle",
    color: "Yellow-green, red, and white",
    visual: "pedStop",
    label: ["STATE LAW", "STOP FOR", "PEDESTRIANS"],
    purpose: "Reminds drivers to stop for pedestrians within the crosswalk.",
    driver: "Stop before the crosswalk and remain stopped until pedestrians are safely clear.",
    pedestrian: "Cross in the marked area, keep scanning, and avoid stepping out when a vehicle cannot stop.",
    recognition: "Portable or in-street sign with STOP or YIELD wording for pedestrians.",
    scenario: "pedestrian",
    risk: 0.62
  },
  {
    id: "yield-here-peds",
    name: "Yield Here to Pedestrians",
    code: "R1-5a",
    category: "Pedestrian",
    shape: "Horizontal rectangle",
    color: "Black, white, and red",
    visual: "pedYield",
    label: ["YIELD", "HERE TO", "PEDESTRIANS"],
    purpose: "Places the yield point before a crosswalk so drivers stop with a clear view.",
    driver: "Yield at the sign line, not inside the crosswalk, and do not pass a vehicle stopped for pedestrians.",
    pedestrian: "Use the crossing line and keep watching the next lane.",
    recognition: "Yield symbol with pedestrian wording and a downward arrow.",
    scenario: "pedestrian",
    risk: 0.6
  },
  {
    id: "railroad-crossbuck",
    name: "Railroad Crossbuck",
    code: "R15-1",
    category: "Regulatory",
    shape: "Crossbuck",
    color: "Black and white",
    visual: "crossbuck",
    label: ["RAILROAD", "CROSSING"],
    purpose: "Marks the actual rail crossing and tells drivers to yield to trains.",
    driver: "Slow, look and listen, obey gates and lights, and never stop on tracks.",
    pedestrian: "Cross only where permitted and never go around lowered gates.",
    recognition: "Two white boards crossed in an X.",
    scenario: "rail",
    risk: 0.86
  },
  {
    id: "railroad-ahead",
    name: "Railroad Crossing Ahead",
    code: "W10-1",
    category: "Warning",
    shape: "Circle",
    color: "Yellow and black",
    visual: "railCircle",
    label: ["R", "R"],
    purpose: "Warns that a highway-rail grade crossing is ahead.",
    driver: "Prepare to stop if lights flash, gates lower, or a train approaches.",
    pedestrian: "Expect vehicles to slow suddenly near the tracks.",
    recognition: "Round yellow sign with black X and RR letters.",
    scenario: "rail",
    risk: 0.76
  },
  {
    id: "ped-crossing",
    name: "Pedestrian Crossing",
    code: "W11-2",
    category: "Pedestrian",
    shape: "Diamond",
    color: "Yellow-green or yellow and black",
    visual: "pedDiamond",
    label: ["PED"],
    purpose: "Warns that pedestrians may be crossing the road.",
    driver: "Slow, scan both sides, and be ready to stop for people in or near the crosswalk.",
    pedestrian: "Use the marked crossing and make sure approaching vehicles are yielding.",
    recognition: "Walking-person symbol on a diamond sign.",
    scenario: "pedestrian",
    risk: 0.58
  },
  {
    id: "school-crossing",
    name: "School Crossing",
    code: "S1-1",
    category: "School",
    shape: "Pentagon",
    color: "Fluorescent yellow-green and black",
    visual: "school",
    label: ["SCHOOL"],
    purpose: "Warns that children may be crossing near a school.",
    driver: "Reduce speed, watch for crossing guards, and stop for students in the crosswalk.",
    pedestrian: "Students should cross with the guard or signal and stay visible to traffic.",
    recognition: "Five-sided yellow-green school sign with people walking.",
    scenario: "school",
    risk: 0.66
  },
  {
    id: "school-speed",
    name: "School Speed Limit",
    code: "S5-1",
    category: "School",
    shape: "Vertical rectangle",
    color: "Fluorescent yellow-green, white, and black",
    visual: "schoolSpeed",
    label: ["SCHOOL", "SPEED", "LIMIT", "20", "WHEN", "FLASHING"],
    purpose: "Sets a lower speed when school-zone conditions are active.",
    driver: "Obey the posted school speed during the stated times or when lights flash.",
    pedestrian: "Lower speeds shorten stopping distance, but students should still wait for a clear crossing.",
    recognition: "Fluorescent SCHOOL panel above a SPEED LIMIT sign and an active-time message such as WHEN FLASHING.",
    scenario: "school",
    risk: 0.58
  },
  {
    id: "bike-crossing",
    name: "Bicycle Crossing",
    code: "W11-1",
    category: "Warning",
    shape: "Diamond",
    color: "Yellow and black",
    visual: "bike",
    label: ["BIKE"],
    purpose: "Warns drivers that bicyclists may cross or merge nearby.",
    driver: "Slow, check mirrors and blind spots, and leave safe passing distance.",
    pedestrian: "Expect bicycle movement at the crossing and keep shared paths clear.",
    recognition: "Bicycle symbol on a yellow diamond.",
    scenario: "pedestrian",
    risk: 0.46
  },
  {
    id: "signal-ahead",
    name: "Traffic Signal Ahead",
    code: "W3-3",
    category: "Warning",
    shape: "Diamond",
    color: "Yellow and black",
    visual: "signal",
    label: ["SIGNAL"],
    purpose: "Warns of a traffic signal ahead that may be hidden by curves, hills, or traffic.",
    driver: "Prepare to stop and avoid accelerating toward a stale green or yellow signal.",
    pedestrian: "Use the pedestrian signal and watch for drivers reacting late.",
    recognition: "Signal-head symbol on a yellow diamond.",
    scenario: "warning",
    risk: 0.5
  },
  {
    id: "stop-ahead",
    name: "Stop Ahead",
    code: "W3-1",
    category: "Warning",
    shape: "Diamond",
    color: "Yellow and black",
    visual: "stopAhead",
    label: ["STOP", "AHEAD"],
    purpose: "Warns that a Stop sign is coming up.",
    driver: "Begin slowing early so the final stop is smooth and complete.",
    pedestrian: "Expect braking vehicles near the coming intersection.",
    recognition: "Stop-sign symbol or STOP AHEAD message on a yellow diamond.",
    scenario: "stop",
    risk: 0.56
  },
  {
    id: "yield-ahead",
    name: "Yield Ahead",
    code: "W3-2",
    category: "Warning",
    shape: "Diamond",
    color: "Yellow and black",
    visual: "yieldAhead",
    label: ["YIELD", "AHEAD"],
    purpose: "Warns that a Yield sign is ahead.",
    driver: "Start looking for gaps and be ready to stop before the yield point.",
    pedestrian: "Watch for vehicles slowing and merging near the conflict point.",
    recognition: "Yield triangle symbol or YIELD AHEAD message on a yellow diamond.",
    scenario: "yield",
    risk: 0.52
  },
  {
    id: "curve-right",
    name: "Curve Right",
    code: "W1-2",
    category: "Warning",
    shape: "Diamond",
    color: "Yellow and black",
    visual: "curveRight",
    label: ["CURVE"],
    purpose: "Warns that the road curves to the right ahead.",
    driver: "Reduce speed before the curve and keep the vehicle centered in the lane.",
    pedestrian: "Avoid standing at the road edge where drivers have limited sight distance.",
    recognition: "Curved arrow on a yellow diamond.",
    scenario: "curve",
    risk: 0.48
  },
  {
    id: "sharp-turn-left",
    name: "Sharp Turn Left",
    code: "W1-1",
    category: "Warning",
    shape: "Diamond",
    color: "Yellow and black",
    visual: "turnLeft",
    label: ["TURN"],
    purpose: "Warns of a sharper left turn than a simple curve.",
    driver: "Brake before the turn, follow the lane, and avoid drifting wide.",
    pedestrian: "Stay visible and away from the outside of the turn.",
    recognition: "Bent arrow on a yellow diamond.",
    scenario: "curve",
    risk: 0.54
  },
  {
    id: "winding-road",
    name: "Winding Road",
    code: "W1-5",
    category: "Warning",
    shape: "Diamond",
    color: "Yellow and black",
    visual: "winding",
    label: ["WINDING"],
    purpose: "Warns of multiple curves ahead.",
    driver: "Slow before the first curve and keep scanning for oncoming traffic, cyclists, or animals.",
    pedestrian: "Use extra caution because drivers may have shorter sight lines.",
    recognition: "Series of S-shaped curves on a yellow diamond.",
    scenario: "curve",
    risk: 0.5
  },
  {
    id: "slippery",
    name: "Slippery When Wet",
    code: "W8-5",
    category: "Warning",
    shape: "Diamond",
    color: "Yellow and black",
    visual: "slippery",
    label: ["SLIPPERY"],
    purpose: "Warns that the pavement may have reduced traction when wet.",
    driver: "Slow down, increase following distance, and avoid abrupt braking or steering.",
    pedestrian: "Expect vehicles to need longer stopping distance in wet conditions.",
    recognition: "Skidding car symbol on a yellow diamond.",
    scenario: "curve",
    risk: 0.6
  },
  {
    id: "hill",
    name: "Steep Grade",
    code: "W7-1",
    category: "Warning",
    shape: "Diamond",
    color: "Yellow and black",
    visual: "hill",
    label: ["HILL"],
    purpose: "Warns of a steep downhill grade ahead.",
    driver: "Control speed early, use lower gear when appropriate, and keep extra space.",
    pedestrian: "Be aware that heavy vehicles may take longer to stop on the grade.",
    recognition: "Truck descending a slope on a yellow diamond.",
    scenario: "warning",
    risk: 0.5
  },
  {
    id: "deer",
    name: "Deer Crossing",
    code: "W11-3",
    category: "Warning",
    shape: "Diamond",
    color: "Yellow and black",
    visual: "deer",
    label: ["DEER"],
    purpose: "Warns that animals may enter the roadway.",
    driver: "Slow and scan road edges, especially near dawn, dusk, and wooded areas.",
    pedestrian: "Expect drivers to brake suddenly if animals appear.",
    recognition: "Leaping deer symbol on a yellow diamond.",
    scenario: "warning",
    risk: 0.48
  },
  {
    id: "merge",
    name: "Merging Traffic",
    code: "W4-1",
    category: "Warning",
    shape: "Diamond",
    color: "Yellow and black",
    visual: "merge",
    label: ["MERGE"],
    purpose: "Warns that traffic will enter from the side.",
    driver: "Adjust speed, create a gap when safe, and do not block merging vehicles.",
    pedestrian: "Avoid walking near ramp edges where drivers are checking mirrors and traffic gaps.",
    recognition: "Side lane joining a main lane on a yellow diamond.",
    scenario: "yield",
    risk: 0.56
  },
  {
    id: "added-lane",
    name: "Added Lane",
    code: "W4-3",
    category: "Warning",
    shape: "Diamond",
    color: "Yellow and black",
    visual: "addedLane",
    label: ["ADDED", "LANE"],
    purpose: "Shows that entering traffic receives its own lane instead of merging immediately.",
    driver: "Stay in the new lane and merge later only when legal and safe.",
    pedestrian: "Expect drivers to accelerate after entering the added lane.",
    recognition: "Two lanes continue side by side after a ramp joins.",
    scenario: "lane",
    risk: 0.36
  },
  {
    id: "lane-ends",
    name: "Lane Ends",
    code: "W4-2",
    category: "Warning",
    shape: "Diamond",
    color: "Yellow and black",
    visual: "laneEnds",
    label: ["LANE", "ENDS"],
    purpose: "Warns that one lane will end and traffic must merge.",
    driver: "Signal, match speed, and merge into an open gap before the lane ends.",
    pedestrian: "Keep clear of narrowed areas where drivers may be focused on merging.",
    recognition: "Two lane lines narrowing into one.",
    scenario: "lane",
    risk: 0.56
  },
  {
    id: "divided-highway",
    name: "Divided Highway Begins",
    code: "W6-1",
    category: "Warning",
    shape: "Diamond",
    color: "Yellow and black",
    visual: "divided",
    label: ["DIVIDED"],
    purpose: "Warns that opposing traffic will be separated by a median or barrier.",
    driver: "Keep right of the divider and choose turns carefully.",
    pedestrian: "Use the median refuge only when it is intended and safe.",
    recognition: "Two arrows split around a median symbol.",
    scenario: "lane",
    risk: 0.34
  },
  {
    id: "two-way",
    name: "Two-Way Traffic",
    code: "W6-3",
    category: "Warning",
    shape: "Diamond",
    color: "Yellow and black",
    visual: "twoWay",
    label: ["TWO WAY"],
    purpose: "Warns that traffic moves in both directions ahead.",
    driver: "Stay right and expect oncoming vehicles after a one-way or divided section ends.",
    pedestrian: "Look both directions before crossing.",
    recognition: "Two vertical arrows pointing opposite directions.",
    scenario: "wrongWay",
    risk: 0.42
  },
  {
    id: "low-clearance",
    name: "Low Clearance",
    code: "W12-2",
    category: "Warning",
    shape: "Diamond",
    color: "Yellow and black",
    visual: "lowClearance",
    label: ["LOW", "CLEARANCE"],
    purpose: "Warns that a bridge or overhead structure has limited height.",
    driver: "Know your vehicle height and take an alternate route if clearance is not enough.",
    pedestrian: "Large vehicles may stop or back up before a low structure.",
    recognition: "Height number or clearance warning on a yellow diamond.",
    scenario: "warning",
    risk: 0.46
  },
  {
    id: "road-work",
    name: "Road Work 1000 Ft",
    code: "W20-1",
    category: "Work",
    shape: "Diamond",
    color: "Orange and black",
    visual: "work",
    label: ["ROAD", "WORK", "1000 FT"],
    purpose: "Warns of temporary work activity ahead.",
    driver: "Slow, watch for workers and equipment, obey temporary signs, and expect lane changes.",
    pedestrian: "Follow temporary walkways and avoid entering the work space.",
    recognition: "Orange diamond with black ROAD WORK text and a distance or AHEAD message.",
    scenario: "work",
    risk: 0.6
  },
  {
    id: "flagger",
    name: "Flagger Ahead",
    code: "W20-7",
    category: "Work",
    shape: "Diamond",
    color: "Orange and black",
    visual: "flagger",
    label: ["FLAGGER"],
    purpose: "Warns that a flagger may control traffic ahead.",
    driver: "Slow and obey the flagger's stop or slow paddle.",
    pedestrian: "Make eye contact with the flagger before crossing near the work zone.",
    recognition: "Orange diamond with a person holding a flag.",
    scenario: "work",
    risk: 0.62
  },
  {
    id: "detour",
    name: "Detour",
    code: "M4-9",
    category: "Work",
    shape: "Rectangle",
    color: "Orange and black",
    visual: "detour",
    label: ["DETOUR"],
    purpose: "Directs road users along a temporary alternate route.",
    driver: "Follow the arrow and temporary route markers until normal routing resumes.",
    pedestrian: "Use posted temporary pedestrian routes when sidewalks or crossings are closed.",
    recognition: "Orange rectangle with DETOUR and an arrow.",
    scenario: "work",
    risk: 0.34
  },
  {
    id: "road-closed",
    name: "Road Closed",
    code: "R11-2",
    category: "Regulatory",
    shape: "Horizontal rectangle",
    color: "Black and white",
    visual: "roadClosed",
    label: ["ROAD", "CLOSED"],
    purpose: "Closes the road to traffic beyond that point.",
    driver: "Do not enter the closed section; use the posted detour or another legal route.",
    pedestrian: "Do not enter work or emergency closure areas unless directed by officials.",
    recognition: "Large black ROAD CLOSED message on white barricade-style sign.",
    scenario: "work",
    risk: 0.5
  },
  {
    id: "no-passing",
    name: "No Passing Zone",
    code: "W14-3",
    category: "Warning",
    shape: "Pennant",
    color: "Yellow and black",
    visual: "pennant",
    label: ["NO", "PASSING", "ZONE"],
    purpose: "Warns that passing is prohibited because sight distance or road geometry is unsafe.",
    driver: "Stay in your lane and wait until passing is legally allowed and safe.",
    pedestrian: "Expect vehicles to remain in their lane instead of crossing the centerline.",
    recognition: "Sideways yellow pennant sign on the left side of the road.",
    scenario: "lane",
    risk: 0.58
  },
  {
    id: "hospital",
    name: "Hospital",
    code: "D9-2",
    category: "Guide",
    shape: "Square",
    color: "Blue and white",
    visual: "service",
    label: ["H"],
    purpose: "Guides road users to hospital services.",
    driver: "Use it for navigation and be alert for ambulances entering or leaving nearby streets.",
    pedestrian: "Hospital areas may have emergency vehicles, visitors, and crossings with distracted users.",
    recognition: "Blue square with a white H.",
    scenario: "guide",
    risk: 0.22
  },
  {
    id: "interstate",
    name: "Interstate Route Shield",
    code: "M1-1.2",
    category: "Guide",
    shape: "Shield",
    color: "Red, white, and blue",
    visual: "interstate",
    label: ["I", "80"],
    purpose: "Identifies an Interstate highway route.",
    driver: "Use it for route confirmation, lane choice, and navigation toward the correct entrance or exit.",
    pedestrian: "Freeway guide signs are not pedestrian crossings; use designated overpasses or paths.",
    recognition: "Red top band and blue shield with the route number.",
    scenario: "guide",
    risk: 0.18
  },
  {
    id: "exit",
    name: "Exit Direction",
    code: "E1-5",
    category: "Guide",
    shape: "Rectangle",
    color: "Green and white",
    visual: "guide",
    label: ["EXIT 24", "DOWNTOWN"],
    purpose: "Guides drivers to destinations, exits, and lanes.",
    driver: "Move to the correct lane early and avoid sudden last-second lane changes.",
    pedestrian: "Do not cross freeway ramps except at designed crossings.",
    recognition: "Green guide sign with white route or destination text.",
    scenario: "guide",
    risk: 0.3
  },
  {
    id: "park",
    name: "Park or Recreation Guide",
    code: "D7 series",
    category: "Guide",
    shape: "Rectangle",
    color: "Brown and white",
    visual: "brownGuide",
    label: ["STATE", "PARK"],
    purpose: "Guides travelers to recreation, cultural, or park destinations.",
    driver: "Follow the direction arrow and watch for pedestrians, cyclists, and slower traffic near the destination.",
    pedestrian: "Expect more turning vehicles near entrances and trail crossings.",
    recognition: "Brown sign with white destination text or symbols.",
    scenario: "guide",
    risk: 0.24
  }
];

const scenarioTitles = {
  stop: "Stop-controlled intersection",
  yield: "Yield merge onto a busy road",
  speed: "Posted speed on a neighborhood road",
  wrongWay: "Wrong-way entrance",
  turn: "Restricted turn at an intersection",
  pedestrian: "Crosswalk with people crossing",
  school: "School-zone crossing",
  rail: "Rail crossing",
  curve: "Curve and traction hazard",
  lane: "Lane control and merging",
  parking: "Curb regulation",
  warning: "Hidden hazard ahead",
  work: "Work zone",
  guide: "Route guidance"
};

const state = {
  selectedId: "yield",
  category: "All",
  query: "",
  mode: "learn",
  sim: {
    behavior: "idle",
    time: 0,
    outcome: "idle",
    incident: false,
    citation: false,
    randomRoll: 0
  },
  quiz: {
    signId: "stop",
    answered: false,
    feedback: "",
    choices: []
  },
  lastFrame: performance.now()
};

const els = {};

function init() {
  cacheElements();
  bindEvents();
  preloadSignAssets();
  renderFilters();
  renderList();
  chooseQuizSign();
  renderAll();
  requestAnimationFrame(loop);
}

function cacheElements() {
  els.signCount = document.getElementById("sign-count");
  els.search = document.getElementById("search-input");
  els.filterRow = document.getElementById("filter-row");
  els.signList = document.getElementById("sign-list");
  els.signArt = document.getElementById("selected-sign-art");
  els.category = document.getElementById("selected-category");
  els.name = document.getElementById("selected-name");
  els.purpose = document.getElementById("selected-purpose");
  els.code = document.getElementById("selected-code");
  els.shape = document.getElementById("selected-shape");
  els.color = document.getElementById("selected-color");
  els.driver = document.getElementById("driver-expectation");
  els.ped = document.getElementById("ped-expectation");
  els.recognition = document.getElementById("recognition-clue");
  els.simTitle = document.getElementById("sim-title");
  els.canvas = document.getElementById("sim-canvas");
  els.ctx = els.canvas.getContext("2d");
  els.simStatus = document.getElementById("sim-status");
  els.quizSign = document.getElementById("quiz-sign");
  els.quizQuestion = document.getElementById("quiz-question");
  els.quizOptions = document.getElementById("quiz-options");
  els.quizFeedback = document.getElementById("quiz-feedback");
}

function bindEvents() {
  document.querySelectorAll(".mode-tab").forEach((button) => {
    button.addEventListener("click", () => setMode(button.dataset.mode));
  });

  els.search.addEventListener("input", (event) => {
    state.query = event.target.value.trim().toLowerCase();
    renderList();
  });

  els.filterRow.addEventListener("click", (event) => {
    const button = event.target.closest("[data-filter]");
    if (!button) return;
    state.category = button.dataset.filter;
    renderFilters();
    renderList();
  });

  els.signList.addEventListener("click", (event) => {
    const card = event.target.closest("[data-sign-id]");
    if (!card) return;
    state.selectedId = card.dataset.signId;
    resetSim();
    setMode("learn");
    renderAll();
  });

  document.getElementById("run-correct").addEventListener("click", () => runSimulation("correct"));
  document.getElementById("run-ignore").addEventListener("click", () => runSimulation("ignored"));
  document.getElementById("reset-sim").addEventListener("click", () => {
    resetSim();
    renderSimulator();
  });
  document.getElementById("next-quiz").addEventListener("click", () => {
    chooseQuizSign();
    renderQuiz();
  });

  els.quizOptions.addEventListener("click", (event) => {
    const option = event.target.closest("[data-choice]");
    if (!option || state.quiz.answered) return;
    answerQuiz(option.dataset.choice);
  });
}

function setMode(mode) {
  state.mode = mode;
  document.querySelectorAll(".mode-tab").forEach((button) => {
    button.classList.toggle("active", button.dataset.mode === mode);
  });
  document.querySelectorAll(".view").forEach((view) => {
    view.classList.toggle("active-view", view.id === `${mode}-view`);
  });
}

function selectedSign() {
  return signs.find((sign) => sign.id === state.selectedId) || signs[0];
}

function renderAll() {
  renderList();
  renderDetail();
  renderQuiz();
  renderSimulator();
}

function renderFilters() {
  els.filterRow.innerHTML = CATEGORIES.map((category) => {
    const active = category === state.category ? " active" : "";
    return `<button class="filter-btn${active}" data-filter="${category}">${category}</button>`;
  }).join("");
}

function filteredSigns() {
  return signs.filter((sign) => {
    const categoryMatch = state.category === "All" || sign.category === state.category;
    const haystack = `${sign.name} ${sign.code} ${sign.category} ${sign.purpose} ${sign.driver}`.toLowerCase();
    const queryMatch = !state.query || haystack.includes(state.query);
    return categoryMatch && queryMatch;
  });
}

function renderList() {
  const items = filteredSigns();
  els.signCount.textContent = `${items.length} signs`;
  els.signList.innerHTML = items.map((sign) => {
    const active = sign.id === state.selectedId ? " active" : "";
    return `
      <button class="sign-card${active}" data-sign-id="${sign.id}">
        <span aria-hidden="true">${signSvg(sign, 80)}</span>
        <span>
          <strong>${escapeHtml(sign.name)}</strong>
          <span>${escapeHtml(sign.category)} - ${escapeHtml(sign.code)}</span>
        </span>
      </button>
    `;
  }).join("") || `<p class="empty-state">No matching signs.</p>`;
}

function renderDetail() {
  const sign = selectedSign();
  els.signArt.innerHTML = signSvg(sign, 190);
  els.category.textContent = sign.category;
  els.name.textContent = sign.name;
  els.purpose.textContent = sign.purpose;
  els.code.textContent = sign.code;
  els.shape.textContent = sign.shape;
  els.color.textContent = sign.color;
  els.driver.textContent = sign.driver;
  els.ped.textContent = sign.pedestrian;
  els.recognition.textContent = sign.recognition;
  els.simTitle.textContent = scenarioTitles[sign.scenario] || "Street scenario";
}

function runSimulation(behavior) {
  const sign = selectedSign();
  const roll = Math.random();
  const incident = behavior === "ignored" && roll < sign.risk;
  const citation = behavior === "ignored" && !incident && roll < Math.min(0.96, sign.risk + 0.22);
  state.sim = {
    behavior,
    time: 0,
    outcome: behavior === "correct" ? "safe" : (incident ? "incident" : (citation ? "citation" : "near-miss")),
    incident,
    citation,
    randomRoll: roll
  };
  renderSimulator();
}

function resetSim() {
  state.sim = {
    behavior: "idle",
    time: 0,
    outcome: "idle",
    incident: false,
    citation: false,
    randomRoll: 0
  };
}

function loop(now) {
  const dt = Math.min(0.05, (now - state.lastFrame) / 1000 || 0);
  state.lastFrame = now;
  update(dt);
  renderSimulator();
  requestAnimationFrame(loop);
}

function update(dt) {
  if (state.sim.behavior === "idle") return;
  state.sim.time = Math.min(7.5, state.sim.time + dt);
}

window.advanceTime = (ms) => {
  const steps = Math.max(1, Math.round(ms / (1000 / 60)));
  for (let i = 0; i < steps; i += 1) {
    update(1 / 60);
  }
  renderSimulator();
};

window.render_game_to_text = () => {
  const sign = selectedSign();
  return JSON.stringify({
    coordinateSystem: "Canvas origin is top-left. X increases right. Y increases downward.",
    selectedSign: {
      id: sign.id,
      name: sign.name,
      code: sign.code,
      category: sign.category,
      scenario: sign.scenario
    },
    simulator: {
      behavior: state.sim.behavior,
      time: Number(state.sim.time.toFixed(2)),
      outcome: state.sim.outcome,
      incident: state.sim.incident,
      citation: state.sim.citation
    },
    visibleMode: state.mode,
    visibleSigns: filteredSigns().slice(0, 12).map((item) => item.id)
  });
};

function renderSimulator() {
  const sign = selectedSign();
  const ctx = els.ctx;
  const width = els.canvas.width;
  const height = els.canvas.height;
  ctx.clearRect(0, 0, width, height);
  drawSkyAndGround(ctx, width, height);
  const scenario = sign.scenario;
  if (scenario === "stop") drawStopScenario(ctx, sign);
  else if (scenario === "yield") drawYieldScenario(ctx, sign);
  else if (scenario === "pedestrian") drawPedestrianScenario(ctx, sign);
  else if (scenario === "school") drawSchoolScenario(ctx, sign);
  else if (scenario === "rail") drawRailScenario(ctx, sign);
  else if (scenario === "wrongWay") drawWrongWayScenario(ctx, sign);
  else if (scenario === "turn") drawTurnScenario(ctx, sign);
  else if (scenario === "speed") drawSpeedScenario(ctx, sign);
  else if (scenario === "curve") drawCurveScenario(ctx, sign);
  else if (scenario === "lane") drawLaneScenario(ctx, sign);
  else if (scenario === "work") drawWorkScenario(ctx, sign);
  else if (scenario === "parking") drawParkingScenario(ctx, sign);
  else if (scenario === "guide") drawGuideScenario(ctx, sign);
  else drawWarningScenario(ctx, sign);
  drawLessonOverlay(ctx, sign);
  updateStatus(sign);
}

function updateStatus(sign) {
  const sim = state.sim;
  if (sim.behavior === "idle") {
    els.simStatus.textContent = `${sign.name}: ${sign.driver}`;
    return;
  }
  if (sim.behavior === "correct") {
    els.simStatus.textContent = "Correct behavior: the road user slows, yields or stops as required, and the conflict clears safely.";
    return;
  }
  if (sim.outcome === "incident") {
    els.simStatus.textContent = "Ignored sign: the risky choice produced a crash or blocked conflict in this run. The scene keeps it non-graphic for classroom use.";
    return;
  }
  if (sim.outcome === "citation") {
    els.simStatus.textContent = "Ignored sign: no crash this time, but a police officer or enforcement consequence appears.";
    return;
  }
  els.simStatus.textContent = "Ignored sign: this run avoided a crash, but only because others reacted in time. That is not safe or legal.";
}

function progress(start, end, t0, t1) {
  const t = state.sim.time;
  const p = clamp((t - t0) / (t1 - t0), 0, 1);
  return start + (end - start) * easeInOut(p);
}

function simPhase() {
  return state.sim.behavior;
}

function drawSkyAndGround(ctx, width, height) {
  const sky = ctx.createLinearGradient(0, 0, 0, height);
  sky.addColorStop(0, "#cde7ef");
  sky.addColorStop(0.48, "#b7d8df");
  sky.addColorStop(0.49, "#8cb56d");
  sky.addColorStop(1, "#6fa45f");
  ctx.fillStyle = sky;
  ctx.fillRect(0, 0, width, height);
  drawCloud(ctx, 100, 70, 1.1);
  drawCloud(ctx, 720, 58, 0.9);
  drawTrees(ctx);
}

function drawStopScenario(ctx, sign) {
  drawIntersection(ctx);
  drawMiniSign(ctx, sign, 285, 335, 0.66);
  drawStopLine(ctx, 350, 365, 200, 0);
  const mode = simPhase();
  const t = state.sim.time;
  const egoY = mode === "correct"
    ? (t < 2.0 ? progress(520, 385, 0, 1.5) : progress(385, 140, 2.1, 5.2))
    : progress(520, 130, 0, 3.4);
  const crossX = mode === "correct"
    ? progress(820, 120, 0.2, 2.6)
    : progress(780, 270, 0.2, 2.5);
  drawCar(ctx, 450, egoY, "#1f78d1", -Math.PI / 2, "YOU");
  drawCar(ctx, crossX, 270, "#f05a28", Math.PI, "TRAFFIC");
  if (mode === "correct" && t > 1.0 && t < 2.1) drawBrakeGlow(ctx, 450, egoY + 38);
  if (mode === "ignored" && state.sim.incident && t > 2.1) drawImpact(ctx, 450, 270, t);
  if (mode === "ignored" && state.sim.citation && t > 3.1) drawPoliceCar(ctx, 665, 380, -0.35);
  if (mode === "ignored" && !state.sim.incident && t > 2.3) drawNearMiss(ctx, 468, 260);
}

function drawYieldScenario(ctx, sign) {
  drawRoad(ctx, 0, 210, 900, 145, "horizontal");
  drawLaneLine(ctx, 0, 282, 900, 282);
  drawRamp(ctx);
  drawMiniSign(ctx, sign, 205, 390, 0.72);
  const mode = simPhase();
  const t = state.sim.time;
  const mainA = progress(900, -120, 0, 4.5);
  const mainB = progress(1060, 40, 0, 4.5);
  const mainC = progress(1220, 200, 0, 4.5);
  drawCar(ctx, mainA, 250, "#e33c34", Math.PI, "CAR");
  drawCar(ctx, mainB, 315, "#6b58d6", Math.PI, "CAR");
  drawCar(ctx, mainC, 250, "#e6b92e", Math.PI, "CAR");
  if (mode === "correct") {
    const p = clamp(t / 5.6, 0, 1);
    const hold = t < 2.5;
    const x = hold ? progress(150, 265, 0, 2.4) : progress(265, 610, 2.5, 5.6);
    const y = hold ? progress(500, 365, 0, 2.4) : progress(365, 315, 2.5, 5.6);
    drawCar(ctx, x, y, "#1f78d1", -0.72 + p * 0.72, "YOU");
    if (hold && t > 1.0) drawBrakeGlow(ctx, x - 18, y + 26);
  } else {
    const x = progress(150, 535, 0, 3.0);
    const y = progress(500, 305, 0, 3.0);
    drawCar(ctx, x, y, "#1f78d1", -0.72, "YOU");
    if (state.sim.incident && t > 2.25) drawImpact(ctx, 500, 305, t);
    if (!state.sim.incident && t > 2.4) drawNearMiss(ctx, 500, 300);
    if (state.sim.citation && t > 3.2) drawPoliceCar(ctx, 745, 410, -0.4);
  }
}

function drawPedestrianScenario(ctx, sign) {
  drawRoad(ctx, 0, 210, 900, 145, "horizontal");
  drawLaneLine(ctx, 0, 282, 900, 282);
  drawCrosswalk(ctx, 430, 200, 110, 165);
  drawMiniSign(ctx, sign, 350, 145, 0.58);
  const mode = simPhase();
  const t = state.sim.time;
  const pedY = progress(170, 390, 0, 4.5);
  const carX = mode === "correct"
    ? (t < 1.8 ? progress(120, 340, 0, 1.8) : 340)
    : progress(120, 680, 0, 3.2);
  drawPerson(ctx, 485, pedY, "#223344", t);
  drawCar(ctx, carX, 315, "#1f78d1", 0, "YOU");
  if (mode === "correct" && t > 1.2) drawBrakeGlow(ctx, carX - 42, 315);
  if (mode === "ignored" && state.sim.incident && t > 2.0) drawImpact(ctx, 485, 315, t);
  if (mode === "ignored" && !state.sim.incident && t > 2.0) drawNearMiss(ctx, 500, 318);
  if (mode === "ignored" && state.sim.citation && t > 3.0) drawPoliceCar(ctx, 720, 390, -0.3);
}

function drawSchoolScenario(ctx, sign) {
  drawRoad(ctx, 0, 220, 900, 130, "horizontal");
  drawLaneLine(ctx, 0, 285, 900, 285);
  drawCrosswalk(ctx, 510, 210, 120, 150);
  drawSchoolBuilding(ctx);
  drawMiniSign(ctx, sign, 410, 150, 0.58);
  const mode = simPhase();
  const t = state.sim.time;
  drawPerson(ctx, progress(620, 520, 0, 4.5), progress(150, 365, 0, 4.5), "#2d4055", t);
  drawPerson(ctx, progress(660, 560, 0.4, 4.9), progress(150, 365, 0.4, 4.9), "#7a3b30", t + 1);
  const carX = mode === "correct" ? progress(120, 430, 0, 2.5) : progress(120, 720, 0, 2.8);
  drawCar(ctx, carX, 315, "#1f78d1", 0, mode === "correct" ? "20" : "48");
  drawSpeedBadge(ctx, mode === "correct" ? 20 : 48, 86, 108);
  if (mode === "correct" && t > 1.2) drawBrakeGlow(ctx, carX - 42, 315);
  if (mode === "ignored" && state.sim.incident && t > 2.0) drawImpact(ctx, 555, 315, t);
  if (mode === "ignored" && state.sim.citation && t > 2.7) drawPoliceCar(ctx, 740, 395, -0.4);
  if (mode === "ignored" && !state.sim.incident && t > 2.0) drawNearMiss(ctx, 555, 315);
}

function drawRailScenario(ctx, sign) {
  drawRoad(ctx, 380, 0, 140, 540, "vertical");
  drawRailroadTracks(ctx);
  drawMiniSign(ctx, sign, 285, 325, 0.62);
  drawGate(ctx, 355, 235, state.sim.time);
  drawGate(ctx, 545, 305, state.sim.time, true);
  const mode = simPhase();
  const t = state.sim.time;
  const trainX = progress(980, -280, 0, 4.2);
  drawTrain(ctx, trainX, 244);
  const carY = mode === "correct" ? progress(530, 350, 0, 2.2) : progress(530, 165, 0, 3.0);
  drawCar(ctx, 450, carY, "#1f78d1", -Math.PI / 2, "YOU");
  if (mode === "correct" && t > 1.2) drawBrakeGlow(ctx, 450, carY + 42);
  if (mode === "ignored" && state.sim.incident && t > 2.0) drawImpact(ctx, 450, 270, t);
  if (mode === "ignored" && !state.sim.incident && t > 2.2) drawNearMiss(ctx, 450, 270);
  if (mode === "ignored" && state.sim.citation && t > 3.2) drawPoliceCar(ctx, 610, 430, 0.2);
}

function drawWrongWayScenario(ctx, sign) {
  drawRoad(ctx, 250, 0, 400, 540, "vertical");
  drawMedian(ctx, 445, 0, 34, 540);
  drawArrowOnRoad(ctx, 350, 190, -Math.PI / 2);
  drawArrowOnRoad(ctx, 550, 350, Math.PI / 2);
  drawMiniSign(ctx, sign, 660, 350, 0.7);
  const mode = simPhase();
  const t = state.sim.time;
  drawCar(ctx, 350, progress(40, 510, 0, 4.0), "#e33c34", Math.PI / 2, "ONCOMING");
  if (mode === "correct") {
    drawCar(ctx, 675, progress(495, 365, 0, 2.0), "#1f78d1", -Math.PI / 2, "YOU");
    if (t > 1.0) drawUturnGhost(ctx, 675, 365);
  } else {
    const y = progress(500, 120, 0, 3.2);
    drawCar(ctx, 350, y, "#1f78d1", -Math.PI / 2, "YOU");
    if (state.sim.incident && t > 2.2) drawImpact(ctx, 350, 250, t);
    if (!state.sim.incident && t > 2.3) drawNearMiss(ctx, 350, 250);
    if (state.sim.citation && t > 3.2) drawPoliceCar(ctx, 700, 430, -0.2);
  }
}

function drawTurnScenario(ctx, sign) {
  drawIntersection(ctx);
  drawMiniSign(ctx, sign, 290, 342, 0.62);
  const mode = simPhase();
  const t = state.sim.time;
  drawCar(ctx, progress(790, 220, 0, 3.2), 250, "#f05a28", Math.PI, "TRAFFIC");
  if (mode === "correct") {
    drawCar(ctx, 450, progress(530, 145, 0, 4.2), "#1f78d1", -Math.PI / 2, "YOU");
  } else {
    const p = clamp(t / 3.2, 0, 1);
    const x = 450 - 175 * easeInOut(p);
    const y = 510 - 255 * easeInOut(p);
    drawCar(ctx, x, y, "#1f78d1", -Math.PI / 2 - p * Math.PI / 2, "YOU");
    if (state.sim.incident && t > 2.0) drawImpact(ctx, 335, 260, t);
    if (!state.sim.incident && t > 2.2) drawNearMiss(ctx, 340, 260);
    if (state.sim.citation && t > 3.1) drawPoliceCar(ctx, 650, 390, -0.4);
  }
}

function drawSpeedScenario(ctx, sign) {
  drawNeighborhood(ctx);
  drawMiniSign(ctx, sign, 650, 155, 0.72);
  const mode = simPhase();
  const t = state.sim.time;
  const carX = mode === "correct" ? progress(90, 650, 0, 5.6) : progress(90, 780, 0, 2.7);
  drawCar(ctx, carX, 330, "#1f78d1", 0, "YOU");
  drawSpeedBadge(ctx, mode === "correct" ? 48 : 68, 90, 115);
  drawPerson(ctx, 490, 185, "#34495e", t);
  drawPerson(ctx, 520, 190, "#70483a", t + 0.5);
  if (mode === "ignored" && state.sim.incident && t > 2.0) drawImpact(ctx, 510, 330, t);
  if (mode === "ignored" && state.sim.citation && t > 2.5) drawPoliceCar(ctx, 710, 410, -0.4);
  if (mode === "ignored" && !state.sim.incident && t > 2.0) drawNearMiss(ctx, 505, 330);
}

function drawCurveScenario(ctx, sign) {
  drawCurvedRoad(ctx);
  drawMiniSign(ctx, sign, 155, 330, 0.65);
  const mode = simPhase();
  const t = state.sim.time;
  const p = clamp(t / (mode === "correct" ? 5.5 : 3.4), 0, 1);
  const point = curvePoint(mode === "ignored" && state.sim.incident ? Math.min(1.1, p * 1.18) : p);
  drawCar(ctx, point.x, point.y, "#1f78d1", point.angle, mode === "correct" ? "SLOW" : "FAST");
  if (mode === "ignored" && state.sim.incident && t > 2.5) drawImpact(ctx, 655, 210, t);
  if (mode === "ignored" && !state.sim.incident && t > 2.6) drawNearMiss(ctx, point.x, point.y);
  if (mode === "ignored" && state.sim.citation && t > 3.0) drawPoliceCar(ctx, 720, 410, -0.45);
}

function drawLaneScenario(ctx, sign) {
  drawRoad(ctx, 0, 190, 900, 190, "horizontal");
  drawLaneLine(ctx, 0, 255, 640, 255);
  drawLaneLine(ctx, 0, 315, 900, 315);
  drawConeTaper(ctx, 620, 205);
  drawMiniSign(ctx, sign, 300, 115, 0.64);
  const mode = simPhase();
  const t = state.sim.time;
  drawCar(ctx, progress(850, 170, 0, 4.8), 340, "#e33c34", Math.PI, "CAR");
  if (mode === "correct") {
    const p = clamp(t / 5, 0, 1);
    drawCar(ctx, progress(100, 690, 0, 5), 245 + easeInOut(p) * 70, "#1f78d1", 0, "YOU");
  } else {
    drawCar(ctx, progress(100, 690, 0, 3), 245, "#1f78d1", 0, "YOU");
    if (state.sim.incident && t > 2.5) drawImpact(ctx, 610, 270, t);
    if (!state.sim.incident && t > 2.3) drawNearMiss(ctx, 610, 270);
    if (state.sim.citation && t > 3.0) drawPoliceCar(ctx, 735, 430, -0.4);
  }
}

function drawWorkScenario(ctx, sign) {
  drawRoad(ctx, 0, 205, 900, 170, "horizontal");
  drawLaneLine(ctx, 0, 290, 900, 290);
  drawConeTaper(ctx, 510, 225);
  drawWorker(ctx, 585, 235);
  drawWorker(ctx, 640, 350);
  drawMiniSign(ctx, sign, 265, 130, 0.7);
  const mode = simPhase();
  const t = state.sim.time;
  if (mode === "correct") {
    const p = clamp(t / 5, 0, 1);
    drawCar(ctx, progress(90, 740, 0, 5), 335 - easeInOut(p) * 80, "#1f78d1", 0, "SLOW");
  } else {
    drawCar(ctx, progress(90, 760, 0, 2.9), 335, "#1f78d1", 0, "FAST");
    if (state.sim.incident && t > 2.0) drawImpact(ctx, 555, 335, t);
    if (!state.sim.incident && t > 2.0) drawNearMiss(ctx, 555, 335);
    if (state.sim.citation && t > 2.8) drawPoliceCar(ctx, 725, 420, -0.4);
  }
}

function drawParkingScenario(ctx, sign) {
  drawCurbScene(ctx);
  drawMiniSign(ctx, sign, 330, 145, 0.68);
  const mode = simPhase();
  const t = state.sim.time;
  if (mode === "correct") {
    drawCar(ctx, progress(120, 690, 0, 4.2), 330, "#1f78d1", 0, "YOU");
    drawRouteArrow(ctx, 600, 390);
  } else {
    drawCar(ctx, progress(120, 395, 0, 2.5), 390, "#1f78d1", 0, "PARK");
    if (t > 2.5) drawTicket(ctx, 410, 330);
    if (state.sim.citation && t > 3.1) drawPoliceCar(ctx, 690, 430, -0.3);
  }
}

function drawGuideScenario(ctx, sign) {
  drawRoad(ctx, 0, 230, 900, 145, "horizontal");
  drawLaneLine(ctx, 0, 302, 900, 302);
  drawExitRamp(ctx);
  drawMiniSign(ctx, sign, 590, 110, 0.75);
  const mode = simPhase();
  const t = state.sim.time;
  if (mode === "correct") {
    const p = clamp(t / 5.2, 0, 1);
    drawCar(ctx, progress(90, 705, 0, 5.2), 325 - easeInOut(p) * 130, "#1f78d1", -p * 0.5, "YOU");
  } else {
    drawCar(ctx, progress(90, 800, 0, 3), 325, "#1f78d1", 0, "YOU");
    if (t > 2.4) drawConfusedMark(ctx, 690, 220);
    if (state.sim.citation && t > 3.2) drawPoliceCar(ctx, 735, 430, -0.4);
  }
}

function drawWarningScenario(ctx, sign) {
  drawRoad(ctx, 0, 230, 900, 145, "horizontal");
  drawLaneLine(ctx, 0, 302, 900, 302);
  drawMiniSign(ctx, sign, 255, 155, 0.7);
  drawHazard(ctx, sign.visual, 555, 300);
  const mode = simPhase();
  const t = state.sim.time;
  const carX = mode === "correct" ? progress(80, 450, 0, 4.0) : progress(80, 690, 0, 2.8);
  drawCar(ctx, carX, 325, "#1f78d1", 0, mode === "correct" ? "SLOW" : "FAST");
  if (mode === "correct" && t > 1.5) drawBrakeGlow(ctx, carX - 42, 325);
  if (mode === "ignored" && state.sim.incident && t > 2.0) drawImpact(ctx, 555, 310, t);
  if (mode === "ignored" && !state.sim.incident && t > 2.0) drawNearMiss(ctx, 555, 310);
  if (mode === "ignored" && state.sim.citation && t > 3.0) drawPoliceCar(ctx, 710, 420, -0.4);
}

function drawIntersection(ctx) {
  drawRoad(ctx, 0, 205, 900, 150, "horizontal");
  drawRoad(ctx, 375, 0, 150, 540, "vertical");
  drawLaneLine(ctx, 0, 280, 375, 280);
  drawLaneLine(ctx, 525, 280, 900, 280);
  drawLaneLine(ctx, 450, 0, 450, 205);
  drawLaneLine(ctx, 450, 355, 450, 540);
  drawCrosswalk(ctx, 350, 358, 200, 58);
  drawCrosswalk(ctx, 530, 205, 58, 150);
}

function drawRoad(ctx, x, y, w, h, orientation) {
  ctx.fillStyle = "#46535d";
  roundRect(ctx, x, y, w, h, 0, true);
  ctx.fillStyle = "rgba(255,255,255,0.18)";
  if (orientation === "horizontal") {
    ctx.fillRect(x, y + 12, w, 4);
    ctx.fillRect(x, y + h - 16, w, 4);
  } else {
    ctx.fillRect(x + 12, y, 4, h);
    ctx.fillRect(x + w - 16, y, 4, h);
  }
}

function drawLaneLine(ctx, x1, y1, x2, y2) {
  ctx.save();
  ctx.strokeStyle = "#f4d45d";
  ctx.lineWidth = 5;
  ctx.setLineDash([26, 22]);
  ctx.beginPath();
  ctx.moveTo(x1, y1);
  ctx.lineTo(x2, y2);
  ctx.stroke();
  ctx.restore();
}

function drawRamp(ctx) {
  ctx.save();
  ctx.strokeStyle = "#46535d";
  ctx.lineWidth = 96;
  ctx.lineCap = "round";
  ctx.beginPath();
  ctx.moveTo(120, 520);
  ctx.quadraticCurveTo(240, 380, 420, 335);
  ctx.stroke();
  ctx.strokeStyle = "rgba(255,255,255,0.18)";
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.moveTo(95, 520);
  ctx.quadraticCurveTo(230, 365, 420, 300);
  ctx.stroke();
  ctx.restore();
}

function drawExitRamp(ctx) {
  ctx.save();
  ctx.strokeStyle = "#46535d";
  ctx.lineWidth = 82;
  ctx.lineCap = "round";
  ctx.beginPath();
  ctx.moveTo(620, 300);
  ctx.quadraticCurveTo(710, 230, 840, 180);
  ctx.stroke();
  ctx.restore();
}

function drawCurvedRoad(ctx) {
  ctx.save();
  ctx.strokeStyle = "#46535d";
  ctx.lineWidth = 142;
  ctx.lineCap = "round";
  ctx.beginPath();
  ctx.moveTo(80, 395);
  ctx.bezierCurveTo(270, 420, 350, 260, 480, 250);
  ctx.bezierCurveTo(620, 240, 650, 145, 810, 145);
  ctx.stroke();
  ctx.strokeStyle = "#f4d45d";
  ctx.lineWidth = 5;
  ctx.setLineDash([28, 20]);
  ctx.beginPath();
  ctx.moveTo(80, 395);
  ctx.bezierCurveTo(270, 420, 350, 260, 480, 250);
  ctx.bezierCurveTo(620, 240, 650, 145, 810, 145);
  ctx.stroke();
  ctx.restore();
}

function curvePoint(p) {
  const x = 80 + 730 * clamp(p, 0, 1);
  const y = 392 - Math.sin(clamp(p, 0, 1) * Math.PI * 1.2) * 130 - clamp(p - 0.72, 0, 0.28) * 260;
  const angle = -0.1 - Math.sin(clamp(p, 0, 1) * Math.PI) * 0.6;
  if (p > 1) return { x: 810 + (p - 1) * 260, y: 112, angle: -0.2 };
  return { x, y, angle };
}

function drawMedian(ctx, x, y, w, h) {
  ctx.fillStyle = "#d4c17b";
  ctx.fillRect(x, y, w, h);
  ctx.fillStyle = "#537a4a";
  for (let yy = y + 30; yy < h; yy += 70) {
    ctx.beginPath();
    ctx.arc(x + w / 2, yy, 12, 0, Math.PI * 2);
    ctx.fill();
  }
}

function drawStopLine(ctx, x, y, w, angle) {
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(angle);
  ctx.fillStyle = "#ffffff";
  ctx.fillRect(0, 0, w, 8);
  ctx.restore();
}

function drawCrosswalk(ctx, x, y, w, h) {
  ctx.save();
  ctx.fillStyle = "rgba(255,255,255,0.95)";
  const vertical = h > w;
  const stripes = vertical ? Math.floor(h / 20) : Math.floor(w / 20);
  for (let i = 0; i < stripes; i += 1) {
    if (vertical) ctx.fillRect(x, y + i * 22, w, 10);
    else ctx.fillRect(x + i * 22, y, 10, h);
  }
  ctx.restore();
}

function drawCar(ctx, x, y, color, angle, text) {
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(angle);
  ctx.fillStyle = "rgba(0,0,0,0.22)";
  roundRect(ctx, -37, -20, 78, 42, 11, true);
  ctx.translate(0, -3);
  ctx.fillStyle = color;
  roundRect(ctx, -38, -20, 76, 40, 10, true);
  ctx.fillStyle = "#c9e8f2";
  roundRect(ctx, -14, -16, 28, 32, 5, true);
  ctx.fillStyle = "#20252b";
  ctx.fillRect(-30, -24, 14, 6);
  ctx.fillRect(16, -24, 14, 6);
  ctx.fillRect(-30, 18, 14, 6);
  ctx.fillRect(16, 18, 14, 6);
  ctx.fillStyle = "#ffffff";
  ctx.font = "700 10px system-ui";
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillText(text || "", 0, 0);
  ctx.restore();
}

function drawPoliceCar(ctx, x, y, angle) {
  drawCar(ctx, x, y, "#ffffff", angle, "POLICE");
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(angle);
  ctx.fillStyle = "#1f78d1";
  ctx.fillRect(-10, -27, 10, 5);
  ctx.fillStyle = "#d22d2d";
  ctx.fillRect(0, -27, 10, 5);
  ctx.restore();
}

function drawTrain(ctx, x, y) {
  ctx.save();
  ctx.translate(x, y);
  for (let i = 0; i < 4; i += 1) {
    ctx.fillStyle = i === 0 ? "#30465a" : "#8a3232";
    roundRect(ctx, i * 142, 0, 128, 58, 6, true);
    ctx.fillStyle = "#cce8f0";
    ctx.fillRect(i * 142 + 18, 12, 28, 18);
    ctx.fillRect(i * 142 + 55, 12, 28, 18);
    ctx.fillStyle = "#1b252d";
    ctx.beginPath();
    ctx.arc(i * 142 + 32, 61, 9, 0, Math.PI * 2);
    ctx.arc(i * 142 + 96, 61, 9, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.restore();
}

function drawRailroadTracks(ctx) {
  ctx.save();
  ctx.fillStyle = "#5b4b42";
  ctx.fillRect(0, 248, 900, 12);
  ctx.fillRect(0, 310, 900, 12);
  ctx.strokeStyle = "#6e584d";
  ctx.lineWidth = 8;
  for (let x = -20; x < 920; x += 38) {
    ctx.beginPath();
    ctx.moveTo(x, 238);
    ctx.lineTo(x + 26, 332);
    ctx.stroke();
  }
  ctx.restore();
}

function drawGate(ctx, x, y, time, flip = false) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(flip ? -1 : 1, 1);
  ctx.fillStyle = "#333";
  ctx.fillRect(-6, 0, 12, 90);
  ctx.strokeStyle = "#d53030";
  ctx.lineWidth = 8;
  ctx.beginPath();
  ctx.moveTo(0, 10);
  const lowered = state.sim.behavior === "idle" ? 0.4 : clamp(time / 1.2, 0, 1);
  ctx.lineTo(110 * lowered, 12 + 68 * lowered);
  ctx.stroke();
  ctx.restore();
}

function drawPerson(ctx, x, y, color, time) {
  const step = Math.sin(time * 7) * 5;
  ctx.save();
  ctx.strokeStyle = color;
  ctx.fillStyle = color;
  ctx.lineWidth = 5;
  ctx.lineCap = "round";
  ctx.beginPath();
  ctx.arc(x, y - 22, 9, 0, Math.PI * 2);
  ctx.fill();
  ctx.beginPath();
  ctx.moveTo(x, y - 12);
  ctx.lineTo(x, y + 16);
  ctx.moveTo(x, y + 16);
  ctx.lineTo(x - 11, y + 34 + step);
  ctx.moveTo(x, y + 16);
  ctx.lineTo(x + 11, y + 34 - step);
  ctx.moveTo(x, y);
  ctx.lineTo(x - 13, y + 10 - step);
  ctx.moveTo(x, y);
  ctx.lineTo(x + 13, y + 10 + step);
  ctx.stroke();
  ctx.restore();
}

function drawWorker(ctx, x, y) {
  drawPerson(ctx, x, y, "#2e3439", 0);
  ctx.fillStyle = "#f28c28";
  ctx.fillRect(x - 13, y - 14, 26, 20);
  ctx.fillStyle = "#f6c641";
  ctx.beginPath();
  ctx.arc(x, y - 34, 11, Math.PI, 0);
  ctx.fill();
}

function drawSchoolBuilding(ctx) {
  ctx.fillStyle = "#d4874b";
  roundRect(ctx, 635, 70, 170, 110, 8, true);
  ctx.fillStyle = "#f4d7b5";
  ctx.fillRect(660, 100, 26, 26);
  ctx.fillRect(710, 100, 26, 26);
  ctx.fillStyle = "#39566a";
  ctx.fillRect(740, 135, 36, 45);
  ctx.fillStyle = "#ffffff";
  ctx.font = "800 20px system-ui";
  ctx.textAlign = "center";
  ctx.fillText("SCHOOL", 720, 85);
}

function drawNeighborhood(ctx) {
  drawRoad(ctx, 0, 250, 900, 150, "horizontal");
  drawLaneLine(ctx, 0, 325, 900, 325);
  for (let i = 0; i < 3; i += 1) {
    const x = 150 + i * 210;
    ctx.fillStyle = ["#d6815f", "#7aa3b7", "#d7b35e"][i];
    roundRect(ctx, x, 110, 112, 90, 8, true);
    ctx.fillStyle = "#553a2a";
    ctx.beginPath();
    ctx.moveTo(x - 10, 110);
    ctx.lineTo(x + 56, 60);
    ctx.lineTo(x + 122, 110);
    ctx.closePath();
    ctx.fill();
  }
}

function drawCurbScene(ctx) {
  drawRoad(ctx, 0, 260, 900, 145, "horizontal");
  ctx.fillStyle = "#d7d3c6";
  ctx.fillRect(0, 215, 900, 45);
  ctx.fillStyle = "#f6c641";
  ctx.fillRect(0, 258, 900, 7);
  for (let x = 90; x < 820; x += 150) {
    ctx.strokeStyle = "#ffffff";
    ctx.lineWidth = 4;
    ctx.strokeRect(x, 405, 115, 70);
  }
}

function drawConeTaper(ctx, x, y) {
  for (let i = 0; i < 7; i += 1) {
    drawCone(ctx, x + i * 36, y + i * 16);
  }
}

function drawCone(ctx, x, y) {
  ctx.fillStyle = "#e86f22";
  ctx.beginPath();
  ctx.moveTo(x, y - 18);
  ctx.lineTo(x - 14, y + 18);
  ctx.lineTo(x + 14, y + 18);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = "#ffffff";
  ctx.fillRect(x - 9, y + 4, 18, 5);
  ctx.fillStyle = "#3d3d3d";
  ctx.fillRect(x - 18, y + 18, 36, 5);
}

function drawArrowOnRoad(ctx, x, y, angle) {
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(angle);
  ctx.fillStyle = "rgba(255,255,255,0.8)";
  ctx.beginPath();
  ctx.moveTo(0, -50);
  ctx.lineTo(20, -18);
  ctx.lineTo(8, -18);
  ctx.lineTo(8, 45);
  ctx.lineTo(-8, 45);
  ctx.lineTo(-8, -18);
  ctx.lineTo(-20, -18);
  ctx.closePath();
  ctx.fill();
  ctx.restore();
}

function drawLessonOverlay(ctx, sign) {
  ctx.save();
  ctx.fillStyle = "rgba(255,255,255,0.92)";
  roundRect(ctx, 18, 18, 310, 88, 8, true);
  ctx.fillStyle = "#17364b";
  ctx.font = "800 18px system-ui";
  ctx.fillText(sign.name, 36, 46);
  ctx.fillStyle = "#496170";
  ctx.font = "700 13px system-ui";
  wrapText(ctx, sign.driver, 36, 70, 270, 17, 2);
  ctx.restore();
}

function drawMiniSign(ctx, sign, x, y, scale) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(scale, scale);
  if (!drawAssetSignOnCanvas(ctx, sign)) {
    drawSignOnCanvas(ctx, sign);
  }
  ctx.restore();
  ctx.fillStyle = "#626262";
  ctx.fillRect(x + 42 * scale, y + 112 * scale, 8 * scale, 95 * scale);
}

function drawAssetSignOnCanvas(ctx, sign) {
  const image = signAssetImages.get(sign.id);
  if (!image?.complete || !image.naturalWidth || !image.naturalHeight) return false;
  const maxWidth = 110;
  const maxHeight = 110;
  const ratio = Math.min(maxWidth / image.naturalWidth, maxHeight / image.naturalHeight);
  const width = image.naturalWidth * ratio;
  const height = image.naturalHeight * ratio;
  ctx.drawImage(image, (maxWidth - width) / 2, (maxHeight - height) / 2, width, height);
  return true;
}

function drawSignOnCanvas(ctx, sign) {
  const type = sign.visual;
  ctx.save();
  ctx.translate(0, 0);
  if (type === "stop") {
    polygon(ctx, 55, 55, 54, 8, -Math.PI / 8, "#ce2e2e", "#ffffff", 5);
    signText(ctx, ["STOP"], 55, 60, "#ffffff", 28);
  } else if (type === "yield") {
    triangle(ctx, 55, 62, 60, "#cf2e2e", "#ffffff", 5, true);
    triangle(ctx, 55, 65, 42, "#ffffff", null, 0, true);
    signText(ctx, ["YIELD"], 55, 72, "#cf2e2e", 17);
  } else if (type === "doNotEnter") {
    rectSign(ctx, 5, 5, 100, 100, "#cf2e2e", "#ffffff", 4);
    ctx.fillStyle = "#ffffff";
    ctx.fillRect(23, 50, 64, 12);
    signText(ctx, ["DO NOT"], 55, 34, "#ffffff", 15);
    signText(ctx, ["ENTER"], 55, 78, "#ffffff", 18);
  } else if (type === "redRect") {
    rectSign(ctx, 3, 28, 104, 58, "#cf2e2e", "#ffffff", 4);
    signText(ctx, sign.label, 55, 52, "#ffffff", 18);
  } else if (type === "oneWay") {
    rectSign(ctx, 0, 28, 110, 58, "#111111", "#ffffff", 3);
    ctx.fillStyle = "#ffffff";
    ctx.beginPath();
    ctx.moveTo(15, 57);
    ctx.lineTo(70, 57);
    ctx.lineTo(70, 43);
    ctx.lineTo(100, 57);
    ctx.lineTo(70, 75);
    ctx.lineTo(70, 64);
    ctx.lineTo(15, 64);
    ctx.closePath();
    ctx.fill();
    signText(ctx, ["ONE WAY"], 49, 61, "#111111", 11);
  } else if (type === "pedStop") {
    rectSign(ctx, 10, 0, 90, 110, "#ffffff", "#111111", 2);
    ctx.fillStyle = "#c9ef37";
    ctx.fillRect(10, 0, 90, 20);
    signText(ctx, ["STATE LAW"], 55, 12, "#111111", 8);
    polygon(ctx, 55, 43, 22, 8, -Math.PI / 8, "#ce2e2e", "#ffffff", 2);
    signText(ctx, ["STOP"], 55, 48, "#ffffff", 11);
    signText(ctx, ["FOR"], 55, 67, "#111111", 8);
    signText(ctx, ["PEDESTRIANS"], 55, 80, "#111111", 8);
    ctx.fillStyle = "#111111";
    ctx.beginPath();
    ctx.arc(55, 91, 4, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = "#111111";
    ctx.lineWidth = 3;
    ctx.lineCap = "round";
    ctx.beginPath();
    ctx.moveTo(55, 96);
    ctx.lineTo(50, 106);
    ctx.moveTo(55, 96);
    ctx.lineTo(61, 106);
    ctx.stroke();
  } else if (type === "pedYield") {
    rectSign(ctx, 8, 5, 94, 100, "#ffffff", "#111111", 2);
    signText(ctx, ["YIELD", "HERE TO"], 55, 26, "#111111", 9);
    triangle(ctx, 55, 55, 23, "#cf2e2e", "#111111", 1.5, true);
    triangle(ctx, 55, 56, 15, "#ffffff", null, 0, true);
    signText(ctx, ["PEDESTRIANS"], 55, 82, "#111111", 8);
    drawArrow(ctx, 55, 98, Math.PI, "#111111");
  } else if (type === "crossbuck") {
    ctx.translate(55, 55);
    ctx.rotate(Math.PI / 4);
    rectSign(ctx, -64, -11, 128, 22, "#ffffff", "#111111", 2);
    ctx.rotate(-Math.PI / 2);
    rectSign(ctx, -64, -11, 128, 22, "#ffffff", "#111111", 2);
    ctx.rotate(Math.PI / 4);
    signText(ctx, ["RAILROAD"], 0, -5, "#111111", 12);
    signText(ctx, ["CROSSING"], 0, 15, "#111111", 12);
  } else if (type === "railCircle") {
    circleSign(ctx, 55, 55, 52, "#ffd23f", "#111111", 4);
    signText(ctx, ["R", "R"], 55, 47, "#111111", 23);
    ctx.strokeStyle = "#111111";
    ctx.lineWidth = 5;
    ctx.beginPath();
    ctx.moveTo(24, 24);
    ctx.lineTo(86, 86);
    ctx.moveTo(86, 24);
    ctx.lineTo(24, 86);
    ctx.stroke();
  } else if (type === "school") {
    schoolPentagon(ctx, 55, 56, 55);
    drawPeopleIcon(ctx, 55, 61, "#111111");
  } else if (type === "pennant") {
    ctx.fillStyle = "#ffd23f";
    ctx.strokeStyle = "#111111";
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.moveTo(5, 20);
    ctx.lineTo(105, 55);
    ctx.lineTo(5, 90);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    signText(ctx, ["NO", "PASSING", "ZONE"], 40, 56, "#111111", 10);
  } else if (type === "guide") {
    rectSign(ctx, 3, 22, 104, 70, "#1f7b44", "#ffffff", 3);
    signText(ctx, sign.label, 55, 54, "#ffffff", 14);
  } else if (type === "brownGuide") {
    rectSign(ctx, 3, 22, 104, 70, "#7d5735", "#ffffff", 3);
    signText(ctx, sign.label, 55, 54, "#ffffff", 15);
  } else if (type === "service") {
    rectSign(ctx, 10, 10, 90, 90, "#1e70b7", "#ffffff", 3);
    signText(ctx, sign.label, 55, 65, "#ffffff", 52);
  } else if (type === "interstate") {
    shield(ctx, 55, 55);
    signText(ctx, [sign.label[0]], 55, 38, "#ffffff", 14);
    signText(ctx, [sign.label[1]], 55, 68, "#ffffff", 34);
  } else if (type === "work" || type === "flagger") {
    diamondSign(ctx, "#f28c28");
    type === "flagger" ? drawFlaggerIcon(ctx, 55, 60) : signText(ctx, sign.label, 55, 54, "#111111", 13);
  } else if (type === "detour") {
    rectSign(ctx, 4, 25, 102, 62, "#f28c28", "#111111", 3);
    signText(ctx, sign.label, 55, 48, "#111111", 18);
    drawArrow(ctx, 55, 73, 0, "#111111");
  } else if (type === "roadClosed") {
    rectSign(ctx, 1, 24, 108, 62, "#ffffff", "#111111", 4);
    signText(ctx, sign.label, 55, 55, "#111111", 17);
  } else if (type === "schoolSpeed") {
    rectSign(ctx, 16, 0, 78, 110, "#ffffff", "#111111", 2.5);
    ctx.fillStyle = "#c9ef37";
    ctx.fillRect(16, 0, 78, 28);
    signText(ctx, ["SCHOOL"], 55, 17, "#111111", 12);
    signText(ctx, ["SPEED", "LIMIT"], 55, 45, "#111111", 10);
    signText(ctx, ["20"], 55, 67, "#111111", 22);
    signText(ctx, ["WHEN", "FLASHING"], 55, 94, "#111111", 8);
  } else if (type === "speed") {
    rectSign(ctx, 15, 5, 80, 100, "#ffffff", "#111111", 3);
    signText(ctx, sign.label, 55, 36, "#111111", 14);
  } else if (type === "parking" || type === "accessible" || type === "hov") {
    rectSign(ctx, 15, 5, 80, 100, "#ffffff", type === "accessible" ? "#2d8a56" : "#111111", 3);
    if (type === "accessible") {
      signText(ctx, ["RESERVED", "PARKING"], 55, 20, "#2d8a56", 8);
      drawWheelchair(ctx, 55, 61, "#1e70b7");
    }
    else if (type === "hov") {
      signText(ctx, ["HOV", "2+"], 55, 48, "#111111", 21);
      drawDiamondIcon(ctx, 55, 78, "#111111");
    } else {
      signText(ctx, ["NO", "PARKING", "ANY", "TIME"], 55, 33, "#cf2e2e", 12);
    }
  } else if (type.startsWith("no") || type === "onlyLeft" || type === "keepRight") {
    rectSign(ctx, 8, 8, 94, 94, "#ffffff", "#111111", 3);
    drawTurnIcon(ctx, type);
    if (type.startsWith("no")) drawNoSlash(ctx, 55, 52, 45);
    signText(ctx, type === "onlyLeft" ? ["ONLY"] : type === "keepRight" ? ["KEEP", "RIGHT"] : [""], 55, 93, "#111111", 11);
  } else {
    diamondSign(ctx, sign.category === "School" || sign.category === "Pedestrian" ? "#c9ef37" : "#ffd23f");
    drawWarningSymbol(ctx, type, sign.label);
  }
  ctx.restore();
}

function drawWarningSymbol(ctx, type, label) {
  if (type === "pedDiamond") drawPeopleIcon(ctx, 55, 61, "#111111", true);
  else if (type === "bike") drawBikeIcon(ctx, 55, 60);
  else if (type === "signal") drawSignalIcon(ctx, 55, 55);
  else if (type === "stopAhead") {
    polygon(ctx, 55, 52, 27, 8, -Math.PI / 8, "#ce2e2e", "#111111", 2);
    signText(ctx, ["STOP"], 55, 57, "#ffffff", 13);
  } else if (type === "yieldAhead") {
    triangle(ctx, 55, 58, 34, "#cf2e2e", "#111111", 2, true);
    triangle(ctx, 55, 60, 23, "#ffffff", null, 0, true);
  } else if (type === "curveRight") drawCurveArrow(ctx, false);
  else if (type === "turnLeft") drawBentArrow(ctx);
  else if (type === "winding") drawWindingArrow(ctx);
  else if (type === "slippery") drawSkidIcon(ctx);
  else if (type === "hill") drawHillIcon(ctx);
  else if (type === "deer") drawDeerIcon(ctx);
  else if (type === "merge") drawMergeIcon(ctx);
  else if (type === "addedLane") drawAddedLaneIcon(ctx);
  else if (type === "laneEnds") drawLaneEndsIcon(ctx);
  else if (type === "divided") drawDividedIcon(ctx);
  else if (type === "twoWay") drawTwoWayIcon(ctx);
  else if (type === "lowClearance") signText(ctx, ["12 FT", "6 IN"], 55, 55, "#111111", 18);
  else signText(ctx, label, 55, 55, "#111111", 13);
}

function signSvg(sign, size = 160) {
  const assetPath = signAssetPath(sign);
  if (assetPath) {
    return `<img class="sign-img" src="${assetPath}" width="${size}" height="${size}" alt="${escapeHtml(sign.name)} sign" loading="lazy" decoding="async">`;
  }
  return `
    <svg viewBox="0 0 160 160" width="${size}" height="${size}" role="img" aria-label="${escapeHtml(sign.name)} sign">
      ${svgShape(sign)}
    </svg>
  `;
}

function signAssetPath(sign) {
  return SIGN_ASSETS[sign.id] || "";
}

function preloadSignAssets() {
  Object.entries(SIGN_ASSETS).forEach(([id, path]) => {
    const image = new Image();
    image.decoding = "async";
    image.onload = () => renderSimulator();
    image.onerror = () => signAssetImages.delete(id);
    image.src = path;
    signAssetImages.set(id, image);
  });
}

function svgShape(sign) {
  const label = sign.label.map(escapeHtml);
  const lines = (items, x, y, size, color = "#111111", weight = 900) => items.map((line, index) =>
    `<text x="${x}" y="${y + index * size * 1.05}" text-anchor="middle" font-family="Arial, Helvetica, sans-serif" font-size="${size}" font-weight="${weight}" fill="${color}">${line}</text>`
  ).join("");

  if (sign.visual === "stop") {
    return `<polygon points="${octagonPoints(80, 80, 63)}" fill="#ce2e2e" stroke="#fff" stroke-width="8"/><text x="80" y="91" text-anchor="middle" font-family="Arial" font-size="37" font-weight="900" fill="#fff">STOP</text>`;
  }
  if (sign.visual === "yield") {
    return `<polygon points="80,143 12,25 148,25" fill="#cf2e2e"/><polygon points="80,124 31,39 129,39" fill="#fff"/><text x="80" y="80" text-anchor="middle" font-family="Arial" font-size="21" font-weight="900" fill="#cf2e2e">YIELD</text>`;
  }
  if (sign.visual === "doNotEnter") {
    return `<rect x="25" y="25" width="110" height="110" rx="4" fill="#ce2e2e" stroke="#fff" stroke-width="6"/><text x="80" y="63" text-anchor="middle" font-family="Arial" font-size="19" font-weight="900" fill="#fff">DO NOT</text><rect x="48" y="76" width="64" height="15" fill="#fff"/><text x="80" y="116" text-anchor="middle" font-family="Arial" font-size="22" font-weight="900" fill="#fff">ENTER</text>`;
  }
  if (sign.visual === "redRect") {
    return `<rect x="13" y="45" width="134" height="72" rx="4" fill="#ce2e2e" stroke="#fff" stroke-width="5"/>${lines(label, 80, 74, 25, "#fff")}`;
  }
  if (sign.visual === "oneWay") {
    return `<rect x="11" y="45" width="138" height="70" fill="#111" stroke="#fff" stroke-width="4"/><path d="M27 81h67V62l40 28-40 28v-18H27z" fill="#fff"/><text x="64" y="96" text-anchor="middle" font-family="Arial" font-size="19" font-weight="900" fill="#111">ONE WAY</text>`;
  }
  if (sign.visual === "pedStop") {
    return `<rect x="40" y="9" width="80" height="142" rx="3" fill="#fff" stroke="#111" stroke-width="3"/><rect x="40" y="9" width="80" height="28" fill="#c9ef37"/><text x="80" y="28" text-anchor="middle" font-family="Arial" font-size="12" font-weight="900">STATE LAW</text><polygon points="${octagonPoints(80, 61, 28)}" fill="#ce2e2e" stroke="#fff" stroke-width="3"/><text x="80" y="70" text-anchor="middle" font-family="Arial" font-size="15" font-weight="900" fill="#fff">STOP</text><text x="80" y="92" text-anchor="middle" font-family="Arial" font-size="12" font-weight="900">FOR</text><text x="80" y="108" text-anchor="middle" font-family="Arial" font-size="10" font-weight="900">PEDESTRIANS</text><circle cx="80" cy="120" r="4" fill="#111"/><path d="M80 126l-8 18M80 126l9 18" stroke="#111" stroke-width="4" stroke-linecap="round"/><text x="80" y="151" text-anchor="middle" font-family="Arial" font-size="7" font-weight="900">WITHIN CROSSWALK</text>`;
  }
  if (sign.visual === "pedYield") {
    return `<rect x="28" y="18" width="104" height="124" rx="3" fill="#fff" stroke="#111" stroke-width="3"/><text x="80" y="42" text-anchor="middle" font-family="Arial" font-size="15" font-weight="900">YIELD</text><text x="80" y="59" text-anchor="middle" font-family="Arial" font-size="13" font-weight="900">HERE TO</text><polygon points="80,105 45,68 115,68" fill="#cf2e2e" stroke="#111" stroke-width="2"/><polygon points="80,93 58,73 102,73" fill="#fff"/><text x="80" y="122" text-anchor="middle" font-family="Arial" font-size="10" font-weight="900">PEDESTRIANS</text><path d="M80 129v15" stroke="#111" stroke-width="5" stroke-linecap="round"/><path d="M68 137l12 14 12-14z" fill="#111"/>`;
  }
  if (sign.visual === "crossbuck") {
    return `<g transform="translate(80 78) rotate(45)"><rect x="-78" y="-14" width="156" height="28" fill="#fff" stroke="#111" stroke-width="3"/><text x="0" y="7" text-anchor="middle" font-family="Arial" font-size="14" font-weight="900">RAILROAD</text></g><g transform="translate(80 78) rotate(-45)"><rect x="-78" y="-14" width="156" height="28" fill="#fff" stroke="#111" stroke-width="3"/><text x="0" y="7" text-anchor="middle" font-family="Arial" font-size="14" font-weight="900">CROSSING</text></g>`;
  }
  if (sign.visual === "railCircle") {
    return `<circle cx="80" cy="80" r="61" fill="#ffd23f" stroke="#111" stroke-width="6"/><path d="M42 42L118 118M118 42L42 118" stroke="#111" stroke-width="7"/><text x="63" y="78" text-anchor="middle" font-family="Arial" font-size="26" font-weight="900">R</text><text x="97" y="104" text-anchor="middle" font-family="Arial" font-size="26" font-weight="900">R</text>`;
  }
  if (sign.visual === "school") {
    return `<path d="M80 10L143 62L120 145H40L17 62z" fill="#c9ef37" stroke="#111" stroke-width="5"/>${svgPeople(80, 88)}`;
  }
  if (sign.visual === "pennant") {
    return `<path d="M14 32L146 80L14 128z" fill="#ffd23f" stroke="#111" stroke-width="5"/>${lines(label, 58, 72, 14)}`;
  }
  if (sign.visual === "guide") {
    return `<rect x="12" y="36" width="136" height="88" rx="5" fill="#1f7b44" stroke="#fff" stroke-width="5"/>${lines(label, 80, 73, 19, "#fff")}`;
  }
  if (sign.visual === "brownGuide") {
    return `<rect x="12" y="36" width="136" height="88" rx="5" fill="#7d5735" stroke="#fff" stroke-width="5"/>${lines(label, 80, 73, 20, "#fff")}`;
  }
  if (sign.visual === "service") {
    return `<rect x="26" y="26" width="108" height="108" rx="8" fill="#1e70b7" stroke="#fff" stroke-width="5"/><text x="80" y="104" text-anchor="middle" font-family="Arial" font-size="72" font-weight="900" fill="#fff">H</text>`;
  }
  if (sign.visual === "interstate") {
    return `<path d="M40 22h80l10 25c0 47-18 76-50 91-32-15-50-44-50-91z" fill="#1e4f9a" stroke="#fff" stroke-width="5"/><path d="M39 23h82l7 24H32z" fill="#d1282e"/><text x="80" y="44" text-anchor="middle" font-family="Arial" font-size="17" font-weight="900" fill="#fff">I</text><text x="80" y="101" text-anchor="middle" font-family="Arial" font-size="45" font-weight="900" fill="#fff">${label[1]}</text>`;
  }
  if (sign.visual === "work" || sign.visual === "flagger") {
    const icon = sign.visual === "flagger" ? svgFlagger() : lines(label, 80, 63, 17);
    return `<rect x="31" y="31" width="98" height="98" transform="rotate(45 80 80)" fill="#f28c28" stroke="#111" stroke-width="5"/>${icon}`;
  }
  if (sign.visual === "detour") {
    return `<rect x="16" y="42" width="128" height="76" rx="4" fill="#f28c28" stroke="#111" stroke-width="4"/><text x="80" y="78" text-anchor="middle" font-family="Arial" font-size="25" font-weight="900">DETOUR</text><path d="M51 96h45v-13l25 20-25 20v-13H51z" fill="#111"/>`;
  }
  if (sign.visual === "roadClosed") {
    return `<rect x="10" y="43" width="140" height="74" fill="#fff" stroke="#111" stroke-width="5"/>${lines(label, 80, 77, 24)}`;
  }
  if (sign.visual === "schoolSpeed") {
    return `<rect x="36" y="8" width="88" height="144" rx="3" fill="#fff" stroke="#111" stroke-width="4"/><rect x="36" y="8" width="88" height="38" fill="#c9ef37"/><text x="80" y="34" text-anchor="middle" font-family="Arial" font-size="18" font-weight="900">SCHOOL</text><text x="80" y="65" text-anchor="middle" font-family="Arial" font-size="14" font-weight="900">SPEED</text><text x="80" y="80" text-anchor="middle" font-family="Arial" font-size="14" font-weight="900">LIMIT</text><text x="80" y="114" text-anchor="middle" font-family="Arial" font-size="42" font-weight="900">20</text><text x="80" y="136" text-anchor="middle" font-family="Arial" font-size="12" font-weight="900">WHEN FLASHING</text>`;
  }
  if (sign.visual === "speed") {
    return `<rect x="38" y="12" width="84" height="136" rx="3" fill="#fff" stroke="#111" stroke-width="4"/>${lines(label, 80, 48, 20)}`;
  }
  if (sign.visual === "parking") {
    return `<rect x="38" y="14" width="84" height="132" fill="#fff" stroke="#ce2e2e" stroke-width="4"/><text x="80" y="50" text-anchor="middle" font-family="Arial" font-size="18" font-weight="900" fill="#ce2e2e">NO</text><text x="80" y="75" text-anchor="middle" font-family="Arial" font-size="16" font-weight="900" fill="#ce2e2e">PARKING</text><text x="80" y="100" text-anchor="middle" font-family="Arial" font-size="17" font-weight="900" fill="#ce2e2e">ANY</text><text x="80" y="124" text-anchor="middle" font-family="Arial" font-size="17" font-weight="900" fill="#ce2e2e">TIME</text>`;
  }
  if (sign.visual === "accessible") {
    return `<rect x="38" y="14" width="84" height="132" fill="#fff" stroke="#2d8a56" stroke-width="4"/><text x="80" y="35" text-anchor="middle" font-family="Arial" font-size="12" font-weight="900" fill="#2d8a56">RESERVED</text><text x="80" y="51" text-anchor="middle" font-family="Arial" font-size="12" font-weight="900" fill="#2d8a56">PARKING</text><circle cx="72" cy="72" r="9" fill="#1e70b7"/><path d="M73 86h21M73 86l-8 35h28l14 22M65 121l-13 20" fill="none" stroke="#1e70b7" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"/>`;
  }
  if (sign.visual === "hov") {
    return `<rect x="38" y="14" width="84" height="132" fill="#fff" stroke="#111" stroke-width="4"/><text x="80" y="55" text-anchor="middle" font-family="Arial" font-size="28" font-weight="900">HOV</text><text x="80" y="92" text-anchor="middle" font-family="Arial" font-size="32" font-weight="900">2+</text><rect x="68" y="104" width="24" height="24" transform="rotate(45 80 116)" fill="#111"/>`;
  }
  if (sign.visual.startsWith("no") || sign.visual === "onlyLeft" || sign.visual === "keepRight") {
    return `<rect x="24" y="18" width="112" height="124" fill="#fff" stroke="#111" stroke-width="4"/>${svgTurnIcon(sign.visual)}${sign.visual.startsWith("no") ? '<circle cx="80" cy="74" r="48" fill="none" stroke="#ce2e2e" stroke-width="8"/><path d="M48 111L112 39" stroke="#ce2e2e" stroke-width="9"/>' : ""}<text x="80" y="132" text-anchor="middle" font-family="Arial" font-size="16" font-weight="900">${sign.visual === "onlyLeft" ? "ONLY" : sign.visual === "keepRight" ? "KEEP RIGHT" : ""}</text>`;
  }
  return `<rect x="31" y="31" width="98" height="98" transform="rotate(45 80 80)" fill="${sign.category === "School" || sign.category === "Pedestrian" ? "#c9ef37" : "#ffd23f"}" stroke="#111" stroke-width="5"/>${svgWarningIcon(sign.visual, label)}`;
}

function svgWarningIcon(type, label) {
  if (type === "pedDiamond") return svgPeople(80, 88);
  if (type === "bike") return `<circle cx="55" cy="100" r="18" fill="none" stroke="#111" stroke-width="5"/><circle cx="106" cy="100" r="18" fill="none" stroke="#111" stroke-width="5"/><path d="M55 100l20-35h18l13 35M75 65l15 35H55m35-35l16 0" fill="none" stroke="#111" stroke-width="5" stroke-linecap="round"/><circle cx="87" cy="47" r="7" fill="#111"/><path d="M86 56l-12 22" stroke="#111" stroke-width="5" stroke-linecap="round"/>`;
  if (type === "signal") return `<rect x="61" y="37" width="38" height="84" rx="10" fill="#111"/><circle cx="80" cy="58" r="10" fill="#d5332f"/><circle cx="80" cy="80" r="10" fill="#f0c33a"/><circle cx="80" cy="102" r="10" fill="#2d9855"/>`;
  if (type === "stopAhead") return `<polygon points="${octagonPoints(80, 77, 34)}" fill="#ce2e2e" stroke="#111" stroke-width="3"/><text x="80" y="87" text-anchor="middle" font-family="Arial" font-size="15" font-weight="900" fill="#fff">STOP</text>`;
  if (type === "yieldAhead") return `<polygon points="80,114 42,49 118,49" fill="#cf2e2e" stroke="#111" stroke-width="3"/><polygon points="80,99 56,58 104,58" fill="#fff"/>`;
  if (type === "curveRight") return `<path d="M67 119V72c0-22 20-37 42-37" fill="none" stroke="#111" stroke-width="11" stroke-linecap="round"/><path d="M103 18l31 18-31 18z" fill="#111"/>`;
  if (type === "turnLeft") return `<path d="M94 120V68H62" fill="none" stroke="#111" stroke-width="11" stroke-linecap="round" stroke-linejoin="round"/><path d="M64 45L34 68l30 23z" fill="#111"/>`;
  if (type === "winding") return `<path d="M72 123c-26-39 37-38 12-72-10-14-6-26 16-33" fill="none" stroke="#111" stroke-width="10" stroke-linecap="round"/><path d="M99 17l29 10-23 22z" fill="#111"/>`;
  if (type === "slippery") return `<path d="M44 105c30-20 45 20 72 0M43 124c30-20 45 20 72 0" fill="none" stroke="#111" stroke-width="5" stroke-linecap="round"/><path d="M52 63l48-15 11 25-48 15z" fill="#111"/><circle cx="62" cy="91" r="8" fill="#111"/><circle cx="105" cy="78" r="8" fill="#111"/>`;
  if (type === "hill") return `<path d="M33 112h94L33 58z" fill="none" stroke="#111" stroke-width="8"/><rect x="70" y="63" width="45" height="22" rx="4" fill="#111" transform="rotate(27 92 74)"/>`;
  if (type === "deer") return `<path d="M51 107l19-52 36 19 17 37M70 55l-8-27M70 55l18-25M105 74l20-14M80 85l-8 37M100 91l-2 34" fill="none" stroke="#111" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/><circle cx="116" cy="61" r="9" fill="#111"/>`;
  if (type === "merge") return `<path d="M70 123V37M103 123c0-42-33-37-33-75" fill="none" stroke="#111" stroke-width="9" stroke-linecap="round"/><path d="M70 25l-18 25h36z" fill="#111"/>`;
  if (type === "addedLane") return `<path d="M62 125V36M102 125V73c0-23-18-36-40-36" fill="none" stroke="#111" stroke-width="8" stroke-linecap="round"/><path d="M62 24L44 49h36z" fill="#111"/>`;
  if (type === "laneEnds") return `<path d="M58 125V35M110 125C84 100 82 67 102 35" fill="none" stroke="#111" stroke-width="8" stroke-linecap="round"/>`;
  if (type === "divided") return `<path d="M68 125V80c0-23-14-33-29-42M92 125V80c0-23 14-33 29-42" fill="none" stroke="#111" stroke-width="8" stroke-linecap="round"/><rect x="70" y="55" width="20" height="42" rx="8" fill="#111"/>`;
  if (type === "twoWay") return `<path d="M62 123V43M98 37v80" stroke="#111" stroke-width="10" stroke-linecap="round"/><path d="M62 25L43 53h38zM98 135l19-28H79z" fill="#111"/>`;
  if (type === "lowClearance") return `<text x="80" y="78" text-anchor="middle" font-family="Arial" font-size="28" font-weight="900">12 FT</text><text x="80" y="106" text-anchor="middle" font-family="Arial" font-size="22" font-weight="900">6 IN</text>`;
  return `<text x="80" y="77" text-anchor="middle" font-family="Arial" font-size="17" font-weight="900">${label[0] || ""}</text>`;
}

function chooseQuizSign() {
  const pool = signs.filter((sign) => sign.category !== "Guide" || Math.random() > 0.45);
  const sign = pool[Math.floor(Math.random() * pool.length)];
  const distractors = shuffle(signs.filter((item) => item.id !== sign.id)).slice(0, 3);
  state.quiz = {
    signId: sign.id,
    answered: false,
    feedback: "",
    choices: shuffle([sign, ...distractors]).map((item) => ({
      id: item.id,
      text: item.driver
    }))
  };
}

function renderQuiz() {
  const sign = signs.find((item) => item.id === state.quiz.signId) || signs[0];
  els.quizSign.innerHTML = signSvg(sign, 210);
  els.quizQuestion.textContent = `What should a driver do when seeing this ${sign.name} sign?`;
  els.quizOptions.innerHTML = state.quiz.choices.map((choice) => {
    let className = "quiz-option";
    if (state.quiz.answered && choice.id === sign.id) className += " correct";
    else if (state.quiz.answered && choice.id !== sign.id) className += " muted";
    return `<button class="${className}" data-choice="${choice.id}">${escapeHtml(choice.text)}</button>`;
  }).join("");
  els.quizFeedback.textContent = state.quiz.feedback;
}

function answerQuiz(choiceId) {
  const sign = signs.find((item) => item.id === state.quiz.signId) || signs[0];
  state.quiz.answered = true;
  state.quiz.feedback = choiceId === sign.id
    ? `Correct. Recognition clue: ${sign.recognition}`
    : `Not quite. For ${sign.name}: ${sign.driver}`;
  renderQuiz();
}

function drawHazard(ctx, visual, x, y) {
  if (visual === "deer") {
    ctx.fillStyle = "#8b5a2b";
    ctx.fillRect(x - 8, y - 28, 35, 18);
    ctx.fillRect(x + 23, y - 40, 14, 14);
    ctx.fillRect(x - 4, y - 10, 5, 26);
    ctx.fillRect(x + 20, y - 10, 5, 26);
  } else if (visual === "hill") {
    ctx.fillStyle = "#6b704e";
    ctx.beginPath();
    ctx.moveTo(x - 80, y + 45);
    ctx.lineTo(x + 60, y - 30);
    ctx.lineTo(x + 100, y + 45);
    ctx.closePath();
    ctx.fill();
  } else {
    drawCone(ctx, x, y);
    drawCone(ctx, x + 45, y + 18);
  }
}

function drawImpact(ctx, x, y, t) {
  const pulse = 1 + Math.sin(t * 14) * 0.12;
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(pulse, pulse);
  ctx.fillStyle = "rgba(207, 46, 46, 0.9)";
  star(ctx, 0, 0, 50, 22, 12);
  ctx.fillStyle = "#ffffff";
  ctx.font = "900 16px system-ui";
  ctx.textAlign = "center";
  ctx.fillText("CRASH", 0, 5);
  ctx.restore();
}

function drawNearMiss(ctx, x, y) {
  ctx.save();
  ctx.strokeStyle = "#f6c641";
  ctx.lineWidth = 6;
  ctx.setLineDash([10, 8]);
  ctx.beginPath();
  ctx.arc(x, y, 42, 0, Math.PI * 2);
  ctx.stroke();
  ctx.fillStyle = "#17364b";
  ctx.font = "900 15px system-ui";
  ctx.textAlign = "center";
  ctx.fillText("NEAR MISS", x, y - 52);
  ctx.restore();
}

function drawBrakeGlow(ctx, x, y) {
  ctx.save();
  ctx.fillStyle = "rgba(210, 45, 45, 0.35)";
  ctx.beginPath();
  ctx.ellipse(x, y, 34, 18, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}

function drawSpeedBadge(ctx, speed, x, y) {
  ctx.save();
  ctx.fillStyle = "#ffffff";
  ctx.strokeStyle = "#17364b";
  ctx.lineWidth = 4;
  roundRect(ctx, x, y, 108, 72, 8, true, true);
  ctx.fillStyle = speed > 40 ? "#c9342c" : "#2d8a56";
  ctx.font = "900 34px system-ui";
  ctx.textAlign = "center";
  ctx.fillText(String(speed), x + 54, y + 42);
  ctx.fillStyle = "#48606f";
  ctx.font = "800 12px system-ui";
  ctx.fillText("MPH", x + 54, y + 61);
  ctx.restore();
}

function drawRouteArrow(ctx, x, y) {
  ctx.save();
  ctx.strokeStyle = "#2d8a56";
  ctx.lineWidth = 6;
  ctx.setLineDash([12, 8]);
  ctx.beginPath();
  ctx.moveTo(x - 100, y);
  ctx.quadraticCurveTo(x, y + 50, x + 120, y);
  ctx.stroke();
  ctx.restore();
}

function drawTicket(ctx, x, y) {
  ctx.save();
  ctx.fillStyle = "#fff2aa";
  ctx.strokeStyle = "#876d19";
  ctx.lineWidth = 2;
  roundRect(ctx, x, y, 72, 44, 5, true, true);
  ctx.fillStyle = "#4b3f16";
  ctx.font = "900 13px system-ui";
  ctx.textAlign = "center";
  ctx.fillText("TICKET", x + 36, y + 27);
  ctx.restore();
}

function drawConfusedMark(ctx, x, y) {
  ctx.save();
  ctx.fillStyle = "#ffffff";
  ctx.strokeStyle = "#17364b";
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.arc(x, y, 32, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();
  ctx.fillStyle = "#17364b";
  ctx.font = "900 36px system-ui";
  ctx.textAlign = "center";
  ctx.fillText("?", x, y + 12);
  ctx.restore();
}

function drawUturnGhost(ctx, x, y) {
  ctx.save();
  ctx.strokeStyle = "#2d8a56";
  ctx.lineWidth = 6;
  ctx.setLineDash([10, 8]);
  ctx.beginPath();
  ctx.arc(x - 60, y, 45, Math.PI * 0.4, Math.PI * 1.6);
  ctx.stroke();
  ctx.restore();
}

function signText(ctx, lines, x, y, color, size) {
  ctx.fillStyle = color;
  ctx.font = `900 ${size}px Arial`;
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  const offset = (lines.length - 1) * size * 0.56;
  lines.forEach((line, index) => {
    ctx.fillText(line, x, y - offset + index * size * 1.12);
  });
}

function rectSign(ctx, x, y, w, h, fill, stroke, lineWidth) {
  ctx.fillStyle = fill;
  ctx.strokeStyle = stroke;
  ctx.lineWidth = lineWidth;
  ctx.fillRect(x, y, w, h);
  if (stroke) ctx.strokeRect(x, y, w, h);
}

function diamondSign(ctx, fill) {
  ctx.save();
  ctx.translate(55, 55);
  ctx.rotate(Math.PI / 4);
  rectSign(ctx, -42, -42, 84, 84, fill, "#111111", 4);
  ctx.restore();
}

function schoolPentagon(ctx, x, y, r) {
  ctx.fillStyle = "#c9ef37";
  ctx.strokeStyle = "#111111";
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.moveTo(x, y - r);
  ctx.lineTo(x + r * 0.95, y - r * 0.1);
  ctx.lineTo(x + r * 0.6, y + r);
  ctx.lineTo(x - r * 0.6, y + r);
  ctx.lineTo(x - r * 0.95, y - r * 0.1);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();
}

function triangle(ctx, x, y, r, fill, stroke, lineWidth, down = false) {
  ctx.fillStyle = fill;
  ctx.strokeStyle = stroke || fill;
  ctx.lineWidth = lineWidth;
  ctx.beginPath();
  if (down) {
    ctx.moveTo(x, y + r);
    ctx.lineTo(x - r, y - r * 0.75);
    ctx.lineTo(x + r, y - r * 0.75);
  } else {
    ctx.moveTo(x, y - r);
    ctx.lineTo(x - r, y + r * 0.75);
    ctx.lineTo(x + r, y + r * 0.75);
  }
  ctx.closePath();
  ctx.fill();
  if (stroke) ctx.stroke();
}

function polygon(ctx, x, y, r, sides, rotation, fill, stroke, lineWidth) {
  ctx.fillStyle = fill;
  ctx.strokeStyle = stroke;
  ctx.lineWidth = lineWidth;
  ctx.beginPath();
  for (let i = 0; i < sides; i += 1) {
    const a = rotation + i * Math.PI * 2 / sides;
    const px = x + Math.cos(a) * r;
    const py = y + Math.sin(a) * r;
    if (i === 0) ctx.moveTo(px, py);
    else ctx.lineTo(px, py);
  }
  ctx.closePath();
  ctx.fill();
  if (stroke) ctx.stroke();
}

function circleSign(ctx, x, y, r, fill, stroke, lineWidth) {
  ctx.fillStyle = fill;
  ctx.strokeStyle = stroke;
  ctx.lineWidth = lineWidth;
  ctx.beginPath();
  ctx.arc(x, y, r, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();
}

function drawPeopleIcon(ctx, x, y, color) {
  ctx.strokeStyle = color;
  ctx.fillStyle = color;
  ctx.lineWidth = 5;
  ctx.lineCap = "round";
  ctx.beginPath();
  ctx.arc(x - 12, y - 22, 7, 0, Math.PI * 2);
  ctx.arc(x + 14, y - 18, 7, 0, Math.PI * 2);
  ctx.fill();
  ctx.beginPath();
  ctx.moveTo(x - 12, y - 14);
  ctx.lineTo(x - 2, y + 18);
  ctx.lineTo(x - 20, y + 38);
  ctx.moveTo(x - 2, y + 18);
  ctx.lineTo(x + 12, y + 36);
  ctx.moveTo(x + 14, y - 10);
  ctx.lineTo(x + 6, y + 22);
  ctx.lineTo(x + 24, y + 38);
  ctx.stroke();
}

function drawWheelchair(ctx, x, y, color) {
  ctx.strokeStyle = color;
  ctx.fillStyle = color;
  ctx.lineWidth = 7;
  ctx.lineCap = "round";
  ctx.beginPath();
  ctx.arc(x - 8, y - 22, 7, 0, Math.PI * 2);
  ctx.fill();
  ctx.beginPath();
  ctx.moveTo(x - 7, y - 10);
  ctx.lineTo(x + 10, y - 5);
  ctx.lineTo(x + 21, y + 22);
  ctx.moveTo(x - 6, y);
  ctx.lineTo(x - 14, y + 28);
  ctx.lineTo(x + 14, y + 28);
  ctx.stroke();
}

function drawTurnIcon(ctx, type) {
  ctx.save();
  ctx.strokeStyle = "#111";
  ctx.fillStyle = "#111";
  ctx.lineWidth = 9;
  ctx.lineCap = "round";
  ctx.lineJoin = "round";
  if (type === "noRight") {
    ctx.beginPath();
    ctx.moveTo(42, 75);
    ctx.lineTo(74, 75);
    ctx.lineTo(74, 48);
    ctx.stroke();
    drawArrow(ctx, 75, 48, -Math.PI / 2, "#111");
  } else if (type === "noUTurn") {
    ctx.beginPath();
    ctx.arc(65, 67, 25, Math.PI * 1.2, Math.PI * 0.05);
    ctx.stroke();
    drawArrow(ctx, 90, 68, Math.PI / 2, "#111");
  } else if (type === "keepRight") {
    ctx.beginPath();
    ctx.moveTo(38, 86);
    ctx.lineTo(73, 48);
    ctx.lineTo(73, 25);
    ctx.stroke();
    drawArrow(ctx, 73, 25, -Math.PI / 2, "#111");
  } else {
    ctx.beginPath();
    ctx.moveTo(78, 95);
    ctx.lineTo(78, 60);
    ctx.lineTo(52, 60);
    ctx.stroke();
    drawArrow(ctx, 52, 60, Math.PI, "#111");
  }
  ctx.restore();
}

function drawNoSlash(ctx, x, y, r) {
  ctx.strokeStyle = "#ce2e2e";
  ctx.lineWidth = 7;
  ctx.beginPath();
  ctx.arc(x, y, r, 0, Math.PI * 2);
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(x - r * 0.7, y + r * 0.7);
  ctx.lineTo(x + r * 0.7, y - r * 0.7);
  ctx.stroke();
}

function drawArrow(ctx, x, y, angle, color) {
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(angle);
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.moveTo(0, -15);
  ctx.lineTo(17, 15);
  ctx.lineTo(0, 7);
  ctx.lineTo(-17, 15);
  ctx.closePath();
  ctx.fill();
  ctx.restore();
}

function drawDiamondIcon(ctx, x, y, color) {
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(Math.PI / 4);
  ctx.fillStyle = color;
  ctx.fillRect(-10, -10, 20, 20);
  ctx.restore();
}

function drawBikeIcon(ctx, x, y) {
  ctx.strokeStyle = "#111";
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.arc(x - 18, y + 25, 16, 0, Math.PI * 2);
  ctx.arc(x + 28, y + 25, 16, 0, Math.PI * 2);
  ctx.moveTo(x - 18, y + 25);
  ctx.lineTo(x, y - 5);
  ctx.lineTo(x + 28, y + 25);
  ctx.lineTo(x - 2, y + 25);
  ctx.stroke();
  ctx.fillStyle = "#111";
  ctx.beginPath();
  ctx.arc(x + 2, y - 25, 7, 0, Math.PI * 2);
  ctx.fill();
}

function drawSignalIcon(ctx, x, y) {
  ctx.fillStyle = "#111";
  roundRect(ctx, x - 17, y - 36, 34, 76, 8, true);
  ["#d5332f", "#f0c33a", "#2d9855"].forEach((color, index) => {
    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.arc(x, y - 20 + index * 24, 8, 0, Math.PI * 2);
    ctx.fill();
  });
}

function drawCurveArrow(ctx) {
  ctx.strokeStyle = "#111";
  ctx.lineWidth = 8;
  ctx.lineCap = "round";
  ctx.beginPath();
  ctx.moveTo(47, 95);
  ctx.quadraticCurveTo(52, 40, 88, 35);
  ctx.stroke();
  drawArrow(ctx, 88, 35, Math.PI / 2, "#111");
}

function drawBentArrow(ctx) {
  ctx.strokeStyle = "#111";
  ctx.lineWidth = 8;
  ctx.lineCap = "round";
  ctx.lineJoin = "round";
  ctx.beginPath();
  ctx.moveTo(76, 98);
  ctx.lineTo(76, 62);
  ctx.lineTo(45, 62);
  ctx.stroke();
  drawArrow(ctx, 45, 62, Math.PI, "#111");
}

function drawWindingArrow(ctx) {
  ctx.strokeStyle = "#111";
  ctx.lineWidth = 7;
  ctx.lineCap = "round";
  ctx.beginPath();
  ctx.moveTo(50, 100);
  ctx.bezierCurveTo(95, 80, 25, 57, 75, 35);
  ctx.stroke();
  drawArrow(ctx, 75, 35, Math.PI / 2, "#111");
}

function drawSkidIcon(ctx) {
  ctx.strokeStyle = "#111";
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.moveTo(26, 86);
  ctx.bezierCurveTo(45, 70, 62, 100, 78, 85);
  ctx.moveTo(28, 102);
  ctx.bezierCurveTo(48, 86, 64, 116, 84, 101);
  ctx.stroke();
  ctx.fillStyle = "#111";
  ctx.fillRect(45, 45, 46, 22);
  ctx.beginPath();
  ctx.arc(52, 70, 7, 0, Math.PI * 2);
  ctx.arc(86, 70, 7, 0, Math.PI * 2);
  ctx.fill();
}

function drawHillIcon(ctx) {
  ctx.strokeStyle = "#111";
  ctx.lineWidth = 6;
  ctx.beginPath();
  ctx.moveTo(22, 96);
  ctx.lineTo(96, 55);
  ctx.stroke();
  ctx.fillStyle = "#111";
  ctx.save();
  ctx.translate(66, 58);
  ctx.rotate(0.45);
  roundRect(ctx, -20, -10, 40, 20, 4, true);
  ctx.restore();
}

function drawDeerIcon(ctx) {
  ctx.strokeStyle = "#111";
  ctx.lineWidth = 5;
  ctx.lineCap = "round";
  ctx.beginPath();
  ctx.moveTo(38, 94);
  ctx.lineTo(58, 45);
  ctx.lineTo(92, 66);
  ctx.lineTo(105, 96);
  ctx.moveTo(58, 45);
  ctx.lineTo(50, 22);
  ctx.moveTo(58, 45);
  ctx.lineTo(75, 24);
  ctx.stroke();
  ctx.fillStyle = "#111";
  ctx.beginPath();
  ctx.arc(102, 56, 7, 0, Math.PI * 2);
  ctx.fill();
}

function drawMergeIcon(ctx) {
  ctx.strokeStyle = "#111";
  ctx.lineWidth = 8;
  ctx.lineCap = "round";
  ctx.beginPath();
  ctx.moveTo(53, 100);
  ctx.lineTo(53, 30);
  ctx.moveTo(88, 100);
  ctx.bezierCurveTo(88, 70, 55, 72, 55, 35);
  ctx.stroke();
  drawArrow(ctx, 53, 30, 0, "#111");
}

function drawAddedLaneIcon(ctx) {
  ctx.strokeStyle = "#111";
  ctx.lineWidth = 7;
  ctx.beginPath();
  ctx.moveTo(42, 100);
  ctx.lineTo(42, 30);
  ctx.moveTo(82, 100);
  ctx.lineTo(82, 63);
  ctx.bezierCurveTo(82, 42, 58, 33, 42, 32);
  ctx.stroke();
}

function drawLaneEndsIcon(ctx) {
  ctx.strokeStyle = "#111";
  ctx.lineWidth = 7;
  ctx.beginPath();
  ctx.moveTo(44, 100);
  ctx.lineTo(44, 30);
  ctx.moveTo(92, 100);
  ctx.bezierCurveTo(64, 75, 66, 50, 86, 30);
  ctx.stroke();
}

function drawDividedIcon(ctx) {
  ctx.strokeStyle = "#111";
  ctx.lineWidth = 7;
  ctx.beginPath();
  ctx.moveTo(45, 100);
  ctx.bezierCurveTo(45, 78, 35, 58, 25, 38);
  ctx.moveTo(85, 100);
  ctx.bezierCurveTo(85, 78, 95, 58, 105, 38);
  ctx.stroke();
  ctx.fillStyle = "#111";
  roundRect(ctx, 57, 50, 18, 42, 8, true);
}

function drawTwoWayIcon(ctx) {
  ctx.strokeStyle = "#111";
  ctx.lineWidth = 8;
  ctx.beginPath();
  ctx.moveTo(48, 100);
  ctx.lineTo(48, 28);
  ctx.moveTo(82, 28);
  ctx.lineTo(82, 100);
  ctx.stroke();
  drawArrow(ctx, 48, 28, 0, "#111");
  drawArrow(ctx, 82, 100, Math.PI, "#111");
}

function drawFlaggerIcon(ctx, x, y) {
  ctx.strokeStyle = "#111";
  ctx.fillStyle = "#111";
  ctx.lineWidth = 5;
  ctx.lineCap = "round";
  ctx.beginPath();
  ctx.arc(x, y - 24, 7, 0, Math.PI * 2);
  ctx.fill();
  ctx.beginPath();
  ctx.moveTo(x, y - 15);
  ctx.lineTo(x, y + 15);
  ctx.moveTo(x, y - 5);
  ctx.lineTo(x + 26, y - 25);
  ctx.moveTo(x, y + 15);
  ctx.lineTo(x - 12, y + 38);
  ctx.moveTo(x, y + 15);
  ctx.lineTo(x + 16, y + 38);
  ctx.stroke();
  ctx.fillStyle = "#111";
  ctx.fillRect(x + 25, y - 42, 22, 14);
}

function svgTurnIcon(type) {
  if (type === "noRight") {
    return `<path d="M52 88h35V56" fill="none" stroke="#111" stroke-width="11" stroke-linecap="round" stroke-linejoin="round"/><path d="M87 36l23 30H64z" fill="#111" transform="rotate(90 87 56)"/>`;
  }
  if (type === "noUTurn") {
    return `<path d="M55 96V72c0-27 48-27 48 0v19" fill="none" stroke="#111" stroke-width="11" stroke-linecap="round"/><path d="M103 111l-22-30h44z" fill="#111"/>`;
  }
  if (type === "keepRight") {
    return `<path d="M55 98L92 58V35" fill="none" stroke="#111" stroke-width="11" stroke-linecap="round"/><path d="M92 20l-22 30h44z" fill="#111"/>`;
  }
  return `<path d="M94 98V67H62" fill="none" stroke="#111" stroke-width="11" stroke-linecap="round" stroke-linejoin="round"/><path d="M42 67l30-23v46z" fill="#111"/>`;
}

function svgPeople(x, y) {
  return `<g stroke="#111" stroke-width="7" stroke-linecap="round" fill="none"><circle cx="${x - 15}" cy="${y - 37}" r="8" fill="#111" stroke="none"/><circle cx="${x + 15}" cy="${y - 31}" r="8" fill="#111" stroke="none"/><path d="M${x - 15} ${y - 26}l9 32-18 23M${x - 6} ${y + 6}l17 21M${x + 15} ${y - 20}l-9 34 22 21"/></g>`;
}

function svgFlagger() {
  return `<g stroke="#111" stroke-width="7" stroke-linecap="round" fill="none"><circle cx="76" cy="52" r="8" fill="#111" stroke="none"/><path d="M76 63v38M76 77l35-24M76 101l-18 29M76 101l24 29"/></g><rect x="111" y="35" width="26" height="17" fill="#111"/>`;
}

function shield(ctx, x, y) {
  ctx.fillStyle = "#1e4f9a";
  ctx.strokeStyle = "#ffffff";
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.moveTo(x - 38, y - 42);
  ctx.lineTo(x + 38, y - 42);
  ctx.lineTo(x + 45, y - 18);
  ctx.quadraticCurveTo(x + 38, y + 38, x, y + 58);
  ctx.quadraticCurveTo(x - 38, y + 38, x - 45, y - 18);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();
  ctx.fillStyle = "#d1282e";
  ctx.beginPath();
  ctx.moveTo(x - 37, y - 42);
  ctx.lineTo(x + 37, y - 42);
  ctx.lineTo(x + 42, y - 18);
  ctx.lineTo(x - 42, y - 18);
  ctx.closePath();
  ctx.fill();
}

function octagonPoints(cx, cy, r) {
  const points = [];
  for (let i = 0; i < 8; i += 1) {
    const a = -Math.PI / 8 + i * Math.PI * 2 / 8;
    points.push(`${cx + Math.cos(a) * r},${cy + Math.sin(a) * r}`);
  }
  return points.join(" ");
}

function roundRect(ctx, x, y, w, h, r, fill, stroke = false) {
  const radius = Math.min(r, w / 2, h / 2);
  ctx.beginPath();
  ctx.moveTo(x + radius, y);
  ctx.arcTo(x + w, y, x + w, y + h, radius);
  ctx.arcTo(x + w, y + h, x, y + h, radius);
  ctx.arcTo(x, y + h, x, y, radius);
  ctx.arcTo(x, y, x + w, y, radius);
  ctx.closePath();
  if (fill) ctx.fill();
  if (stroke) ctx.stroke();
}

function star(ctx, x, y, outer, inner, points) {
  ctx.beginPath();
  for (let i = 0; i < points * 2; i += 1) {
    const radius = i % 2 === 0 ? outer : inner;
    const angle = -Math.PI / 2 + i * Math.PI / points;
    const px = x + Math.cos(angle) * radius;
    const py = y + Math.sin(angle) * radius;
    if (i === 0) ctx.moveTo(px, py);
    else ctx.lineTo(px, py);
  }
  ctx.closePath();
  ctx.fill();
}

function drawCloud(ctx, x, y, scale) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(scale, scale);
  ctx.fillStyle = "rgba(255,255,255,0.8)";
  ctx.beginPath();
  ctx.arc(0, 12, 18, 0, Math.PI * 2);
  ctx.arc(22, 8, 26, 0, Math.PI * 2);
  ctx.arc(52, 14, 18, 0, Math.PI * 2);
  ctx.fillRect(-5, 14, 62, 20);
  ctx.fill();
  ctx.restore();
}

function drawTrees(ctx) {
  for (let i = 0; i < 9; i += 1) {
    const x = 40 + i * 98;
    const y = 128 + (i % 3) * 16;
    ctx.fillStyle = "#6b4c2d";
    ctx.fillRect(x, y + 40, 10, 35);
    ctx.fillStyle = i % 2 ? "#3d7b49" : "#2e6e5b";
    ctx.beginPath();
    ctx.arc(x + 5, y + 34, 24, 0, Math.PI * 2);
    ctx.fill();
  }
}

function wrapText(ctx, text, x, y, maxWidth, lineHeight, maxLines) {
  const words = text.split(" ");
  let line = "";
  let lineCount = 0;
  for (let i = 0; i < words.length; i += 1) {
    const testLine = `${line}${words[i]} `;
    if (ctx.measureText(testLine).width > maxWidth && i > 0) {
      ctx.fillText(line.trim(), x, y + lineCount * lineHeight);
      line = `${words[i]} `;
      lineCount += 1;
      if (lineCount >= maxLines) return;
    } else {
      line = testLine;
    }
  }
  ctx.fillText(line.trim(), x, y + lineCount * lineHeight);
}

function clamp(value, min, max) {
  return Math.max(min, Math.min(max, value));
}

function easeInOut(value) {
  return value < 0.5 ? 2 * value * value : 1 - Math.pow(-2 * value + 2, 2) / 2;
}

function shuffle(items) {
  return [...items].sort(() => Math.random() - 0.5);
}

function escapeHtml(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}

init();
