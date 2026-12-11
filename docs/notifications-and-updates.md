# Notifications and Updates

Marien tells you when something needs your attention, and keeps your screens up to date. This page explains both.

## The notification bell

Look for the **bell** in Marien CMS. A dot on it means something new.

Click it to see the last 30 days of:

- News from Marien, such as new features.
- Screens that need attention, like a screen that reported an error. Click one to open that screen's **Errors & logs** tab.
- New player versions.

Click **Mark all as read** to clear the dot.

## Keep the player up to date

Marien Player gets new versions now and then. They fix problems and add features. For example, version 1.6.2 helps screens recover when a video fails to play.

**Web players** update by themselves. When Marien publishes a new version, the page reloads on its own within a few minutes.

**Android players** update by themselves too, but only if the screen is a [Device Owner](remote-device-owner-setup.md). Without Device Owner, a person has to install the new version at the screen. Download it from [Player Releases](player-releases.md).

### Let your screens update automatically

1. Open **Settings**, then **General**.
2. Turn on **Auto update screens**.
3. Pick a time. Your screens will install new versions at that time, so choose a quiet hour, like early morning.

### Update one screen

Open the screen's page. If a newer version is out, you'll see **An update is waiting**. Press the update button and confirm. The screen shows a small card while it downloads and installs, then restarts the player by itself. That usually takes under a minute.

You can follow it on the screen's page:

**waiting for the screen to check in**, then **downloading**, then **installing**, then **updated**.

## When an update gets stuck

| What you see | What it means | What to do |
|---|---|---|
| Waiting for a long time | The screen is offline, or it is online but can't install by itself. | Check the screen's internet. If it is online and still waiting, it is probably not a Device Owner. Install the update by hand, or set up [Device Owner](remote-device-owner-setup.md). |
| Downloading, but slowly | The network is weak. The screen keeps trying and picks up where it stopped. | Wait a few minutes. A better connection helps. |
| Installing, and the screen never came back | The screen started installing and hasn't checked in since. | Unplug the screen for ten seconds and plug it back in. Tap the Marien Player icon. |
| Failed | The page shows the reason. | Press **Retry now**. If it fails again, [tell us](fixing-a-screen.md#still-stuck-tell-us). |

!!! tip
    Updates never switch off the content. Until the new version is installed, the screen keeps playing as normal.
