pipeline {
  agent { docker { image 'mcr.microsoft.com/playwright:v1.49.0-jammy' } }
  environment { CI = 'true'; BASE_URL = 'https://www.goibibo.com' }
  stages {
    stage('Install') { steps { sh 'npm ci' } }
    stage('Test')    { steps { sh 'npx playwright test' } }
  }
  post {
    always {
      junit 'reports/junit.xml'
      archiveArtifacts artifacts: 'playwright-report/**, test-results/**', allowEmptyArchive: true
    }
  }
}
