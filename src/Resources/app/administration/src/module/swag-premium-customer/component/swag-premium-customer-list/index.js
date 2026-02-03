import template from './swag-premium-customer-list.html.twig';

const { Criteria } = Shopware.Data;

export default Shopware.Component.wrapComponentConfig({
  template,

  inject: [
    'repositoryFactory',
    'acl',
  ],

  mixins: [
    Shopware.Mixin.getByName('listing'),
  ],

  data() {
    return {
      premiumCustomers: null,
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
     * Premium customers are customers, who placed an
     * order in the last 30 days.
     */
    premiumCustomerCriteria() {
      const criteria = new Criteria(this.page, this.limit);

      criteria.addFilter(Criteria.range('lastOrderDate', {
        gte: new Date(Date.now() - 30 * 24 * 60 * 60 * 1000).toISOString(),
      }));

      return criteria;
    },

    premiumCustomerColumns() {
      return [
        {
          property: 'id',
          label: 'ID',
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
    async getList() {
      try {
        this.premiumCustomers = await this.customerRepository.search(
          this.premiumCustomerCriteria
        );
      } catch (error) {
        console.error(error);
      } finally {
        this.isLoading = false;
      }
    },
  },
})
