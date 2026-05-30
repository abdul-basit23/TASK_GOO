// main.go

package main

import (
	"go-jwt-auth/controllers"
	"go-jwt-auth/initializers"
	"go-jwt-auth/middlewares"

	"github.com/gin-contrib/cors"
	"github.com/gin-gonic/gin"
)

func init() {
	initializers.LoadEnvs()
	initializers.ConnectDB()
}

func main() {
	router := gin.Default()

	router.Use(cors.New(cors.Config{
		AllowOrigins:     []string{"http://localhost:5173"},
		AllowMethods:     []string{"GET", "POST", "PUT", "DELETE", "OPTIONS"},
		AllowHeaders:     []string{"Origin", "Content-Type", "Authorization"},
		AllowCredentials: true,
	}))

	// Auth routes
	router.POST("/auth/signup", controllers.CreateUser)
	router.POST("/auth/login", controllers.Login)
	router.GET("/user/profile", middlewares.CheckAuth, controllers.GetUserProfile)

	// Posts routes
	router.POST("/posts", middlewares.CheckAuth, controllers.CreatePost)
	router.GET("/posts", controllers.GetAllPosts)
	router.GET("/posts/:id", controllers.GetPostByID)

	router.Run(":3000")
}
