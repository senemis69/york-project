/// <reference path="../pb_data/types.d.ts" />
migrate((app) => {
  const collection = app.findCollectionByNameOrId("products");

  const record0 = new Record(collection);
    record0.set("name", "Babi Lucu T-Shirt");
    record0.set("description", "White graphic tee with cute elephant and flowers design. Perfect for casual streetwear style.");
    record0.set("price", 180000);
    const record0_categoryLookup = app.findFirstRecordByFilter("categories", "name='T-Shirts'");
    if (!record0_categoryLookup) { throw new Error("Lookup failed for category: no record in 'categories' matching \"name='T-Shirts'\""); }
    record0.set("category", record0_categoryLookup.id);
    record0.set("sizes", "M");
    record0.set("colors", ["White"]);
    record0.set("stock", 15);
    record0.set("featured", true);
  try {
    app.save(record0);
  } catch (e) {
    if (e.message.includes("Value must be unique")) {
      console.log("Record with unique value already exists, skipping");
    } else {
      throw e;
    }
  }

  const record1 = new Record(collection);
    record1.set("name", "York Built in Silence T-Shirt");
    record1.set("description", "Black tee with geometric circle and X logo design. Bold minimalist streetwear aesthetic.");
    record1.set("price", 200000);
    const record1_categoryLookup = app.findFirstRecordByFilter("categories", "name='T-Shirts'");
    if (!record1_categoryLookup) { throw new Error("Lookup failed for category: no record in 'categories' matching \"name='T-Shirts'\""); }
    record1.set("category", record1_categoryLookup.id);
    record1.set("sizes", "M");
    record1.set("colors", ["Black"]);
    record1.set("stock", 15);
    record1.set("featured", true);
  try {
    app.save(record1);
  } catch (e) {
    if (e.message.includes("Value must be unique")) {
      console.log("Record with unique value already exists, skipping");
    } else {
      throw e;
    }
  }

  const record2 = new Record(collection);
    record2.set("name", "Shut Up Your Irrelevant T-Shirt");
    record2.set("description", "Black tee with colorful ransom note style text design. Statement piece for bold fashion.");
    record2.set("price", 190000);
    const record2_categoryLookup = app.findFirstRecordByFilter("categories", "name='T-Shirts'");
    if (!record2_categoryLookup) { throw new Error("Lookup failed for category: no record in 'categories' matching \"name='T-Shirts'\""); }
    record2.set("category", record2_categoryLookup.id);
    record2.set("sizes", "M");
    record2.set("colors", ["Black"]);
    record2.set("stock", 12);
    record2.set("featured", true);
  try {
    app.save(record2);
  } catch (e) {
    if (e.message.includes("Value must be unique")) {
      console.log("Record with unique value already exists, skipping");
    } else {
      throw e;
    }
  }

  const record3 = new Record(collection);
    record3.set("name", "York Zombie T-Shirt");
    record3.set("description", "Black tee with horror zombie graphic design. Edgy streetwear for the bold.");
    record3.set("price", 210000);
    const record3_categoryLookup = app.findFirstRecordByFilter("categories", "name='T-Shirts'");
    if (!record3_categoryLookup) { throw new Error("Lookup failed for category: no record in 'categories' matching \"name='T-Shirts'\""); }
    record3.set("category", record3_categoryLookup.id);
    record3.set("sizes", "M");
    record3.set("colors", ["Black"]);
    record3.set("stock", 10);
    record3.set("featured", true);
  try {
    app.save(record3);
  } catch (e) {
    if (e.message.includes("Value must be unique")) {
      console.log("Record with unique value already exists, skipping");
    } else {
      throw e;
    }
  }

  const record4 = new Record(collection);
    record4.set("name", "York Patchwork Denim Jacket");
    record4.set("description", "Black denim jacket with multicolor patchwork (olive, burgundy, black) and distressed details. Premium streetwear outerwear.");
    record4.set("price", 350000);
    const record4_categoryLookup = app.findFirstRecordByFilter("categories", "name='Jackets'");
    if (!record4_categoryLookup) { throw new Error("Lookup failed for category: no record in 'categories' matching \"name='Jackets'\""); }
    record4.set("category", record4_categoryLookup.id);
    record4.set("sizes", "M");
    record4.set("colors", ["Black"]);
    record4.set("stock", 8);
    record4.set("featured", true);
  try {
    app.save(record4);
  } catch (e) {
    if (e.message.includes("Value must be unique")) {
      console.log("Record with unique value already exists, skipping");
    } else {
      throw e;
    }
  }

  const record5 = new Record(collection);
    record5.set("name", "York Distressed Hoodie");
    record5.set("description", "Black hoodie with patchwork design and frayed edges. Comfortable and stylish streetwear essential.");
    record5.set("price", 280000);
    const record5_categoryLookup = app.findFirstRecordByFilter("categories", "name='Hoodies'");
    if (!record5_categoryLookup) { throw new Error("Lookup failed for category: no record in 'categories' matching \"name='Hoodies'\""); }
    record5.set("category", record5_categoryLookup.id);
    record5.set("sizes", "M");
    record5.set("colors", ["Black"]);
    record5.set("stock", 12);
    record5.set("featured", true);
  try {
    app.save(record5);
  } catch (e) {
    if (e.message.includes("Value must be unique")) {
      console.log("Record with unique value already exists, skipping");
    } else {
      throw e;
    }
  }
}, (app) => {
  // Rollback: record IDs not known, manual cleanup needed
})
