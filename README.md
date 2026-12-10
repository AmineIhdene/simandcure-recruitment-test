# Recruitment Test - Intern Web Dev
# IHDENE AMINE 

![Node.js](https://img.shields.io/badge/Node.js-339933?style=for-the-badge&logo=nodedotjs&logoColor=white)
![Express.js](https://img.shields.io/badge/Express.js-404D59?style=for-the-badge)
![Angular](https://img.shields.io/badge/Angular-DD0031?style=for-the-badge&logo=angular&logoColor=whitewhite)

## Subject

The goal of this test is to evaluate your skills on creating an Angular / Node.js web app.
You'll be judged on your code, your logic of implementation and how you structure the project.

Once finished, send us the URL of the git repository or optionally as an archive.
If you choose to send an archive, remember to delete the `node_modules` before compressing.
Finally, set the times it takes you to finish this test below &#8595;.

Estimated time: ~1h\
Time to complete: **~1h45**

> A minimum of UI/UX design effort will be appreciated, but don't spend too much time on it.
> You're allowed to use external libraries like [Angular Material](https://v16.material.angular.io/) if you're familiar with them.

## Prerequisites

Here's the list of framework and packages required before to start the test:

| App                              | Version                                            |
| -------------------------------- | -------------------------------------------------- |
| [Node.js](https://nodejs.org/fr) | 18.19.1+, 20.11.1+ or 22+ (Angular 18 requirement) |
| [Git](https://git-scm.com/)      |                                                    |

## How to run

From the project root, install the dependencies of both projects, then start each app in its own terminal:

```bash
npm i

# API on http://localhost:3000
npm run start --workspace server

# App on http://localhost:4200
npm run watch --workspace client
```

API routes (errors are returned as `{ "message": "..." }`):

| Method | Route        | Responses                                                                         |
| ------ | ------------ | --------------------------------------------------------------------------------- |
| GET    | `/users`     | `200` list of users                                                               |
| GET    | `/users/:id` | `200` the user · `400` the id is not a valid integer · `404` no user with this id |

## Installation

Install dependencies of each project with the following command:

```bash
npm i
```

If the project isn't already in a git repository, you must init one from GitLab, GitHub or using:

```bash
git init
```

## Description

You're going to create a server and a client app to retrieve and display fake users.

At your disposal, you have :

- A template of an Angular project: `client/`
- A template of a Node.js / Express project: `server/`
- A faked database (see `server/database.js`) already containing data.

You'll improve each of these projects according to the requirements listed below &#8595;.

### Requirements

#### Server

- [x] Implement a route to retrieve a list of users.

#### Client

- [x] Create a top-navbar allowing to navigate between two pages: home and user.
- [x] The home page should be displayed by default.
- [x] The home page should display a welcome message.
- [x] The user page should display a list of users retrieved by calling the server.
      When a row is clicked, all the user information must be displayed below the list.
- [x] The user list and the user information must be in separate components.

## Report an issue?

Please feel free to contact us if you encounter any configuration issue during your test.

## Implementation notes

### Server

- **Structure**: `routes/users.routes.js` handles HTTP concerns (id validation, status codes), `services/users.service.js` reads and cleans the data, and `index.js` only wires the app together by mounting the router on `/users`. `database.js` is left untouched.
- **Data cleaning**: the raw data contains formatting errors, fixed once when the service loads:
  - every string is trimmed, address included (e.g. gender `'female '`, last name `'Orosco '`);
  - all whitespace is removed from emails (e.g. `urban.ga rcia@example.com` → `urban.garcia@example.com`);
  - `gender` is lowercased.
- **Intentionally not fixed**: spaces inside words (`'Alis a'`, `'Ma rienvelde'`) are kept. They cannot be told apart from legitimate spaces (`'da Mota'`, `'Calle de Bravo Murillo'`), so "fixing" them would risk corrupting valid data.

### Client

```text
client/src/app
├── app.module.ts           # Root module: declares the components, provides HttpClient
├── app-routing.module.ts   # Routes and redirects
├── app.component.*         # Shell: navbar + <main> hosting the router outlet
├── components/             # Presentational components
│   ├── navbar/             # Top bar with active-link highlighting
│   ├── user-list/          # Users table, selection by click or keyboard
│   └── user-detail/        # Full profile of the selected user
├── models/
│   └── user.model.ts       # User and Address interfaces, matching the API payload
├── pages/                  # Routed pages
│   ├── home/               # Welcome page
│   └── users/              # Container: loads the users, holds the selection
└── services/
    └── user.service.ts     # HTTP access to the API (GET /users)
```

The API base URL lives in `client/src/environments/environment.ts`. Components are non-standalone and declared in `AppModule`, consistent with the provided template; HTTP is set up with `provideHttpClient()`.

- **Container / presentational**: `UsersPageComponent` is the only component that uses `UserService`; it owns the loading state, the users and the selected user. The two presentational components only communicate through `@Input` / `@Output`:
  - `UserListComponent`: inputs `users` and `selectedUserId`, output `userSelected` (emits the clicked `User`);
  - `UserDetailComponent`: input `user` (required), output `closed`.
- **Routing**: `/home` and `/users`; the empty path and unknown routes redirect to `/home`.
- **UX**:
  - loading and error states, with a **Retry** button when the server cannot be reached;
  - the selected row is highlighted, and the list scrolls inside its card (sticky header) so the details below stay in view;
  - keyboard navigation: rows are focusable, <kbd>Enter</kbd> selects one, and focus is visible on every interactive element;
  - responsive down to 375px: the table scrolls horizontally and the detail sections stack.
- **Styling**: plain SCSS, no UI library. Design tokens (colors, radii, font) are CSS custom properties in `src/styles.scss`, next to a few shared classes (`.card`, `.button`, `.avatar`, `.badge`); each component only holds its own layout.

### Possible improvements

- **Search / filter** by name, email or country.
- **Server-side pagination** (e.g. `GET /users?page=1&limit=20`) for larger datasets.
- **Unit tests** for the service, the components and the API routes.
- **Selected user in the URL** (`/users/:id`), so a profile can be bookmarked or shared and the browser back button works, using the existing `GET /users/:id` route.
