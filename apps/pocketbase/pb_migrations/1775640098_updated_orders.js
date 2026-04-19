/// <reference path="../pb_data/types.d.ts" />
migrate((app) => {
  const collection = app.findCollectionByNameOrId("pbc_9054890204")

  // update field
  collection.fields.addAt(9, new Field({
    "hidden": false,
    "id": "file2897245807",
    "maxSelect": 1,
    "maxSize": 20000000,
    "mimeTypes": [
      "image/png",
      "image/jpeg"
    ],
    "name": "payment_proof",
    "presentable": false,
    "protected": false,
    "required": false,
    "system": false,
    "thumbs": [],
    "type": "file"
  }))

  return app.save(collection)
}, (app) => {
  const collection = app.findCollectionByNameOrId("pbc_9054890204")

  // update field
  collection.fields.addAt(9, new Field({
    "hidden": false,
    "id": "file2897245807",
    "maxSelect": 1,
    "maxSize": 5,
    "mimeTypes": [
      "image/png",
      "image/jpeg"
    ],
    "name": "payment_proof",
    "presentable": false,
    "protected": false,
    "required": false,
    "system": false,
    "thumbs": [],
    "type": "file"
  }))

  return app.save(collection)
})
