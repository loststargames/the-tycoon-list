import { Game, Theme, Platform, Store, GameplayType, Pricing } from "./types";

export const gamesF: Game[] = [
  {
    title: "Farm Manager",
    description:
      "Farm Manager 2021 is an indie game that lets you relax and immerse yourself in farm management. A casual but grounded builder game that combines management and farm maintenance in one package. Grow and expand your farm into a thriving estate or enjoy it as a delightful escape from everyday life.",
    year: 2021,
    themes: [Theme.Farming],
    platforms: [Platform.PC],
    stores: [Store.Steam],
    links: [
      {
        url: "https://store.steampowered.com/app/1123830/Farm_Manager_2021/",
        name: Store.Steam,
      },
    ],
    gameplayType: [GameplayType.TopDown3D],
    pricing: [Pricing.MoreThan10LessThan30],
  },
  {
    title: "Festival Tycoon",
    description:
      "A micro-management sim about music festivals! Design the perfect festival grounds in ‘create’ mode, then manage the event itself in ‘live’ mode! Book bands, sign deals, plant flowers, fix toilets, and grow your show into a global phenomenon.",
    year: 2022,
    themes: [Theme.Festival],
    platforms: [Platform.PC],
    stores: [Store.Steam],
    links: [
      {
        url: "https://store.steampowered.com/app/1326270/Festival_Tycoon/",
        name: Store.Steam,
      },
    ],
    gameplayType: [GameplayType.TopDown3D],
    pricing: [Pricing.MoreThan10LessThan30],
  },
  {
    title: "Fantasy Brothel Manager",
    description:
      "A sex comedy management sim where you build and run brothels for magical creatures. Shape rooms, hire staff, cater to quirky fantasy clients, and turn chaos into profit.",
    year: 2027,
    releaseDate: "TBA",
    themes: [Theme.NSFW, Theme.Humour, Theme.AlternativeUniverse],
    platforms: [Platform.PC],
    stores: [Store.Steam],
    links: [
      {
        url: "https://store.steampowered.com/app/3555680/Fantasy_Brothel_Manager/",
        name: Store.Steam,
      },
    ],
    gameplayType: [GameplayType.TopDown3D],
    pricing: [Pricing.NotSet],
  },
  {
    title: "Fantasy Zoo",
    description:
      "Fantasy Zoo is a thematic zoo builder where you build zoo for fantasy animals in a fantasy world. Fill the zoo with animals and monsters from mythology and fantasy pop culture. Manage and build the zoo with help of magic.",
    year: 2025,
    themes: [Theme.Zoo],
    platforms: [Platform.PC],
    stores: [Store.Steam],
    links: [
      {
        url: "https://store.steampowered.com/app/1951060/Fantasy_Zoo/",
        name: Store.Steam,
      },
    ],
    gameplayType: [GameplayType.Isometric],
    pricing: [Pricing.LessThan10],
  },
  {
    title: "Food Truck Empire",
    description:
      "Food Truck Empire is an economic strategy/tycoon game where you manage your own fast-growing Food Truck enterprise. Compose your dishes, automatize their production, customize your trucks and research new tech - all to serve even the pickiest customers. The world of flavor is yours to conquer!",
    year: 2026,
    releaseDate: "TBA",
    themes: [Theme.FastFood],
    platforms: [Platform.PC],
    stores: [Store.Steam],
    links: [
      {
        url: "https://store.steampowered.com/app/1872970/Food_Truck_Empire/",
        name: Store.Steam,
      },
    ],
    gameplayType: [GameplayType.TopDown3D],
    pricing: [Pricing.NotSet],
  },
  {
    title: "Fairwell",
    description:
      "You've inherited your father's old golf club, long since neglected. Armed with a worn-out mower, a little cash, and a grounds crew who came with the place, you set out to bring it back. Can you restore Fairwell to what it once was?",
    year: 2026,
    releaseDate: "TBA",
    themes: [Theme.Golf],
    platforms: [Platform.PC],
    stores: [Store.Steam],
    links: [
      {
        url: "https://store.steampowered.com/app/4826230/Fairwell/",
        name: Store.Steam,
      },
    ],
    gameplayType: [GameplayType.TopDown2D],
    pricing: [Pricing.NotSet],
  },
  {
    title: "Fourways",
    description:
      "Run a transport company across five eras, starting in 1950. Haul coal from mines to power stations, link growing towns by bus and train, and expand into shipping and aviation as rivals compete for the same cargo.",
    year: 2026,
    themes: [Theme.Transportation, Theme.Railroads, Theme.Industry],
    platforms: [Platform.PC, Platform.Mac],
    stores: [Store.Itchio, Store.OwnWebsite],
    links: [
      {
        url: "https://neptrino.itch.io/fourways",
        name: Store.Itchio,
      },
      {
        url: "https://fourways-game.com/",
        name: Store.OwnWebsite,
      },
    ],
    gameplayType: [GameplayType.Isometric],
    pricing: [Pricing.LessThan10],
  },
];
