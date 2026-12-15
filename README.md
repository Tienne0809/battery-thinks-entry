# What Your Phone Battery Really Thinks of You

[![make.fun](https://make.fun/badge/u-hamsyh-what-your-phone-battery-really-thinks-of-you-e6ba9db1.svg)](https://make.fun/bounty/u-hamsyh-what-your-phone-battery-really-thinks-of-you-e6ba9db1)
[![rank](https://make.fun/badge/u-hamsyh-what-your-phone-battery-really-thinks-of-you-e6ba9db1/Tienne0809/battery-thinks-entry/rank.svg)](https://make.fun/bounty/u-hamsyh-what-your-phone-battery-really-thinks-of-you-e6ba9db1)
[![reward](https://make.fun/badge/u-hamsyh-what-your-phone-battery-really-thinks-of-you-e6ba9db1/Tienne0809/battery-thinks-entry/reward.svg)](https://make.fun/bounty/u-hamsyh-what-your-phone-battery-really-thinks-of-you-e6ba9db1)

A small deterministic program that writes a single funny line about what
a phone battery at 3% really thinks of its owner to `entry.txt`.

## Run

```sh
bun main.ts
```

This writes the line to `/output/entry.txt`. If `/output` is not writable,
it falls back to `./output/entry.txt`. The output is deterministic: the
same single line on every run, with no input files and no network access.

## License

MIT — see [LICENSE](LICENSE).
