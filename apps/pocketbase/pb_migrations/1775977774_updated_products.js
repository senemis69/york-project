/// <reference path="../pb_data/types.d.ts" />
migrate((app) => {
  const collection = app.findCollectionByNameOrId("pbc_7692071724")

  // update collection data
  unmarshal({
    "listRule": "@request.auth.id != \"\"",
    "viewRule": "@request.auth.id != \"\""
  }, collection)

  return app.save(collection)
}, (app) => {
  const collection = app.findCollectionByNameOrId("pbc_7692071724")

  // update collection data
  unmarshal({
    "listRule": "isActive = true && id != \"\"",
    "viewRule": "isActive = true && id != \"\""
  }, collection)

  return app.save(collection)
})
