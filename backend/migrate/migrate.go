// migrate/migrate.go

package main

import (
	"go-jwt-auth/initializers"
	"go-jwt-auth/models"
)

func init() {
	initializers.LoadEnvs()
	initializers.ConnectDB()
}

func main() {
	initializers.DB.AutoMigrate(&models.User{})
	initializers.DB.AutoMigrate(&models.Post{}) // ← added
}
