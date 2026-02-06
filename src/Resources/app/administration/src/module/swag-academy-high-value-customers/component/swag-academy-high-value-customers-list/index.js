import template from './swag-academy-high-value-customers-list.html.twig';

const { Criteria } = Shopware.Data;

export default Shopware.Component.wrapComponentConfig({
    template,

    inject: [
        'repositoryFactory',
    ],

    mixins: [
        Shopware.Mixin.getByName('listing'),
    ],

    data() {
        return {
            highValueCustomers: null,
            sortBy: 'createdAt',
            sortDirection: 'DESC',
            isLoading: true,
        };
    },

    computed: {
        customerRepository() {
            return this.repositoryFactory.create('customer');
        },

        /**
         * Get the date filter function from the filter service.
         */
        dateFilter() {
            return Shopware.Filter.getByName('date');
        },

        /**
         * High-value customers are customers who placed an order in the last 30 days.
         */
        highValueCustomersCriteria() {
            const criteria = new Criteria(this.page, this.limit);

            criteria.addFilter(
                Criteria.range('lastOrderDate', {
                    gte: new Date(Date.now() - 30 * 24 * 60 * 60 * 1000).toISOString(),
                })
            );

            return criteria;
        },

        /**
         * Called in the template to define the columns of the high-value customers list.
         *
         * The values of each property (customerNumber, firstName, lastName, lastOrderDate) come
         * from the entity "customer", which is loaded from the repository "customerRepository".
         *
         * This means you have access to the loaded properties of the entity "customer"
         * (and to associations if they are added to the criteria) when it is loaded successfully.
         */
        highValueCustomersColumns() {
            return [
                {
                    property: 'customerNumber',
                    label: 'Customer Number',
                    routerLink: 'sw.customer.detail',
                },
                {
                    property: 'firstName',
                    label: 'First Name',
                },
                {
                    property: 'lastName',
                    label: 'Last Name',
                },
                {
                    property: 'lastOrderDate',
                    label: 'Last Order Date',
                },
            ];
        },
    },

    methods: {
        /**
         * This method is called automatically by the listing mixin
         */
        async getList() {
            try {
                this.isLoading = true;
                this.highValueCustomers = await this.customerRepository.search(
                    this.highValueCustomersCriteria,
                    Shopware.Context.api
                );
            } catch (error) {
                console.error(error);
            } finally {
                this.isLoading = false;
            }
        },
    },
});
