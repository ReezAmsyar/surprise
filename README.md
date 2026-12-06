# A little surprise for Aisyahh ♡

A mobile-friendly romantic surprise website made with HTML, CSS and JavaScript. It is designed to work in Safari on iPhone and iPad and can be hosted free with GitHub Pages.

## Files

- `index.html` - page structure and content
- `style.css` - pastel-pink styling, responsive layout and animations
- `script.js` - YES/NO flow, gift popup and WhatsApp link

## Publish with GitHub Pages

1. Sign in to [GitHub](https://github.com/).
2. Create a new repository. A name such as `aisyahh-surprise` works well.
3. For the simplest setup, set the repository to **Public**.
4. Upload `index.html`, `style.css`, `script.js` and `README.md` to the repository's top level (not inside another folder).
5. Open the repository's **Settings**.
6. Select **Pages** from the left sidebar.
7. Under **Build and deployment**, choose **Deploy from a branch**.
8. Choose branch **main** and folder **/(root)**, then click **Save**.
9. Wait a minute or two. Refresh the Pages settings screen until GitHub shows the published website address.
10. Open that address on your phone to test it, then send it to Aisyahh.

Your website address will usually look like:

`https://YOUR-GITHUB-USERNAME.github.io/aisyahh-surprise/`

## Personalise it

- Change `aisyahh` in the welcome heading and footer in `index.html` if you want a different nickname.
- Change the displayed number in `index.html`.
- Change `whatsappNumber` and `whatsappMessage` near the bottom of `script.js` to update the WhatsApp destination and prefilled message.

The WhatsApp number must use international format with digits only. The current link is configured for Malaysia number `60132004296`.

## How the buttons work

- Welcome → Continue → “Are you still sulking?”
- YES → “Are you sure?” → YES → “Are you REALLY sure?”
- NO on either confirmation screen returns to the first question and permanently hides its YES button for that visit.
- NO on the first question opens the present page.
- Tapping the present opens a popup. The button inside it reveals the final message and WhatsApp link.
- The WhatsApp link opens a chat with the message already filled in. Aisyahh still needs to press Send.

## Notes

- No Python, app installation or laptop is needed on her side.
- The website does not send a WhatsApp message automatically.
- Background music is not included, so the page opens quietly.
- Google Fonts are used for typography; if they are unavailable, the page falls back to system fonts.
