// Jenkinsfile - CI/CD Automated Deployment to Azure App Service
pipeline {
    agent any

    environment {
        AZURE_SUBSCRIPTION = 'Azure-Enterprise-Prod'
        RESOURCE_GROUP     = 'rg-cloudops-demo'
        APP_SERVICE_NAME   = 'app-cloudops-demo-eastus'
        ACR_REGISTRY       = 'cloudopsdemoacr.azurecr.io'
        IMAGE_NAME         = 'azure-demo-app'
        IMAGE_TAG          = "${BUILD_NUMBER}"
    }

    stages {
        stage('Checkout & Lint') {
            steps {
                echo 'Checking out source repository...'
                sh 'npm ci'
            }
        }

        stage('Build Production Package') {
            steps {
                echo 'Building distribution bundle...'
                sh 'npm run build'
                sh 'zip -r app-package.zip dist package.json node_modules'
            }
        }

        stage('Build & Push Docker Image') {
            steps {
                echo 'Building Docker container...'
                sh "docker build -t ${ACR_REGISTRY}/${IMAGE_NAME}:${IMAGE_TAG} ."
                sh "docker tag ${ACR_REGISTRY}/${IMAGE_NAME}:${IMAGE_TAG} ${ACR_REGISTRY}/${IMAGE_NAME}:latest"
                echo 'Pushing image to Azure Container Registry...'
                sh "az acr login --name cloudopsdemoacr"
                sh "docker push ${ACR_REGISTRY}/${IMAGE_NAME}:${IMAGE_TAG}"
            }
        }

        stage('Deploy to Azure App Service Staging Slot') {
            steps {
                echo 'Deploying package to Azure App Service Staging Slot...'
                sh """
                    az webapp deployment source config-zip \
                        --resource-group ${RESOURCE_GROUP} \
                        --name ${APP_SERVICE_NAME} \
                        --slot staging \
                        --src app-package.zip
                """
            }
        }

        stage('Health Check & Swap Slot to Production') {
            steps {
                echo 'Verifying Staging Slot health endpoint...'
                sh 'curl -f https://app-cloudops-demo-eastus-staging.azurewebsites.net/ || exit 1'
                echo 'Executing zero-downtime VIP slot swap...'
                sh """
                    az webapp deployment slot swap \
                        --resource-group ${RESOURCE_GROUP} \
                        --name ${APP_SERVICE_NAME} \
                        --slot staging \
                        --target-slot production
                """
                echo 'Deployment successfully completed!'
            }
        }
    }

    post {
        always {
            cleanWs()
        }
    }
}
