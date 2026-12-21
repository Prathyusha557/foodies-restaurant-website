
pipeline {
    agent any

    environment {
        IMAGE_NAME = 'foodies-restaurant'
        CONTAINER_NAME = 'foodies-container'
        HOST_PORT = '8085'
    }

    stages {

        stage('Checkout') {
            steps {
                echo 'Checking out source code from GitHub'
                git branch: 'main',
                    url: 'https://github.com/Prathyusha557/foodies-restaurant-website.git'

            
            }
        }

        stage('BuildDockerImage') {
            steps {
                echo 'Building Foodies Restaurant Docker Image'

                sh '''
                    docker build -t ${IMAGE_NAME}:latest .
                '''
            }
        }

        stage('DeployContainer') {
            steps {
                echo 'Deploying Foodies Restaurant Container'

                sh '''
                    docker rm -f ${CONTAINER_NAME} || true

                    docker run -d \
                    --name ${CONTAINER_NAME} \
                    --restart unless-stopped \
                    -p ${HOST_PORT}:80 \
                    ${IMAGE_NAME}:latest
                '''
            }
        }

        stage('VerifyWebsite') {
            steps {
                echo 'Verifying Foodies Restaurant Website'

                sh '''
                    for i in $(seq 1 10); do
                        if curl -fsS http://127.0.0.1:${HOST_PORT}/; then
                            echo "Website is running successfully"
                            exit 0
                        fi
                        sleep 3
                    done

                    echo "Website verification failed"
                    exit 1
                '''
            }
        }
    }

    post {
        success {
            echo 'Foodies Restaurant CI/CD Pipeline Successful!'
        }

        failure {
            echo 'Foodies Restaurant CI/CD Pipeline Failed!'
        }
    }
}
