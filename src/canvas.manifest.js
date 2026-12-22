export const manifest = {
  screens: {
    scr_tx221v: { name: "Hero", route: "/", position: { "x": 160, "y": 1820 } },
    scr_56zvqk: { name: "Food Catalog", route: "/", state: { "scrollTo": "menu" }, position: { "x": 160, "y": 7760 } },
    scr_r31con: { name: "Food Detail", route: "/", state: { "scrollTo": "menu", "detailId": "jollof-rice" }, position: { "x": 1560, "y": 7760 } },
    scr_khcxtf: { name: "Food Detail — In Basket", route: "/", state: { "scrollTo": "menu", "detailId": "egusi-soup", "seedBasket": "filled" }, position: { "x": 2960, "y": 7760 } },
    scr_xaf9am: { name: "Basket", route: "/", state: { "scrollTo": "menu", "basketOpen": true, "seedBasket": "filled" }, position: { "x": 4360, "y": 7760 } },
    scr_q7jogh: { name: "Empty Basket", route: "/", state: { "scrollTo": "menu", "basketOpen": true, "seedBasket": "empty" }, position: { "x": 5760, "y": 7760 } },
    scr_obelia: { name: "Ordering Handoff", route: "/", state: { "scrollTo": "menu", "basketOpen": true, "basketStep": "handoff", "seedBasket": "filled" }, position: { "x": 7160, "y": 7760 } }
  },
  sections: {
    sec_k6i4nl: { name: "Main Navigation", x: 0, y: 1600, width: 4320, height: 1180 },
    sec_4owg70: { name: "Portfolio Projects", x: 0, y: 3580, width: 4320, height: 1180 },
    sec_1ekdhq: { name: "Contact Flow", x: 0, y: 5560, width: 2920, height: 1180 },
    sec_w454ca: { name: "Shopping & Checkout", x: 0, y: 7540, width: 8520, height: 1180 }
  },
  layers: [
  { kind: "section", id: "sec_k6i4nl", children: [
    { kind: "screen", id: "scr_tx221v" }]
  },
  { kind: "section", id: "sec_4owg70", children: [] },
  { kind: "section", id: "sec_1ekdhq", children: [] },
  { kind: "section", id: "sec_w454ca", children: [
    { kind: "screen", id: "scr_56zvqk" },
    { kind: "screen", id: "scr_r31con" },
    { kind: "screen", id: "scr_khcxtf" },
    { kind: "screen", id: "scr_xaf9am" },
    { kind: "screen", id: "scr_q7jogh" },
    { kind: "screen", id: "scr_obelia" }]
  }]

};