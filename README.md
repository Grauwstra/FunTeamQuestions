# FunTeamQuestions
A randomized tool to select a question for meetings over which you can get to know each other.

## Website

Once GitHub Pages is enabled, the site will be available at [grauwstra.github.io/FunTeamQuestions](https://grauwstra.github.io/FunTeamQuestions/). It lets you choose a question theme, draw a random question, and copy it to share with your team. Enable Pages in the repository’s **Settings → Pages** by selecting **GitHub Actions** as the build and deployment source.

The main page also links to an SVB-branded version at `svb.html`. Both versions use the same question list and features.

To preview it locally, run `python3 -m http.server 8000` from the repository root and visit <http://localhost:8000>.

The website deploys to GitHub Pages whenever changes are pushed to `main`. The question list is in `icebreaker-questions.json`, and the brand artwork is in `assets/images/`.
