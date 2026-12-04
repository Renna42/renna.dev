import type { Site, SocialObject, FriendObject } from "./types";

export const SITE: Site = {
  website: "https://renna.dev/", // replace this with your deployed domain
  author: "Renna Zhou",
  title: "Renna's Blog",
  description: "无人知晓的日常记事本",
  lightAndDarkMode: true,
  postPerPage: 5,
};

export const LOCALE = {
  lang: "en", // html lang code. Set this empty and default will be "en"
  langTag: ["zh-CN"], // BCP 47 Language Tags. Set this empty [] to use the environment default
} as const;

export const SOCIALS: SocialObject[] = [
  {
    icon: "fa-brands fa-github",
    href: "https://github.com/Renna42",
    linkTitle: "GitHub",
  },
  {
    icon: "fa-regular fa-envelope",
    href: "mailto:is@renna.dev",
    linkTitle: "E-Mail",
  },
  {
    icon: "fa-brands fa-telegram",
    href: "https://t.me/renna_z",
    linkTitle: "Telegram",
  },
];

export const FRIENDS: FriendObject[] = [
  {
    name: "白雲小鎮",
    description: "我們要好好活在今天",
    link: "https://cloudowo.com/",
  },
  {
    name: "/mnt/anyneko",
    description: "待到重逢之时，我们一定要无话不谈",
    link: "https://aneko.moe",
  },
  {
    name: "雨山秋",
    description: "僕を連れてって浸み込んでしまう前に",
    link: "https://aki.cat",
  },
  {
    name: "Rikkaの小小窝",
    description: "早上好哦(つω`*)～☆",
    link: " https://rikka.im",
  },
  {
    name: "MBRjun-Blog",
    description: "我们生活在大地上，但我们的梦想超越天空",
    link: "https://www.mbrjun.cn/",
  },
  {
    name: "雨宮 澪音",
    description: "Seeking for my true self.",
    link: "https://amamiyamion.github.io/",
  },
  {
    name: "chihuo2104の部落格",
    description: "一个不喜欢随波逐流的高中生的blog",
    link: "https://blog.chihuo2104.dev/",
  },
  {
    name: "鱼类观测研究所",
    description: "selfish saltfish.",
    link: "https://with.fish/",
  },
  {
    name: "残页的小博客",
    description: "#Android",
    link: "https://blog.canyie.top/",
  },
  {
    name: "Lite",
    description: "在拆解与重构之间，辨认事物原本的纹理。",
    link: "https://blog.lite.rip",
  },
];

export const GRAY_MODE: boolean = false;
