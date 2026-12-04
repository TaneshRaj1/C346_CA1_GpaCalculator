# C346 CA1 GPA Calculator

A React Native (Expo) mobile app that lets a student keep a list of modules and calculate their GPA.
Each module has a module code, grade, year, semester and credits. The overall GPA is credit-weighted.

## Features

- **List view:** modules are shown in a `SectionList`, grouped by Year and Semester. Each group header shows its credits and GPA.
- **Add, edit and delete:** separate screens to add a module, edit its values, or delete it (with a confirmation).
- **Calculate GPA:** a button on the Home screen shows the overall GPA in an alert. It only counts the modules currently shown.
- **Sort:** by Default, Grade (best first) or Module (A to Z).
- **Filter:** by Year and by Semester.
- **Grade colours:** each row is coloured by its grade.
- **Validation:** the module code cannot be empty, is limited to 6 characters, and is saved in uppercase.
- **Saved data:** modules are stored with AsyncStorage, so they are still there when the app is reopened.

## How the GPA is calculated

GPA = sum(grade points x credits) / sum(credits)

| Grade | A | B | C | D | F |
|---|---|---|---|---|---|
| Points | 4 | 3 | 2 | 1 | 0 |

## How the app works

| File | Purpose |
|---|---|
| `index.js` / `App.js` | Starts the app and renders `Navigation` |
| `Navigation.js` | Stack navigator with the Home, Add and Edit screens |
| `Home.js` | List, sort, filter, GPA calculation and navigation to Add/Edit |
| `Add.js` | Form to add a new module |
| `Edit.js` | Form to edit or delete an existing module |
| `Data.js` | Starting data, grade points and grade colours |

**Data flow**

- The list is saved in AsyncStorage under the key `gpadata`.
- Home sends the data to Add and Edit through route params: `datastring` (the full list as a string), and for Edit also `index` (the module's position in the saved list) and `item` (its current values).
- Add and Edit update the list, save it back to `gpadata` and navigate back to Home.
- Home reloads the data every time it comes back into focus (`useFocusEffect`), so the list is always up to date.

## Screenshots of App

Home page: <br>
<!-- ![Home](screenshots/home.png) -->
<img alt="Screenshot_1796280725.png" height="600" src="screenshots/Screenshot_1796280725.png" width="300"/>

Add module page: <br>
<!-- ![Add](screenshots/add.png) -->
<img alt="Screenshot_1796280781.png" height="600" src="screenshots/Screenshot_1796280781.png" width="300"/>

Edit module page: <br>
<!-- ![Edit](screenshots/edit.png) -->
<img alt="Screenshot_1796280917.png" height="600" src="screenshots/Screenshot_1796280917.png" width="300"/>

GPA result: <br>
<!-- ![GPA](screenshots/gpa.png) -->
<img alt="Screenshot_1796280949.png" height="600" src="screenshots/Screenshot_1796280949.png" width="300"/>

## Video Recording

Demo video (narrated walkthrough of the app and the code, under 10 minutes): <br>
[Watch the video recording](https://www.youtube.com/watch?v=h93XZwSJ2is)


