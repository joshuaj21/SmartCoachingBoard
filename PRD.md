# PRD - Smart Coaching Board

## 1. Project Overview

### Project Name

Smart Coaching Board

### One-line Summary

A smart coaching board that allows users to easily draw basketball plays without expert knowledge and compare recommended tactics for the current game situation.

### Goals

- Enable fast play creation
- Make it easier to find the right play for the current situation
- Allow tactics to be saved and reused

---

## 2. Target Users

### Primary Users

- Basketball coaches with limited experience
- Recreational team coaches
- Users who want to organize team tactics

### User Characteristics

- They struggle to recall tactics immediately in urgent game situations
- They have difficulty intuitively understanding complex play notation

---

## 3. Problem Statement

Current problems:

- Complex symbols alone make it hard to convey play flow clearly
- It is difficult to quickly recall a play that fits the flow of the game
- Saving or reusing existing tactics is inconvenient

---

## 4. MVP Features

### Feature 1

Name:
Draw plays directly

Description:
Users can create a play by placing players, movements, passes, and screens on the court.

Success criteria:

- [ ] Users can place players and movement elements on the court
- [ ] The created play can be viewed intuitively on the screen

### Feature 2

Name:
Recommend plays from game situation

Description:
Users can enter score difference, remaining time, and offense/defense status, then receive play recommendations that match those conditions.

Success criteria:

- [ ] Recommended plays are displayed based on input conditions
- [ ] Multiple recommendation results can be compared

### Feature 3

Name:
Save/load plays

Description:
Users can save created plays and later load them again for editing or reuse.

Success criteria:

- [ ] Plays can be saved
- [ ] Saved plays can be loaded again

---

## 5. Screen Layout

### Home Screen

https://app.thehoopsgeek.com/playcreator

Purpose:
The main editor screen for creating plays directly.

Components:

- Team players shown as numbers according to position
- Symbols representing dribble, shot, pass, cut, handoff, screen, etc.
- Opponent players shown as X marks
- Tactical elements that can be dragged directly on the court

### Tactics List Screen

Purpose:
A place to view saved plays at a glance and open them again.

Components:

- List of saved tactic cards
- Tactic name
- Button to open the tactic

### Detail Screen

Purpose:
A place to enter conditions and compare recommended plays.

Components:

- Input fields for score difference and remaining time
- Selection for offense/defense status
- Area to compare multiple recommended play candidates

---

## 6. Data Structure

### Entity

#### Play

Fields:

- id
- name
- teamPlayers
- opponentPlayers
- annotations
- recommendationHistory
- createdAt
- updatedAt

Example:

{
  "id": 1,
  "name": "4Q Clutch Inbound",
  "teamPlayers": [
    { "number": 1, "x": 42, "y": 78 },
    { "number": 2, "x": 35, "y": 62 }
  ],
  "opponentPlayers": [
    { "label": "X1", "x": 40, "y": 70 }
  ],
  "annotations": [
    { "type": "pass", "from": 1, "to": 2 }
  ],
  "recommendationHistory": [
    {
      "input": { "scoreDiff": -2, "timeLeftSec": 24, "possession": "offense" },
      "results": ["Horns Flare", "Spain PnR"]
    }
  ],
  "createdAt": "2026-06-06",
  "updatedAt": "2026-06-06"
}

---

## 7. Tech Stack

Frontend:
- HTML

Backend:
- None

Database:
- LocalStorage

Deployment:
- Netlify

---

## 8. Non-Goals

Not implemented in this version:

- Login
- Sign-up
- Payment features
- Admin page

---

## 9. Acceptance Criteria

Project completion criteria:

- [ ] All main features work
- [ ] Runs without errors
- [ ] Data can be saved
- [ ] At least two recommended candidates can be compared
- [ ] Saved tactics can be loaded, edited, and re-saved
- [ ] README is completed

---

## 10. AI Development Guidelines

Must follow:

- Add comments in code
- Separate modules by file (e.g. drawing.js, recommendation.js, storage.js)
- Implement error handling

Do not:

- Add unused libraries
- Use hard-coded passwords
- Introduce unnecessary complexity

