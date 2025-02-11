# AI4SAR Mobile Frontend

This project houses the native mobile app version of the iSearch Incident Dashboard and form handler.

## Getting Started

Install required packages

```bash
npm i
```

Start expo
<br>

```bash
npx expo start
```

OR

```bash
npm run expo start
```

- In order to run the backend, you will need the required env file when starting the backend server. Check the backend channel on discord.
- In order to connect to your backend from expo, add an env file to your frontend code as well for the url. Instead of just using http://localhost:<port>, use http://\<your local ip address>:<port>
- Use the prefix `EXPO_PUBLIC_` for your env variables. Now you can use them directly from your frontend code via `process.env.EXPO_PUBLIC_<varname>` , i.e. within a fetch url
- In order to find your ip address: on mac run `ipconfig getifaddr en0`, on windows run `ipconfig` in command prompt and look for public ippv4 address, it should start with 192.168

## Submitting Pull Requsts

- Before submitting a pull request, make the files you change compliant with our current prettier configuration.

```bash
npm run format:write
```

## Task Assignment

When you go to select an issue to work on, assign yourself if possible or just drop the issue number in the issue channel on the discord. Create a new branch with the issue number and a brief name if it doesn't already exist for development purposes. If someone is working on the issue as well, you are welcome to pair/group up and work together (encouraged for more complicated issues and just in general).

## Helpful Links

- Expo
  - [Introduction](https://docs.expo.dev/get-started/introduction/)
  - [Tutorial](https://docs.expo.dev/tutorial/introduction/)
  - [Expo with Firebase](https://docs.expo.dev/guides/using-firebase/)
  - [Expo Authentication](https://docs.expo.dev/router/reference/authentication/#using-react-context-and-route-groups)
  - [Google Auth](https://docs.expo.dev/guides/google-authentication/)
  - [Secure Storage](https://docs.expo.dev/versions/latest/sdk/securestore/)
  - [Environment Variables](https://docs.expo.dev/guides/environment-variables/)
- React
  - [Quick Start Guide](https://react.dev/learn)
  - [React Hooks](https://react.dev/reference/react/hooks)
- React Native
  - [Introduction](https://reactnative.dev/docs/getting-started)
  - [Security](https://reactnative.dev/docs/security#storing-sensitive-info)
  - [How to Typescript](https://reactnative.dev/docs/typescript)
- Design Inspiration
  - [Figma Link](https://www.figma.com/design/tYI7wXyMhkv4IJL1BL29OQ/SAR_MobileSupport_View?node-id=0-1&t=fgi3GLbJTaB9iuZn-1)

## Things to Consider/Design Principles

- Other people **WILL** be looking at, working with, and expanding upon your code. Try not to make that a painful process.
- Readability/Maintainability > Fewer Keystrokes. I, and I'd imagine most people looking at this for the first time, would rather see `let isLoggedIn: boolean` rather than `let doStuff`. Now I'm not saying you need to write something like `async function ifUserIsLoggedInFetchIncidentInformation(anObjectRepresentingTheStuffToLookFor: Object) : Object`, but use your best judgement. Maybe ask a teammate, "hey do you understand what this snippet is trying to do"?
- Before you write bigger chunks of code, take a few seconds to write a comment detailing what you're trying to do. Document inputs and outputs. For functions, use JS doc strings PLEEEASE. Intellisense on user written functions is quite nice. This will make your development more enjoyable, transitions easier, and all it takes is a few seconds of your time. Hey, you may even save yourself some debugging by forcing yourself to consider what's coming in, and what should go out.
- Please, please, please, make sure to create branches for your code. When you complete a feature, create a pull request and click a few names to review it. As a reviewer and a reviewee, remember the goal is not to point out all the problems in someone's code, point and laugh, and say wow look how bad you did. No one's perfect. I fully expect and encourage you guys to hold me accountable just as much as we'll hold each other accountable. Provide thoughtful feedback, actually walk through the code yourself with a fine tooth comb, see if there's any room for improvement and make suggestions. That's how we'll ACTUALLY maintain good code quality, and help those who come after us.
- **TLDR**, try to make your code readable, put comments where helpful, be conscientious with your pr's.

## Helpful Hints

- Accessing user/session information
  - All user information is contained in the `user` object within the `useSession` hook. If your component needs to make a request to the backend, you will need the `session` object also from the `useSession` hook. If you're curious about the `useSession` hook, look into the Expo Authentication link and/or [useContext](https://react.dev/reference/react/useContext)
- The Top Navbar
  - For more info on the top navbar, whether to add to it yourself or to learn how it works, look into expo router and [this link](https://docs.expo.dev/router/advanced/drawer/)
- If you feel something should be added here, or questions about something that isn't here or isn't documented clearly enough, ask the discord
