import { Game, Theme, Platform, Store, GameplayType, Pricing } from "./types";

export const gamesL: Game[] = [
  {
    title: "Lula: The Sexy Empire",
    description:
      "It's your dream. You're the boss of an international erotica group with film and sound studios, a casting office, marketing department etc! But everyone has to begin at the bottom. So you start up with your attractive girlfriend in a sleepy little town in the desert. But as if that's not enough: You're almost broke and the FBI is after you, too. It's up to you to make the most of your exciting new career as a producer of erotica.",
    year: 1998,
    themes: [Theme.NSFW],
    platforms: [Platform.PC],
    stores: [Store.GOG],
    links: [
      {
        url: "https://www.gog.com/en/game/lula_the_sexy_empire",
        name: Store.GOG,
      },
    ],
    gameplayType: [GameplayType.PointClick],
    pricing: [Pricing.LessThan10],
  },
  {
    title: "Let's School",
    description:
      "Dive into the exhilarating role of a headmaster entrusted to revive your alma mater! Beyond just bricks and mortar, train teachers, recruit students. Sculpt your school into a unique educational haven! Let's School!",
    year: 2023,
    themes: [Theme.UniversitySchool],
    platforms: [Platform.PC],
    stores: [Store.Steam],
    links: [
      {
        url: "https://store.steampowered.com/app/1937500/Lets_School/",
        name: Store.Steam,
      },
    ],
    gameplayType: [GameplayType.TopDown3D],
    pricing: [Pricing.MoreThan10LessThan30],
  },
  {
    title: "Let's Build a Dungeon",
    description:
      "Manage a game studio making the world’s greatest MMORPG. Hire designers, coders, and testers, create a fantasy world, then welcome hundreds of virtual players. If they get bored they will cancel their subscription and your investors will have your head. You can even play the game you create.",
    releaseDate: "TBA",
    year: undefined,
    themes: [Theme.Dungeon, Theme.GameDev],
    platforms: [Platform.PC],
    stores: [Store.Steam],
    links: [
      {
        url: "https://store.steampowered.com/app/2365790/Lets_Build_a_Dungeon/",
        name: Store.Steam,
      },
    ],
    gameplayType: [GameplayType.TopDown2D],
    pricing: [Pricing.NotSet],
  },
  {
    title: "Legends of Rock",
    description:
      "Start as a broke musician. Build your rock band, master songwriting, rehearsals, and gigs, and juggle a day job to pay the bills. Shop for records, instruments, and groceries, recruit bandmates, and earn your place in the Hall of Fame.",
    year: 2026,
    releaseDate: "05-11-2026",
    themes: [Theme.Music, Theme.MusicArtist, Theme.LifeSim],
    platforms: [Platform.PC, Platform.Mac, Platform.Linux],
    stores: [Store.Steam],
    links: [
      {
        url: "https://store.steampowered.com/app/4227560/Legends_of_Rock/",
        name: Store.Steam,
      },
    ],
    gameplayType: [GameplayType.PointClick],
    pricing: [Pricing.MoreThan10LessThan30],
  },
];
