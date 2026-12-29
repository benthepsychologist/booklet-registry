# Adding a module

These are the contribution rules for the Booklet module registry (this repo). The engine, format spec and linter are in [`booklet`](https://github.com/benthepsychologist/booklet).

A module is one v0.12 booklet file: front matter, prose explaining what it
is, and one `> [!module|…]` … `> [!module|… end]` fence holding its
activities as callout lines, with a widget's own data (if it has one) fenced
alongside as JSON. There is **no code in it** — which is why adding one is a
pull request and not a security review.

## What this registry is, and what it is not

This is a curated **public module registry** with three kinds of content:
format demonstrations, general-purpose activities, and attributed modules whose
authors retain their own copyright and state their own distribution terms.

**A listing is not an endorsement or safety review.** The words in a booklet
reach people directly. A submission must identify its author/source and terms,
must describe itself honestly, and must not imply that inclusion here certifies
fitness for a particular person. Review establishes that the module is valid,
portable, attributable, and accurately represented; it does not establish that
its claims are universally appropriate.

**Anyone may run their own registry** — see the format spec, [`SPEC.md`](https://github.com/benthepsychologist/booklet/blob/main/SPEC.md). It is one JSON
file on any host that serves CORS, so nothing here is a gate on what you can
publish. It is only a gate on what *this* list offers.

## The shape of a module file

````markdown
---
booklet: "0.12"
id: "you/your-thing"
title: "Your thing"
lang: en
version: "0.1"
status: draft
---

# Your thing

What it is, in a paragraph. Who it is for, and what it asks of them.

> [!module|your-thing] Your thing

One line inside the fence: this becomes the module's blurb in the registry.

> [!activity|yt-main repeat] Your thing

Whatever a person does and keeps, in plain callout lines — see `SPEC.md`
and `SKILL.md` in the engine repo for the full grammar.

> [!module|your-thing end] End of Your thing
````

`status: draft` keeps it out of what `build-registry.js` actually offers
until a reviewer changes it to `approved`.

[`modules/daily-journal.md`](modules/daily-journal.md) is the plainest worked example. Copy it.

## Rules that are actually checked

These run on every pull request, and you can
run them yourself first either way:

| | |
| --- | --- |
| every module fence you open is closed, once, by the same id | `lint-booklet.py` |
| a `> [!widget|…]` line **carries its own data**, embedded right there | the most common mistake |
| ids are unique within the module, and stable — an id is an address | `lint-booklet.py` |
| the file declares one `lang:` | one module, one language, always |
| the file declares a `license:` | `node check-licenses.js` |
| `registry.json` matches the modules in the repo | `node build-registry.js` |
| every entry points at a file that exists | |

**One module, one language, always** — there is no three-language
requirement for the registry anymore. `en`, `es` or `fr`, whichever you wrote
it in; a translation, if you want to offer one, is a sibling file with the
same id (`SKILL.md` §8).

Run them yourself before opening the PR:

```sh
node check-licenses.js
python3 ../booklet/lint-booklet.py --registry modules/*.md   # needs the engine checked out at ../booklet
(cd ../booklet && npm ci && npm run build)   # build the engine, again after you pull it
node build-registry.js   # then commit registry.json and index.html
```

## Authorship and terms

If your module is yours and you want to keep it that way, say so in its own
**front matter** — `copyright`, `license` and `source`:

```yaml
---
booklet: "0.12"
id: "you/your-thing"
title: "Your thing"
lang: en
version: "0.1"
copyright: "© 2026 Your Name. All rights reserved."
license: "Free to copy and share, unmodified and with this notice intact."
source: "https://example.org/where-it-lives"
---
```

**Front matter is enough.** A module file holds one module, so its front
matter is that module's notice. When a reader adds the module to a booklet,
the renderer writes these lines into the module itself, as a `> [!notice]` box
at the top of its fence, so they are still there in the file the reader
downloads (`SPEC.md` §3). You may write that box yourself instead; if a file
has both, the box wins.

**A `license` is required.** There is no default: a module that declares none fails CI and is not offered. If you want it open, say so (`license: Apache-2.0`, `CC-BY-4.0`, `CC0-1.0`).

⚠️ These state terms. They do not enforce them, and nothing can: a module
that has been copied has been copied. Withdrawing one stops it being *offered*
and changes the terms of later versions.

## Why the manifest is committed

`registry.json` could be generated at deploy time. It is committed instead so
that **a pull request shows what it does to the offer** — a reviewer sees "this
adds one activity called X" in the diff, rather than having to imagine it.

## Why modules live here rather than being linked

The registry could just list your repo and let the renderer fetch from it. That
is how some plugin registries work, and it is lighter.

It is not what this one does, because content behind a link can change after
review without another pull request. Here, what was reviewed is what is served.
If you would rather keep control of your own module, run your own registry —
that is a first-class thing to do, not a fallback.

## What happens on merge

The renderer reads `registry.json` straight from this public repo, so merging
a pull request into `main` makes it live once GitHub's cache (about five
minutes) expires.
