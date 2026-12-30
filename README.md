# Pōwehi

**A mono / 8 / 16 voice polysynth plug-in for macOS, by GNM Audio Engineering.**

![The Pōwehi front panel](https://rossoracer.github.io/powehi/panel.png)

Two oscillators with hard and soft sync and FM, two multimode filters (low-pass, band-pass, high-pass and notch), five envelope outputs, two LFOs, a stereo chorus and a 16-step sequencer, all laid out one knob per job on a single panel. It comes with 34 factory presets, and you can save your own.

## Download

Go to the [**Releases**](../../releases/latest) page and download `Powehi-1.0.zip`.

The zip contains:

| File | For |
|---|---|
| `Powehi.component` | Audio Unit: Logic Pro, GarageBand, MainStage |
| `Powehi.vst3` | VST3: other plug-in hosts |
| `Powehi.app` | Standalone application |

## Installing

1. Unzip the download.
2. Copy `Powehi.component` into `~/Library/Audio/Plug-Ins/Components`.
3. Copy `Powehi.vst3` into `~/Library/Audio/Plug-Ins/VST3`.
4. Drag `Powehi.app` into your Applications folder.

In Finder, choose **Go → Go to Folder** and paste a folder path above. The `~` means your home folder.

**Logic Pro:** quit Logic, run `killall -9 AudioComponentRegistrar` in Terminal, then reopen it. Pōwehi appears under **GNM Audio Engineering** in the instrument list.

### If macOS says it cannot verify the app

Pōwehi is not yet signed with a paid Apple developer certificate. Open **System Settings → Privacy & Security** and choose **Open Anyway**. Or run these in Terminal:

```
xattr -cr ~/Library/Audio/Plug-Ins/Components/Powehi.component
xattr -cr ~/Library/Audio/Plug-Ins/VST3/Powehi.vst3
xattr -cr /Applications/Powehi.app
```

## Requirements

- macOS 11 or later
- Apple silicon Mac (M1 or newer)

## Highlights

- **Voices:** 16, 8 or mono, with analogue drift and stereo spread
- **Oscillators:** sine, triangle, sawtooth, ramp and pulse; hard sync, two soft-sync modes, FM and PWM from seven sources
- **Filters:** two 12 dB multimode filters, each with its own input wave selector
- **Modulation:** two LFOs, free-running or synced to your DAW, with keyboard follow; three envelope generators giving five outputs
- **Sequencer:** 16 steps with pitch, accent, rest and tie; five directions, swing, gate length, key transpose and DAW transport sync
- **Chorus:** two delay lines with rate, depth, mix and phase
- **Expression:** pitch wheel with adjustable range, mod wheel, channel and polyphonic aftertouch, a vibrato LFO with delay and fade-in
- **Control:** MIDI learn on the panel controls, and a PANIC button for stuck notes

## Links

- [Website and owner's manual](https://rossoracer.github.io/powehi/)
- [Report a problem](../../issues/new): please say which version you have, your Mac model and macOS version, and which host (Logic, Ableton and so on) you were using

## About the name

*Pōwehi* is a Hawaiian name, given in 2019 to the black hole at the centre of the galaxy Messier 87, the first black hole to be photographed. It is usually translated as "the adorned fountain of unending creation". It was coined by Larry Kimura, professor of Hawaiian language at the University of Hawaiʻi at Hilo, and comes from the *Kumulipo*, the Hawaiian chant of creation. This instrument borrows the name out of admiration and makes no claim to the word, its meaning or its culture. With thanks to Professor Kimura and to the Hawaiian-language community who keep the language alive.

## Notes

Pōwehi is an original instrument. It is not affiliated with, or endorsed by, any maker of hardware synthesizers. All other names belong to their owners.

© 2026 GNM Audio Engineering
