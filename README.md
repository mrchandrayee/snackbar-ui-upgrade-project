# Snackbar UI Upgrade — Runnable Project

Recreation of the uploaded **“SNACKBAR UI UPGRADE — HTML | CSS”** video.

## UI recreated from the video

### Basic Snackbar
- White rounded notification bar.
- Purple information icon.
- Message: “New update available.”
- Dismiss text action and close (×) icon.

### Premium Snackbar
- White rounded notification with soft purple shadow.
- Purple gradient icon panel on the left.
- Heading: “New Update Available”.
- Description: “Version 3.2 includes performance improvements.”
- Gradient “Learn More” action.
- Close (×) button.
- Purple progress indicator along the bottom, revealed on hover.

## Working interactions

- Dismiss hides the Basic Snackbar.
- Close buttons hide their respective snackbar.
- Reopen controls restore either snackbar for repeat testing.
- Learn More shows an update information toast.
- Hovering the Premium Snackbar reveals its progress indicator.

## Readable source code transcribed from the video

### HTML (visible portion)

```html
<div class="premium-left-side">
  <div class="premium-icon"></div>
</div>

<div class="premium-right-side">
  <div class="premium-content">
    <h3>New Update Available</h3>
    <p>Version 3.2 includes.....</p>
  </div>
  <div class="premium-right">
    <button class="action-btn"></button>
    <button class="close">
      <i class="fa-solid fa-xmark"></i>
    </button>
  </div>
</div>
<span class="progress"></span>
```

### CSS (readable portions)

```css
.premium-icon {
  width: 32px;
  aspect-ratio: 1;
  border-radius: 50%;
  display: grid;
  place-items: center;
  background: rgba(255,255,255,.18);
  color: #fff;
  box-shadow: 0 12px 25px rgba(255,255,255,.18);
}

.action-btn {
  background: linear-gradient(135deg,
    #5B3DF5, #7C4DFF, #9F67FF);
  background-size: 200% 200%;
  color: #fff;
  font-size: 10px;
  font-weight: 500;
  box-shadow: 0 14px 28px rgba(91,61,245,.28);
  transition: .35s;
}
```

The screen shows only partial original HTML/CSS. The rest of the markup, styling, and JavaScript
interactions are reconstructed from the visible design so the project can run independently.

## Run locally

No dependencies or build step required.

1. Extract the ZIP.
2. Open `index.html` in a modern browser.

Optional local server:

```bash
python3 -m http.server 8000
```

Open `http://localhost:8000`.

## Project structure

```text
snackbar-ui-upgrade-project/
├── index.html
├── README.md
├── css/
│   └── styles.css
└── js/
    └── app.js
```

## Accuracy note

This is a functional recreation based on the visible video and legible source snippets, not a
byte-for-byte extraction of the creator's full original source project.
