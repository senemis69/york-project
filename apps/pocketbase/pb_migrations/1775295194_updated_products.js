/// <reference path="../pb_data/types.d.ts" />
migrate((app) => {
  const collection = app.findCollectionByNameOrId("pbc_7692071724")

  // update collection data
  unmarshal({
    "createRule": "@request.auth.role = \"admin\"",
    "listRule": "isActive = true",
    "viewRule": "isActive = true"
  }, collection)

  return app.save(collection)
}, (app) => {
  const collection = app.findCollectionByNameOrId("pbc_7692071724")

  // update collection data
  unmarshal({
    "createRule": "@request.auth.role = 'admin'",
    "listRule": "",
    "viewRule": ""
  }, collection)

  return app.save(collection)
})
