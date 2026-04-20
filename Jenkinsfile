pipeline {
    agent any

    environment {
        // Name of the docker image
        DOCKER_IMAGE = 'docker-launchpad-app'
        DOCKER_TAG = 'latest'
        CONTAINER_NAME = 'docker-launchpad-container'
        
        // DOCKER_CREDENTIALS_ID = 'your-docker-hub-credentials-id' // Uncomment if pushing to Docker Hub
        // DOCKER_REGISTRY_URL = 'your-dockerhub-username'          // Uncomment if pushing to Docker Hub
    }

    stages {
        stage('Checkout') {
            steps {
                // Checkout the code from the SCM (Git) configured in the Jenkins job
                checkout scm
            }
        }

        stage('Build Docker Image') {
            steps {
                script {
                    echo "Building Docker Image: ${DOCKER_IMAGE}:${DOCKER_TAG}"
                    sh "docker build -t ${DOCKER_IMAGE}:${DOCKER_TAG} ."
                }
            }
        }

        /* 
        // OPTIONAL: Uncomment this stage if you want to push the image to Docker Hub
        stage('Push Docker Image') {
            steps {
                script {
                    echo "Pushing Docker Image to Registry..."
                    withCredentials([usernamePassword(credentialsId: "${DOCKER_CREDENTIALS_ID}", passwordVariable: 'DOCKER_PASS', usernameVariable: 'DOCKER_USER')]) {
                        sh "echo \$DOCKER_PASS | docker login -u \$DOCKER_USER --password-stdin"
                        
                        // Tag the image for your registry
                        sh "docker tag ${DOCKER_IMAGE}:${DOCKER_TAG} ${DOCKER_REGISTRY_URL}/${DOCKER_IMAGE}:${DOCKER_TAG}"
                        
                        // Push the image
                        sh "docker push ${DOCKER_REGISTRY_URL}/${DOCKER_IMAGE}:${DOCKER_TAG}"
                    }
                }
            }
        }
        */

        stage('Deploy') {
            steps {
                script {
                    echo "Deploying the application locally on the Jenkins agent..."
                    
                    // Forcefully remove any existing container running with the same name to avoid conflicts
                    sh "docker rm -f ${CONTAINER_NAME} || true"
                    
                    // Run the new container on port 5000
                    sh "docker run -d -p 5000:80 --name ${CONTAINER_NAME} ${DOCKER_IMAGE}:${DOCKER_TAG}"
                }
            }
        }
    }

    post {
        always {
            // Clean up the workspace after the build is done to save disk space
            cleanWs()
        }
        success {
            echo "✅ Pipeline completed successfully! The app should be running on port 5000."
        }
        failure {
            echo "❌ Pipeline failed. Please check the console output logs to troubleshoot."
        }
    }
}
