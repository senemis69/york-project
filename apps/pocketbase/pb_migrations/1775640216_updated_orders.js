/// <reference path="../pb_data/types.d.ts" />
migrate((app) => {
  const collection = app.findCollectionByNameOrId("pbc_9054890204")

  // update collection data
  unmarshal({
    "updateRule": "@request.auth.id = userId.id || @request.auth.role = \"admin\""
  }, collection)

  return app.save(collection)
}, (app) => {
  const collection = app.findCollectionByNameOrId("pbc_9054890204")

  // update collection data
  unmarshal({
    "updateRule": "@request.auth.id = userId.id"
  }, collection)

  return app.save(collection)
})
