/// <reference path="../pb_data/types.d.ts" />
migrate((app) => {
  const collection = app.findCollectionByNameOrId("pbc_7692071724")

  // add field
  collection.fields.addAt(10, new Field({
    "hidden": false,
    "id": "bool2323052248",
    "name": "isActive",
    "presentable": false,
    "required": false,
    "system": false,
    "type": "bool"
  }))

  // update field
  collection.fields.addAt(5, new Field({
    "hidden": false,
    "id": "select5344408247",
    "maxSelect": 6,
    "name": "sizes",
    "presentable": false,
    "required": false,
    "system": false,
    "type": "select",
    "values": [
      "XS",
      "S",
      "M",
      "L",
      "XL",
      "XXL"
    ]
  }))

  return app.save(collection)
}, (app) => {
  const collection = app.findCollectionByNameOrId("pbc_7692071724")

  // remove field
  collection.fields.removeById("bool2323052248")

  // update field
  collection.fields.addAt(5, new Field({
    "hidden": false,
    "id": "select5344408247",
    "maxSelect": 1,
    "name": "sizes",
    "presentable": false,
    "required": false,
    "system": false,
    "type": "select",
    "values": [
      "XS",
      "S",
      "M",
      "L",
      "XL",
      "XXL"
    ]
  }))

  return app.save(collection)
})
