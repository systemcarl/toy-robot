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
button. The last report will be shown until the the robot is moved again.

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

### API
The applications saves the entire history of the robot position to a local
database instance, `./database.sqlite`. The last reordered position is restored
to the client on reload.

To make robot action idempotent, movements are communicated by the intended
outcome state of the robot. This prevents repeat actions due to network errors
or concurrent requests from having unintended results. Placement (`PUT`) and
movement (`PATCH`) actions are therefor validated differently, as the last
agreed upon position of the robot is relevant only during movement.

> [!NOTE]
> Both endpoints still currently expect a complete
[`Robot`](./shared/src/types/index.ts) payload for consistency.

### Testing
The frontend, backend, and shared library each have their own testing solutions
that can collectively be run with the `test` project script.

To test the application manually, first place the robot on the square one from
the left and on from the top (position `(1, 3)`). Using the buttons, execute
the following commands, in order:
1. left
2. move
3. move
4. right
5. move
6. move
7. right
8. move
9. right
10. move
11. report

During the test, the robot should respond to commands, unless the command would
cause the robot to leave the grid. At the end of the test, the application
should display the message:
> The robot is at coordinates (1, 3), facing South.

### Building & Deploying
To compile production application distributions, use the `build` project script.
Each workspace is build and published to their respective `dist/` folders. The
production backend application still requires the shared distribution to be
available.

To preview the built applications, the project scripts `start:front` and
`start:back` can be used, respectively. This is a test
