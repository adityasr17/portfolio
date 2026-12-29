# Aditya Singh Rathaur’s portfolio

A React and TypeScript frontend with a Node.js and Express API. The same server handles the site and its contact form. The theme follows the device preference on first visit and saves the visitor’s choice locally.

## Run locally

Use Node.js 24 and pnpm 11. From the project root, run the following commands.

```powershell
pnpm install --frozen-lockfile
pnpm dev
```

Visit [the local site](http://127.0.0.1:5173). Stop the server with Ctrl+C. You can run the site without a database account.

## Read contact messages

Open a second terminal in the project directory, then run the following command.

```powershell
pnpm messages
```

This prints the 100 most recent messages in reverse chronological order, including name, reply address, message and UTC submission time. The contact form sends JSON to `POST /api/contact`. The server validates each submission, limits repeated requests and saves it before confirming receipt. No public endpoint lists submissions. The form does not email you. The separate email link opens the visitor’s mail app.

By default, the server saves data to `.data/contact.sqlite`. Keep that directory private and back it up if you rely on it. The server and the messages command must use the same database. A deployed server with its own storage will have a separate inbox.

## Use MongoDB

Copy `.env.example` to `.env` and set `MONGODB_URI` to your connection string. Set `MONGODB_DB` to the database name or keep the default `portfolio`. Restart the server. New messages will go to the `messages` collection. Existing SQLite messages stay in the local file. Keep credentials on the server and out of version control.

## Edit the site

- [Profile and content](client/src/profile.ts) holds personal details, education, project descriptions, GitHub URLs, experience, skills and certificate links. The About section and printable résumé share this data.
- [Page layout](client/src/App.tsx) includes the navigation and technology strip. [Project covers](client/src/Projects.tsx) are illustrations.
- [Page metadata](client/index.html) provides the title and social preview text. [Theme styles](client/src/styles.css) define the colors for light and dark modes.
- To get a PDF, choose **View résumé** and **Print or save PDF**. Select A4 and disable browser headers and footers for a clean one-page printout.

## Test and run the production build

```powershell
pnpm test
pnpm build
pnpm start
```

The tests use an isolated in-memory database. The build checks TypeScript and compiles both the site and API into `dist`. Stop the development server before starting production on the same port.

For deployment, use a Node.js host. Set `HOST=0.0.0.0` if required by the provider and use the host’s assigned `PORT`. Install dependencies, run `pnpm build`, then run `pnpm start`. Use MongoDB or a persistent disk mounted at `.data` so submissions survive restarts and redeployments. Review the public phone number and email before publishing.

## Deploy from GitHub with Render and MongoDB Atlas

The [Render Blueprint](render.yaml) defines one free Node.js service in Singapore. Use **New → Blueprint** on Render and choose this repository. Enter the private Atlas connection string in the `MONGODB_URI` prompt. Follow steps 4 and 5 below to enable database access and test the site. If you use the Blueprint, skip manual service creation.

[GitHub Pages](https://docs.github.com/en/pages/getting-started-with-github-pages/what-is-github-pages) serves static files. This project also needs Express for the contact form. A single [Render Web Service](https://render.com/docs/web-services) can run both the React site and API at one address.

1. Push the project root to GitHub. Keep the included `.gitignore` so that `.env`, local messages, temporary files, and dependencies stay off GitHub.
2. Create a [MongoDB Atlas cluster and database user](https://www.mongodb.com/docs/atlas/connect-to-database-deployment/). Give the user read/write access to the `portfolio` database. Copy the Node.js driver connection string and fill in the database credentials.
3. In Render, [connect your GitHub account](https://render.com/docs/git-provider), select **New → Web Service**, select your repository and use the settings below. Leave the root directory blank.

| Setting | Value |
| --- | --- |
| Runtime | Node |
| Build command | `pnpm install --frozen-lockfile --prod=false && pnpm build` |
| Start command | `node dist/server/index.js` |
| `NODE_VERSION` | `24` |
| `HOST` | `0.0.0.0` |
| `MONGODB_URI` | Your private Atlas connection string, stored only in Render’s environment settings |
| `MONGODB_DB` | `portfolio` |

4. Copy [the service’s outbound IP ranges](https://render.com/docs/outbound-ip-addresses) into the Atlas IP access list. Redeploy once access is configured if the first build could not connect.
5. Open the live URL and submit a test message. In [Atlas Data Explorer](https://www.mongodb.com/docs/atlas/atlas-ui/collections/), open **portfolio → messages** and check the new document. Future pushes to the linked branch trigger fresh deployments with auto-deploy enabled.

On Render the app disables SQLite because files are temporary on [free services](https://render.com/docs/free). If the Atlas connection string is missing, the site stays available and the form directs visitors to the email link. Only a successful database write triggers the confirmation screen. Use the Atlas dashboard to read messages and your email client to reply.
