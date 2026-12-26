# Screen Setup Checklist (for Technicians)

Use this list every time you set up a screen for a client. It puts the other guides in the right order, so nothing gets forgotten on site. Tick each box before you leave.

## Before you go

- [ ] The client's account has a free screen slot. Check **Settings**, then **Plan & limits**. If every point is in use, ask Marien for more points.
- [ ] You know the player: [web or Android](web-or-android-player.md)? Smart TVs use the web player. Android boxes, sticks and panels use the Android player.
- [ ] A laptop on the **same Wi-Fi** as the screen. You will need it for Device Owner and the WebView.

## At the screen

- [ ] **Install the player.** Follow [Set up your device](setting-up-your-device.md). The screen should show a pairing code.
- [ ] **Connect it** in Marien CMS, as in [Connect a screen](connecting-a-screen.md). Give it a name the client will recognise, like "Front desk".
- [ ] **Set the time zone** on the screen's page, under the **Settings** tab. A wrong time zone makes the power schedule switch at the wrong hour.
- [ ] **Set the rotation** if the screen stands upright. See [Screen settings](screen-settings.md#rotation).
- [ ] **Turn on Device Owner** (Android only). It stops people leaving the app and lets the screen update itself. Follow [Device Owner over Wi-Fi](remote-device-owner-setup.md). Remove every account on the device first, or Android refuses.
- [ ] **Update the WebView** if the screen will show a website, a weather app or a clock. See [Update the WebView](updating-webview.md).
- [ ] **Check the diagnostics panel.** Hold the top-left corner. You should see `device owner (full kiosk)` and the player version you expect.

## Test it

- [ ] Put a simple playlist on the screen with a [campaign](creating-a-campaign.md). Watch it appear.
- [ ] Play a video for a full minute, with sound if the client wants sound.
- [ ] Open **Live view** on the screen's page. You should see what the screen shows.
- [ ] Unplug the internet for a minute. The screen should keep playing.
- [ ] Turn the screen off and on at the power button. Then tap the Marien Player icon to start it again.

!!! warning "The player does not start by itself after a power cut"
    After the power comes back, someone has to tap the Marien Player icon. This is on purpose, so a screen that is needed for something else is not forced back into the player. Tell the client, and write it on the handover note. If the screen is dedicated to signage, ask Marien about making the player the launcher.

## Special screens

**Lango and XBH signage panels** (for example model 6760V100) work with Marien Player, with two things to know. Their brightness follows only the vendor's own controls, and Marien Player talks to those for you. Pictures from **Live view** may show a black spot where a video plays on some of these panels. Marien already patches this, so tell us if you still see it.

**TVs fed by an HDMI stick or box** have no backlight that Android can control. Brightness is set with the TV's own remote.

## Hand over to the client

- [ ] Show them how to [create a playlist](creating-a-playlist.md) and [a campaign](creating-a-campaign.md).
- [ ] Give the owner their login, and [sub-accounts](adding-a-sub-account.md) for the team.
- [ ] Tell them where to look when something goes wrong: [Fix a screen problem](fixing-a-screen.md).
- [ ] Leave a note with the screen's name, where it stands, and who to call.
