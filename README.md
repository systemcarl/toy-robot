# Toy Robot
Look! A toy robot!

This single-page application (SPA) simulates a toy robot following commands to
navigate a 2-dimensional grid.

## Controls
First, place the robot by selecting a starting square on the board. After the
robot has been placed, you can move the robot one square forward (indicated by
the arrow) or rotate the robot left or right. You can control the robot with
either the onscreen buttons or your keyboard arrow keys (up, left, and right,
respectively). The robot can be moved to a new location by clicking a new
square.

You can print the current position and direction of the robot using the "Report"
button.

## Development
This monorepo is configured using [`npm`](https://www.npmjs.com/)
[workspaces](https://docs.npmjs.com/cli/v7/using-npm/workspaces/). The
`frontend` application is a [Vite](https://vite.dev/) single-page
[React](https://react.dev/) application. The `backend` application is a
[Nest.js](https://nestjs.com/) server application, setup to use a local
[SQLite](https://sqlite.org/)
instance via [TypeORM](https://typeorm.io/). Code in the `shared` workspace can
be shared between applications.

To run the applications in development mode, you can run use the root project
scripts `dev:front` and `dev:back`, respectively. Before running the backend
application the shared code must be first compiled to CommonJS using the watch
script `dev:shared`.

### Production
To compile production application distributions, use the `build` project script.
Each workspace is build and published to their respective `dist/` folders. The
production backend application still requires the shared distribution to be
available.

To preview the built applications, the project scripts `start:front` and
`start:back` can be used, respectively. This is a test
