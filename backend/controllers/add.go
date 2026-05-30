package controllers

import (
	"net/http"
	"github.com/gin-gonic/gin"
)

type Input struct {
	Num1 int `json:"num1"` // ← remove binding:"required"
	Num2 int `json:"num2"` // ← remove binding:"required"
}

func Add(c *gin.Context) {
	var usrInput Input
	if err := c.ShouldBindJSON(&usrInput); err != nil {
		c.JSON(http.StatusBadRequest, gin.H{"error": err.Error()})
		return
	}

	res := usrInput.Num1 + usrInput.Num2
	c.JSON(http.StatusOK, gin.H{"data": res})
}