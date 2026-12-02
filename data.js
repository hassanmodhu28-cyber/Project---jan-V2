/* ============================================================
   IronLog — Default Training Plan
   ------------------------------------------------------------
   A 6-day push/pull split with one rest day, repeated weekly:

     Monday    Push A      (chest, shoulders, triceps)
     Tuesday   Pull A      (back, rear delts, biceps)
     Wednesday Lower + Side
     Thursday  Cardio Focus
     Friday    Push B      (triceps superset variant)
     Saturday  Pull B      (hammer curl variant)
     Sunday    Rest

   This file only defines the DEFAULTS used on first launch
   (and after "Reset to default"). Once you edit the plan
   in-app (Plan button), your version is stored in
   localStorage and takes precedence.
   ============================================================ */

const DEFAULT_PLAN = {
  version: 1,
  days: [
    {
      weekday: 1, // Monday
      name: 'Push A',
      focus: 'Chest · Shoulders · Triceps',
      type: 'push',
      exercises: [
        { id: 'wd1-1', name: 'Incline Press', sets: 3, reps: '8–12', note: '', type: 'strength', parts: [] },
        { id: 'wd1-2', name: 'Pec Deck', sets: 3, reps: '10–15', note: '', type: 'strength', parts: [] },
        { id: 'wd1-3', name: 'High-to-Low Cable Fly', sets: 3, reps: '10–15', note: '', type: 'strength', parts: [] },
        { id: 'wd1-4', name: 'Overhead Press', sets: 3, reps: '8–12', note: '', type: 'strength', parts: [] },
        { id: 'wd1-5', name: 'Cable Lateral Raise', sets: 3, reps: '10–15', note: '', type: 'strength', parts: [] },
        { id: 'wd1-6', name: 'Tricep Superset A', sets: 3, reps: '', note: 'Both movements back to back, then rest', type: 'superset', parts: ['Overhead Extension', 'Pushdown'] },
        { id: 'wd1-7', name: 'Abs', sets: 4, reps: '', note: '3–4 sets — pick 1–2 movements', type: 'strength', parts: [] },
      ],
    },
    {
      weekday: 2, // Tuesday
      name: 'Pull A',
      focus: 'Back · Rear Delts · Biceps',
      type: 'pull',
      exercises: [
        { id: 'wd2-1', name: 'Lat Pulldown', sets: 3, reps: '8–12', note: '', type: 'strength', parts: [] },
        { id: 'wd2-2', name: 'Chest-Supported Row', sets: 3, reps: '8–12', note: '', type: 'strength', parts: [] },
        { id: 'wd2-3', name: 'Seated Cable Row', sets: 3, reps: '8–15', note: '', type: 'strength', parts: [] },
        { id: 'wd2-4', name: 'Face Pulls', sets: 3, reps: '12–20', note: '', type: 'strength', parts: [] },
        { id: 'wd2-5', name: 'Incline Dumbbell Curl', sets: 3, reps: '8–12', note: '', type: 'strength', parts: [] },
        { id: 'wd2-6', name: 'Preacher / Spider Curl', sets: 3, reps: '8–15', note: '', type: 'strength', parts: [] },
      ],
    },
    {
      weekday: 3, // Wednesday
      name: 'Lower + Side',
      focus: 'Hamstrings · Glutes · Calves · Side Delts',
      type: 'legs',
      exercises: [
        { id: 'wd3-1', name: 'Seated Leg Curl', sets: 3, reps: '8–15', note: '', type: 'strength', parts: [] },
        { id: 'wd3-2', name: 'Romanian Deadlift or Lying Leg Curl', sets: 3, reps: '8–12', note: '', type: 'strength', parts: [] },
        { id: 'wd3-3', name: 'Hip Thrust', sets: 3, reps: '8–12', note: '', type: 'strength', parts: [] },
        { id: 'wd3-4', name: 'Calf Raise (Full ROM)', sets: 4, reps: '8–15', note: 'Pause at the stretch and the top', type: 'strength', parts: [] },
        { id: 'wd3-5', name: 'Cable Lateral Raise', sets: 3, reps: '10–15', note: '', type: 'strength', parts: [] },
        { id: 'wd3-6', name: 'Abs', sets: 4, reps: '', note: '3–4 sets — pick 1–2 movements', type: 'strength', parts: [] },
      ],
    },
    {
      weekday: 4, // Thursday
      name: 'Cardio Focus',
      focus: 'Conditioning',
      type: 'cardio',
      exercises: [
        { id: 'wd4-1', name: 'Cardio Session', sets: 1, reps: '20–40 min', note: 'Any modality — incline walk, bike, rower, or HIIT', type: 'cardio', parts: [] },
      ],
    },
    {
      weekday: 5, // Friday
      name: 'Push B',
      focus: 'Chest · Shoulders · Triceps',
      type: 'push',
      exercises: [
        { id: 'wd5-1', name: 'Incline Press', sets: 3, reps: '8–12', note: '', type: 'strength', parts: [] },
        { id: 'wd5-2', name: 'Pec Deck', sets: 3, reps: '10–15', note: '', type: 'strength', parts: [] },
        { id: 'wd5-3', name: 'High-to-Low Cable Fly', sets: 3, reps: '10–15', note: '', type: 'strength', parts: [] },
        { id: 'wd5-4', name: 'Overhead Press', sets: 3, reps: '8–12', note: '', type: 'strength', parts: [] },
        { id: 'wd5-5', name: 'Cable Lateral Raise', sets: 3, reps: '10–15', note: '', type: 'strength', parts: [] },
        { id: 'wd5-6', name: 'Tricep Superset B', sets: 3, reps: '', note: 'Both movements back to back, then rest', type: 'superset', parts: ['Dips', 'Rope Overhead Extension'] },
        { id: 'wd5-7', name: 'Abs', sets: 4, reps: '', note: '3–4 sets — pick 1–2 movements', type: 'strength', parts: [] },
      ],
    },
    {
      weekday: 6, // Saturday
      name: 'Pull B',
      focus: 'Back · Rear Delts · Biceps',
      type: 'pull',
      exercises: [
        { id: 'wd6-1', name: 'Lat Pulldown', sets: 3, reps: '8–12', note: '', type: 'strength', parts: [] },
        { id: 'wd6-2', name: 'Chest-Supported Row', sets: 3, reps: '8–12', note: '', type: 'strength', parts: [] },
        { id: 'wd6-3', name: 'Seated Cable Row', sets: 3, reps: '8–15', note: '', type: 'strength', parts: [] },
        { id: 'wd6-4', name: 'Face Pulls', sets: 3, reps: '12–20', note: '', type: 'strength', parts: [] },
        { id: 'wd6-5', name: 'Incline Dumbbell Curl', sets: 3, reps: '8–12', note: '', type: 'strength', parts: [] },
        { id: 'wd6-6', name: 'Hammer Curl', sets: 3, reps: '8–15', note: '', type: 'strength', parts: [] },
      ],
    },
    {
      weekday: 0, // Sunday
      name: 'Rest Day',
      focus: 'Recover · Grow',
      type: 'rest',
      exercises: [],
    },
  ],
};
