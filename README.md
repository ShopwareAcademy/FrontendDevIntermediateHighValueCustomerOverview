# FrontendDevIntermediateHighValueCustomersOverview

This plugin is part of the **Frontend Development Intermediate** learning path of the Shopware Academy.

It demonstrates how to:

- Register a custom administration module under **Customers**.
- Add a route and navigation entry for the module.
- Load customer data via the DAL repository and `Criteria` (including filters).
- Build a listing view with `sw-entity-listing` and a custom column rendering for `lastOrderDate`.

Tested for **Shopware 6.7**

## Install

Run the following commands to install the plugin:

```bash
bin/console plugin:refresh
bin/console plugin:install FrontendDevIntermediateHighValueCustomersOverview --activate --clearCache
```

Then build the administration and clear the cache:

```bash
bin/build-administration.sh
bin/console cache:clear
```

## License

MIT License – Educational use only (intended as an educational example; the MIT license in `composer.json` applies).

## Contributing

This plugin is part of the Shopware Academy curriculum. For educational purposes only.