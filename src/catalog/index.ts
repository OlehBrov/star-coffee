import "server-only";
import { connection } from "next/server";
import { getDatabase } from "./database";

export type Product = {
  id: string;
  name: string;
  description: string;
  /** Ціле число в найменших одиницях валюти. */
  price: number;
  volumeMl: number;
  imagePath: string;
  imageAlt: string;
};

export type Event = {
  id: string;
  name: string;
  description: string;
  imagePath: string;
  imageAlt: string;
};

// id робить порядок сталим, коли displayOrder збігається.
const inDisplayOrder = [{ displayOrder: "asc" as const }, { id: "asc" as const }];

/** Усі Product у порядку показу. Читає базу під час запиту, а не під час збірки. */
export async function getProducts(): Promise<Product[]> {
  await connection();
  return getDatabase().product.findMany({
    omit: { displayOrder: true },
    orderBy: inDisplayOrder,
  });
}

/** Усі Event у порядку показу. Читає базу під час запиту, а не під час збірки. */
export async function getEvents(): Promise<Event[]> {
  await connection();
  return getDatabase().event.findMany({
    omit: { displayOrder: true },
    orderBy: inDisplayOrder,
  });
}
