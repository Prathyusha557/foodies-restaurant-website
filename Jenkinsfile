
pipeline {
    agent any

    environment {
        IMAGE_NAME = 'foodies-restaurant'
        CONTAINER_NAME = 'foodies-container'
        HOST_PORT = '8085'
        EMAIL_TO = 'prathyushakora@gmail.com'
    }

    stages {

        stage('Checkout') {
            steps {
                echo 'Checking out source code from GitHub'

                git branch: 'main',
                    url: 'https://github.com/Prathyusha557/foodies-restaurant-website.git'
            }

            post {
                success {
                    emailext(
                        to: "${prathyushakora@gmail.com}",
                        subject: "SUCCESS: Checkout Stage - Build ${BUILD_NUMBER}",
                        body: """
                        Hello,

                        Checkout stage completed successfully.

                        Project: Foodies Restaurant
                        Stage: Checkout
                        Build Number: ${BUILD_NUMBER}
                        Status: SUCCESS

                        Regards,
                        Jenkins
                        """
                    )
                }

                failure {
                    emailext(
                        to: "${prathyushakora@gmail.com}",
                        subject: "FAILED: Checkout Stage - Build ${BUILD_NUMBER}",
                        body: """
                        Checkout stage failed.

                        Project: Foodies Restaurant
                        Stage: Checkout
                        Build Number: ${BUILD_NUMBER}
                        Status: FAILURE

                        Please check Jenkins Console Output.
                        """
                    )
                }
            }
        }

        stage('BuildDockerImage') {
            steps {
                echo 'Building Foodies Restaurant Docker Image'

                sh '''
                    docker build -t ${IMAGE_NAME}:latest .
                '''
            }

            post {
                success {
                    emailext(
                        to: "${prathyushakora@gmail.com}",
                        subject: "SUCCESS: BuildDockerImage - Build ${BUILD_NUMBER}",
                        body: """
                        Docker image built successfully.

                        Project: Foodies Restaurant
                        Stage: BuildDockerImage
                        Image: ${IMAGE_NAME}:latest
                        Status: SUCCESS
                        """
                    )
                }

                failure {
                    emailext(
                        to: "${prathyushakora@gmail.com}",
                        subject: "FAILED: BuildDockerImage - Build ${BUILD_NUMBER}",
                        body: """
                        Docker image build failed.

                        Project: Foodies Restaurant
                        Stage: BuildDockerImage
                        Status: FAILURE

                        Please check Jenkins Console Output.
                        """
                    )
                }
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

            post {
                success {
                    emailext(
                        to: "${prathyushakora@gmail.com}",
                        subject: "SUCCESS: DeployContainer - Build ${BUILD_NUMBER}",
                        body: """
                        Docker container deployed successfully.

                        Project: Foodies Restaurant
                        Stage: DeployContainer
                        Container: ${CONTAINER_NAME}
                        Host Port: ${HOST_PORT}
                        Status: SUCCESS
                        """
                    )
                }

                failure {
                    emailext(
                        to: "${prathyushakora@gmail.com}",
                        subject: "FAILED: DeployContainer - Build ${BUILD_NUMBER}",
                        body: """
                        Docker container deployment failed.

                        Project: Foodies Restaurant
                        Stage: DeployContainer
                        Status: FAILURE

                        Please check Jenkins Console Output.
                        """
                    )
                }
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

            post {
                success {
                    emailext(
                        to: "${prathyushakora@gmail.com}",
                        subject: "SUCCESS: VerifyWebsite - Build ${BUILD_NUMBER}",
                        body: """
                        Website verification completed successfully.

                        Project: Foodies Restaurant
                        Stage: VerifyWebsite
                        URL: http://127.0.0.1:${HOST_PORT}
                        Status: SUCCESS
                        """
                    )
                }

                failure {
                    emailext(
                        to: "${prathyushakora@gmail.com}",
                        subject: "FAILED: VerifyWebsite - Build ${BUILD_NUMBER}",
                        body: """
                        Website verification failed.

                        Project: Foodies Restaurant
                        Stage: VerifyWebsite
                        Status: FAILURE

                        Please check Docker container logs.
                        """
                    )
                }
            }
        }
    }

    post {
        success {
            echo 'Foodies Restaurant CI/CD Pipeline Successful!'

            emailext(
                to: "${prathyushakora@gmail.com}",
                subject: "PIPELINE SUCCESS - Build ${BUILD_NUMBER}",
                body: "All four stages completed successfully!"
            )
        }

        failure {
            echo 'Foodies Restaurant CI/CD Pipeline Failed!'

            emailext(
                to: "${prathyushakora@gmail.com}",
                subject: "PIPELINE FAILED - Build ${BUILD_NUMBER}",
                body: "Foodies Restaurant CI/CD pipeline failed. Please check Jenkins Console Output."
            )
        }
    }
}
