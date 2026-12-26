export const ridePaths = [
  {
    id: 'organise', title: 'Organise a ride', intro: 'You own the trip and decide who joins.',
    steps: [
      ['Set the itinerary', 'Open a new trip and choose solo or group. Name the ride, enter the start and destination, and pick a date and departure time. Each trip covers one riding day.'],
      ['Review the ride sheet', 'Add intermediate stops, choose the ride conditions and tick the gear you want to carry. Check the calculated distance and riding time before creating the trip.'],
      ['Confirm the crew', 'For a group trip, review incoming requests and approve or decline each rider. Assign the leader and backer roles to the partners taking those positions.'],
    ],
  },
  {
    id: 'join', title: 'Join an existing ride', intro: 'Choose a group heading in your direction.',
    steps: [
      ['Find a nearby departure', 'Browse group rides near your location. Filter the home feed to narrow the choices or switch back to your own trips.'],
      ['Check the trip details', 'Read the stops, conditions and approved partner list. Check the bookmark indicator and save the trip if you want to come back to it.'],
      ['Request a place', 'Send a join request from the trip. The organiser reviews it before you become an approved participant.'],
    ],
  },
];

export const rideQuestions = [
  {
    question: 'What if I need to cancel my ride?',
    answer: 'Open the trip from your own rides and cancel your participation. If the group is already expecting you, send a quick message to the organiser so they know you won’t be at the meeting point.',
  },
  {
    question: 'How do I start my first ride?',
    answer: 'Sign in and finish setting up your rider profile. Open New trip to set your own route. For a first outing on your own, select Solo. If you’d rather ride with others, browse Nearby rides and choose a trip that fits your schedule.',
  },
  {
    question: 'What if my join request is still pending?',
    answer: 'The organiser still needs to review it. Check your ride notifications before leaving for the meeting point. You’ll be on the approved rider list once they accept.',
  },
  {
    question: 'Can I change the route after creating a trip?',
    answer: 'The trip owner can edit the route or stops after creating the ride. CARVAAN recalculates the distance and estimated riding time. If the meeting point or departure time changes, tell your crew in the trip chat.',
  },
];

export const platformNotes = [
  ['The mobile app and dashboard', 'Riders use a Flutter app. The team uses a separate web dashboard. Both reach Marshal, the Laravel backend, through an Nginx gateway. Passport handles authorisation and MySQL holds the account, trip and community records.'],
  ['Maps, weather and communication', 'Google Maps supplies places and routes. Open-Meteo supplies forecasts. Socket.IO carries chat and location updates, while Firebase Cloud Messaging delivers device notifications.'],
  ['The assistant service', 'A separate Python/FastAPI service has its own SQLite database and 16 tools. It uses OpenAI with DeepSeek as a fallback. Automated behaviour checks exercise the planning and confirmation safeguards.'],
];
