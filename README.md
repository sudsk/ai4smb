# Saathi Desk

Website and demo for live online classes. We teach small business owners, freelancers and computer shops to use AI for enquiry replies, payment reminders and customer updates. We don't offer setup services.

Plain HTML, CSS and JavaScript. There is no build step.

## Run it

    python3 -m http.server 8000

Then open http://localhost:8000

## Change it

- `js/config.js`: business name, price, WhatsApp number and the About text
- `index.html`: page content
- `js/demo.js`: trades, sample customers and message templates
- `css/site.css`: colours and layout

## Links for each trade

Send an owner the demo already set to their trade: `#for-boutique`, `#for-bakery`, `#for-salon`, `#for-repair`, `#for-tuition`, `#for-tiffin`, `#for-fitness`, `#for-photo`.
Add a trade by adding an entry to `TRADES` in `js/demo.js`.

The page for freelancers and computer shops is `#freelancers`.

## Publish with GitHub Pages

Settings > Pages > Deploy from a branch > `main`, `/ (root)`.

## Before going live

- Set `preview: false` in `js/config.js` and remove the `robots` line in `index.html`
- Add the founder and local contact details in `js/config.js`
- Choose the final business name and check that it is free to use
- Add the WhatsApp number in `js/config.js`
- Have native speakers check the Hindi and Kannada messages
- Confirm both prices, the refund terms and the certificate rules
