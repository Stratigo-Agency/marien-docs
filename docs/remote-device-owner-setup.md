# Device Owner over Wi-Fi

Turn on Device Owner for a screen that already runs Marien Player, without a cable or a reset.

1. Install adb on your computer:

    === "Windows"

        In PowerShell, run the command below, then close PowerShell and open it again.
        ```powershell
        winget install Google.PlatformTools
        ```

    === "Mac"

        ```bash
        brew install --cask android-platform-tools
        ```

2. Connect to the device (same Wi-Fi):
    ```bash
    adb connect <device-ip>:5555
    ```
    If that fails (Android 11+): on the device, **Developer options → Wireless debugging → Pair device with pairing code**, then run `adb pair <ip>:<port>` with that code, and `adb connect` to the address on the main Wireless debugging screen.
    Android 10 or older needs a USB cable once: `adb tcpip 5555`, then unplug.
3. Remove every account on the device (**Settings → Accounts**). Check with the command for your computer. If it prints nothing, no account is left:

    === "Windows"

        `grep` does not exist in Windows. Use `findstr`:
        ```powershell
        adb shell dumpsys account | findstr /C:"Account {"
        ```

    === "Mac"

        ```bash
        adb shell dumpsys account | grep "Account {"
        ```

4. Grant Device Owner and restart the app. Run the three commands one at a time, each on a single line (a line break or `\` breaks them in PowerShell):
    ```bash
    adb shell dpm set-device-owner com.fortu.player/com.fortu.player.kiosk.DeviceAdminReceiver
    ```
    ```bash
    adb shell am force-stop com.fortu.player
    ```
    ```bash
    adb shell monkey -p com.fortu.player -c android.intent.category.LAUNCHER 1
    ```
    The first one should print `Success: Device owner set to package com.fortu.player`.
5. Check: open diagnostics (hold the top-left corner) and look for `device owner (full kiosk)`.

!!! note
    Device Owner can only be removed with a factory reset.
