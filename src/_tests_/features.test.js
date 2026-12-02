import { describe, it, expect } from "vitest";
import { createOrderItem } from "../features.js";

const cartLine = {
  item: {
    id: "2411147-m1",
    name: "Nasi Lemak Ayam",
    price: 8.5,
  },
  qty: 1,
};

describe("createOrderItem", () => {
  it("saves a trimmed note with the order item", () => {
    expect(
      createOrderItem({
        ...cartLine,
        note: "  extra spicy  ",
      }),
    ).toEqual({
      itemId: "2411147-m1",
      name: "Nasi Lemak Ayam",
      price: 8.5,
      qty: 1,
      note: "extra spicy",
    });
  });

  it("saves an empty note when the note contains only spaces", () => {
    expect(
      createOrderItem({
        ...cartLine,
        note: "   ",
      }).note,
    ).toBe("");
  });

  it("trims a long note without cutting it off", () => {
    const longNote = ` ${"Please pack the sauce separately. ".repeat(30)} `;

    expect(
      createOrderItem({
        ...cartLine,
        note: longNote,
      }).note,
    ).toBe(longNote.trim());
  });
});
