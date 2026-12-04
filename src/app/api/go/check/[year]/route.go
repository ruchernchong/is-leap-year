package route

import (
	"encoding/json"
	"net/http"
	"strconv"
	"time"
)

type meta struct {
	Timestamp string `json:"timestamp"`
}

type apiError struct {
	Code    string `json:"code"`
	Message string `json:"message"`
}

type result struct {
	IsLeapYear     bool `json:"isLeapYear"`
	DaysInFebruary int  `json:"daysInFebruary"`
	NextLeapYear   int  `json:"nextLeapYear"`
	YearChecked    int  `json:"yearChecked"`
}

// Same answer as /api/check/[year], now with Go
func GET(w http.ResponseWriter, r *http.Request) {
	year, err := strconv.Atoi(r.PathValue("year"))
	if err != nil || year < 1582 || year > 9999 {
		writeJSON(w, http.StatusBadRequest, map[string]any{
			"status": http.StatusBadRequest,
			"error": apiError{
				Code:    strconv.Itoa(http.StatusBadRequest),
				Message: "The Gregorian calendar was introduced in 1582, so we don't support earlier years.",
			},
			"meta": now(),
		})
		return
	}

	leap := isLeapYear(year)
	daysInFebruary := 28
	if leap {
		daysInFebruary = 29
	}

	next := year + 1
	for !isLeapYear(next) {
		next++
	}

	writeJSON(w, http.StatusOK, map[string]any{
		"status": http.StatusOK,
		"data": result{
			IsLeapYear:     leap,
			DaysInFebruary: daysInFebruary,
			NextLeapYear:   next,
			YearChecked:    year,
		},
		"meta": now(),
	})
}

func isLeapYear(year int) bool {
	return (year%4 == 0 && year%100 != 0) || year%400 == 0
}

func now() meta {
	return meta{Timestamp: time.Now().UTC().Format("2006-01-02T15:04:05.000Z")}
}

func writeJSON(w http.ResponseWriter, status int, body any) {
	w.Header().Set("Content-Type", "application/json")
	w.WriteHeader(status)
	json.NewEncoder(w).Encode(body)
}
