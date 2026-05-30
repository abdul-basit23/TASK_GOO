// models/post.go

package models

import "time"

type Post struct {
	ID        uint   `json:"id" gorm:"primary_key"`
	Subject   string `json:"subject"`
	Body      string `json:"body"`
	Submitter string `json:"submitter"`
	CreatedAt time.Time
	UpdatedAt time.Time
}
