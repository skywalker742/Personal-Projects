/**
 * Word lists from the manual's Lessons 1–5 (single English words only; SPEC §2)
 * with the metaform each outline shows in the manual, as read by eye.
 * Used by the engine unit tests and by /dev/gallery.
 *
 * Format: "word=metaform". Groups follow the manual's pages.
 */

export interface RefGroup {
  lesson: number;
  page: number;
  title: string;
  words: { word: string; expected: string }[];
}

const g = (lesson: number, page: number, title: string, list: string): RefGroup => ({
  lesson,
  page,
  title,
  words: list
    .trim()
    .split(/\s+/)
    .map((pair) => {
      const [word, expected] = pair.split("=");
      return { word: word.replace(/_/g, " "), expected };
    }),
});

export const REFERENCE_GROUPS: RefGroup[] = [
  g(1, 1, "a, s, f, v · e, n, m", `
    say=s-a safe=s-a-f face=f-a-s save=s-a-v saves=s-a-v-s vase=v-a-s
    see=s-e seen=s-e-n seem=s-e-m sane=s-a-n same=s-a-m fame=f-a-m vain=v-a-n knee=n-e me=m-e`),
  g(1, 2, "t, d · o, r, l", `
    team=t-e-m tame=t-a-m meet=m-e-t mate=m-a-t need=n-e-d neat=n-e-t steam=s-t-e-m stain=s-t-a-n
    stay=s-t-a seat=s-e-t seed=s-e-d feet=f-e-t feed=f-e-d fade=f-a-d fate=f-a-t
    row=r-o low=l-o toe=t-o dough=d-o no=n-o snow=s-n-o so=s-o sore=s-o-r soul=s-o-l wrote=r-o-t
    tear=t-a-r tore=t-o-r steer=s-t-e-r stare=s-t-a-r store=s-t-o-r steal=s-t-e-l stale=s-t-a-l
    stole=s-t-o-l stone=s-t-o-n stove=s-t-o-v`),
  g(1, 3, "Lesson 1 words · h dot · omitted vowels", `
    note=n-o-t vote=v-o-t near=n-e-r mere=m-e-r kneel=n-e-l nail=n-a-l meal=m-e-l mail=m-a-l mole=m-o-l
    dear=d-e-r dare=d-a-r door=d-o-r deal=d-e-l read=r-e-d lead=l-e-d rate=r-a-t raid=r-a-d rare=r-a-r
    rail=r-a-l fare=f-a-r fail=f-a-l fear=f-e-r feel=f-e-l roll=r-o-l free=f-r-e frame=f-r-a-m
    flame=f-l-a-m flow=f-l-o freight=f-r-a-t leave=l-e-v
    hay=h-a hoe=h-o home=h-o-m whole=h-o-l hear=h-e-r hail=h-a-l leader=l-e-d-r motor=m-o-t-r hearer=h-e-r-r`),
  g(2, 4, "second s · p, b · k, g", `
    pay=p-a pair=p-a-r pairs=p-a-r-s spare=s-p-a-r papers=p-a-p-r-s hope=h-o-p open=o-p-n plain=p-l-a-n
    people=p-e-p-l paid=p-a-d bay=b-a obey=o-b-a bare=b-a-r boats=b-o-t-s blow=b-l-o able=a-b-l
    labor=l-a-b-r neighbors=n-a-b-r-s cake=k-a-k makes=m-a-k-s skates=s-k-a-t-s scales=s-k-a-l-s
    games=g-a-m-s gave=g-a-v`),
  g(2, 5, "k, g words · sh, ch, j · long i", `
    take=t-a-k steak=s-t-a-k came=k-a-m lake=l-a-k care=k-a-r gate=g-a-t vague=v-a-g gale=g-a-l goal=g-o-l
    she=sh-e show=sh-o shows=sh-o-s shown=sh-o-n shore=sh-o-r shade=sh-a-d shame=sh-a-m shape=sh-a-p
    each=e-ch chief=ch-e-f speech=s-p-e-ch cheap=ch-e-p chain=ch-a-n cheek=ch-e-k cheer=ch-e-r
    chairs=ch-a-r-s age=a-j cage=k-a-j gauge=g-a-j rage=r-a-j page=p-a-j jail=j-a-l
    strange=s-t-r-a-n-j change=ch-a-n-j mile=m-i-l price=p-r-i-s life=l-i-f sign=s-i-n
    oblige=o-b-l-i-j try=t-r-i`),
  g(2, 6, "long i words", `
    my=m-i might=m-i-t night=n-i-t mine=m-i-n fine=f-i-n file=f-i-l line=l-i-n light=l-i-t
    style=s-t-i-l tires=t-i-r-s high=h-i size=s-i-s`),
  g(3, 6, "other sounds of a · -ing", `
    had=h-a-d has=h-a-s agreeing=a-g-r-e-ing carrying=k-a-r-e-ing man=m-a-n track=t-r-a-k
    remark=r-e-m-a-r-k park=p-a-r-k large=l-a-r-j far=f-a-r car=k-a-r harm=h-a-r-m day=d-a
    name=n-a-m made=m-a-d late=l-a-t aid=a-d train=t-r-a-n`),
  g(3, 7, "other sounds of e · th", `
    him=h-e-m little=l-e-t-l limit=l-e-m-e-t notice=n-o-t-e-s trim=t-r-e-m get=g-e-t tell=t-e-l
    regret=r-e-g-r-e-t head=h-e-d met=m-e-t ready=r-e-d-e her=h-e-r serve=s-e-r-v
    church=ch-e-r-ch learn=l-e-r-n firm=f-e-r-m thick=th-e-k thin=th-e-n teeth=t-e-th though=th-o
    throwing=th-r-o-ing thorough=th-e-r-o earth=e-r-th health=h-e-l-th clothing=k-l-o-th-ing`),
  g(4, 10, "o hook for stock and cause", `
    sorry=s-o-r-e stock=s-t-o-k follow=f-o-l-o operate=o-p-r-a-t cause=k-o-s call=k-o-l
    small=s-m-o-l fall=f-o-l load=l-o-d coal=k-o-l close=k-l-o-s frozen=f-r-o-s-n`),
  g(5, 13, "ses · x", `
    case=k-a-s cases=k-a-s-s sense=s-e-n-s senses=s-e-n-s-s faces=f-a-s-s race=r-a-s races=r-a-s-s
    says=s-s miss=m-e-s misses=m-e-s-s mix=m-e-x mixes=m-e-x-s fix=f-e-x fixes=f-e-x-s tax=t-a-x
    taxes=t-a-x-s coax=k-o-x`),
];

/** "to" phrases (Lesson 5), written through the text pipeline. */
export const TO_PHRASES: { text: string; expected: string }[] = [
  { text: "to be", expected: "t-b" },
  { text: "to have", expected: "t-v" },
  { text: "to say", expected: "t-s-a" },
  { text: "to fill", expected: "t-f-e-l" },
  { text: "to plan", expected: "t-p-l-a-n" },
  { text: "to buy", expected: "t-b-i" },
  { text: "to pay", expected: "t-p-a" },
  { text: "to change", expected: "t-ch-a-n-j" },
  { text: "to show", expected: "t-sh-o" },
];

/** Example words from SPEC §5's stroke table. */
export const SPEC_EXAMPLES: { word: string; expected: string }[] = [
  { word: "say", expected: "s-a" }, { word: "had", expected: "h-a-d" }, { word: "dark", expected: "d-a-r-k" },
  { word: "see", expected: "s-e" }, { word: "him", expected: "h-e-m" }, { word: "get", expected: "g-e-t" },
  { word: "her", expected: "h-e-r" }, { word: "no", expected: "n-o" }, { word: "stock", expected: "s-t-o-k" },
  { word: "cause", expected: "k-o-s" }, { word: "mile", expected: "m-i-l" }, { word: "know", expected: "n-o" },
  { word: "neat", expected: "n-e-t" },
];
