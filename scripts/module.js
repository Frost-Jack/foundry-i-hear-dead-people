const MODULE_ID = "foundry-i-hear-dead-people";

Hooks.once("init", () => {
  game.settings.register(MODULE_ID, "enabled", {
    name: "IHEARDEADPEOPLE.SettingEnabledName",
    hint: "IHEARDEADPEOPLE.SettingEnabledHint",
    scope: "world",
    config: true,
    type: Boolean,
    default: true
  });
});

Hooks.on("preCreateChatMessage", (message) => {
  if (!game.settings.get(MODULE_ID, "enabled")) return;

  const whisper = message.whisper;
  if (!whisper || whisper.length === 0) return;

  const targets = new Set(whisper);
  const before = targets.size;
  for (const user of game.users) {
    if (user.isGM) targets.add(user.id);
  }
  if (targets.size === before) return;

  message.updateSource({ whisper: Array.from(targets) });
});
