# 14 Days of Steel

The site of the two-week katana event. Plain HTML, CSS and JavaScript: nothing to install, nothing to build.

## When there is a date

Everything that can change is at the top of `js/data.js`, in `SITE`:

| Setting | What it does |
|---|---|
| `launch` | When it begins, e.g. `'2027-02-06T18:00:00+01:00'`. Empty: TBA everywhere. With a date in it, the countdown and the date of every day appear by themselves. |
| `ip` | The server's address. Empty: TBA. |
| `discord` | The invite link. |
| `version` | The Minecraft version. |

The texts are in the same file, each in English, Italian and Russian: `L('…', '…', '…')`.

After a change, raise the number in every `?v=…` (in `index.html` and at the top of `js/app.js`), or people keep seeing the old version for a while.

## Looking at it on your PC

    python -m http.server 8774

in this folder, then open http://localhost:8774. Opening `index.html` with a double click does not work.

## The fight on the giant sword

Now and then two of the bosses fight on the front page's sword until one loses their head. How often: `CHANCE` at the top of `js/duel.js` (0.4 is four in ten, tried again every 20 seconds while somebody stays at the top). To see it for sure, add `?fight` to the address: `http://localhost:8774/?fight`. `?fight=end` shows only the last blow.

## Pictures

The logo and the square icon are in `img/logo`.

The swords, bosses, items, crests and buildings are drawn from the game's own models.
