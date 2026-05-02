![Foundry v13](https://img.shields.io/badge/Foundry-v13-informational)

# I Hear Dead People

A tiny Foundry VTT module that adds every Gamemaster as a recipient on every whispered chat message. Players keep their privacy from each other; GMs see everything.

## What it does

When a chat message is created with one or more whisper targets, the module rewrites the recipient list at creation time so that all GM users are included. Public messages are not touched. Because the rewrite happens before the document is persisted, every client (including the GM) renders the message normally — no extra sockets, no patched UI.

## How it works

Hooks `preCreateChatMessage`, inspects `message.whisper`, and uses the documented `document.updateSource()` API to add each GM's user id to the recipients. The hook fires only on the originating client, but Foundry sends the modified document to the server, which then broadcasts the final whisper list to every connected user.

## Settings

- **Enabled** (world scope, default `true`) — toggle the GM-eavesdropping behavior without uninstalling the module.

## Compatibility

- Foundry VTT v12 and v13. Verified on v13.
- System-agnostic.

## Installation

In Foundry, go to *Add-on Modules → Install Module* and paste the manifest URL:

```
https://github.com/Frost-Jack/foundry-i-hear-dead-people/releases/latest/download/module.json
```

## License

[MIT](LICENSE)
