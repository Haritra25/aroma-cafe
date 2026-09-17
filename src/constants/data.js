import images from "./images";

const brews = [
  {
    title: "Classic Cappuccino",
    price: "$8",
    tags: "Fresh espresso | Steamed milk",
  },
  {
    title: "Caramel Latte",
    price: "$10",
    tags: "Espresso | Caramel | Milk foam",
  },
  {
    title: "Mocha Delight",
    price: "$11",
    tags: "Chocolate | Espresso | Cream",
  },
  {
    title: "Vanilla Cold Brew",
    price: "$9",
    tags: "Cold brew | Vanilla syrup",
  },
  {
    title: "Hazelnut Macchiato",
    price: "$12",
    tags: "Hazelnut | Espresso | Milk",
  },
];

const treats = [
  {
    title: "Chocolate Brownie",
    price: "$7",
    tags: "Rich chocolate | Soft baked",
  },
  {
    title: "Blueberry Cheesecake",
    price: "$9",
    tags: "Cream cheese | Blueberry topping",
  },
  {
    title: "Croissant Sandwich",
    price: "$8",
    tags: "Cheese | Veggies | Fresh bread",
  },
  {
    title: "Classic Waffles",
    price: "$10",
    tags: "Maple syrup | Butter",
  },
  {
    title: "Tiramisu Slice",
    price: "$11",
    tags: "Coffee cream | Cocoa powder",
  },
];

const awards = [
  {
    imgUrl: images.award02,
    title: "Cafe Desert Aesthetic",
  },
  {
    imgUrl: images.award01,
    title: "Premium Coffee Beans",
  },
  {
    imgUrl: images.award05,
    title: "Handcrafted Coffee",
  },
  {
    imgUrl: images.award03,
    title: "Vintage Cafe Interior",
  },
];

const data = { brews, treats, awards };
export default data;
