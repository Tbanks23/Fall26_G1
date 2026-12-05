# Student Task Tracker · Project 5

Tyjah Banks · CSCI4221 · Group 3

A student with 45 minutes before work can select a course and tap **Next up** to open its earliest unfinished assignment. The dashboard carries over the three counters, filters and assignment actions from my Project 2 prototype. Three editable sample assignments appear on first launch. Changes stay on the device.

## Run locally

With Node.js LTS installed (development used v24.22.3), open a terminal in your personal repository and run:

```sh
cd Project5/mobile
npm ci
npx expo start
```

On the same Wi-Fi, open the QR code with an SDK 58-compatible Expo Go on Android or the iPhone Camera on iOS. Press **w** in the terminal for the web version. For an installed Android emulator press **a**. On a Mac with an iOS Simulator installed press **i**.

## Demonstrate the home screen

1. Tap **+ Add assignment**. Enter “Essay outline,” English and a due date in YYYY-MM-DD format. Save. The total and unfinished counts increase.
2. Tap **English** and **To do**. Open **Next up**, turn on **Mark as complete**, and save. Select **Completed** to find the essay. The summary still counts every course.
3. Close and reopen the app to check persistence. Edit the essay to reopen it or choose **Delete assignment** and confirm.

## Assignment evidence

| Requirement | Evidence |
| --- | --- |
| Instructor’s group clone | Cloned CSCI4221ASU/Fall26_G3 at e519c38f7492d79eda04f572da5b137b8375b850 in the development workspace. The group README names Tyjah, Jordan and Gregory. |
| Five-section AI input | [Generation prompt and five prototype images](AI-prompt.md) |
| Individual minutes and PBI table | [Three draft meeting entries and recorder rotation](minutes.md) |
| Expo project generated with npx | [Project manifest](mobile/package.json). Scaffold command: `npx --yes create-expo-app@latest mobile --template tabs --no-install`. |
| Home screen | [Dashboard source](mobile/app/%28tabs%29/index.tsx) |
| Add, edit, complete and delete | [Assignment screen](mobile/app/assignment.tsx) |
| Local data and validation | [Tracker modules](mobile/tracker) |
| Build verification | TypeScript and Expo lint passed. Expo exported production bundles for iOS, Android and web. Physical-device walkthrough pending. |

To repeat the instructor repository setup on a personal computer, run `git clone https://github.com/CSCI4221ASU/Fall26_G3.git` in a separate directory. The first nine assigned tutorial videos are a student viewing requirement.
