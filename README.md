# Jeyu Song

Source for my personal website: **[jeyu2010.github.io](https://jeyu2010.github.io/)**

I research nearshore wave dynamics and build measurement tools. I'm based in South Korea and originally from Iowa, USA.

## What's on the site

| Page | About |
| --- | --- |
| [WaveDepth](https://jeyu2010.github.io/projects/wavedepth.html) | Two research projects and an iOS app that work out water depth from how waves behave |
| [Ocean Olympiad](https://jeyu2010.github.io/projects/ocean-olympiad.html) | Corner wave-energy project, Antarctic Ocean Award, and Golden Bell quiz runner-up |
| [Science Mentor](https://jeyu2010.github.io/projects/science-mentor.html) | Hands-on science classes I design and teach at a public library |
| [Drone / FPV](https://jeyu2010.github.io/projects/drone.html) | FPV aerial cinematography |
| [Academics](https://jeyu2010.github.io/academics.html) | Test scores and awards |
| [Biathlon](https://jeyu2010.github.io/projects/biathlon.html) | Captain and Seoul representative athlete |
| [LG AI Youth Camp](https://jeyu2010.github.io/projects/lgai.html) | Smiling Tomato, my team's tomato-disease classifier |
| [College Experience](https://jeyu2010.github.io/projects/college-experience.html) | Columbia University Pre-College Programs |
| [Smart Light](https://jeyu2010.github.io/projects/patent-smart-light.html) | Patent-pending lighting control that counts people entering and leaving a room |

## Related code

- [wave-app-15s](https://github.com/Jeyu2010/wave-app-15s): the WaveDepth iOS app ([App Store](https://apps.apple.com/us/app/wavedepth-water-depth/id6772790376))
- [wave-shoaling](https://github.com/Jeyu2010/wave-shoaling): wave shoaling simulation for WaveDepth I
- [SWASH-simulation-WaveDepth-2-Me](https://github.com/Jeyu2010/SWASH-simulation-WaveDepth-2-Me): SWASH simulations for WaveDepth II
- [corner-waves](https://github.com/Jeyu2010/corner-waves): corner wave-energy simulation for the Ocean Olympiad project
- [Smart-Light-Code](https://github.com/Jeyu2010/Smart-Light-Code): Smart Light prototype code

## How it's built

Plain HTML, CSS, and a little JavaScript, hosted on GitHub Pages. There is no build step.

```
index.html       Home page
academics.html   Scores and awards
projects/        One page per activity
css/  js/        Styles and scripts
assets/          Images and documents
```

To view it locally, run this in the project folder and open <http://localhost:8000>:

```
python3 -m http.server 8000
```
