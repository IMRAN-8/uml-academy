# UML Academy — Software Modeling & UML

A dark-themed, beginner-friendly learning website based on the supplied **Software Modeling – UML** lecture PDF.

The website is a static site. It uses HTML, CSS, vanilla JavaScript, and Mermaid.js for diagrams. It does not need a backend, database, build tool, or npm installation.


## Live Link : [UML Academy](https://imran-8.github.io/uml-academy/)


## Features

- Six learning modules: Use Case, Package, Class, Sequence, State, and Activity Diagrams
- Beginner-friendly theory and learning objectives
- Practical examples and rendered diagrams
- Quiz questions with instant feedback
- Progress tracking saved in the visitor's browser (`localStorage`)
- Search across module names, lessons, and glossary terms
- UML Playground with editable Mermaid diagram examples
- Glossary, responsive layout, and dark/light theme toggle

## Run it locally

### Option 1 — VS Code Live Server

1. Extract the ZIP file.
2. Open the `uml-academy` folder in VS Code.
3. Install the **Live Server** extension if it is not already installed.
4. Right-click `index.html` and select **Open with Live Server**.
5. Open the local address shown by VS Code.

### Option 2 — Python

Open a terminal inside this folder and run:

```bash
python -m http.server 8000
```

Then open <http://localhost:8000> in your browser.

You can also try `py -m http.server 8000` on Windows if `python` is not recognized.

> Mermaid.js and Google Fonts are loaded from CDNs. An internet connection is needed for the diagrams and web fonts. The rest of the site is static.

## Publish using GitHub Pages

1. Sign in to GitHub and create a new public repository, for example `uml-academy`.
2. Upload **all files inside this folder** to the repository root. The `index.html` file must be at the repository root, not inside another nested folder.
3. Open the repository's **Settings** tab.
4. Select **Pages** from the left menu.
5. Under **Build and deployment**, choose **Deploy from a branch**.
6. Select branch `main` and folder `/ (root)`, then click **Save**.
7. Wait for GitHub Pages to publish the site. The Pages settings screen will show the public URL.

If you update the code later, commit and push the updated files. GitHub Pages will publish the changes.

## Project structure

```text
uml-academy/
├── index.html   # Website layout and script/style links
├── styles.css   # Dark theme, responsive layout, and component styles
├── data.js      # Course modules, lesson content, diagrams, quizzes, glossary
├── profile.js   # Creator name, university, and editable social profile URLs
├── app.js       # Navigation, search, quizzes, progress, playground, Mermaid rendering
├── README.md    # This guide
└── .nojekyll    # Tells GitHub Pages not to run Jekyll processing
```

## How to edit the content

- To change lesson text, examples, diagrams, quizzes, or glossary entries, edit `data.js`.
- To change the creator details or add real Portfolio, LinkedIn, and GitHub links, edit `profile.js`. Use full `https://` URLs. Leave a URL empty to show an editable placeholder instead of a broken link.
- To change layout or colors, edit `styles.css`.
- To change navigation or interactive behavior, edit `app.js`.
- To change the page title or metadata, edit `index.html`.

Diagram code in `data.js` uses Mermaid syntax. The Playground also accepts Mermaid syntax. Mermaid documentation: <https://mermaid.js.org/intro/>

## Source and learning note

The module order and core terminology follow the user-provided 48-page lecture presentation **Software Modeling – UML**. The presentation cites Lethbridge and Laganière, *Object-Oriented Software Engineering: Practical Software Development using UML and Java* (2005), among its source materials.

The website contains concise explanations and additional teaching examples intended to help visitors learn independently. It is an educational companion, not a replacement for the lecture slides or textbook. Check your course requirements and obtain permission before publicly redistributing the original lecture PDF or any copyrighted source diagrams.

## Limitations

- Progress is stored locally in the current browser. It is not synchronized between devices.
- The Playground is a Mermaid editor, not a complete drag-and-drop UML modeling application.
- A network connection is required for Mermaid.js and Google Fonts from their CDNs.

### Sidebar navigation

The left navigation panel has its own vertical scrollbar. On shorter screens, move the pointer over the sidebar and use the mouse wheel, or focus the sidebar and use the keyboard arrow/Page Up/Page Down keys. The main page scrolls independently.

## 👨‍💻 Creator & Developer
- Imran Hosen
- Portfolio: imran-8.github.io
- GitHub: [@imran-8](https://github.com/IMRAN-8)
- Email: imranhosen3315@gmail.com

## 📄 License
This project is licensed under the MIT License.
