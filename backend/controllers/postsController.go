// controllers/postsController.go

package controllers

import (
	"go-jwt-auth/initializers"
	"go-jwt-auth/models"
	"net/http"

	"github.com/gin-gonic/gin"
)

// POST /posts — Create a post (auth required)
func CreatePost(c *gin.Context) {
	// Get current user set by CheckAuth middleware
	currentUser, exists := c.Get("currentUser")
	if !exists {
		c.JSON(http.StatusUnauthorized, gin.H{"error": "Unauthorized"})
		return
	}
	user := currentUser.(models.User)

	// Bind request body
	var input struct {
		Subject string `json:"subject" binding:"required"`
		Body    string `json:"body" binding:"required"`
	}
	if err := c.ShouldBindJSON(&input); err != nil {
		c.JSON(http.StatusBadRequest, gin.H{"error": err.Error()})
		return
	}

	post := models.Post{
		Subject:   input.Subject,
		Body:      input.Body,
		Submitter: user.Username, // set from logged in user
	}

	initializers.DB.Create(&post)
	c.JSON(http.StatusOK, gin.H{"data": post})
}

// GET /posts — Get all posts
func GetAllPosts(c *gin.Context) {
	var posts []models.Post
	initializers.DB.Find(&posts)
	c.JSON(http.StatusOK, gin.H{"data": posts})
}

// GET /posts/:id — Get single post by ID
func GetPostByID(c *gin.Context) {
	id := c.Param("id")

	var post models.Post
	result := initializers.DB.First(&post, id)

	if result.Error != nil {
		c.JSON(http.StatusNotFound, gin.H{"error": "Post not found"})
		return
	}

	c.JSON(http.StatusOK, gin.H{"data": post})
}
