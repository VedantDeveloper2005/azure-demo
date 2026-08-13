# 🚀 Azure Cloud Deployment Demo Repository (AI Ready Target)

This repository is a standardized **demo target project** engineered specifically for AI Cloud Deployers & DevOps agents (e.g. ZeroOps AI). It contains an interactive Web Application along with complete Azure App Service, Docker, Jenkins, and Azure DevOps infrastructure specifications.

---

## 📁 AI Deployment Asset Inventory

An AI agent scanning this repository will discover the following standardized cloud configurations:

| Asset File | Purpose & AI Deployment Instruction |
| :--- | :--- |
| **`Dockerfile`** | Multi-stage Docker container build (`node:20-alpine`) with health probes for Azure App Service & ACR. |
| **`Jenkinsfile`** | Declarative 5-stage pipeline for automated builds, Docker push to ACR, staging slot deploy, and VIP slot swap. |
| **`azure-pipelines.yml`** | Azure DevOps pipeline definition with deployment slot swap automation. |
| **`main.bicep`** | Azure Infrastructure-as-Code (IaC) template generating App Service Plan (`P1v3`), Production Slot, and Staging Slot. |
| **`appservice-config.json`** | Azure App Service configuration manifest with Key Vault secret references (`@Microsoft.KeyVault(...)`). |
| **`.env.example`** | Environment variable schema and Key Vault secret bindings. |

---

## ⚡ How an AI Agent Analyzes & Deploys This App

1. **Stack Identification**: Scans `package.json` -> Identifies Node.js + React.
2. **Containerization Audit**: Reads `Dockerfile` -> Validates multi-stage build & exposed port `8080`.
3. **Infrastructure Provisioning**: Executes `main.bicep` via Azure CLI (`az deployment group create`) to provision Azure App Service Plan (`P1v3`) + Staging/Production Slots.
4. **Secrets Binding**: Applies `appservice-config.json` -> Binds Azure Key Vault secret references into App Service settings.
5. **CI/CD Execution**: Triggers `Jenkinsfile` or `azure-pipelines.yml` -> Builds container, deploys to `Staging`, runs health check, and swaps to `Production`.

---

## 💻 Running Locally

```bash
# 1. Install dependencies
npm install

# 2. Start development server
npm run dev

# 3. Build production bundle
npm run build
```
