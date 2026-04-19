/// <reference path="../pb_data/types.d.ts" />
migrate((app) => {
  const collection = app.findCollectionByNameOrId("pbc_9054890204")

  // update field
  collection.fields.addAt(6, new Field({
    "hidden": false,
    "id": "select1999651524",
    "maxSelect": 1,
    "name": "status",
    "presentable": false,
    "required": false,
    "system": false,
    "type": "select",
    "values": [
      "pending",
      "processing",
      "shipped",
      "delivered",
      "cancelled",
      "paid"
    ]
  }))

  return app.save(collection)
}, (app) => {
  const collection = app.findCollectionByNameOrId("pbc_9054890204")

  // update field
  collection.fields.addAt(6, new Field({
    "hidden": false,
    "id": "select1999651524",
    "maxSelect": 1,
    "name": "status",
    "presentable": false,
    "required": false,
    "system": false,
    "type": "select",
    "values": [
      "pending",
      "processing",
      "shipped",
      "delivered",
      "cancelled"
    ]
  }))

  return app.save(collection)
})
