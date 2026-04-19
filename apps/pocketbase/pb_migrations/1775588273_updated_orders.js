/// <reference path="../pb_data/types.d.ts" />
migrate((app) => {
  const collection = app.findCollectionByNameOrId("pbc_9054890204")

  // update collection data
  unmarshal({
    "listRule": "@request.auth.role = \"admin\"",
    "viewRule": "@request.auth.role = \"admin\""
  }, collection)

  return app.save(collection)
}, (app) => {
  const collection = app.findCollectionByNameOrId("pbc_9054890204")

  // update collection data
  unmarshal({
    "listRule": "userId = @request.auth.id || @request.auth.role = 'admin'",
    "viewRule": "userId = @request.auth.id || @request.auth.role = 'admin'"
  }, collection)

  return app.save(collection)
})
