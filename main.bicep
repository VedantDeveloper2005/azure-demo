// main.bicep - Azure Infrastructure as Code Template
@description('Location for all resources')
param location string = resourceGroup().location

@description('App Service Plan Name')
param appServicePlanName string = 'asp-cloudops-demo'

@description('Web App Name')
param webAppName string = 'app-cloudops-demo-eastus'

@description('App Service SKU')
param sku string = 'P1v3'

// 1. App Service Plan
resource appServicePlan 'Microsoft.Web/serverfarms@2022-09-01' = {
  name: appServicePlanName
  location: location
  sku: {
    name: sku
    tier: 'PremiumV3'
  }
  kind: 'linux'
  properties: {
    reserved: true
  }
}

// 2. Azure App Service (Production Slot)
resource webApp 'Microsoft.Web/sites@2022-09-01' = {
  name: webAppName
  location: location
  properties: {
    serverFarmId: appServicePlan.id
    httpsOnly: true
    siteConfig: {
      linuxFxVersion: 'NODE|20-lts'
      appSettings: [
        {
          name: 'WEBSITE_RUN_FROM_PACKAGE'
          value: '1'
        }
        {
          name: 'NODE_ENV'
          value: 'production'
        }
        {
          name: 'DATABASE_URL'
          value: '@Microsoft.KeyVault(SecretUri=https://kv-cloudops-prod.vault.azure.net/secrets/DbConnectionString/v1)'
        }
      ]
    }
  }
}

// 3. Staging Deployment Slot (For Zero-Downtime Swaps)
resource stagingSlot 'Microsoft.Web/sites/slots@2022-09-01' = {
  parent: webApp
  name: 'staging'
  location: location
  properties: {
    serverFarmId: appServicePlan.id
    httpsOnly: true
    siteConfig: {
      linuxFxVersion: 'NODE|20-lts'
    }
  }
}

output webAppEndpoint string = webApp.properties.defaultHostName
output stagingEndpoint string = stagingSlot.properties.defaultHostName
