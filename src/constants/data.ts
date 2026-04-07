type SleepMusicSrc = "sleep1" | "sleep2" | "sleep3" | "sleep4";

type SleepMusicItem = {
  src: SleepMusicSrc;
  title: string;
  details: string;
};

const SleepMusicData: SleepMusicItem[] = [
  {
    src: "sleep1",
    title: "Night Island",
    details: "45 MIN • SLEEP MUSIC",
  },
  {
    src: "sleep2",
    title: "Sweet Sleep",
    details: "45 MIN • SLEEP MUSIC",
  },
  {
    src: "sleep3",
    title: "Good Night",
    details: "45 MIN • SLEEP MUSIC",
  },
  {
    src: "sleep4",
    title: "Moon Clouds",
    details: "45 MIN • SLEEP MUSIC",
  },
  {
    src: "sleep1",
    title: "Deep Sleep",
    details: "45 MIN • SLEEP MUSIC",
  },
  {
    src: "sleep2",
    title: "Calm Night",
    details: "45 MIN • SLEEP MUSIC",
  },
  {
    src: "sleep3",
    title: "Starry Sky",
    details: "45 MIN • SLEEP MUSIC",
  },
  {
    src: "sleep4",
    title: "Soft Rain",
    details: "45 MIN • SLEEP MUSIC",
  },
  {
    src: "sleep1",
    title: "Open Sky",
    details: "45 MIN • SLEEP MUSIC",
  },
  {
    src: "sleep2",
    title: "Winter Night",
    details: "45 MIN • SLEEP MUSIC",
  },
];

export { SleepMusicData };
