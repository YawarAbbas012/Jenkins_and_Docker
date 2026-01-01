pipeline {
    agent any

    environment {
        IMAGE_NAME = "username/cicd-docker-app"
    }

    stages {

        stage('Clone Repository') {
            steps {
                git 'https://github.com/username/cicd-docker-app.git'
            }
        }

        stage('Build Docker Image') {
            steps {
                sh 'docker build -t $IMAGE_NAME:latest .'
            }
        }

        stage('Push to Docker Hub') {
            steps {
                withDockerRegistry([credentialsId: 'dockerhub-creds', url: '']) {
                    sh 'docker push $IMAGE_NAME:latest'
                }
            }
        }

        stage('Deploy Container') {
            steps {
                sh '''
                docker stop cicd-container || true
                docker rm cicd-container || true
                docker run -d -p 3000:3000 --name cicd-container $IMAGE_NAME:latest
                '''
            }
        }
    }
}