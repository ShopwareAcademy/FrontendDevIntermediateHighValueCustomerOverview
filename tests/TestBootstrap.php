<?php declare(strict_types=1);

use Shopware\Core\TestBootstrapper;

$loader = (new TestBootstrapper())
    ->addCallingPlugin()
    ->addActivePlugins('FrontendDevIntermediateHighValueCustomerOverview')
    ->setForceInstallPlugins(true)
    ->bootstrap()
    ->getClassLoader();

$loader->addPsr4('FrontendDevIntermediateHighValueCustomerOverview\\Tests\\', __DIR__);
