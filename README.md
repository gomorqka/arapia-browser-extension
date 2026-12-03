# Add to arapia (browser extension)

One click adds the job ad you are looking at to your jobs on [arapia.pro](https://www.arapia.pro/?utm_source=github&utm_medium=referral&utm_campaign=browser-extension).
Use the toolbar button, or right-click → "Add this job to arapia" (on a page) / "Add the linked job to arapia" (on a link).
English and Danish.

## What it does with your data

Nothing is collected or stored. On your click it opens

```
https://www.arapia.pro/import?via=extension&url=<the page address>
```

with that one address, which you chose to send. That is the whole extension: `background.js` (menus and button)
and `import-url.js` (builds the link; only `http(s)` pages, never `chrome://`, `file://` or `javascript:`).

Permissions:
- `contextMenus`: the two right-click entries.
- `activeTab`: read the open tab's address when you click the toolbar button, and no other access to any page.

You need an arapia.pro account to save the job. Privacy policy: https://www.arapia.pro/privacy

## Develop

```sh
node --test import-url.test.mjs   # tests
./package.sh                      # tests, then the store zip
```

Load it unpacked from `chrome://extensions` (Developer mode → Load unpacked → this folder).

## License

MIT. arapia.pro is a product of cakecv.work.
