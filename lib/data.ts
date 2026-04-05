export interface DisasterModule {
  id: string
  name: string
  icon: string
  color: string
  description: string
  safetySteps: string[]
  videoId: string
  videoTitle: string
}

export interface QuizQuestion {
  id: number
  question: string
  options: string[]
  correctAnswer: number
  disasterId: string
}

export const disasterModules: DisasterModule[] = [
  {
    id: "flood",
    name: "Flood",
    icon: "Waves",
    color: "from-blue-500 to-cyan-500",
    description:
      "Floods are one of the most common natural disasters, occurring when water overflows onto normally dry land. They can be caused by heavy rainfall, storm surges, or dam failures.",
    safetySteps: [
      "Move to higher ground immediately if flooding is imminent",
      "Never walk, swim, or drive through flood waters",
      "Stay off bridges over fast-moving water",
      "Disconnect electrical appliances if safe to do so",
      "Store important documents in waterproof containers",
      "Have an emergency kit with food, water, and medications ready",
    ],
    videoId: "43M5mZuzHF8",
    videoTitle: "Flood Safety Tips",
  },
  {
    id: "earthquake",
    name: "Earthquake",
    icon: "Activity",
    color: "from-amber-500 to-orange-500",
    description:
      "Earthquakes occur when there is a sudden release of energy in the Earth's crust, creating seismic waves. They can cause buildings to collapse and trigger landslides or tsunamis.",
    safetySteps: [
      "Drop, Cover, and Hold On during shaking",
      "Stay away from windows, outside walls, and heavy objects",
      "If outdoors, move to an open area away from buildings",
      "If in a vehicle, stop safely and stay inside",
      "After shaking stops, check for injuries and damage",
      "Be prepared for aftershocks",
    ],
    videoId: "BLEPakj1YTY",
    videoTitle: "Earthquake Safety Guide",
  },
  {
    id: "fire",
    name: "Fire",
    icon: "Flame",
    color: "from-red-500 to-orange-500",
    description:
      "Fires can spread rapidly and cause devastating damage. Whether wildfires or building fires, understanding fire safety is crucial for survival and prevention.",
    safetySteps: [
      "Install and maintain smoke detectors in your home",
      "Create and practice a fire escape plan with your family",
      "Keep fire extinguishers accessible and know how to use them",
      "Never leave cooking unattended",
      "If caught in fire, stay low to avoid smoke inhalation",
      "Stop, Drop, and Roll if your clothes catch fire",
    ],
    videoId: "bO_Lq5CUlDY",
    videoTitle: "Fire Safety Essentials",
  },
  {
    id: "cyclone",
    name: "Cyclone",
    icon: "Wind",
    color: "from-purple-500 to-indigo-500",
    description:
      "Cyclones (also called hurricanes or typhoons) are powerful rotating storms with strong winds and heavy rainfall. They form over warm ocean waters and can cause extensive damage.",
    safetySteps: [
      "Monitor weather forecasts and heed evacuation orders",
      "Secure or bring inside outdoor furniture and objects",
      "Board up windows and reinforce doors",
      "Stock up on emergency supplies for at least 3 days",
      "Identify the safest room in your home (interior, ground floor)",
      "After the storm, avoid downed power lines and flooded areas",
    ],
    videoId: "rWcdZQ7OMFI",
    videoTitle: "Cyclone Preparedness",
  },
]

export const quizQuestions: QuizQuestion[] = [
  // Flood questions
  {
    id: 1,
    question: "What should you do first when a flood warning is issued?",
    options: [
      "Continue normal activities",
      "Move to higher ground",
      "Drive to the store for supplies",
      "Call your friends",
    ],
    correctAnswer: 1,
    disasterId: "flood",
  },
  {
    id: 2,
    question: "How deep does flood water need to be to knock you down?",
    options: ["6 inches", "1 foot", "3 feet", "5 feet"],
    correctAnswer: 0,
    disasterId: "flood",
  },
  {
    id: 3,
    question: "What phrase describes the danger of driving through floods?",
    options: [
      "Swim and Drive",
      "Turn Around, Don't Drown",
      "Float and Go",
      "Drive Through Safely",
    ],
    correctAnswer: 1,
    disasterId: "flood",
  },
  // Earthquake questions
  {
    id: 4,
    question: "What is the recommended action during an earthquake?",
    options: [
      "Run outside immediately",
      "Stand in a doorway",
      "Drop, Cover, and Hold On",
      "Look out the window",
    ],
    correctAnswer: 2,
    disasterId: "earthquake",
  },
  {
    id: 5,
    question: "Where is the safest place during an earthquake indoors?",
    options: [
      "Near windows",
      "Under a sturdy desk or table",
      "In an elevator",
      "Near heavy furniture",
    ],
    correctAnswer: 1,
    disasterId: "earthquake",
  },
  {
    id: 6,
    question: "What should you expect after a major earthquake?",
    options: [
      "The danger is over",
      "Aftershocks",
      "Immediate rescue",
      "Clear weather",
    ],
    correctAnswer: 1,
    disasterId: "earthquake",
  },
  // Fire questions
  {
    id: 7,
    question: "What should you do if your clothes catch fire?",
    options: [
      "Run to get help",
      "Stop, Drop, and Roll",
      "Jump in water",
      "Wave your arms",
    ],
    correctAnswer: 1,
    disasterId: "fire",
  },
  {
    id: 8,
    question:
      "How often should you test smoke detectors?",
    options: ["Once a year", "Every 5 years", "Monthly", "Never"],
    correctAnswer: 2,
    disasterId: "fire",
  },
  {
    id: 9,
    question: "What should you do if you encounter smoke while escaping?",
    options: [
      "Stand up tall",
      "Stay low and crawl",
      "Run through it quickly",
      "Open all windows",
    ],
    correctAnswer: 1,
    disasterId: "fire",
  },
  // Cyclone questions
  {
    id: 10,
    question: "What is the safest location during a cyclone?",
    options: [
      "Near windows",
      "Interior room on ground floor",
      "Top floor",
      "Outside in open area",
    ],
    correctAnswer: 1,
    disasterId: "cyclone",
  },
  {
    id: 11,
    question: "How many days of supplies should you have for a cyclone?",
    options: ["1 day", "At least 3 days", "1 week minimum", "No supplies needed"],
    correctAnswer: 1,
    disasterId: "cyclone",
  },
  {
    id: 12,
    question: "What should you avoid after a cyclone passes?",
    options: [
      "Drinking water",
      "Downed power lines",
      "Going outside",
      "Using flashlights",
    ],
    correctAnswer: 1,
    disasterId: "cyclone",
  },
]

export const wordleWords = [
  "FLOOD",
  "QUAKE",
  "FLAME",
  "STORM",
  "ALERT",
  "SURGE",
  "SMOKE",
  "WINDS",
  "WAVES",
  "DRILL",
]

export const matchPairs = [
  { disaster: "Flood", safety: "Move to higher ground" },
  { disaster: "Earthquake", safety: "Drop, Cover, Hold On" },
  { disaster: "Fire", safety: "Stop, Drop, and Roll" },
  { disaster: "Cyclone", safety: "Go to interior room" },
  { disaster: "Smoke", safety: "Stay low and crawl" },
  { disaster: "Power Lines", safety: "Stay away 35+ feet" },
]
