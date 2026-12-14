import type { Post, User } from "../types";

const alice: User = {
  id: "u-1",
  username: "alice",
  displayName: "Alice Martin",
  avatarUrl: "",
  bio: "Dev front-end.",
};

const bob: User = {
  id: "u-2",
  username: "bob",
  displayName: "Bob Diallo",
  avatarUrl: "",
  bio: "Data engineer, café serré.",
};

const chloe: User = {
  id: "u-3",
  username: "chloe",
  displayName: "Chloé Nguyen",
  avatarUrl: "",
  bio: "Designer, toujours un carnet en main.",
};

export const users: User[] = [alice, bob, chloe];

export const posts: Post[] = [
  {
    id: "p-1",
    kind: "text",
    author: alice,
    content: "Premier post sur Chirpy !",
    createdAt: "2026-12-14T08:30:00Z",
    likes: 42,
    comments: 3,
  },
  {
    id: "p-2",
    kind: "text",
    author: bob,
    content: "JSX, c'est juste du JavaScript.",
    createdAt: "2026-12-14T09:10:00Z",
    likes: 7,
    comments: 0,
  },
  {
    id: "p-3",
    kind: "image",
    author: chloe,
    content: "Une maquette bien découpée, c'est déjà la moitié du code.",
    imageUrl: "/images/maquette.svg",
    imageAlt: "Maquette filaire d'une page : un en-tête, un fil de posts et une barre latérale.",
    createdAt: "2026-12-13T09:45:00Z",
    likes: 18,
    comments: 1,
  },
  {
    id: "p-4",
    kind: "text",
    author: alice,
    content: "J'ai cherché 20 minutes pourquoi ma liste était vide : forEach au lieu de map.",
    createdAt: "2026-12-11T14:20:00Z",
    likes: 65,
    comments: 12,
  },
  {
    id: "p-5",
    kind: "text",
    author: bob,
    content: "Le typage des props, c'est de la documentation qui ne ment pas.",
    createdAt: "2026-12-09T07:05:00Z",
    likes: 23,
    comments: 4,
  },
];
