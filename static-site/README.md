# My Roosevelt Sample App

## Setup

- Clone this repo.

- Install dependencies:
  - Use `npm ci` if you're not altering the dependency list or changing the versions of your dependencies.
  - Alternatively, use `npm install` if you've altered the dependency list or changed the version of one of your dependencies. This is also necessary if you change the app's version number.

- Run the app:
  - Use `npm run production` to run in production mode.
    - Available shorthands:
      - `npm run prod`
      - `npm run p`
      - `npm start`
  - Use `npm run development` to run in development mode.
    - Available shorthands:
      - `npm run dev`
      - `npm run d`
  - Use `npm run build` to build the site in production mode without serving it.
  - Use `npm run build-dev` to do the same in development mode.
  - See [docs](https://rooseveltframework.org/docs/latest/config-cli/#command-line-usage) for more information about configuring and running the app.

## Editor support

- This app's templates are written in [Teddy](https://rooseveltframework.org/docs/teddy/latest). For syntax highlighting in Visual Studio Code, install the [Teddy extension](https://marketplace.visualstudio.com/items?itemName=RooseveltFrameworkTeam.vscode-teddy). VS Code will offer to install it when you open this folder.
