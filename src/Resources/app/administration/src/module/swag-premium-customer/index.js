Shopware.Component.register('swag-premium-customer-list', () => import('./component/swag-premium-customer-list'));

/**
 * Register the premium customer module
 */
Shopware.Module.register('swag-premium-customer', {
    type: 'plugin',
    name: 'swag-premium-customer',
    title: 'swag-premium-customer.general.mainMenuItemGeneral',
    description: 'sw-property.general.descriptionTextModule',
    color: '#ff3d58',
    icon: 'default-shopping-paper-bag-product',

    routes: {
        list: {
            component: 'swag-premium-customer-list',
            path: 'list'
        },
    },

    navigation: [{
        label: 'swag-premium-customer.general.mainMenuItemGeneral',
        color: '#ff3d58',
        path: 'swag.premium.customer.list',
        icon: 'default-shopping-paper-bag-product',
        parent: 'sw-customer',
        position: 100
    }]
});
