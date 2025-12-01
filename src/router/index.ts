import { createWebHistory, createRouter } from 'vue-router';
import { AppLayout } from '@/components';
import {
  Dashboard,
  Program,
  EarningProgram,
  TransactionLog,
  CustomerList,
  CustomerTransactions,
  EarningProgramDetail
} from '@/pages';

import { AppConfig } from '@/configs';

const routes = [
  {
    path: '/',
    component: AppLayout,
    meta: {
      appSlug: AppConfig.APP_SLUG,
      appName: AppConfig.APP_NAME,
    },
    children: [
      {
        path: '',
        name: 'app',
        component: Dashboard,
      },
      {
        path: 'program',
        name: 'program',
        component: Program,
      },
      {
        path: 'program/earning-program',
        name: 'program.earning', 
        component: EarningProgram,
      },
      {
        path: 'program/earning-program/:id',
        name: 'program.earning-detail',
        component: EarningProgramDetail,
      },
      {
        path: 'transaction',
        name: 'transaction',
        component: TransactionLog,
      },
      {
        path: 'customer',
        name: 'customer.list',
        component: CustomerList,
      },
      {
        path: 'customer/customer-transactions/:customerId',
        name: 'customer.transactions',
        component: CustomerTransactions,
      },
    ],
  },
];

const router = createRouter({
  history: createWebHistory(),
  routes,
});

export default router;

