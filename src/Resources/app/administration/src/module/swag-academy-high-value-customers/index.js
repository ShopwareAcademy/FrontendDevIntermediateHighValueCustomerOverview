/**
 * Register component
 */
Shopware.Component.register(
    'swag-academy-high-value-customers-list',
    () => import('./component/swag-academy-high-value-customers-list')
);

/**
 * Register module
 */
Shopware.Module.register('swag-academy-high-value-customers', {
    type: 'plugin',
    name: 'swag-academy-high-value-customers',
    title: 'swag-academy-high-value-customers.general.mainMenuItemGeneral',
    description: 'sw-property.general.descriptionTextModule',
    color: '#ff3d58',
    icon: 'default-shopping-paper-bag-product',

    routes: {
        list: {
            component: 'swag-academy-high-value-customers-list',
            path: 'list'
        },
    },

    navigation: [{
        label: 'swag-academy-high-value-customers.general.mainMenuItemGeneral',
        color: '#ff3d58',
        path: 'swag.academy.high.value.customers.list',
        icon: 'default-shopping-paper-bag-product',
        parent: 'sw-customer',
        position: 100
    }]
});
